const ordersEl = document.getElementById("orders");
const emptyEl = document.getElementById("empty");
const ORDERS_KEY = "ts-orders";
const isStaticHost = window.location.protocol === "file:" || window.location.hostname.endsWith("github.io");

const statusLabels = {
  new: "Новый",
  cooking: "Готовится",
  ready: "Готов",
  done: "Выдан"
};

function money(value) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + "\u00a0₸";
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function readOrders() {
  if (isStaticHost) {
    const saved = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  }
  const response = await fetch("/api/orders", { cache: "no-store" });
  if (!response.ok) throw new Error("Не удалось загрузить заказы");
  return response.json();
}

async function updateStatus(orderId, status) {
  if (isStaticHost) {
    const orders = await readOrders();
    const order = orders.find((entry) => entry.id === orderId);
    if (!order) throw new Error("Заказ не найден");
    order.status = status;
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    await render();
    return;
  }
  const response = await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  if (!response.ok) throw new Error("Не удалось изменить статус");
  await render();
}

function formatTime(value) {
  return new Intl.DateTimeFormat("ru-KZ", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function actionsFor(status) {
  if (status === "new") return `<button class="primary" data-status="cooking">Начать готовить</button>`;
  if (status === "cooking") return `<button class="primary" data-status="ready">Заказ готов</button>`;
  if (status === "ready") return `<button class="primary" data-status="done">Выдать заказ</button>`;
  return "";
}

async function render() {
  const orders = await readOrders();
  const active = orders.filter((order) => order.status !== "done");
  const counts = {
    new: active.filter((order) => order.status === "new").length,
    cooking: active.filter((order) => order.status === "cooking").length,
    ready: active.filter((order) => order.status === "ready").length
  };

  document.getElementById("new-count").textContent = counts.new;
  document.getElementById("cooking-count").textContent = counts.cooking;
  document.getElementById("ready-count").textContent = counts.ready;
  emptyEl.hidden = active.length !== 0;

  ordersEl.innerHTML = active.map((order) => `
    <article class="order-card" data-status="${esc(order.status)}" data-order-id="${esc(order.id)}">
      <div class="order-head">
        <div>
          <p class="order-id">${esc(order.id)} · ${esc(statusLabels[order.status] || order.status)}</p>
          <p class="order-time">${esc(formatTime(order.createdAt))}</p>
        </div>
        <span class="table">Стол ${esc(order.table)}</span>
      </div>
      <ul class="order-items">
        ${order.items.map((item) => `<li><span>${item.qty} × ${esc(item.name)}</span><strong>${money(item.price * item.qty)}</strong></li>`).join("")}
      </ul>
      ${order.note ? `<p class="order-note">Комментарий: ${esc(order.note)}</p>` : ""}
      <div class="order-total"><span>Итого</span><strong>${money(order.total)}</strong></div>
      <div class="order-actions">${actionsFor(order.status)}</div>
    </article>
  `).join("");
}

ordersEl.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-status]");
  if (!button) return;
  const card = button.closest("[data-order-id]");
  await updateStatus(card.dataset.orderId, button.dataset.status);
});

document.getElementById("clear-done").addEventListener("click", async () => {
  const orders = await readOrders();
  if (isStaticHost) {
    localStorage.setItem(
      ORDERS_KEY,
      JSON.stringify(orders.filter((order) => order.status !== "done"))
    );
    await render();
    return;
  }
  await Promise.all(
    orders
      .filter((order) => order.status === "done")
      .map(async (order) => {
        const response = await fetch(`/api/orders/${encodeURIComponent(order.id)}`, {
          method: "DELETE"
        });
        if (!response.ok) throw new Error("Не удалось удалить заказ");
      })
  );
  await render();
});

render();
setInterval(render, 3000);
