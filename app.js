(() => {
  const FALLBACK_CATEGORIES = [
    { id: "fisioterapia", name: "Fisioterapia", color: "#00A88F", isTeam: true },
    { id: "terapia-ocupacional", name: "Terapia Ocupacional", color: "#F59E0B", isTeam: true },
    { id: "enfermagem", name: "Enfermagem", color: "#00B4D8", isTeam: true },
    { id: "farmacia", name: "Farmácia", color: "#8B5CF6", isTeam: true },
    { id: "saude-coletiva", name: "Saúde Coletiva", color: "#16A34A", isTeam: true },
    { id: "diversos", name: "Diversos", color: "#EC4899", isTeam: false },
    { id: "fonoaudiologia", name: "Fonoaudiologia", color: "#3B82F6", isTeam: true }
  ];

  const CATEGORIES = window.CATEGORIES || FALLBACK_CATEGORIES;
  const CASES = window.CASES || [];
  const URGENCY_CASES = window.URGENCY_CASES || [];
  const TEAMS = CATEGORIES.filter((c) => c.isTeam);

  const state = {
    scores: Object.fromEntries(TEAMS.map((t) => [t.id, 0])),
    usedCaseIds: new Set(),
    wheelRotation: 0,
    isSpinning: false,
    caseSeconds: 60,
    caseInterval: null,
    urgencySeconds: 30,
    urgencyInterval: null,
    lastUrgencyId: null,
    gameFinished: false,
    championId: null,
    remainingRankedTeams: [],
    podium: {},
    nextPodiumPlace: 2,
    pendingTieGroup: [],
    tieChallengeReady: false,
    tieCardDrawn: false
  };

  const views = document.querySelectorAll(".view");
  const navButtons = document.querySelectorAll("[data-nav]");
  const btnHomeBrand = document.getElementById("btnHomeBrand");
  const btnStartGame = document.getElementById("btnStartGame");
  const wheelEl = document.getElementById("categoryWheel");
  const btnSpinWheel = document.getElementById("btnSpinWheel");
  const spinResultBanner = document.getElementById("spinResultBanner");
  const categoryButtonsEl = document.getElementById("categoryButtons");
  const scoreListEl = document.getElementById("scoreList");
  const btnResetScores = document.getElementById("btnResetScores");
  const btnResetUsed = document.getElementById("btnResetUsed");
  const podiumListEl = document.getElementById("podiumList");
  const podiumStatusEl = document.getElementById("podiumStatus");
  const btnResetGame = document.getElementById("btnResetGame");
  const btnPodiumTie = document.getElementById("btnPodiumTie");

  const caseModal = document.getElementById("caseModal");
  const btnCloseCaseModal = document.getElementById("btnCloseCaseModal");
  const btnDoneCaseModal = document.getElementById("btnDoneCaseModal");
  const caseCategoryBadge = document.getElementById("caseCategoryBadge");
  const caseIdBadge = document.getElementById("caseIdBadge");
  const caseModalTitle = document.getElementById("caseModalTitle");
  const caseDescription = document.getElementById("caseDescription");
  const caseTimerDisplay = document.getElementById("caseTimerDisplay");
  const btnToggleCaseTimer = document.getElementById("btnToggleCaseTimer");
  const btnResetCaseTimer = document.getElementById("btnResetCaseTimer");
  const btnRevealVerdict = document.getElementById("btnRevealVerdict");
  const caseVerdictContent = document.getElementById("caseVerdictContent");

  const btnDrawUrgency = document.getElementById("btnDrawUrgency");
  const urgencyCardBox = document.getElementById("urgencyCardBox");
  const urgencyTimerDisplay = document.getElementById("urgencyTimerDisplay");
  const btnToggleUrgencyTimer = document.getElementById("btnToggleUrgencyTimer");
  const btnResetUrgencyTimer = document.getElementById("btnResetUrgencyTimer");

  function formatTime(sec) {
    const safe = Math.max(0, sec);
    const m = String(Math.floor(safe / 60)).padStart(2, "0");
    const s = String(safe % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function showView(viewId) {
    if (viewId !== "view-urgency") stopUrgencyTimer();
    views.forEach((v) => v.classList.toggle("active", v.id === viewId));
  }

  function getAvailableCases(categoryName) {
    return CASES.filter((c) => c.category === categoryName && !state.usedCaseIds.has(c.id));
  }

  function formatRemainingLabel(count, total) {
    if (total === 0) return "0 casos";
    if (count <= 0) return "Sem casos restantes";
    if (count === 1) return "1 caso restante";
    return `${count}/${total} disponíveis`;
  }

  function getVerdictBadgeClass(verdict) {
    const v = String(verdict || "").toLowerCase();
    if (v.includes("ambos")) return "is-both";
    if (v.includes("burnout")) return "is-burnout";
    return "is-bug";
  }

  function buildVerdictHtml(item) {
    const badgeClass = getVerdictBadgeClass(item.verdict);
    return `
      <div class="verdict-item">
        <span class="verdict-label">Veredito do Auditor</span>
        <div>
          <span class="verdict-badge ${badgeClass}">${item.verdict.toUpperCase()}</span>
        </div>
      </div>
      <div class="verdict-item">
        <span class="verdict-label">Risco / Competência</span>
        <span>${item.risk}</span>
      </div>
      <div class="verdict-item">
        <span class="verdict-label">Conduta Ética</span>
        <span>${item.ethics}</span>
      </div>
    `;
  }

  function renderScores() {
    if (!scoreListEl) return;
    scoreListEl.innerHTML = "";

    TEAMS.forEach((team) => {
      const row = document.createElement("div");
      row.className = "score-row";

      const teamWrap = document.createElement("div");
      teamWrap.className = "score-team";

      const swatch = document.createElement("span");
      swatch.className = "score-swatch";
      swatch.style.backgroundColor = team.color;

      const nameSpan = document.createElement("span");
      nameSpan.textContent = team.name;

      teamWrap.append(swatch, nameSpan);

      const controls = document.createElement("div");
      controls.className = "score-controls";

      const btnMinus = document.createElement("button");
      btnMinus.type = "button";
      btnMinus.className = "btn btn-ghost btn-xs";
      btnMinus.textContent = "-1";
      btnMinus.disabled = state.gameFinished;
      btnMinus.addEventListener("click", () => {
        if (state.gameFinished) return;
        state.scores[team.id] = Math.max(0, state.scores[team.id] - 1);
        renderScores();
      });

      const valSpan = document.createElement("span");
      valSpan.className = "score-val";
      valSpan.textContent = String(state.scores[team.id]);

      const btnPlus = document.createElement("button");
      btnPlus.type = "button";
      btnPlus.className = "btn btn-primary btn-xs";
      btnPlus.textContent = "+1";
      btnPlus.disabled = state.gameFinished;
      btnPlus.addEventListener("click", () => {
        if (state.gameFinished) return;
        state.scores[team.id] += 1;
        if (state.scores[team.id] >= 10) {
          finishGame(team);
        } else {
          renderScores();
        }
      });

      controls.append(btnMinus, valSpan, btnPlus);
      row.append(teamWrap, controls);
      scoreListEl.appendChild(row);
    });
  }

  function renderPodium() {
    if (!podiumListEl) return;
    const places = [
      { place: 1, label: "1º LUGAR", icon: "🥇", className: "podium-first" },
      { place: 2, label: "2º LUGAR", icon: "🥈", className: "podium-second" },
      { place: 3, label: "3º LUGAR", icon: "🥉", className: "podium-third" }
    ];

    podiumListEl.innerHTML = places.map(({ place, label, icon, className }) => {
      const team = state.podium[place];
      const isPending = !team && state.pendingTieGroup.length && place === state.nextPodiumPlace;
      const content = team
        ? `<strong>${team.name}</strong><span>${state.scores[team.id]} pontos</span>`
        : isPending
          ? `<strong>Desempate necessário</strong><span>${state.pendingTieGroup.map((t) => t.name).join(" × ")}</span>`
          : `<strong>A definir</strong><span>—</span>`;
      return `<article class="podium-place ${className}"><div class="podium-medal">${icon}</div><div class="podium-info"><span class="podium-label">${label}</span>${content}</div></article>`;
    }).join("");

    if (podiumStatusEl) {
      if (state.pendingTieGroup.length) {
        podiumStatusEl.textContent = `Empate entre ${state.pendingTieGroup.map((t) => t.name).join(" e ")}. O desafio de urgência definirá o ${state.nextPodiumPlace}º lugar.`;
      } else {
        podiumStatusEl.textContent = "Partida encerrada! A classificação final está definida.";
      }
    }
    if (btnPodiumTie) btnPodiumTie.hidden = !state.pendingTieGroup.length;
  }

  function advancePodium() {
    while (state.nextPodiumPlace <= 3 && state.remainingRankedTeams.length) {
      state.remainingRankedTeams.sort((a, b) => state.scores[b.id] - state.scores[a.id]);
      const highestScore = state.scores[state.remainingRankedTeams[0].id];
      const tiedTeams = state.remainingRankedTeams.filter((team) => state.scores[team.id] === highestScore);

      if (tiedTeams.length > 1) {
        state.pendingTieGroup = tiedTeams;
        state.tieChallengeReady = false;
        renderPodium();
        return;
      }

      const winner = tiedTeams[0];
      state.podium[state.nextPodiumPlace] = winner;
      state.remainingRankedTeams = state.remainingRankedTeams.filter((team) => team.id !== winner.id);
      state.nextPodiumPlace += 1;
    }

    state.pendingTieGroup = [];
    state.tieChallengeReady = false;
    state.tieCardDrawn = false;
    renderPodium();
  }

  function finishGame(champion) {
    if (state.gameFinished) return;
    state.gameFinished = true;
    state.championId = champion.id;
    state.podium = { 1: champion };
    state.remainingRankedTeams = TEAMS.filter((team) => team.id !== champion.id);
    state.nextPodiumPlace = 2;
    state.pendingTieGroup = [];
    state.tieChallengeReady = false;
    stopCaseTimer();
    stopUrgencyTimer();
    if (caseModal) caseModal.classList.remove("open");
    if (btnDrawUrgency) btnDrawUrgency.textContent = "⚡ Sortear Carta para Desempate";
    advancePodium();
    renderScores();
    renderCategoryButtons();
    showView("view-podium");
  }

  function resetGame() {
    TEAMS.forEach((team) => { state.scores[team.id] = 0; });
    state.usedCaseIds.clear();
    state.lastUrgencyId = null;
    resetCaseTimer();
    resetUrgencyTimer();
    state.gameFinished = false;
    state.championId = null;
    state.remainingRankedTeams = [];
    state.podium = {};
    state.nextPodiumPlace = 2;
    state.pendingTieGroup = [];
    state.tieChallengeReady = false;
    state.tieCardDrawn = false;
    if (btnDrawUrgency) btnDrawUrgency.textContent = "⚡ Sortear Caso de Urgência";
    renderScores();
    renderCategoryButtons();
    showView("view-board");
  }

  function resolvePodiumTie(teamId) {
    if (!state.gameFinished || !state.tieChallengeReady) return;
    const selectedTeam = state.pendingTieGroup.find((team) => team.id === teamId);
    if (!selectedTeam) return;

    state.podium[state.nextPodiumPlace] = selectedTeam;
    state.remainingRankedTeams = state.remainingRankedTeams.filter((team) => team.id !== selectedTeam.id);
    state.nextPodiumPlace += 1;
    state.pendingTieGroup = [];
    state.tieChallengeReady = false;
    state.tieCardDrawn = false;
    const oldTieChoice = document.querySelector(".tie-break-choice");
    if (oldTieChoice) oldTieChoice.remove();
    advancePodium();
    showView("view-podium");
  }

  function renderCategoryButtons() {
    if (!categoryButtonsEl) return;
    categoryButtonsEl.innerHTML = "";

    CATEGORIES.forEach((cat) => {
      const total = CASES.filter((c) => c.category === cat.name).length;
      const remaining = getAvailableCases(cat.name).length;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-btn";
      btn.style.backgroundColor = cat.color;
      btn.disabled = remaining === 0 || state.gameFinished;

      const titleEl = document.createElement("span");
      titleEl.textContent = cat.name;

      const subEl = document.createElement("small");
      subEl.textContent = formatRemainingLabel(remaining, total);

      btn.append(titleEl, subEl);
      btn.addEventListener("click", () => openCaseForCategory(cat));
      categoryButtonsEl.appendChild(btn);
    });
  }

  function renderWheel() {
    const sliceDeg = 360 / CATEGORIES.length;
    if (wheelEl) {
      const stops = CATEGORIES.map((c, idx) => {
        const start = (idx * sliceDeg).toFixed(4);
        const end = ((idx + 1) * sliceDeg).toFixed(4);
        return `${c.color} ${start}deg ${end}deg`;
      });
      wheelEl.style.background = `conic-gradient(${stops.join(", ")})`;
    }
  }

  function stopCaseTimer() {
    if (state.caseInterval) {
      clearInterval(state.caseInterval);
      state.caseInterval = null;
    }
    if (btnToggleCaseTimer) btnToggleCaseTimer.textContent = "Iniciar 60s";
  }

  function resetCaseTimer() {
    stopCaseTimer();
    state.caseSeconds = 60;
    if (caseTimerDisplay) caseTimerDisplay.textContent = formatTime(state.caseSeconds);
  }

  function toggleCaseTimer() {
    if (state.caseInterval) {
      stopCaseTimer();
      return;
    }
    if (state.caseSeconds <= 0) state.caseSeconds = 60;
    if (btnToggleCaseTimer) btnToggleCaseTimer.textContent = "Pausar";
    state.caseInterval = setInterval(() => {
      state.caseSeconds -= 1;
      if (caseTimerDisplay) caseTimerDisplay.textContent = formatTime(state.caseSeconds);
      if (state.caseSeconds <= 0) {
        stopCaseTimer();
      }
    }, 1000);
  }

  function openCaseForCategory(cat) {
    if (state.gameFinished) return;
    const available = getAvailableCases(cat.name);
    if (!available.length) {
      if (spinResultBanner) {
        spinResultBanner.innerHTML = `Não há mais casos disponíveis em <strong>${cat.name}</strong>. Clique em <strong>Liberar Casos Usados</strong>.`;
      }
      renderCategoryButtons();
      return;
    }

    const chosen = available[Math.floor(Math.random() * available.length)];
    state.usedCaseIds.add(chosen.id);
    renderCategoryButtons();

    if (caseCategoryBadge) {
      caseCategoryBadge.textContent = cat.name.toUpperCase();
      caseCategoryBadge.style.backgroundColor = cat.color;
    }
    if (caseIdBadge) caseIdBadge.textContent = chosen.id;
    if (caseModalTitle) caseModalTitle.textContent = chosen.title || "Caso em Análise";
    if (caseDescription) caseDescription.textContent = chosen.prompt;
    if (caseVerdictContent) {
      caseVerdictContent.innerHTML = buildVerdictHtml(chosen);
      caseVerdictContent.hidden = true;
    }
    if (btnRevealVerdict) btnRevealVerdict.textContent = "Revelar Veredito do Auditor";

    resetCaseTimer();
    if (caseModal) caseModal.classList.add("open");
  }

  function closeCaseModal() {
    stopCaseTimer();
    if (caseModal) caseModal.classList.remove("open");
  }

  function spinWheel() {
    if (state.gameFinished || state.isSpinning) return;
    const withCases = CATEGORIES.filter((c) => getAvailableCases(c.name).length > 0);
    if (!withCases.length) {
      if (spinResultBanner) {
        spinResultBanner.innerHTML = `Todos os casos já foram usados! Clique em <strong>Liberar Casos Usados</strong>.`;
      }
      return;
    }

    state.isSpinning = true;
    if (spinResultBanner) {
      spinResultBanner.textContent = "Girando a roda do plantão...";
    }

    const sliceDeg = 360 / CATEGORIES.length;
    const picked = withCases[Math.floor(Math.random() * withCases.length)];
    const randomIndex = CATEGORIES.findIndex((c) => c.id === picked.id);

    const targetAngle = (360 - (randomIndex * sliceDeg + sliceDeg / 2)) % 360;
    const extraSpins = 5 * 360;
    const currentMod = ((state.wheelRotation % 360) + 360) % 360;
    const delta = ((targetAngle - currentMod + 360) % 360) + extraSpins;

    state.wheelRotation += delta;
    if (wheelEl) {
      wheelEl.style.transition = "transform 2.4s cubic-bezier(0.18, 0.89, 0.32, 1)";
      wheelEl.style.transform = `rotate(${state.wheelRotation}deg)`;
    }

    setTimeout(() => {
      state.isSpinning = false;
      const winner = CATEGORIES[randomIndex];
      const ruleNote =
        winner.name === "Diversos"
          ? "Rodada aberta! Todas as equipes disputam."
          : `Vez da equipe de <strong>${winner.name}</strong>.`;

      if (spinResultBanner) {
        spinResultBanner.innerHTML = `Categoria sorteada: <strong style="color:${winner.color}">${winner.name}</strong> — ${ruleNote}`;
      }
      openCaseForCategory(winner);
    }, 2450);
  }

  function stopUrgencyTimer() {
    if (state.urgencyInterval) {
      clearInterval(state.urgencyInterval);
      state.urgencyInterval = null;
    }
    if (btnToggleUrgencyTimer) btnToggleUrgencyTimer.textContent = "Iniciar 30s";
  }

  function resetUrgencyTimer() {
    stopUrgencyTimer();
    state.urgencySeconds = 30;
    if (state.gameFinished && state.pendingTieGroup.length) {
      state.tieChallengeReady = false;
      document.querySelectorAll(".tie-team-options button").forEach((button) => { button.disabled = true; });
    }
    if (urgencyTimerDisplay) urgencyTimerDisplay.textContent = formatTime(state.urgencySeconds);
  }

  function toggleUrgencyTimer() {
    if (state.urgencyInterval) {
      stopUrgencyTimer();
      return;
    }
    if (state.urgencySeconds <= 0) state.urgencySeconds = 30;
    if (btnToggleUrgencyTimer) btnToggleUrgencyTimer.textContent = "Pausar";
    state.urgencyInterval = setInterval(() => {
      state.urgencySeconds -= 1;
      if (urgencyTimerDisplay) urgencyTimerDisplay.textContent = formatTime(state.urgencySeconds);
      if (state.urgencySeconds <= 0) {
        stopUrgencyTimer();
        if (state.gameFinished && state.pendingTieGroup.length && state.tieCardDrawn) {
          state.tieChallengeReady = true;
          document.querySelectorAll(".tie-team-options button").forEach((button) => { button.disabled = false; });
        }
      }
    }, 1000);
  }

  function drawUrgencyCase() {
    if (!URGENCY_CASES.length) return;
    let pool = URGENCY_CASES;
    if (URGENCY_CASES.length > 1 && state.lastUrgencyId) {
      pool = URGENCY_CASES.filter((u) => u.id !== state.lastUrgencyId);
    }
    const item = pool[Math.floor(Math.random() * pool.length)];
    state.lastUrgencyId = item.id;
    resetUrgencyTimer();
    state.tieCardDrawn = state.gameFinished && state.pendingTieGroup.length > 0;

    if (urgencyCardBox) {
      urgencyCardBox.classList.remove("urgency-empty-card");
      urgencyCardBox.innerHTML = `
        <div class="case-prompt-label">${item.id} • DESAFIO DE URGÊNCIA</div>
        <p class="case-text">${item.prompt}</p>
        <div class="debate-strip">
          <strong>Debate rápido (30s):</strong>
          <span>É Bug, Burnout ou Ambos? Qual o risco e a conduta ética imediata no SUS?</span>
        </div>
        <div class="verdict-reveal-box">
          <button type="button" class="btn btn-secondary btn-sm" id="btnToggleUrgencyVerdict">
            Revelar Veredito do Auditor
          </button>
          <div id="urgencyVerdictText" class="verdict-answer" hidden>${buildVerdictHtml(item)}</div>
        </div>
      `;

      const btnToggleVerdict = document.getElementById("btnToggleUrgencyVerdict");
      const verdictText = document.getElementById("urgencyVerdictText");
      if (btnToggleVerdict && verdictText) {
        btnToggleVerdict.addEventListener("click", () => {
          verdictText.hidden = !verdictText.hidden;
          btnToggleVerdict.textContent = verdictText.hidden
            ? "Revelar Veredito do Auditor"
            : "Ocultar Veredito do Auditor";
        });
      }

      if (state.gameFinished && state.pendingTieGroup.length) {
        state.tieChallengeReady = false;
        const tieOptions = document.createElement("div");
        tieOptions.className = "tie-break-choice";
        tieOptions.innerHTML = `<strong>Quem venceu o desafio de urgência?</strong><p>Inicie e conclua os 30 segundos. Depois, o Auditor Chefe poderá selecionar a equipe vencedora para definir o ${state.nextPodiumPlace}º lugar.</p>`;
        const options = document.createElement("div");
        options.className = "tie-team-options";
        state.pendingTieGroup.forEach((team) => {
          const choice = document.createElement("button");
          choice.type = "button";
          choice.className = "btn btn-primary btn-sm";
          choice.textContent = team.name;
          choice.disabled = true;
          choice.addEventListener("click", () => resolvePodiumTie(team.id));
          options.appendChild(choice);
        });
        tieOptions.appendChild(options);
        urgencyCardBox.appendChild(tieOptions);
      }
    }
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav");
      if (target) showView(target);
    });
  });

  if (btnHomeBrand) {
    btnHomeBrand.addEventListener("click", () => showView("view-home"));
    btnHomeBrand.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showView("view-home");
      }
    });
  }

  if (btnStartGame) btnStartGame.addEventListener("click", () => showView("view-board"));
  if (btnSpinWheel) btnSpinWheel.addEventListener("click", spinWheel);

  if (btnResetScores) btnResetScores.addEventListener("click", resetGame);
  if (btnResetGame) btnResetGame.addEventListener("click", resetGame);

  if (btnResetUsed) {
    btnResetUsed.addEventListener("click", () => {
      state.usedCaseIds.clear();
      renderCategoryButtons();
      if (spinResultBanner) {
        spinResultBanner.innerHTML = "Casos liberados! Clique em <strong>GIRAR</strong> ou escolha uma categoria.";
      }
    });
  }

  if (btnCloseCaseModal) btnCloseCaseModal.addEventListener("click", closeCaseModal);
  if (btnDoneCaseModal) btnDoneCaseModal.addEventListener("click", closeCaseModal);
  if (caseModal) {
    caseModal.addEventListener("click", (e) => {
      if (e.target === caseModal) closeCaseModal();
    });
  }
  if (btnToggleCaseTimer) btnToggleCaseTimer.addEventListener("click", toggleCaseTimer);
  if (btnResetCaseTimer) btnResetCaseTimer.addEventListener("click", resetCaseTimer);
  if (btnRevealVerdict) {
    btnRevealVerdict.addEventListener("click", () => {
      if (caseVerdictContent) {
        caseVerdictContent.hidden = !caseVerdictContent.hidden;
        btnRevealVerdict.textContent = caseVerdictContent.hidden
          ? "Revelar Veredito do Auditor"
          : "Ocultar Veredito do Auditor";
      }
    });
  }

  if (btnDrawUrgency) btnDrawUrgency.addEventListener("click", drawUrgencyCase);
  if (btnToggleUrgencyTimer) btnToggleUrgencyTimer.addEventListener("click", toggleUrgencyTimer);
  if (btnResetUrgencyTimer) btnResetUrgencyTimer.addEventListener("click", resetUrgencyTimer);

  renderWheel();
  renderCategoryButtons();
  renderScores();
  resetCaseTimer();
  resetUrgencyTimer();
})();
