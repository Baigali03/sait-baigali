$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$ordersFile = Join-Path $root "orders.json"
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, 8000)

if (-not (Test-Path $ordersFile)) {
    Set-Content -LiteralPath $ordersFile -Value "[]" -Encoding UTF8
}

function Read-Orders {
    $content = Get-Content -LiteralPath $ordersFile -Raw -Encoding UTF8
    if ([string]::IsNullOrWhiteSpace($content)) { return @() }
    $orders = $content | ConvertFrom-Json
    if ($null -eq $orders) { return @() }
    if ($orders -isnot [System.Array]) { return @($orders) }
    return $orders
}

function Write-Orders([object[]]$orders) {
    $json = ConvertTo-Json -InputObject $orders -Depth 8 -Compress
    [System.IO.File]::WriteAllText($ordersFile, $json, [System.Text.UTF8Encoding]::new($false))
}

function Send-Response([System.Net.Sockets.NetworkStream]$stream, [int]$status, [string]$contentType, [byte[]]$bytes) {
    $reason = @{
        200 = "OK"
        201 = "Created"
        400 = "Bad Request"
        404 = "Not Found"
    }[$status]
    $head = "HTTP/1.1 $status $reason`r`n" +
        "Content-Type: $contentType`r`n" +
        "Content-Length: $($bytes.Length)`r`n" +
        "Cache-Control: no-store`r`n" +
        "Connection: close`r`n`r`n"
    $headBytes = [System.Text.Encoding]::ASCII.GetBytes($head)
    $stream.Write($headBytes, 0, $headBytes.Length)
    $stream.Write($bytes, 0, $bytes.Length)
    $stream.Flush()
}

function Send-Json([System.Net.Sockets.NetworkStream]$stream, [int]$status, $payload) {
    $json = ConvertTo-Json -InputObject $payload -Depth 8 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    Send-Response $stream $status "application/json; charset=utf-8" $bytes
}

function Send-File([System.Net.Sockets.NetworkStream]$stream, [string]$relativePath) {
    $path = [System.IO.Path]::GetFullPath((Join-Path $root $relativePath))
    $rootPrefix = $root.TrimEnd("\") + "\"
    if (-not $path.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase) -or
        -not (Test-Path -LiteralPath $path -PathType Leaf)) {
        Send-Json $stream 404 @{ error = "Not found" }
        return
    }
    $bytes = [System.IO.File]::ReadAllBytes($path)
    $extension = [System.IO.Path]::GetExtension($path).ToLowerInvariant()
    $mimeTypes = @{
        ".html" = "text/html; charset=utf-8"
        ".css" = "text/css; charset=utf-8"
        ".js" = "application/javascript; charset=utf-8"
        ".jpg" = "image/jpeg"
        ".jpeg" = "image/jpeg"
        ".png" = "image/png"
        ".svg" = "image/svg+xml"
    }
    $contentType = $mimeTypes[$extension]
    if (-not $contentType) { $contentType = "application/octet-stream" }
    Send-Response $stream 200 $contentType $bytes
}

function Read-HttpRequest([System.Net.Sockets.NetworkStream]$stream) {
    $buffer = [byte[]]::new(4096)
    $bytes = [System.Collections.Generic.List[byte]]::new()
    $headerEnd = -1
    while ($headerEnd -lt 0) {
        $count = $stream.Read($buffer, 0, $buffer.Length)
        if ($count -eq 0) { throw "Client disconnected" }
        for ($index = 0; $index -lt $count; $index++) {
            $bytes.Add($buffer[$index])
        }
        $current = [System.Text.Encoding]::ASCII.GetString($bytes.ToArray())
        $headerEnd = $current.IndexOf("`r`n`r`n")
    }

    $headerBytes = $bytes.GetRange(0, $headerEnd + 4).ToArray()
    $headerText = [System.Text.Encoding]::ASCII.GetString($headerBytes)
    $headerLines = $headerText -split "`r`n"
    $requestParts = $headerLines[0].Split(" ")
    $headers = @{}
    for ($index = 1; $index -lt $headerLines.Count; $index++) {
        if ($headerLines[$index] -match "^([^:]+):\s*(.*)$") {
            $headers[$matches[1].ToLowerInvariant()] = $matches[2]
        }
    }

    $bodyLength = 0
    if ($headers.ContainsKey("content-length")) {
        $bodyLength = [int]$headers["content-length"]
    }
    $bodyStart = $headerEnd + 4
    while ($bytes.Count -lt $bodyStart + $bodyLength) {
        $count = $stream.Read($buffer, 0, $buffer.Length)
        if ($count -eq 0) { throw "Incomplete request body" }
        for ($index = 0; $index -lt $count; $index++) {
            $bytes.Add($buffer[$index])
        }
    }
    $body = [System.Text.Encoding]::UTF8.GetString($bytes.ToArray(), $bodyStart, $bodyLength)

    return @{
        method = $requestParts[0]
        path = [Uri]::UnescapeDataString($requestParts[1].Split("?")[0])
        body = $body
    }
}

