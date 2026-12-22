(() => {
  const STORAGE_KEY = "kanso_habits_beta_v1";

  const PALETTE = [
    "#34D399", "#38BDF8", "#FBBF24", "#FB7185", "#A78BFA",
    "#F97316", "#2DD4BF", "#60A5FA", "#E879F9", "#E5E7EB"
  ];

  const ICONS = {
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>',
    ban: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M5.64 5.64l12.72 12.72"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>'
  };

  // Date helpers (local timezone safe)
  const pad = (n) => String(n).padStart(2, "0");
  const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fromKey = (k) => {
    const [y, m, d] = k.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const addDays = (d, n) => {
    const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    copy.setDate(copy.getDate() + n);
    return copy;
  };
  const today = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  };
  const todayKey = () => toKey(today());

  const formatLongDate = (d) =>
    d.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  // Seed initial demo data so the beta opens populated and ready to test
  function buildInitialState() {
    const t = today();
    const mkLogs = (pattern) => {
      const logs = {};
      for (let i = 45; i >= 1; i--) {
        const k = toKey(addDays(t, -i));
        const val = pattern(i);
        if (val) logs[k] = val;
      }
      return logs;
    };

    return {
      theme: "dark",
      habits: [
        {
          id: "h1",
          name: "Bocetar 20 minutos",
          type: "good",
          category: "Diseño",
          goal: 6,
          desc: "Soltar la mano en papel o Wacom antes de arrancar el día.",
          color: "#34D399",
          icon: "pen",
          logs: mkLogs((i) => (i % 5 !== 0 ? "done" : null)),
          notes: { [toKey(addDays(t, -2))]: "Salieron 3 estudios de composición rápidos." }
        },
        {
          id: "h2",
          name: "Tomar 2L de agua",
          type: "good",
          category: "Salud",
          goal: 7,
          desc: "Tener la botella cargada en el escritorio.",
          color: "#38BDF8",
          icon: "drop",
          logs: mkLogs((i) => (i % 4 !== 0 ? "done" : null)),
          notes: {}
        },
        {
          id: "h3",
          name: "Sin scrollear de madrugada",
          type: "bad",
          category: "Rutina",
          goal: 7,
          desc: "Dejar el celular lejos de la cama después de las 00:30.",
          color: "#A78BFA",
          icon: "moon",
          logs: mkLogs((i) => (i === 6 || i === 19 ? "slip" : "done")),
          notes: { [toKey(addDays(t, -6))]: "Disparador: me quedé pasado de rosca revisando redes." }
        },
        {
          id: "h4",
          name: "Cero gaseosa",
          type: "bad",
          category: "Salud",
          goal: 7,
          desc: "Cambiarla por agua fría o soda con limón.",
          color: "#FBBF24",
          icon: "ban",
          logs: mkLogs((i) => (i === 11 ? "slip" : "done")),
          notes: {}
        }
      ],
      dayNotes: {
        [toKey(addDays(t, -1))]: "Buen ritmo general, cerré la semana con foco."
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const init = buildInitialState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(init));
        return init;
      }
      const parsed = JSON.parse(raw);
      if (!parsed.habits) parsed.habits = [];
      if (!parsed.dayNotes) parsed.dayNotes = {};
      return parsed;
    } catch {
      return buildInitialState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  let state = loadState();
  let activeView = "grid";
  let activeFilter = "all";
  let almanacDate = new Date(today().getFullYear(), today().getMonth(), 1);
  let selectedAlmanacDay = todayKey();

  let detailHabitId = null;
  let detailCalDate = new Date(today().getFullYear(), today().getMonth(), 1);
  let detailSelectedDay = todayKey();

  // Form state
  let formType = "good";
  let formColor = PALETTE[0];
  let formIcon = "pen";

  // Streak & stats calculations
  function calcStats(habit) {
    const t = today();
    let current = 0;
    let cursor = new Date(t);
    // If today isn't logged yet, allow streak up to yesterday
    if (habit.logs[toKey(cursor)] !== "done") {
      cursor = addDays(cursor, -1);
    }
    while (habit.logs[toKey(cursor)] === "done") {
      current++;
      cursor = addDays(cursor, -1);
    }

    // Best streak & total
    const doneKeys = Object.keys(habit.logs)
      .filter((k) => habit.logs[k] === "done")
      .sort();
    let best = 0;
    let run = 0;
    let prev = null;
    for (const k of doneKeys) {
      const d = fromKey(k);
      if (prev && Math.round((d - prev) / 86400000) === 1) {
        run++;
      } else {
        run = 1;
      }
      if (run > best) best = run;
      prev = d;
    }

    // Last 30 days consistency
    let last30Done = 0;
    let last30Slip = 0;
    for (let i = 0; i < 30; i++) {
      const st = habit.logs[toKey(addDays(t, -i))];
      if (st === "done") last30Done++;
      if (st === "slip") last30Slip++;
    }
    const rate30 = Math.round((last30Done / 30) * 100);

    return { current, best, total: doneKeys.length, rate30, last30Slip };
  }

  // Toggle status for a habit on a date
  // Good habit: empty -> done -> empty
  // Bad habit: empty -> done (día limpio) -> slip (recaída) -> empty
  function cycleHabitDay(habit, key) {
    const cur = habit.logs[key] || null;
    if (habit.type === "good") {
      if (cur === "done") delete habit.logs[key];
      else habit.logs[key] = "done";
    } else {
      if (!cur) habit.logs[key] = "done";
      else if (cur === "done") habit.logs[key] = "slip";
      else delete habit.logs[key];
    }
    saveState();
  }

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme || "dark");
  }

  // Render Grid View (HabitKit-inspired)
  function renderGrid() {
    const container = document.getElementById("habitsContainer");
    const emptyState = document.getElementById("emptyState");
    const tKey = todayKey();
    const tDate = today();

    const filtered = state.habits.filter((h) => activeFilter === "all" || h.type === activeFilter);

    // Summary count
    const doneToday = state.habits.filter((h) => h.logs[tKey] === "done").length;
    document.getElementById("todaySummaryText").textContent =
      `Hoy: ${doneToday} / ${state.habits.length} registrados`;

    container.innerHTML = "";
    if (filtered.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }
    emptyState.classList.add("hidden");

    // Build 22 weeks (154 days) ending at current week's Sunday
    const dow = (tDate.getDay() + 6) % 7; // Mon=0..Sun=6
    const endOfWeek = addDays(tDate, 6 - dow);
    const totalDays = 22 * 7;
    const startDay = addDays(endOfWeek, -(totalDays - 1));

    for (const habit of filtered) {
      const stats = calcStats(habit);
      const todayStatus = habit.logs[tKey] || null;

      const card = document.createElement("article");
      card.className = "habit-card";
      card.addEventListener("click", (e) => {
        if (e.target.closest(".check-btn") || e.target.closest(".tile")) return;
        openDetailModal(habit.id);
      });

      const streakLabel = habit.type === "bad"
        ? `${stats.current} d limpios`
        : `${stats.current} d racha`;

      const checkIcon = todayStatus === "slip"
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M20 6L9 17l-5-5"/></svg>';

      card.innerHTML = `
        <div class="habit-card-top">
          <div class="habit-meta">
            <div class="habit-icon-box" style="color:${habit.color}; border-color:${habit.color}33; background:${habit.color}14;">
              ${ICONS[habit.icon] || ICONS.grid}
            </div>
            <div class="habit-text">
              <div class="habit-name">${escapeHtml(habit.name)}</div>
              <div class="habit-sub">
                <span class="type-tag ${habit.type}">${habit.type === "bad" ? "Dejar" : "Construir"}</span>
                <span class="streak-chip">${streakLabel}</span>
              </div>
            </div>
          </div>
          <button class="check-btn ${todayStatus === "done" ? "done" : todayStatus === "slip" ? "slip" : ""}"
            style="${todayStatus === "done" ? `background:${habit.color};` : ""}"
            title="${habit.type === "bad" ? "Tocar: Día limpio → Recaída → Sin marcar" : "Marcar hoy"}">
            ${checkIcon}
          </button>
        </div>
        <div class="tile-grid-wrap"><div class="tile-grid"></div></div>
        <div class="card-footer">
          <span>${habit.category} · ${stats.rate30}% últimos 30d</span>
          <span>Mejor: ${stats.best}d</span>
        </div>
      `;

      // Bind today's check button
      const btn = card.querySelector(".check-btn");
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        cycleHabitDay(habit, tKey);
        const st = habit.logs[tKey];
        if (st === "done") showToast(habit.type === "bad" ? "Día limpio registrado" : "Hábito cumplido");
        else if (st === "slip") showToast("Recaída registrada — podés sumar una nota");
        renderAll();
      });

      // Populate tile heatmap
      const gridEl = card.querySelector(".tile-grid");
      for (let i = 0; i < totalDays; i++) {
        const d = addDays(startDay, i);
        const k = toKey(d);
        const tile = document.createElement("div");
        tile.className = "tile";
        if (k === tKey) tile.classList.add("today");
        if (d > tDate) tile.classList.add("future");

        const st = habit.logs[k];
        if (st === "done") {
          tile.style.background = habit.color;
        } else if (st === "slip") {
          tile.classList.add("slip");
        }

        const noteTxt = habit.notes && habit.notes[k] ? ` · Nota: ${habit.notes[k]}` : "";
        const stTxt = st === "done" ? (habit.type === "bad" ? "Día limpio" : "Cumplido") : st === "slip" ? "Recaída" : "Sin marcar";
        tile.title = `${d.toLocaleDateString("es-AR", { day: "2-digit", month: "short" })} — ${stTxt}${noteTxt}`;

        tile.addEventListener("click", (e) => {
          e.stopPropagation();
          if (d > tDate) return;
          cycleHabitDay(habit, k);
          renderAll();
        });

        gridEl.appendChild(tile);
      }

      // Scroll heatmap to right edge (today)
      const wrap = card.querySelector(".tile-grid-wrap");
      requestAnimationFrame(() => { wrap.scrollLeft = wrap.scrollWidth; });

      container.appendChild(card);
    }
  }

  // Render Combined Almanac View
  function renderAlmanac() {
    const year = almanacDate.getFullYear();
    const month = almanacDate.getMonth();
    const monthName = almanacDate.toLocaleDateString("es-AR", { month: "long", year: "numeric" });
    document.getElementById("almanacMonthTitle").textContent = monthName;

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0
    const startCellDate = addDays(firstDay, -startOffset);
    const tKey = todayKey();

    let monthDone = 0;
    let monthSlips = 0;
    const grid = document.getElementById("almanacGrid");
    grid.innerHTML = "";

    for (let i = 0; i < 42; i++) {
      const d = addDays(startCellDate, i);
      const k = toKey(d);
      const isCurrentMonth = d.getMonth() === month;

      const cell = document.createElement("div");
      cell.className = "cal-cell";
      if (!isCurrentMonth) cell.classList.add("other-month");
      if (k === tKey) cell.classList.add("today");
      if (k === selectedAlmanacDay) cell.classList.add("selected");

      const hasNote = Boolean(state.dayNotes[k]) || state.habits.some((h) => h.notes && h.notes[k]);
      const dotsHtml = state.habits.map((h) => {
        const st = h.logs[k];
        if (!st) return "";
        if (isCurrentMonth) {
          if (st === "done") monthDone++;
          if (st === "slip") monthSlips++;
        }
        const bg = st === "slip" ? "var(--danger)" : h.color;
        return `<span class="cal-dot" style="background:${bg}" title="${escapeHtml(h.name)}"></span>`;
      }).join("");

      cell.innerHTML = `
        <div class="cal-num">
          <span>${d.getDate()}</span>
          ${hasNote ? '<span class="note-pip"></span>' : ""}
        </div>
        <div class="cal-dots">${dotsHtml}</div>
      `;

      cell.addEventListener("click", () => {
        selectedAlmanacDay = k;
        renderAlmanac();
      });
      grid.appendChild(cell);
    }

    document.getElementById("almanacMonthStats").textContent =
      `${monthDone} registros · ${monthSlips} recaídas`;

    renderDayPanel();
  }

  function renderDayPanel() {
    const d = fromKey(selectedAlmanacDay);
    document.getElementById("selectedDayTitle").textContent = formatLongDate(d);

    const list = document.getElementById("dayHabitsList");
    list.innerHTML = "";

    if (state.habits.length === 0) {
      list.innerHTML = '<p class="muted">Todavía no creaste hábitos.</p>';
    } else {
      for (const h of state.habits) {
        const st = h.logs[selectedAlmanacDay] || null;
        const row = document.createElement("div");
        row.className = "day-habit-row";

        const label = st === "done"
          ? (h.type === "bad" ? "Limpio" : "Hecho")
          : st === "slip"
            ? "Recaída"
            : "Pendiente";

        row.innerHTML = `
          <div class="day-habit-info">
            <span class="day-habit-dot" style="background:${h.color}"></span>
            <span class="day-habit-title">${escapeHtml(h.name)}</span>
          </div>
          <button class="day-status-btn ${st || ""}" style="${st === "done" ? `background:${h.color};` : ""}">
            ${label}
          </button>
        `;

        row.querySelector("button").addEventListener("click", () => {
          cycleHabitDay(h, selectedAlmanacDay);
          renderAll();
        });
        list.appendChild(row);
      }
    }

    document.getElementById("dayJournalInput").value = state.dayNotes[selectedAlmanacDay] || "";
  }

  // Render Stats View
  function renderStats() {
    const kpiGrid = document.getElementById("kpiGrid");
    const consList = document.getElementById("consistencyList");
    const notesFeed = document.getElementById("notesFeed");

    const allStats = state.habits.map((h) => ({ habit: h, ...calcStats(h) }));
    const avgRate = allStats.length
      ? Math.round(allStats.reduce((acc, s) => acc + s.rate30, 0) / allStats.length)
      : 0;
    const bestStreak = allStats.length ? Math.max(...allStats.map((s) => s.best)) : 0;
    const totalDone = allStats.reduce((acc, s) => acc + s.total, 0);
    const activeClean = allStats
      .filter((s) => s.habit.type === "bad")
      .reduce((acc, s) => acc + s.current, 0);

    kpiGrid.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Consistencia 30d</div>
        <div class="kpi-value">${avgRate}%</div>
        <div class="kpi-sub">Promedio general</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Registros totales</div>
        <div class="kpi-value">${totalDone}</div>
        <div class="kpi-sub">Casillas pintadas</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Mejor racha</div>
        <div class="kpi-value">${bestStreak}d</div>
        <div class="kpi-sub">Récord histórico</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Días limpios activos</div>
        <div class="kpi-value">${activeClean}d</div>
        <div class="kpi-sub">Suma en malos hábitos</div>
      </div>
    `;

    consList.innerHTML = allStats.length
      ? allStats
          .sort((a, b) => b.rate30 - a.rate30)
          .map(({ habit, rate30, current }) => `
            <div>
              <div class="cons-row-head">
                <span>${escapeHtml(habit.name)} <span class="muted">(${current}d)</span></span>
                <span class="cons-pct">${rate30}%</span>
              </div>
              <div class="cons-track">
                <div class="cons-fill" style="width:${rate30}%; background:${habit.color}"></div>
              </div>
            </div>
          `).join("")
      : '<p class="muted">Creá hábitos para ver tus métricas.</p>';

    // Collect recent notes (habit notes + day journal notes)
    const collected = [];
    for (const [k, text] of Object.entries(state.dayNotes || {})) {
      if (text && text.trim()) collected.push({ date: k, source: "Diario general", text });
    }
    for (const h of state.habits) {
      for (const [k, text] of Object.entries(h.notes || {})) {
        if (text && text.trim()) collected.push({ date: k, source: h.name, text });
      }
    }
    collected.sort((a, b) => b.date.localeCompare(a.date));

    notesFeed.innerHTML = collected.length
      ? collected.slice(0, 15).map((n) => `
          <div class="note-item">
            <div class="note-item-meta">
              <span>${escapeHtml(n.source)}</span>
              <span>${n.date}</span>
            </div>
            <div class="note-item-text">${escapeHtml(n.text)}</div>
          </div>
        `).join("")
      : '<p class="muted">Todavía no guardaste notas ni disparadores.</p>';
  }

  // Detail Modal
  function openDetailModal(habitId) {
    detailHabitId = habitId;
    detailCalDate = new Date(today().getFullYear(), today().getMonth(), 1);
    detailSelectedDay = todayKey();
    renderDetailModal();
    document.getElementById("detailModalBackdrop").classList.remove("hidden");
  }

  function renderDetailModal() {
    const h = state.habits.find((x) => x.id === detailHabitId);
    if (!h) return;
    const stats = calcStats(h);

    const iconBox = document.getElementById("detailIconBox");
    iconBox.innerHTML = ICONS[h.icon] || ICONS.grid;
    iconBox.style.color = h.color;
    iconBox.style.borderColor = `${h.color}44`;
    iconBox.style.background = `${h.color}16`;

    const typeTag = document.getElementById("detailTypeTag");
    typeTag.textContent = h.type === "bad" ? "Dejar" : "Construir";
    typeTag.className = `type-tag ${h.type}`;

    document.getElementById("detailCatTag").textContent = h.category;
    document.getElementById("detailName").textContent = h.name;
    document.getElementById("detailDesc").textContent = h.desc || "Sin descripción.";
    document.getElementById("detailCalHint").textContent =
      h.type === "bad"
        ? "Tocá un día para ciclar: Día limpio → Recaída → Sin marcar."
        : "Tocá cualquier día para marcar o desmarcar.";

    document.getElementById("detailStatsRow").innerHTML = `
      <div class="mini-stat"><span>Racha</span><strong>${stats.current}d</strong></div>
      <div class="mini-stat"><span>Mejor</span><strong>${stats.best}d</strong></div>
      <div class="mini-stat"><span>30 días</span><strong>${stats.rate30}%</strong></div>
      <div class="mini-stat"><span>Total</span><strong>${stats.total}</strong></div>
    `;

    // Month calendar for this habit
    const y = detailCalDate.getFullYear();
    const m = detailCalDate.getMonth();
    document.getElementById("detailCalMonth").textContent =
      detailCalDate.toLocaleDateString("es-AR", { month: "long", year: "numeric" });

    const first = new Date(y, m, 1);
    const offset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const tKey = todayKey();
    const grid = document.getElementById("detailCalGrid");
    grid.innerHTML = "";

    for (let i = 0; i < offset; i++) {
      const empty = document.createElement("div");
      empty.className = "d-cell empty";
      grid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(y, m, day);
      const k = toKey(d);
      const st = h.logs[k] || null;

      const cell = document.createElement("div");
      cell.className = `d-cell ${st || ""}`;
      if (k === tKey) cell.classList.add("today");
      if (k === detailSelectedDay) cell.classList.add("selected");
      if (st === "done") cell.style.background = h.color;
      cell.textContent = day;

      cell.addEventListener("click", () => {
        detailSelectedDay = k;
        cycleHabitDay(h, k);
        renderDetailModal();
        renderAll();
      });
      grid.appendChild(cell);
    }

    const selDateObj = fromKey(detailSelectedDay);
    document.getElementById("detailNoteLabel").textContent =
      `Nota para el ${selDateObj.toLocaleDateString("es-AR", { day: "numeric", month: "long" })}`;
    document.getElementById("detailNoteInput").value = (h.notes && h.notes[detailSelectedDay]) || "";
  }

  // Create/Edit Habit Modal
  function openHabitModal(habit = null) {
    document.getElementById("habitModalTitle").textContent = habit ? "Editar hábito" : "Nuevo hábito";
    document.getElementById("habitIdInput").value = habit ? habit.id : "";
    document.getElementById("habitNameInput").value = habit ? habit.name : "";
    document.getElementById("habitCategoryInput").value = habit ? habit.category : "Diseño";
    document.getElementById("habitGoalInput").value = habit ? habit.goal : 7;
    document.getElementById("habitDescInput").value = habit ? habit.desc : "";

    formType = habit ? habit.type : "good";
    formColor = habit ? habit.color : PALETTE[0];
    formIcon = habit ? habit.icon : "pen";

    syncFormPickers();
    document.getElementById("habitModalBackdrop").classList.remove("hidden");
    setTimeout(() => document.getElementById("habitNameInput").focus(), 40);
  }

  function syncFormPickers() {
    document.querySelectorAll("#habitTypeToggle .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.type === formType);
    });
    document.querySelectorAll(".color-swatch").forEach((s) => {
      s.classList.toggle("active", s.dataset.color === formColor);
    });
    document.querySelectorAll(".icon-opt").forEach((el) => {
      el.classList.toggle("active", el.dataset.icon === formIcon);
    });
  }

  function initPickers() {
    const cp = document.getElementById("colorPicker");
    cp.innerHTML = PALETTE.map((c) =>
      `<button type="button" class="color-swatch" data-color="${c}" style="background:${c}" aria-label="${c}"></button>`
    ).join("");
    cp.querySelectorAll(".color-swatch").forEach((btn) => {
      btn.addEventListener("click", () => {
        formColor = btn.dataset.color;
        syncFormPickers();
      });
    });

    const ip = document.getElementById("iconPicker");
    ip.innerHTML = Object.entries(ICONS).map(([k, svg]) =>
      `<button type="button" class="icon-opt" data-icon="${k}" aria-label="${k}">${svg}</button>`
    ).join("");
    ip.querySelectorAll(".icon-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        formIcon = btn.dataset.icon;
        syncFormPickers();
      });
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  function renderAll() {
    document.getElementById("todayLabel").textContent = formatLongDate(today());
    applyTheme();
    renderGrid();
    renderAlmanac();
    renderStats();
  }

  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      const isAct = b.dataset.view === viewName;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", String(isAct));
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
  }

  // Wire events
  function initEvents() {
    document.querySelectorAll(".tab-btn").forEach((b) =>
      b.addEventListener("click", () => switchView(b.dataset.view))
    );

    document.querySelectorAll("#typeFilters .pill").forEach((p) =>
      p.addEventListener("click", () => {
        activeFilter = p.dataset.filter;
        document.querySelectorAll("#typeFilters .pill").forEach((x) => x.classList.remove("active"));
        p.classList.add("active");
        renderGrid();
      })
    );

    document.getElementById("btnTheme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.getElementById("btnNewHabit").addEventListener("click", () => openHabitModal());
    document.getElementById("btnEmptyNew").addEventListener("click", () => openHabitModal());

    document.querySelectorAll("#habitTypeToggle .seg-btn").forEach((b) =>
      b.addEventListener("click", () => {
        formType = b.dataset.type;
        syncFormPickers();
      })
    );

    const closeHabit = () => document.getElementById("habitModalBackdrop").classList.add("hidden");
    document.getElementById("closeHabitModal").addEventListener("click", closeHabit);
    document.getElementById("cancelHabitModal").addEventListener("click", closeHabit);

    document.getElementById("habitForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("habitIdInput").value;
      const name = document.getElementById("habitNameInput").value.trim();
      if (!name) return;

      const payload = {
        name,
        type: formType,
        category: document.getElementById("habitCategoryInput").value,
        goal: Math.min(7, Math.max(1, Number(document.getElementById("habitGoalInput").value) || 7)),
        desc: document.getElementById("habitDescInput").value.trim(),
        color: formColor,
        icon: formIcon
      };

      if (id) {
        const idx = state.habits.findIndex((x) => x.id === id);
        if (idx >= 0) state.habits[idx] = { ...state.habits[idx], ...payload };
        showToast("Hábito actualizado");
      } else {
        state.habits.unshift({
          id: "h_" + Date.now(),
          ...payload,
          logs: {},
          notes: {}
        });
        showToast("Hábito creado");
      }
      saveState();
      closeHabit();
      renderAll();
      if (detailHabitId && id === detailHabitId) renderDetailModal();
    });

    // Detail modal events
    const closeDetail = () => document.getElementById("detailModalBackdrop").classList.add("hidden");
    document.getElementById("closeDetailModal").addEventListener("click", closeDetail);

    document.getElementById("detailPrevMonth").addEventListener("click", () => {
      detailCalDate = new Date(detailCalDate.getFullYear(), detailCalDate.getMonth() - 1, 1);
      renderDetailModal();
    });
    document.getElementById("detailNextMonth").addEventListener("click", () => {
      detailCalDate = new Date(detailCalDate.getFullYear(), detailCalDate.getMonth() + 1, 1);
      renderDetailModal();
    });

    document.getElementById("saveDetailNoteBtn").addEventListener("click", () => {
      const h = state.habits.find((x) => x.id === detailHabitId);
      if (!h) return;
      if (!h.notes) h.notes = {};
      const val = document.getElementById("detailNoteInput").value.trim();
      if (val) h.notes[detailSelectedDay] = val;
      else delete h.notes[detailSelectedDay];
      saveState();
      renderAll();
      showToast("Nota guardada");
    });

    document.getElementById("detailEditBtn").addEventListener("click", () => {
      const h = state.habits.find((x) => x.id === detailHabitId);
      if (!h) return;
      closeDetail();
      openHabitModal(h);
    });

    document.getElementById("detailDeleteBtn").addEventListener("click", () => {
      if (!confirm("¿Eliminar este hábito y todo su historial?")) return;
      state.habits = state.habits.filter((x) => x.id !== detailHabitId);
      saveState();
      closeDetail();
      renderAll();
      showToast("Hábito eliminado");
    });

    // Almanac nav
    document.getElementById("prevMonthBtn").addEventListener("click", () => {
      almanacDate = new Date(almanacDate.getFullYear(), almanacDate.getMonth() - 1, 1);
      renderAlmanac();
    });
    document.getElementById("nextMonthBtn").addEventListener("click", () => {
      almanacDate = new Date(almanacDate.getFullYear(), almanacDate.getMonth() + 1, 1);
      renderAlmanac();
    });
    document.getElementById("todayMonthBtn").addEventListener("click", () => {
      almanacDate = new Date(today().getFullYear(), today().getMonth(), 1);
      selectedAlmanacDay = todayKey();
      renderAlmanac();
    });

    document.getElementById("saveDayJournalBtn").addEventListener("click", () => {
      const val = document.getElementById("dayJournalInput").value.trim();
      if (val) state.dayNotes[selectedAlmanacDay] = val;
      else delete state.dayNotes[selectedAlmanacDay];
      saveState();
      renderAlmanac();
      renderStats();
      showToast("Nota del día guardada");
    });

    // Backup modal
    const backupBack = document.getElementById("backupModalBackdrop");
    document.getElementById("btnBackup").addEventListener("click", () => backupBack.classList.remove("hidden"));
    document.getElementById("closeBackupModal").addEventListener("click", () => backupBack.classList.add("hidden"));

    document.getElementById("btnExportJson").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `kanso-respaldo-${todayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Respaldo JSON descargado");
    });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (!Array.isArray(imported.habits)) throw new Error("Formato inválido");
          state = imported;
          saveState();
          renderAll();
          backupBack.classList.add("hidden");
          showToast("Respaldo importado");
        } catch {
          showToast("El archivo JSON no es válido");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btnResetDemo").addEventListener("click", () => {
      if (!confirm("¿Borrar todos los hábitos y notas actuales para arrancar en blanco?")) return;
      state = { theme: state.theme, habits: [], dayNotes: {} };
      saveState();
      renderAll();
      backupBack.classList.add("hidden");
      showToast("Todo limpio para arrancar de cero");
    });

    // Backdrop click & Esc close
    [document.getElementById("habitModalBackdrop"), document.getElementById("detailModalBackdrop"), backupBack]
      .forEach((bd) => bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.add("hidden");
      }));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
      }
    });
  }

  initPickers();
  initEvents();
  renderAll();
})();
