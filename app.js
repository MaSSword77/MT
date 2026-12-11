/* ==========================================================================
   MT SALON — Interactive Engine
   ========================================================================== */

(function () {
  "use strict";

  const cfg = typeof MT_SALON_CONFIG !== "undefined" ? MT_SALON_CONFIG : window.MT_SALON_CONFIG;
  if (!cfg) return;

  const STORAGE_KEY_ORDERS = "mtsalon_orders_v1";
  const STORAGE_KEY_MENU = "mtsalon_menu_v1";
  const API_URL = "./api.php";

  let servicesData = [];
  let activeCategory = "all";
  let selectedServices = [];

  const $ = (id) => document.getElementById(id);
  const fmtNum = (n) => Math.round(Number(n) || 0).toLocaleString("ru-RU");
  const fmtPriceHtml = (n, isFrom) =>
    n && Number(n) > 0
      ? `${isFrom ? `<span class="price-prefix">от</span>` : ""}<span class="price-amount">${fmtNum(n)}</span><span class="price-curr">₽</span>`
      : `<span class="price-request">По запросу</span>`;

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function loadLocalServices() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_MENU);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return cfg.menu.map((m) => ({ ...m }));
  }

  async function initServices() {
    servicesData = loadLocalServices();
    renderAll();
    try {
      const res = await fetch(`${API_URL}?action=get_menu`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.items) && data.items.length) {
          servicesData = data.items;
          localStorage.setItem(STORAGE_KEY_MENU, JSON.stringify(servicesData));
          renderAll();
        }
      }
    } catch (_) {}
  }

  function renderAll() {
    renderDirections();
    renderCategories();
    renderServices();
    renderBookingDrawer();
  }

  function renderDirections() {
    const wrap = $("directionsStack");
    if (!wrap) return;
    wrap.innerHTML = cfg.directions
      .map(
        (d) => `
      <article class="stack-card">
        <div class="stack-card-content">
          <div>
            <div class="stack-card-index">${d.eyebrow || ""}</div>
            <h3 class="stack-card-title">${d.title}</h3>
            ${d.desc ? `<p class="stack-card-text">${d.desc}</p>` : ""}
          </div>
          <div class="stack-card-foot">
            <span class="stack-card-price tabular">${d.priceFrom}</span>
            <a href="#services" class="text-link">Смотреть прайс ↗</a>
          </div>
        </div>
        <div class="stack-card-media">
          <img src="${d.image}" alt="${d.title}" />
        </div>
      </article>`
      )
      .join("");
  }

  function renderCategories() {
    const tabs = $("categoryTabs");
    if (!tabs) return;
    tabs.innerHTML = cfg.categories
      .map(
        (c) => `
      <button type="button" class="filter-pill ${c.id === activeCategory ? "is-active" : ""}" data-cat="${c.id}" role="tab" aria-selected="${c.id === activeCategory}">
        ${c.label}
      </button>`
      )
      .join("");
  }

  function renderServices() {
    const list = $("servicesList");
    if (!list) return;
    const items = servicesData.filter((item) => {
      if (item.available === false) return false;
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      return true;
    });

    if (!items.length) {
      list.innerHTML = `<p style="padding:24px 0; color:var(--ink-muted);">В этой категории сейчас нет активных услуг.</p>`;
      return;
    }

    list.innerHTML = items
      .map((item) => {
        const inList = selectedServices.some((s) => s.id === item.id);
        const catObj = cfg.categories.find((c) => c.id === item.category);
        return `
        <article class="price-row">
          <img src="${item.image || "./assets/images/interior.jpg"}" alt="${item.name}" class="price-thumb" />
          <div class="price-info">
            <h3>${item.name}</h3>
            ${catObj ? `<div class="price-meta"><span>${catObj.label}</span></div>` : ""}
          </div>
          <div class="price-val tabular">${fmtPriceHtml(item.price, item.priceFrom)}</div>
          <button type="button" class="row-add-btn ${inList ? "is-added" : ""}" data-add-svc="${item.id}">
            ${inList ? "Выбрано ✓" : "Выбрать"}
          </button>
        </article>`;
      })
      .join("");
  }

  function renderBookingDrawer() {
    const badge = $("bookingCountBadge");
    if (badge) {
      badge.textContent = selectedServices.length;
      badge.hidden = selectedServices.length === 0;
    }

    const total = selectedServices.reduce((s, i) => s + (Number(i.price) || 0), 0);
    const totalEl = $("bookTotalVal");
    if (totalEl) totalEl.textContent = total ? `${fmtNum(total)} ₽` : "По запросу";

    if (selectedServices.length === 0) {
      $("selectedServicesList").innerHTML = `<div class="cart-empty">Услуги не выбраны — выберите их в прайсе или просто оставьте заявку на консультацию.</div>`;
    } else {
      $("selectedServicesList").innerHTML = selectedServices
        .map(
          (item) => `
          <div class="cart-item">
            <div>
              <strong>${item.name}</strong>
              <small class="tabular">${item.price ? `${item.priceFrom ? "от " : ""}${fmtNum(item.price)} ₽` : "Цена по запросу"}</small>
            </div>
            <button type="button" class="remove-chip" data-remove-svc="${item.id}" aria-label="Убрать">×</button>
          </div>`
        )
        .join("");
    }
  }

  function openBooking() {
    $("bookingOverlay").hidden = false;
    $("bookingDrawer").hidden = false;
    document.body.style.overflow = "hidden";
    renderBookingDrawer();
  }

  function closeBooking() {
    $("bookingOverlay").hidden = true;
    $("bookingDrawer").hidden = true;
    document.body.style.overflow = "";
  }

  function toggleService(item) {
    const idx = selectedServices.findIndex((s) => s.id === item.id);
    if (idx !== -1) {
      selectedServices.splice(idx, 1);
      showToast(`Убрано из заявки: ${item.name}`);
    } else {
      selectedServices.push({ id: item.id, name: item.name, price: item.price || 0, priceFrom: !!item.priceFrom, qty: 1 });
      showToast(`Выбрано: ${item.name}`);
    }
    renderServices();
    renderBookingDrawer();
  }

  async function saveOrder(order) {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY_ORDERS) || "[]");
      existing.unshift(order);
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(existing.slice(0, 200)));
    } catch (_) {}

    try {
      await fetch(`${API_URL}?action=create_order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
      });
    } catch (_) {}

    const bot = cfg.owner && cfg.owner.telegramBot;
    if (bot && bot.token && bot.chatId) {
      const itemsText = order.items.map((i) => `• ${i.name}${i.price ? ` (${i.price} ₽)` : ""}`).join("\n");
      const text = [
        `✨ Новая заявка #${order.id} — САЛОН КРАСОТЫ «МТ»`,
        `👤 ${order.customer.name}`,
        `📞 ${order.customer.phone}`,
        order.customer.time ? `🕒 Время: ${order.customer.time}` : "",
        order.customer.comment ? `💬 Комментарий: ${order.customer.comment}` : "",
        `\nВыбрано:\n${itemsText}`,
        order.total ? `\nОриентировочно: ${fmtNum(order.total)} ₽` : ""
      ]
        .filter(Boolean)
        .join("\n");

      fetch(`https://api.telegram.org/bot${bot.token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: bot.chatId, text })
      }).catch(() => {});
    }
  }

  async function handleBookingSubmit(e) {
    e.preventDefault();
    const name = $("bookName").value.trim();
    const phone = $("bookPhone").value.trim();
    const time = $("bookTime").value.trim();
    const comment = $("bookComment").value.trim();
    const consent = $("bookConsent").checked;
    const errEl = $("bookError");

    if (!name) {
      errEl.textContent = "Укажите ваше имя.";
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      errEl.textContent = "Укажите корректный номер телефона.";
      return;
    }
    if (!consent) {
      errEl.textContent = "Подтвердите согласие на обработку персональных данных.";
      return;
    }

    errEl.textContent = "";
    const total = selectedServices.reduce((s, i) => s + (Number(i.price) || 0), 0);
    const orderId = String(Math.floor(1000 + Math.random() * 9000));
    const order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: "new",
      mode: "booking",
      customer: { name, phone, time, comment },
      items: selectedServices.length
        ? selectedServices.map((s) => ({ id: s.id, name: s.name, price: s.price || 0, qty: 1 }))
        : [{ id: "consult", name: "Консультация / запись в салон красоты «МТ»", price: 0, qty: 1 }],
      total
    };

    await saveOrder(order);

    const summaryLines = [
      `Заявка #${order.id}`,
      `Клиент: ${name}, ${phone}`,
      time ? `Желаемое время: ${time}` : "",
      comment ? `Комментарий: ${comment}` : "",
      "Услуги:",
      ...order.items.map((i) => `  — ${i.name}${i.price ? ` (${fmtNum(i.price)} ₽)` : ""}`),
      total ? `Ориентировочно: ${fmtNum(total)} ₽` : ""
    ].filter(Boolean);

    $("bookingForm").hidden = true;
    $("selectedServicesList").hidden = true;
    $("orderReceipt").hidden = false;
    $("receiptTitle").textContent = `Заявка #${order.id} принята`;
    $("receiptSubtitle").textContent = "Администратор салона «МТ» свяжется с вами для подтверждения свободного окна.";
    $("receiptSummary").textContent = summaryLines.join("\n");

    selectedServices = [];
    renderServices();
    renderBookingDrawer();
  }

  function openLegal(type) {
    const title = type === "privacy" ? "Политика конфиденциальности" : "Публичная оферта";
    const body =
      type === "privacy"
        ? `<p>Салон красоты <strong>«МТ»</strong> (г. Владимир, ул. Новгородская, д. 1, 1 этаж, ЖК «Веризино Лайф») обрабатывает переданные через форму записи персональные данные (имя, телефон) исключительно для подтверждения записи и обратной связи.</p><p>Данные не передаются третьим лицам и могут быть удалены по запросу по телефону +7 (905) 147-44-50.</p>`
        : `<p>Указанные на сайте цены носят информационный характер. Итоговая стоимость сложного окрашивания AirTouch и уходовых процедур зависит от длины и густоты волос и согласовывается с мастером до начала работы.</p><p>Адрес: г. Владимир, ул. Новгородская, д. 1 (ЖК «Веризино Лайф»). Пн–Пт 09:00 – 20:00, Сб–Вс 10:00 – 20:00.</p>`;

    $("legalModalTitle").textContent = title;
    $("legalModalBody").innerHTML = body;
    $("legalOverlay").hidden = false;
  }

  function closeLegal() {
    $("legalOverlay").hidden = true;
  }

  function bindEvents() {
    const header = document.querySelector(".site-header");
    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 36);
      },
      { passive: true }
    );

    ["openBookingBtn", "heroBookBtn", "contactsBookBtn", "footerBookBtn"].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener("click", openBooking);
    });

    const airtouchBtn = $("airtouchBookBtn");
    if (airtouchBtn) {
      airtouchBtn.addEventListener("click", () => {
        const atItem = servicesData.find((x) => x.id === "airtouch-mid");
        if (atItem && !selectedServices.some((s) => s.id === atItem.id)) {
          selectedServices.push({ id: atItem.id, name: atItem.name, price: atItem.price || 0, priceFrom: true, qty: 1 });
        }
        renderServices();
        openBooking();
      });
    }

    $("closeBookingBtn").addEventListener("click", closeBooking);
    $("bookingOverlay").addEventListener("click", closeBooking);

    $("receiptNewBtn").addEventListener("click", () => {
      $("orderReceipt").hidden = true;
      $("bookingForm").hidden = false;
      $("selectedServicesList").hidden = false;
      $("bookingForm").reset();
      renderBookingDrawer();
    });

    $("bookingForm").addEventListener("submit", handleBookingSubmit);

    const openMobile = () => {
      $("mobileNav").hidden = false;
      $("mobileMenuBtn").setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    const closeMobile = () => {
      $("mobileNav").hidden = true;
      $("mobileMenuBtn").setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    $("mobileMenuBtn").addEventListener("click", openMobile);
    $("mobileMenuClose").addEventListener("click", closeMobile);
    $("mobileNav").addEventListener("click", (e) => {
      if (e.target.tagName === "A") closeMobile();
    });

    $("categoryTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      renderCategories();
      renderServices();
    });

    $("servicesList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-svc]");
      if (!btn) return;
      const item = servicesData.find((x) => x.id === btn.dataset.addSvc);
      if (item) toggleService(item);
    });

    $("selectedServicesList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-remove-svc]");
      if (!btn) return;
      selectedServices = selectedServices.filter((s) => s.id !== btn.dataset.removeSvc);
      renderServices();
      renderBookingDrawer();
    });

    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-copy-phone]");
      if (!link) return;
      const num = link.getAttribute("data-copy-phone");
      if (navigator.clipboard && window.innerWidth > 768) {
        navigator.clipboard.writeText(num).then(() => showToast(`Номер скопирован: ${num}`)).catch(() => {});
      }
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-legal]");
      if (!btn) return;
      openLegal(btn.dataset.legal);
    });
    $("closeLegalBtn").addEventListener("click", closeLegal);
    $("legalOverlay").addEventListener("click", (e) => {
      if (e.target === $("legalOverlay")) closeLegal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeBooking();
        closeLegal();
        closeMobile();
      }
    });
  }

  bindEvents();
  initServices();
})();
