@echo off
net session >nul 2>&1
if %errorLevel% neq 0 (
  powershell -NoProfile -Command "Start-Process -FilePath '%ComSpec%' -Verb RunAs -ArgumentList '/c \"\"%~f0\"\"'"
  exit /b
)

netsh advfirewall firewall add rule name="Тянь-Шань" dir=in action=allow protocol=TCP localport=8000 profile=private >nul 2>&1
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