try {
    $listener.Start()
    Write-Host "Сервер запущен: http://localhost:8000"
    Write-Host "Админка: http://localhost:8000/admin.html"
    Write-Host "QR-коды: http://localhost:8000/tables.html"

    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $stream = $client.GetStream()
            $request = Read-HttpRequest $stream
            $method = $request.method
            $path = $request.path
            Write-Host "Request: $method $path"

            if ($method -eq "GET" -and $path -eq "/api/orders") {
                $orders = @(Read-Orders | Sort-Object createdAt -Descending)
                Send-Json $stream 200 $orders
            }
            elseif ($method -eq "POST" -and $path -eq "/api/orders") {
                $payload = $request.body | ConvertFrom-Json
                $items = @($payload.items)
                if ([string]::IsNullOrWhiteSpace([string]$payload.table) -or
                    $items.Count -eq 0) {
                    Send-Json $stream 400 @{ error = "Table and items are required" }
                }
                else {
                    $total = 0
                    foreach ($item in $items) {
                        if ([string]::IsNullOrWhiteSpace([string]$item.name) -or
                            [int]$item.price -lt 0 -or [int]$item.qty -lt 1) {
                            throw [ArgumentException]::new("Invalid order item")
                        }
                        $total += [int]$item.price * [int]$item.qty
                    }
                    $order = [ordered]@{
                        id = [string]$payload.id
                        createdAt = [string]$payload.createdAt
                        table = [string]$payload.table
                        note = [string]$payload.note
                        items = $items
                        total = $total
                        status = "new"
                    }
                    if ([string]::IsNullOrWhiteSpace($order.id)) {
                        throw [ArgumentException]::new("Order id is required")
                    }
                    $orders = @(Read-Orders)
                    if ($orders.id -contains $order.id) {
                        Send-Json $stream 400 @{ error = "Duplicate order id" }
                    }
                    else {
                        Write-Orders (@($order) + $orders)
                        Send-Json $stream 201 @{ id = $order.id }
                    }
                }
            }
            elseif ($method -eq "PATCH" -and $path.StartsWith("/api/orders/")) {
                $orderId = [Uri]::UnescapeDataString($path.Substring("/api/orders/".Length))
                $payload = $request.body | ConvertFrom-Json
                $status = [string]$payload.status
                if ($status -notin @("new", "cooking", "ready", "done")) {
                    Send-Json $stream 400 @{ error = "Invalid status" }
                }
                else {
                    $orders = @(Read-Orders)
                    $order = $orders | Where-Object { $_.id -eq $orderId } | Select-Object -First 1
                    if ($null -eq $order) {
                        Send-Json $stream 404 @{ error = "Order not found" }
                    }
                    else {
                        $order.status = $status
                        Write-Orders $orders
                        Send-Json $stream 200 @{ id = $orderId; status = $status }
                    }
                }
            }
            elseif ($method -eq "DELETE" -and $path.StartsWith("/api/orders/")) {
                $orderId = [Uri]::UnescapeDataString($path.Substring("/api/orders/".Length))
                $orders = @(Read-Orders)
                $remaining = @($orders | Where-Object { $_.id -ne $orderId })
                if ($remaining.Count -eq $orders.Count) {
                    Send-Json $stream 404 @{ error = "Order not found" }
                }
                else {
                    Write-Orders $remaining
                    Send-Json $stream 200 @{ id = $orderId }
                }
            }
            elseif ($method -eq "GET") {
                $relativePath = $path.TrimStart("/")
                if ([string]::IsNullOrWhiteSpace($relativePath)) { $relativePath = "index.html" }
                Send-File $stream $relativePath
            }
            else {
                Send-Json $stream 404 @{ error = "Not found" }
            }
        }
        catch {
            Write-Host "Error: $($_.Exception.Message)"
            Send-Json $stream 400 @{ error = $_.Exception.Message }
        }
        finally {
            if ($null -ne $stream) { $stream.Dispose() }
            $client.Close()
        }
    }
}
finally {
    if ($listener.Server.IsBound) { $listener.Stop() }
}
