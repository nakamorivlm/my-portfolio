(function () {
  "use strict";

  const STORAGE_KEY = "obsidian_titanium_ed01_progress_v1";

  const WIDGET_SCRIPTS = {
    telemetry: [
      "// Variables used by Scriptable.",
      "// These must be at the very top of the file. Do not edit.",
      "// icon-color: deep-gray; icon-glyph: tachometer-alt;",
      "",
      "// OBSIDIAN TITANIUM // EDITION 01",
      "// Главный приборный виджет телеметрии (Средний размер 4x2) для iPhone 14 Pro Max",
      "// Проверенная версия с живым системным таймером времени (без задержки WidgetKit)",
      "",
      "const w = new ListWidget();",
      'w.backgroundColor = new Color("#121418");',
      "w.setPadding(16, 18, 16, 18);",
      'w.url = "calshow://";',
      "",
      "const now = new Date();",
      'const days = ["ВС", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];',
      "const months = [",
      '  "ЯНВАРЯ", "ФЕВРАЛЯ", "МАРТА", "АПРЕЛЯ", "МАЯ", "ИЮНЯ",',
      '  "ИЮЛЯ", "АВГУСТА", "СЕНТЯБРЯ", "ОКТЯБРЯ", "НОЯБРЯ", "ДЕКАБРЯ"',
      "];",
      'const pad = (n) => String(n).padStart(2, "0");',
      "",
      "const root = w.addStack();",
      "root.layoutHorizontally();",
      "root.centerAlignContent();",
      "",
      "// Левая колонка: хронометр и дата",
      "const left = root.addStack();",
      "left.layoutVertically();",
      "left.size = new Size(172, 118);",
      "",
      "const tagRow = left.addStack();",
      "tagRow.centerAlignContent();",
      'const dot = tagRow.addText("● ");',
      "dot.font = Font.mediumMonospacedSystemFont(9);",
      'dot.textColor = new Color("#C6A87C");',
      "",
      "const dateTxt = tagRow.addText(`${days[now.getDay()]} · ${now.getDate()} ${months[now.getMonth()]}`);",
      "dateTxt.font = Font.mediumMonospacedSystemFont(10);",
      'dateTxt.textColor = new Color("#8E939B");',
      "",
      "left.addSpacer(8);",
      "",
      "const liveTime = left.addDate(now);",
      "liveTime.applyTimeStyle();",
      "liveTime.font = Font.semiboldMonospacedSystemFont(35);",
      'liveTime.textColor = new Color("#ECEEF2");',
      "",
      "left.addSpacer(10);",
      "",
      'const subTxt = left.addText("OBSIDIAN // 14 PRO MAX");',
      "subTxt.font = Font.regularMonospacedSystemFont(9);",
      'subTxt.textColor = new Color("#6E7480");',
      "",
      "root.addSpacer(14);",
      "",
      "// Правая колонка: заряд АКБ, цикл суток и следующая встреча из Календаря",
      "const right = root.addStack();",
      "right.layoutVertically();",
      "",
      "const batPct = Math.round(Device.batteryLevel() * 100);",
      "const batLbl = right.addText(`ЗАРЯД АКБ   ${batPct}%`);",
      "batLbl.font = Font.mediumMonospacedSystemFont(10);",
      'batLbl.textColor = new Color("#D4D7DC");',
      "right.addSpacer(5);",
      "",
      "const dayProgress = Math.round(((now.getHours() * 60 + now.getMinutes()) / 1440) * 100);",
      "const cycLbl = right.addText(`ЦИКЛ СУТОК  ${dayProgress}%`);",
      "cycLbl.font = Font.mediumMonospacedSystemFont(10);",
      'cycLbl.textColor = new Color("#C6A87C");',
      "right.addSpacer(14);",
      "",
      "let upcoming = null;",
      "try {",
      "  const events = await CalendarEvent.today([]);",
      "  upcoming = events.find((e) => e.endDate > now && !e.isAllDay);",
      "} catch (err) {",
      "  // Если доступ к Календарю ещё не выдан, выводим нейтральный статус",
      "}",
      "",
      "const nextHdr = right.addText(",
      "  upcoming",
      "    ? `ДАЛЕЕ · ${pad(upcoming.startDate.getHours())}:${pad(upcoming.startDate.getMinutes())}`",
      '    : "КАЛЕНДАРЬ"',
      ");",
      "nextHdr.font = Font.semiboldMonospacedSystemFont(9);",
      'nextHdr.textColor = new Color("#C6A87C");',
      "right.addSpacer(3);",
      "",
      'const nextTitle = right.addText(upcoming ? upcoming.title : "Свободный горизонт");',
      "nextTitle.font = Font.mediumSystemFont(12);",
      'nextTitle.textColor = new Color("#D4D7DC");',
      "nextTitle.lineLimit = 1;",
      "",
      "if (config.runsInWidget) {",
      "  Script.setWidget(w);",
      "} else {",
      "  await w.presentMedium();",
      "}",
      "Script.complete();"
    ].join("\n"),

    compact: [
      "// Variables used by Scriptable.",
      "// These must be at the very top of the file. Do not edit.",
      "// icon-color: deep-gray; icon-glyph: clock;",
      "",
      "// OBSIDIAN TITANIUM // EDITION 01",
      "// Компактный квадратный модуль хронометрии и АКБ (Малый размер 2x2)",
      "",
      "const w = new ListWidget();",
      'w.backgroundColor = new Color("#121418");',
      "w.setPadding(14, 15, 14, 15);",
      "",
      "const now = new Date();",
      'const days = ["ВС", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];',
      "",
      "const top = w.addStack();",
      "top.centerAlignContent();",
      'const dot = top.addText("● ");',
      "dot.font = Font.mediumMonospacedSystemFont(8);",
      'dot.textColor = new Color("#C6A87C");',
      "const dTxt = top.addText(`${days[now.getDay()]} · ${now.getDate()}`);",
      "dTxt.font = Font.semiboldMonospacedSystemFont(10);",
      'dTxt.textColor = new Color("#8E939B");',
      "",
      "w.addSpacer();",
      "",
      "const liveTime = w.addDate(now);",
      "liveTime.applyTimeStyle();",
      "liveTime.font = Font.semiboldMonospacedSystemFont(28);",
      'liveTime.textColor = new Color("#ECEEF2");',
      "",
      "w.addSpacer();",
      "",
      "const batPct = Math.round(Device.batteryLevel() * 100);",
      "const bot = w.addText(`АКБ ${batPct}%`);",
      "bot.font = Font.mediumMonospacedSystemFont(10);",
      'bot.textColor = new Color("#C6A87C");',
      "",
      "if (config.runsInWidget) {",
      "  Script.setWidget(w);",
      "} else {",
      "  await w.presentSmall();",
      "}",
      "Script.complete();"
    ].join("\n")
  };

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { steps: {}, checks: {} };
      const parsed = JSON.parse(raw);
      return {
        steps: parsed && typeof parsed.steps === "object" && parsed.steps ? parsed.steps : {},
        checks: parsed && typeof parsed.checks === "object" && parsed.checks ? parsed.checks : {}
      };
    } catch (_e) {
      return { steps: {}, checks: {} };
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_e) {
      // Игнорируем ошибку записи в строгом приватном режиме Safari
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("copy-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // iOS Safari fallback ниже
      }
    }
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "readonly");
      area.style.position = "fixed";
      area.style.top = "0";
      area.style.left = "0";
      area.style.opacity = "0";
      area.style.pointerEvents = "none";
      document.body.appendChild(area);
      area.focus();
      area.select();
      area.setSelectionRange(0, area.value.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (_err2) {
      return false;
    }
  }

  function flashButton(btn, temporaryLabel) {
    if (!btn) return;
    const labelTarget = btn.querySelector("[data-copy-label]") || btn;
    const original = labelTarget.getAttribute("data-orig-label") || labelTarget.textContent;
    labelTarget.setAttribute("data-orig-label", original);
    labelTarget.textContent = temporaryLabel;
    btn.classList.add("is-copied");
    window.setTimeout(function () {
      labelTarget.textContent = original;
      btn.classList.remove("is-copied");
    }, 2100);
  }

  function initWidgetCodeBlocks() {
    const preTelemetry = document.getElementById("code-telemetry");
    const preCompact = document.getElementById("code-compact");
    if (preTelemetry) preTelemetry.textContent = WIDGET_SCRIPTS.telemetry;
    if (preCompact) preCompact.textContent = WIDGET_SCRIPTS.compact;

    document.querySelectorAll("[data-copy-widget]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const key = btn.getAttribute("data-copy-widget");
        const code = WIDGET_SCRIPTS[key];
        if (!code) return;
        const ok = await copyText(code);
        if (ok) {
          flashButton(btn, "Скопировано! Вставьте в Scriptable");
          showToast("Код скопирован — откройте Scriptable и нажмите «Вставить»");
        } else {
          showToast("Не удалось скопировать автоматически — скачайте .js файл");
        }
      });
    });
  }

  function initHexCopy() {
    document.querySelectorAll("[data-copy-hex]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const hex = btn.getAttribute("data-copy-hex");
        if (!hex) return;
        const ok = await copyText(hex);
        if (ok) {
          flashButton(btn, "Скопировано: " + hex);
          showToast("Скопировано в буфер: " + hex + " (без # для палитры iOS)");
        }
      });
    });
  }

  function initLiveTelemetryClock() {
    const timeEl = document.getElementById("live-widget-time");
    const dateEl = document.getElementById("live-widget-date");
    const cycleEl = document.getElementById("live-widget-cycle");
    const days = ["ВС", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];
    const months = [
      "ЯНВАРЯ", "ФЕВРАЛЯ", "МАРТА", "АПРЕЛЯ", "МАЯ", "ИЮНЯ",
      "ИЮЛЯ", "АВГУСТА", "СЕНТЯБРЯ", "ОКТЯБРЯ", "НОЯБРЯ", "ДЕКАБРЯ"
    ];

    function tick() {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      if (timeEl) timeEl.textContent = hh + ":" + mm;
      if (dateEl) dateEl.textContent = days[now.getDay()] + " · " + now.getDate() + " " + months[now.getMonth()];
      if (cycleEl) {
        const pct = Math.round(((now.getHours() * 60 + now.getMinutes()) / 1440) * 100);
        cycleEl.textContent = pct + "%";
      }
    }

    tick();
    window.setInterval(tick, 15000);
  }

  function initIconFilter() {
    const buttons = document.querySelectorAll("[data-icon-filter]");
    const cards = document.querySelectorAll("[data-icon-group]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-icon-filter");
        buttons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        cards.forEach(function (card) {
          const group = card.getAttribute("data-icon-group");
          const visible = filter === "all" || group === filter;
          card.hidden = !visible;
        });
      });
    });
  }

  function initProgressAndChecklists() {
    const state = loadState();
    const stepCards = document.querySelectorAll("[data-step-id]");
    const checkRows = document.querySelectorAll("[data-check-id]");

    const topFill = document.getElementById("top-progress-fill");
    const topPill = document.getElementById("top-progress-pill");
    const guideFill = document.getElementById("guide-progress-fill");
    const guideCount = document.getElementById("guide-progress-count");
    const guidePct = document.getElementById("guide-progress-pct");
    const checkCounter = document.getElementById("checklist-counter");

    function renderProgress() {
      const totalSteps = stepCards.length || 10;
      let doneSteps = 0;

      stepCards.forEach(function (card) {
        const id = card.getAttribute("data-step-id");
        const isDone = Boolean(state.steps[id]);
        if (isDone) doneSteps += 1;
        card.classList.toggle("is-done", isDone);
        const btn = card.querySelector("[data-step-toggle]");
        const glyph = card.querySelector(".check-box-glyph");
        const label = card.querySelector("[data-step-btn-text]");
        if (btn) btn.setAttribute("aria-pressed", isDone ? "true" : "false");
        if (glyph) glyph.textContent = isDone ? "✓" : "";
        if (label) label.textContent = isDone ? "Выполнено" : "Отметить шаг";
      });

      let doneChecks = 0;
      checkRows.forEach(function (row) {
        const cid = row.getAttribute("data-check-id");
        const checked = Boolean(state.checks[cid]);
        if (checked) doneChecks += 1;
        row.classList.toggle("is-checked", checked);
        row.setAttribute("aria-pressed", checked ? "true" : "false");
        const glyph = row.querySelector(".check-box-glyph");
        if (glyph) glyph.textContent = checked ? "✓" : "";
      });

      const pctSteps = Math.round((doneSteps / totalSteps) * 100);
      const totalCombined = totalSteps + (checkRows.length || 0);
      const doneCombined = doneSteps + doneChecks;
      const pctCombined = totalCombined > 0 ? Math.round((doneCombined / totalCombined) * 100) : pctSteps;

      if (topFill) topFill.style.width = pctCombined + "%";
      if (guideFill) guideFill.style.width = pctSteps + "%";
      if (topPill) topPill.textContent = doneSteps + " / " + totalSteps + " ШАГОВ · " + pctSteps + "%";
      if (guideCount) guideCount.textContent = "Выполнено " + doneSteps + " из " + totalSteps + " шагов";
      if (guidePct) guidePct.textContent = pctSteps + "%";

      if (checkCounter) {
        checkCounter.textContent = doneChecks + " / " + checkRows.length + " проверено";
      }
    }

    stepCards.forEach(function (card) {
      const id = card.getAttribute("data-step-id");
      const btn = card.querySelector("[data-step-toggle]");
      if (!btn || !id) return;
      btn.addEventListener("click", function () {
        state.steps[id] = !state.steps[id];
        saveState(state);
        renderProgress();
        if (state.steps[id]) {
          showToast("ШАГ " + id.replace("step-", "") + " отмечен выполненным");
        }
      });
    });

    checkRows.forEach(function (row) {
      const cid = row.getAttribute("data-check-id");
      if (!cid) return;
      row.addEventListener("click", function () {
        state.checks[cid] = !state.checks[cid];
        saveState(state);
        renderProgress();
      });
    });

    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.steps = {};
        state.checks = {};
        saveState(state);
        renderProgress();
        showToast("Все отметки выполнения сброшены");
      });
    }

    renderProgress();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initWidgetCodeBlocks();
    initHexCopy();
    initLiveTelemetryClock();
    initIconFilter();
    initProgressAndChecklists();
  });
})();
