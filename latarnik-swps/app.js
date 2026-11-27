(() => {
  const DATA = window.LATARNIK_DATA;
  const SPEC_IDS = ["kliniczna", "pps", "saz", "edukacyjna"];
  const STORAGE_KEY = "latarnik_swps_v1";
  const THEME_KEY = "latarnik_swps_theme";

  const state = {
    view: "start", // start | quiz | results | compare
    currentIdx: 0,
    answers: {}, // { [questionId]: -2|-1|0|1|2 }
    important: {}, // { [questionId]: true }
    selectedRadarSpec: null,
    selectedDetailSpec: null,
    breakdownFilter: "all"
  };

  // --- Helpers ---
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function scaleMeta(val) {
    return DATA.scale.find((s) => s.value === val) || { label: "Brak odpowiedzi", short: "?", badge: "Pominięte" };
  }

  function answeredCount() {
    return Object.keys(state.answers).length;
  }

  // --- Persistence & URL Hash Sharing ---
  function saveLocal() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentIdx: state.currentIdx,
          answers: state.answers,
          important: state.important
        })
      );
    } catch (_) {
      // Ignore storage errors in private browsing
    }
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state.answers = parsed.answers || {};
        state.important = parsed.important || {};
        state.currentIdx = Math.min(Math.max(0, parsed.currentIdx || 0), DATA.questions.length - 1);
        return Object.keys(state.answers).length > 0;
      }
    } catch (_) {}
    return false;
  }

  // Compact encoding in URL hash: #r=<32 chars for answers 0-4 or _>.<32 chars 0/1 for important>
  function encodeShareHash() {
    const valMap = { "-2": "0", "-1": "1", "0": "2", "1": "3", "2": "4" };
    let ansStr = "";
    let impStr = "";
    for (const q of DATA.questions) {
      const a = state.answers[q.id];
      ansStr += a === undefined ? "_" : valMap[String(a)];
      impStr += state.important[q.id] ? "1" : "0";
    }
    return `#r=${ansStr}.${impStr}`;
  }

  function tryLoadFromHash() {
    const hash = window.location.hash || "";
    const m = hash.match(/^#r=([0-4_]{32})\.([01]{32})$/);
    if (!m) return false;
    const revMap = { "0": -2, "1": -1, "2": 0, "3": 1, "4": 2 };
    const ansStr = m[1];
    const impStr = m[2];
    state.answers = {};
    state.important = {};
    DATA.questions.forEach((q, idx) => {
      const ch = ansStr[idx];
      if (ch !== "_") state.answers[q.id] = revMap[ch];
      if (impStr[idx] === "1") state.important[q.id] = true;
    });
    return answeredCount() > 0;
  }

  // --- Scoring Engine (Latarnik Wyborczy Weighted Manhattan Agreement) ---
  function computeResults() {
    const raw = {};
    SPEC_IDS.forEach((id) => {
      raw[id] = { score: 0, maxScore: 0, drivers: [], tensions: [] };
    });

    for (const q of DATA.questions) {
      const u = state.answers[q.id];
      if (u === undefined) continue;

      const impMult = state.important[q.id] ? 2 : 1;

      // "Nie mam zdania" (0) nie faworyzuje żadnej specjalności — pomijamy w mianowniku,
      // żeby brak opinii nie premiował specjalności z większą liczbą zer w macierzy.
      if (u === 0) continue;

      for (const specId of SPEC_IDS) {
        const p = q.weights[specId];
        // Agreement in [0, 1]: exact match = 1.0, opposite (+2 vs -2) = 0.0
        const dist = Math.abs(u - p);
        const agreement = 1 - dist / 4;
        raw[specId].score += agreement * impMult;
        raw[specId].maxScore += impMult;

        // Track strong positive drivers and tensions
        const alignmentProduct = u * p; // range [-4, +4]
        const weightedImpact = alignmentProduct * impMult;
        if (weightedImpact >= 2) {
          raw[specId].drivers.push({
            q,
            userVal: u,
            specVal: p,
            important: !!state.important[q.id],
            impact: weightedImpact + (dist === 0 ? 1.5 : 0)
          });
        } else if (weightedImpact <= -2) {
          raw[specId].tensions.push({
            q,
            userVal: u,
            specVal: p,
            important: !!state.important[q.id],
            severity: Math.abs(weightedImpact) + (dist >= 3 ? 1 : 0)
          });
        }
      }
    }

    const ranking = SPEC_IDS.map((id) => {
      const r = raw[id];
      const pct = r.maxScore > 0 ? Math.round((r.score / r.maxScore) * 100) : 50;
      r.drivers.sort((a, b) => b.impact - a.impact);
      r.tensions.sort((a, b) => b.severity - a.severity);
      return {
        id,
        spec: DATA.specializations[id],
        pct,
        drivers: r.drivers,
        tensions: r.tensions
      };
    }).sort((a, b) => b.pct - a.pct);

    // Compute 6-axis profiles (0..100) for the user and for each specialization
    const axisProfiles = { user: {} };
    SPEC_IDS.forEach((id) => (axisProfiles[id] = {}));

    for (const axis of DATA.axes) {
      const qs = DATA.questions.filter((q) => q.axis === axis.id);
      let uSum = 0;
      let uMax = 0;
      for (const q of qs) {
        const u = state.answers[q.id];
        if (u === undefined) continue;
        const mult = state.important[q.id] ? 2 : 1;
        // Map [-2..+2] -> [0..100]
        uSum += ((u + 2) / 4) * 100 * mult;
        uMax += mult;
      }
      axisProfiles.user[axis.id] = uMax > 0 ? Math.round(uSum / uMax) : 50;

      for (const specId of SPEC_IDS) {
        let sSum = 0;
        for (const q of qs) {
          sSum += ((q.weights[specId] + 2) / 4) * 100;
        }
        axisProfiles[specId][axis.id] = qs.length > 0 ? Math.round(sSum / qs.length) : 50;
      }
    }

    return { ranking, axisProfiles };
  }

  // --- View Switching ---
  function setView(viewName) {
    state.view = viewName;
    ["start", "quiz", "results", "compare"].forEach((v) => {
      $(`view-${v}`).classList.toggle("hidden", v !== viewName);
    });

    $("nav-quiz").classList.toggle("active", viewName === "quiz");
    $("nav-compare").classList.toggle("active", viewName === "compare");
    $("nav-results").classList.toggle("active", viewName === "results");
    $("nav-results").classList.toggle("hidden", answeredCount() < 10);

    if (viewName === "start") renderStart();
    if (viewName === "quiz") renderQuiz();
    if (viewName === "results") renderResults();
    if (viewName === "compare") renderCompare();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- Render: Start ---
  function renderStart() {
    const count = answeredCount();
    const resumeBtn = $("btn-resume-quiz");
    if (count > 0 && count < DATA.questions.length) {
      resumeBtn.textContent = `Wznów zapisany test (${count}/${DATA.questions.length})`;
      resumeBtn.classList.remove("hidden");
    } else if (count === DATA.questions.length) {
      resumeBtn.textContent = "Zobacz zapisany wynik";
      resumeBtn.classList.remove("hidden");
    } else {
      resumeBtn.classList.add("hidden");
    }

    const grid = $("start-spec-grid");
    grid.innerHTML = SPEC_IDS.map((id) => {
      const s = DATA.specializations[id];
      return `
        <article class="card spec-preview-card" style="--spec-color:${s.color};--spec-soft:${s.colorSoft}">
          <span class="spec-code">${s.code}</span>
          <h3>${escapeHtml(s.name)}</h3>
          <p>${escapeHtml(s.tagline)}</p>
        </article>
      `;
    }).join("");
  }

  // --- Render: Quiz ---
  function renderQuiz() {
    const total = DATA.questions.length;
    const q = DATA.questions[state.currentIdx];
    const axisObj = DATA.axes.find((a) => a.id === q.axis);

    $("quiz-block-tag").textContent = q.block;
    $("quiz-counter").textContent = `Pytanie ${state.currentIdx + 1} z ${total} (odpowiedziano: ${answeredCount()}/${total})`;

    const pct = Math.round(((state.currentIdx + 1) / total) * 100);
    $("quiz-progress-fill").style.width = `${pct}%`;
    $("quiz-progressbar").setAttribute("aria-valuenow", String(state.currentIdx + 1));

    // Dot strip
    $("quiz-dot-strip").innerHTML = DATA.questions
      .map((item, idx) => {
        const cls = [
          "q-dot",
          idx === state.currentIdx ? "current" : "",
          state.answers[item.id] !== undefined ? "answered" : "",
          state.important[item.id] ? "starred" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return `<button type="button" class="${cls}" data-idx="${idx}" title="Pytanie ${idx + 1}">${idx + 1}</button>`;
      })
      .join("");

    $("quiz-axis-pill").textContent = axisObj ? `Obszar: ${axisObj.label}` : "";
    $("quiz-question-text").textContent = `${q.id}. ${q.text}`;
    $("quiz-question-help").textContent = q.help || "";

    const isStarred = !!state.important[q.id];
    const starBtn = $("btn-star-toggle");
    starBtn.classList.toggle("active", isStarred);
    starBtn.setAttribute("aria-pressed", String(isStarred));
    starBtn.querySelector(".star-icon").textContent = isStarred ? "★" : "☆";

    const currentVal = state.answers[q.id];
    $("quiz-options").innerHTML = DATA.scale
      .map((opt) => {
        const sel = currentVal === opt.value ? "selected" : "";
        return `
          <button type="button" class="likert-btn ${sel}" data-val="${opt.value}" role="radio" aria-checked="${currentVal === opt.value}">
            <span class="likert-symbol">${opt.short}</span>
            <span class="likert-label">${opt.label}</span>
          </button>
        `;
      })
      .join("");

    $("btn-prev").disabled = state.currentIdx === 0;
    const isLast = state.currentIdx === total - 1;
    $("btn-next").classList.toggle("hidden", isLast);
    $("btn-finish").classList.toggle("hidden", !isLast && answeredCount() < total);
    $("btn-finish").textContent = answeredCount() === total ? "Zobacz mój wynik →" : `Zobacz wynik (${answeredCount()}/${total}) →`;
  }

  function selectAnswer(val) {
    const q = DATA.questions[state.currentIdx];
    state.answers[q.id] = val;
    saveLocal();
    renderQuiz();
    // Gentle auto-advance on non-last questions
    if (state.currentIdx < DATA.questions.length - 1) {
      clearTimeout(selectAnswer._t);
      selectAnswer._t = setTimeout(() => {
        if (state.view === "quiz" && state.currentIdx < DATA.questions.length - 1) {
          state.currentIdx += 1;
          renderQuiz();
        }
      }, 240);
    }
  }

  // --- Render: SVG Radar Chart ---
  function renderRadarSvg(axisProfiles, specId) {
    const spec = DATA.specializations[specId];
    const axes = DATA.axes;
    const n = axes.length;
    const cx = 175;
    const cy = 155;
    const maxR = 104;

    const pt = (idx, valPct) => {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      const r = (valPct / 100) * maxR;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    };

    const gridLevels = [25, 50, 75, 100];
    const gridPolys = gridLevels
      .map((lvl) => {
        const coords = axes.map((_, i) => pt(i, lvl).map((v) => v.toFixed(1)).join(",")).join(" ");
        return `<polygon points="${coords}" fill="none" stroke="var(--border-strong)" stroke-opacity="0.55" stroke-width="1" />`;
      })
      .join("");

    const spokes = axes
      .map((_, i) => {
        const [x, y] = pt(i, 100);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--border-strong)" stroke-opacity="0.55" stroke-width="1" />`;
      })
      .join("");

    const labels = axes
      .map((ax, i) => {
        const [x, y] = pt(i, 122);
        const anchor = Math.abs(x - cx) < 10 ? "middle" : x > cx ? "start" : "end";
        return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="var(--text-muted)">${escapeHtml(ax.short)}</text>`;
      })
      .join("");

    const specPoly = axes
      .map((ax, i) => pt(i, axisProfiles[specId][ax.id]).map((v) => v.toFixed(1)).join(","))
      .join(" ");

    const userPoly = axes
      .map((ax, i) => pt(i, axisProfiles.user[ax.id]).map((v) => v.toFixed(1)).join(","))
      .join(" ");

    const userDots = axes
      .map((ax, i) => {
        const [x, y] = pt(i, axisProfiles.user[ax.id]);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="var(--primary)" stroke="var(--bg-card)" stroke-width="1.5" />`;
      })
      .join("");

    return `
      <svg viewBox="0 0 350 310" width="100%" style="max-width:360px;height:auto" role="img" aria-label="Wykres radarowy porównujący Twój profil z profilem specjalności ${escapeHtml(spec.shortName)}">
        ${gridPolys}
        ${spokes}
        <polygon points="${specPoly}" fill="${spec.colorSoft}" stroke="${spec.color}" stroke-width="2.2" stroke-dasharray="5 4" />
        <polygon points="${userPoly}" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.4" />
        ${userDots}
        ${labels}
      </svg>
      <div class="radar-legend">
        <span class="legend-item"><span class="legend-swatch" style="background:var(--primary)"></span>Twój profil</span>
        <span class="legend-item"><span class="legend-swatch" style="background:${spec.color}"></span>${escapeHtml(spec.shortName)}</span>
      </div>
    `;
  }

  // --- Render: Results ---
  function renderResults() {
    const { ranking, axisProfiles } = computeResults();
    const top = ranking[0];
    const second = ranking[1];

    if (!state.selectedRadarSpec) state.selectedRadarSpec = top.id;
    if (!state.selectedDetailSpec) state.selectedDetailSpec = top.id;

    // 1. Winner Hero
    const closeDiff = top.pct - second.pct;
    const closeNote =
      closeDiff <= 6
        ? `<div class="close-call-note"><strong>Bardzo bliski wynik!</strong> Różnica między 1. miejscem (<strong>${escapeHtml(top.spec.shortName)}</strong> — ${top.pct}%) a 2. miejscem (<strong>${escapeHtml(second.spec.shortName)}</strong> — ${second.pct}%) wynosi zaledwie ${closeDiff} pkt proc. Koniecznie porównaj obie zakładki poniżej.</div>`
        : "";

    const winnerHero = $("results-winner-hero");
    winnerHero.style.setProperty("--winner-color", top.spec.color);
    winnerHero.style.setProperty("--winner-soft", top.spec.colorSoft);
    winnerHero.innerHTML = `
      <div class="winner-top">
        <div>
          <div class="winner-kicker">Najlepsze dopasowanie w Latarniku SWPS</div>
          <h2>${escapeHtml(top.spec.name)}</h2>
          <p class="muted">${escapeHtml(top.spec.tagline)}</p>
        </div>
        <div class="winner-score-box">
          <span class="winner-score-num">${top.pct}%</span>
          <span class="winner-score-label">zgodności</span>
        </div>
      </div>
      ${closeNote}
      <div class="winner-actions">
        <button class="btn btn-primary btn-sm" id="btn-copy-link" type="button">🔗 Kopiuj link do wyniku</button>
        <button class="btn btn-secondary btn-sm" id="btn-print" type="button">🖨️ Drukuj / Zapisz PDF</button>
        <button class="btn btn-ghost btn-sm" id="btn-edit-answers" type="button">✏️ Zmień odpowiedzi</button>
        <button class="btn btn-ghost btn-sm" id="btn-restart" type="button">↺ Zacznij od nowa</button>
      </div>
    `;

    $("btn-copy-link").onclick = () => {
      const url = `${window.location.origin}${window.location.pathname}${encodeShareHash()}`;
      window.history.replaceState(null, "", encodeShareHash());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(
          () => showToast("Skopiowano link z Twoim wynikiem!"),
          () => showToast("Zaktualizowano adres URL — możesz go skopiować z paska przeglądarki.")
        );
      } else {
        showToast("Zaktualizowano adres URL — możesz go skopiować z paska przeglądarki.");
      }
    };
    $("btn-print").onclick = () => window.print();
    $("btn-edit-answers").onclick = () => setView("quiz");
    $("btn-restart").onclick = () => {
      state.answers = {};
      state.important = {};
      state.currentIdx = 0;
      state.selectedRadarSpec = null;
      state.selectedDetailSpec = null;
      saveLocal();
      window.history.replaceState(null, "", window.location.pathname);
      setView("quiz");
    };

    // 2. Bar Chart
    $("results-bar-chart").innerHTML = ranking
      .map((item, idx) => {
        return `
          <div class="bar-row" data-spec="${item.id}" style="--spec-color:${item.spec.color};--spec-soft:${item.spec.colorSoft}" title="Kliknij, aby podejrzeć profil tej specjalności">
            <div class="bar-row-top">
              <span class="bar-name">
                <span class="rank-badge">#${idx + 1}</span>
                ${escapeHtml(item.spec.name)}
              </span>
              <span class="bar-pct">${item.pct}%</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${item.pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    $("results-bar-chart").querySelectorAll(".bar-row").forEach((row) => {
      row.onclick = () => {
        const sid = row.dataset.spec;
        state.selectedRadarSpec = sid;
        state.selectedDetailSpec = sid;
        renderRadarSection(axisProfiles);
        renderSpecDetailSection(ranking);
      };
    });

    // 3. Radar Chart
    renderRadarSection(axisProfiles);

    // 4. Personalized "Dlaczego właśnie ta specjalność?"
    $("why-heading").textContent = `Dlaczego właśnie ${top.spec.name}?`;
    const topDrivers = top.drivers.slice(0, 6);
    if (topDrivers.length === 0) {
      $("why-drivers-list").innerHTML = `<p class="muted">W większości pytań zaznaczono odpowiedzi neutralne. Wybierz bardziej zdecydowane stanowiska, aby zobaczyć szczegółowe uzasadnienie.</p>`;
    } else {
      $("why-drivers-list").innerHTML = topDrivers
        .map((d) => {
          const uMeta = scaleMeta(d.userVal);
          return `
            <div class="driver-item" style="--driver-color:${top.spec.color}">
              <div class="driver-badges">
                <span class="mini-badge">Pytanie ${d.q.id}</span>
                <span class="mini-badge">Twoja odpowiedź: ${escapeHtml(uMeta.badge)}</span>
                ${d.important ? `<span class="mini-badge star">★ Ważne ×2</span>` : ""}
              </div>
              <p class="driver-q">„${escapeHtml(d.q.text)}”</p>
              <p class="driver-reason"><strong>Co na to program i wykładowcy:</strong> ${escapeHtml(d.q.reasons[top.id])}</p>
            </div>
          `;
        })
        .join("");
    }

    const topTensions = top.tensions.slice(0, 3);
    const tensionsBox = $("why-tensions-section");
    if (topTensions.length > 0) {
      tensionsBox.classList.remove("hidden");
      $("why-tensions-list").innerHTML = topTensions
        .map((t) => {
          const uMeta = scaleMeta(t.userVal);
          return `
            <div class="tension-item">
              <strong>Pytanie ${t.q.id} (${escapeHtml(uMeta.badge)}${t.important ? " · ★ Ważne" : ""}): „${escapeHtml(t.q.text)}”</strong>
              <span>${escapeHtml(t.q.reasons[top.id])}</span>
            </div>
          `;
        })
        .join("");
    } else {
      tensionsBox.classList.add("hidden");
    }

    // 5. Specialization deep-dive tabs
    renderSpecDetailSection(ranking);

    // 6. Question-by-question breakdown
    renderBreakdown(top);
  }

  function renderRadarSection(axisProfiles) {
    $("radar-spec-switcher").innerHTML = SPEC_IDS.map((id) => {
      const s = DATA.specializations[id];
      const active = state.selectedRadarSpec === id ? "active" : "";
      return `<button type="button" class="radar-pill ${active}" data-spec="${id}" style="--pill-color:${s.color};--pill-soft:${s.colorSoft}">${escapeHtml(s.shortName)}</button>`;
    }).join("");

    $("radar-spec-switcher").querySelectorAll(".radar-pill").forEach((btn) => {
      btn.onclick = () => {
        state.selectedRadarSpec = btn.dataset.spec;
        renderRadarSection(axisProfiles);
      };
    });

    $("results-radar-chart").innerHTML = renderRadarSvg(axisProfiles, state.selectedRadarSpec);
  }

  function renderSpecDetailSection(ranking) {
    $("results-spec-tabs").innerHTML = ranking
      .map((item) => {
        const active = state.selectedDetailSpec === item.id ? "active" : "";
        return `
          <button type="button" role="tab" aria-selected="${active ? "true" : "false"}"
            class="tab-btn ${active}" data-spec="${item.id}"
            style="--tab-color:${item.spec.color};--tab-soft:${item.spec.colorSoft}">
            ${escapeHtml(item.spec.shortName)} (${item.pct}%)
          </button>
        `;
      })
      .join("");

    $("results-spec-tabs").querySelectorAll(".tab-btn").forEach((btn) => {
      btn.onclick = () => {
        state.selectedDetailSpec = btn.dataset.spec;
        renderSpecDetailSection(ranking);
      };
    });

    const s = DATA.specializations[state.selectedDetailSpec];
    const semestersHtml = Object.entries(s.courses)
      .map(
        ([sem, list]) => `
        <div class="semester-box">
          <h5>${escapeHtml(sem)}</h5>
          <ul>${list.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
        </div>
      `
      )
      .join("");

    $("results-spec-detail").innerHTML = `
      <p style="margin-top:0">${escapeHtml(s.summary)}</p>
      <div class="detail-grid">
        <div class="detail-box">
          <h4>Dla kogo jest idealna?</h4>
          <ul>${s.forWhom.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
        </div>
        <div class="detail-box">
          <h4>Na co uważać / ograniczenia</h4>
          <ul>${s.watchOut.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
        </div>
        <div class="detail-box">
          <h4>Ścieżki kariery i miejsca pracy</h4>
          <ul>${s.career.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
        </div>
        <div class="detail-box">
          <h4>Uprawnienia i rekrutacja</h4>
          <p><strong>Dyplom i certyfikaty:</strong> ${escapeHtml(s.credentials)}</p>
          <p style="margin-top:8px"><strong>Rekrutacja i grupy:</strong> ${escapeHtml(s.recruitment)}</p>
        </div>
      </div>

      <div class="detail-box" style="margin-top:16px">
        <h4>Mity i fakty ze spotkań wykładowców</h4>
        <ul>${s.myths.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul>
      </div>

      <h4 style="margin:20px 0 4px">12 przedmiotów specjalnościowych (Harmonogram 2025/2026)</h4>
      <div class="semesters-grid">${semestersHtml}</div>
    `;
  }

  function renderBreakdown(topResult) {
    const filters = [
      { id: "all", label: `Wszystkie (${DATA.questions.length})` },
      { id: "important", label: `★ Ważne (${Object.values(state.important).filter(Boolean).length})` },
      { id: "drivers", label: `Kluczowe dla #1 (${topResult.drivers.length})` },
      { id: "tensions", label: `Rozbieżności z #1 (${topResult.tensions.length})` }
    ];

    $("breakdown-filters").innerHTML = filters
      .map((f) => `<button type="button" class="filter-pill ${state.breakdownFilter === f.id ? "active" : ""}" data-filter="${f.id}">${f.label}</button>`)
      .join("");

    $("breakdown-filters").querySelectorAll(".filter-pill").forEach((btn) => {
      btn.onclick = () => {
        state.breakdownFilter = btn.dataset.filter;
        renderBreakdown(topResult);
      };
    });

    const driverIds = new Set(topResult.drivers.map((d) => d.q.id));
    const tensionIds = new Set(topResult.tensions.map((t) => t.q.id));

    const filtered = DATA.questions.filter((q) => {
      if (state.breakdownFilter === "important") return !!state.important[q.id];
      if (state.breakdownFilter === "drivers") return driverIds.has(q.id);
      if (state.breakdownFilter === "tensions") return tensionIds.has(q.id);
      return true;
    });

    if (filtered.length === 0) {
      $("breakdown-list").innerHTML = `<p class="muted">Brak pytań spełniających wybrany filtr.</p>`;
      return;
    }

    $("breakdown-list").innerHTML = filtered
      .map((q) => {
        const uVal = state.answers[q.id];
        const uMeta = scaleMeta(uVal);
        const specChips = SPEC_IDS.map((sid) => {
          const s = DATA.specializations[sid];
          const wMeta = scaleMeta(q.weights[sid]);
          return `<span class="stance-chip" style="border-color:${s.color};color:${s.color}" title="${escapeHtml(s.shortName)}: ${wMeta.badge}">${s.code}: ${wMeta.short}</span>`;
        }).join("");

        const cards = SPEC_IDS.map((sid) => {
          const s = DATA.specializations[sid];
          const wMeta = scaleMeta(q.weights[sid]);
          return `
            <div class="reason-mini-card" style="--spec-color:${s.color}">
              <div class="reason-mini-head">
                <span>${escapeHtml(s.shortName)}</span>
                <span style="color:${s.color}">${wMeta.badge} (${wMeta.short})</span>
              </div>
              <p>${escapeHtml(q.reasons[sid])}</p>
            </div>
          `;
        }).join("");

        return `
          <details class="breakdown-item">
            <summary>
              <div class="bq-left">
                <span class="bq-num">#${q.id}</span>
                ${state.important[q.id] ? `<span class="mini-badge star" style="margin-right:6px">★ ×2</span>` : ""}
                <span class="bq-text">${escapeHtml(q.text)}</span>
              </div>
              <div class="bq-right">
                <span class="stance-chip user">Ty: ${uMeta.short}</span>
                ${specChips}
              </div>
            </summary>
            <div class="breakdown-body">${cards}</div>
          </details>
        `;
      })
      .join("");
  }

  // --- Render: Compare All 4 ---
  function renderCompare() {
    const rows = [
      { label: "Główna filozofia", getter: (s) => escapeHtml(s.summary) },
      { label: "Z kim się pracuje", getter: (s) => escapeHtml(s.targetGroups) },
      { label: "Styl zajęć", getter: (s) => escapeHtml(s.style) },
      {
        label: "Ścieżki kariery",
        getter: (s) => `<ul>${s.career.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`
      },
      { label: "Uprawnienia i certyfikaty", getter: (s) => escapeHtml(s.credentials) },
      { label: "Rekrutacja i grupy", getter: (s) => escapeHtml(s.recruitment) },
      {
        label: "Na co uważać",
        getter: (s) => `<ul>${s.watchOut.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}</ul>`
      },
      {
        label: "Mity i fakty",
        getter: (s) => `<ul>${s.myths.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul>`
      }
    ];

    const thead = `
      <thead>
        <tr>
          <th>Kryterium</th>
          ${SPEC_IDS.map((id) => {
            const s = DATA.specializations[id];
            return `<th style="border-top:4px solid ${s.color}">${escapeHtml(s.name)}</th>`;
          }).join("")}
        </tr>
      </thead>
    `;

    const tbody = `
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <th>${r.label}</th>
            ${SPEC_IDS.map((id) => `<td>${r.getter(DATA.specializations[id])}</td>`).join("")}
          </tr>
        `
          )
          .join("")}
      </tbody>
    `;

    $("compare-table-wrap").innerHTML = `<table class="compare-table">${thead}${tbody}</table>`;

    $("compare-courses-grid").innerHTML = SPEC_IDS.map((id) => {
      const s = DATA.specializations[id];
      const semHtml = Object.entries(s.courses)
        .map(([sem, list]) => `<h5>${escapeHtml(sem)}</h5><ul>${list.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`)
        .join("");
      return `
        <div class="course-col" style="--spec-color:${s.color}">
          <h4>${escapeHtml(s.name)}</h4>
          ${semHtml}
        </div>
      `;
    }).join("");
  }

  // --- Theme ---
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("theme-icon").textContent = theme === "dark" ? "☀️" : "🌙";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  // --- Event Listeners ---
  function bindEvents() {
    $("nav-home").onclick = () => setView("start");
    $("nav-quiz").onclick = () => setView("quiz");
    $("nav-compare").onclick = () => setView("compare");
    $("nav-results").onclick = () => setView("results");

    $("theme-toggle").onclick = () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    };

    $("btn-start-quiz").onclick = () => {
      if (answeredCount() === DATA.questions.length) {
        state.answers = {};
        state.important = {};
        state.currentIdx = 0;
        saveLocal();
      }
      setView("quiz");
    };

    $("btn-resume-quiz").onclick = () => {
      if (answeredCount() === DATA.questions.length) {
        setView("results");
      } else {
        // Jump to first unanswered
        const firstUnanswered = DATA.questions.findIndex((q) => state.answers[q.id] === undefined);
        if (firstUnanswered >= 0) state.currentIdx = firstUnanswered;
        setView("quiz");
      }
    };

    $("btn-open-compare").onclick = () => setView("compare");
    $("btn-compare-to-quiz").onclick = () => setView("quiz");

    $("quiz-options").onclick = (e) => {
      const btn = e.target.closest(".likert-btn");
      if (!btn) return;
      selectAnswer(Number(btn.dataset.val));
    };

    $("quiz-dot-strip").onclick = (e) => {
      const dot = e.target.closest(".q-dot");
      if (!dot) return;
      state.currentIdx = Number(dot.dataset.idx);
      saveLocal();
      renderQuiz();
    };

    $("btn-star-toggle").onclick = () => {
      const q = DATA.questions[state.currentIdx];
      state.important[q.id] = !state.important[q.id];
      saveLocal();
      renderQuiz();
    };

    $("btn-prev").onclick = () => {
      if (state.currentIdx > 0) {
        state.currentIdx -= 1;
        saveLocal();
        renderQuiz();
      }
    };

    $("btn-next").onclick = () => {
      if (state.currentIdx < DATA.questions.length - 1) {
        state.currentIdx += 1;
        saveLocal();
        renderQuiz();
      }
    };

    $("btn-finish").onclick = () => {
      if (answeredCount() === 0) {
        showToast("Odpowiedz przynajmniej na kilka pytań, aby zobaczyć wynik.");
        return;
      }
      state.selectedRadarSpec = null;
      state.selectedDetailSpec = null;
      setView("results");
    };

    // Keyboard navigation during quiz
    document.addEventListener("keydown", (e) => {
      if (state.view !== "quiz") return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      const keyMap = { "1": 2, "2": 1, "3": 0, "4": -1, "5": -2 };
      if (keyMap[e.key] !== undefined) {
        selectAnswer(keyMap[e.key]);
      } else if (e.key === "w" || e.key === "W") {
        $("btn-star-toggle").click();
      } else if (e.key === "ArrowLeft") {
        $("btn-prev").click();
      } else if (e.key === "ArrowRight") {
        if (state.currentIdx < DATA.questions.length - 1) $("btn-next").click();
        else if (answeredCount() > 0) $("btn-finish").click();
      }
    });
  }

  // --- Boot ---
  initTheme();
  bindEvents();

  if (tryLoadFromHash()) {
    setView("results");
  } else {
    loadLocal();
    setView("start");
  }
})();
