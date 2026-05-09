(function () {
  "use strict";

  const STORAGE_KEY = "educaplay_kids_progress_v3";
  const MAX_REPORT_ITEMS = 18;

  const app = document.querySelector("#app");
  const backBtn = document.querySelector("#backBtn");
  const soundBtn = document.querySelector("#soundBtn");
  const resetBtn = document.querySelector("#resetBtn");
  const fullscreenBtn = document.querySelector("#fullscreenBtn");
  const reportBtn = document.querySelector("#reportBtn");
  const data = window.GAME_DATA;

  const state = {
    screen: "home",
    subjectId: "matematica",
    phaseIndex: 0,
    questionIndex: 0,
    selectedAnswer: null,
    isAnswered: false,
    score: 0,
    review: [],
    soundEnabled: true
  };

  let progress = loadProgress();
  let toastTimer = null;

  init();

  function init() {
    updateTvMode();
    renderHome();

    app.addEventListener("click", handleAppClick);
    backBtn.addEventListener("click", goBack);
    reportBtn.addEventListener("click", renderReport);
    soundBtn.addEventListener("click", toggleSound);
    resetBtn.addEventListener("click", resetProgress);
    fullscreenBtn.addEventListener("click", toggleFullscreen);
    document.addEventListener("keydown", handleKeyboard);
    window.addEventListener("resize", updateTvMode);
  }

  function updateTvMode() {
    const isLargeScreen = window.innerWidth >= 1500 || window.matchMedia("(min-width: 1200px) and (min-height: 750px)").matches;
    document.body.classList.toggle("is-tv-mode", isLargeScreen);
  }

  function loadProgress() {
    const defaultProgress = buildDefaultProgress();

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || typeof saved !== "object") return defaultProgress;

      const merged = buildDefaultProgress();

      Object.keys(merged.subjects).forEach((subjectId) => {
        const savedSubject = saved.subjects && saved.subjects[subjectId];
        if (!savedSubject) return;

        merged.subjects[subjectId].unlockedPhaseIndex = Number.isInteger(savedSubject.unlockedPhaseIndex)
          ? clamp(savedSubject.unlockedPhaseIndex, 0, merged.subjects[subjectId].starsByPhase.length - 1)
          : 0;

        merged.subjects[subjectId].starsByPhase = normalizeArray(
          savedSubject.starsByPhase,
          merged.subjects[subjectId].starsByPhase.length,
          0
        );

        merged.subjects[subjectId].bestScores = normalizeArray(
          savedSubject.bestScores,
          merged.subjects[subjectId].bestScores.length,
          0
        );
      });

      merged.answerLog = Array.isArray(saved.answerLog) ? saved.answerLog.slice(-500) : [];
      return merged;
    } catch (error) {
      return defaultProgress;
    }
  }

  function buildDefaultProgress() {
    return {
      subjects: data.subjects.reduce((acc, subject) => {
        acc[subject.id] = {
          unlockedPhaseIndex: 0,
          starsByPhase: Array(subject.phases.length).fill(0),
          bestScores: Array(subject.phases.length).fill(0)
        };
        return acc;
      }, {}),
      answerLog: []
    };
  }

  function normalizeArray(value, length, fallback) {
    const array = Array.isArray(value) ? value.slice(0, length).map((item) => Number(item || 0)) : [];
    while (array.length < length) array.push(fallback);
    return array;
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function getSubject(subjectId = state.subjectId) {
    return data.subjects.find((subject) => subject.id === subjectId) || data.subjects[0];
  }

  function getSubjectProgress(subjectId = state.subjectId) {
    if (!progress.subjects[subjectId]) {
      const subject = getSubject(subjectId);
      progress.subjects[subjectId] = {
        unlockedPhaseIndex: 0,
        starsByPhase: Array(subject.phases.length).fill(0),
        bestScores: Array(subject.phases.length).fill(0)
      };
    }
    return progress.subjects[subjectId];
  }

  function getAvailableSubjects() {
    return data.subjects.filter((subject) => subject.available);
  }

  function getTotalQuestions(subject) {
    return subject.phases.reduce((total, phase) => total + phase.questions.length, 0);
  }

  function getAllTotalQuestions() {
    return data.subjects.reduce((total, subject) => total + getTotalQuestions(subject), 0);
  }

  function getTotalStars() {
    return Object.values(progress.subjects).reduce((total, subjectProgress) => {
      return total + subjectProgress.starsByPhase.reduce((sum, stars) => sum + Number(stars || 0), 0);
    }, 0);
  }

  function getCompletedPhases(subjectId) {
    return getSubjectProgress(subjectId).starsByPhase.filter((stars) => stars > 0).length;
  }

  function getNextPlayablePhase(subjectId) {
    const subject = getSubject(subjectId);
    const subjectProgress = getSubjectProgress(subjectId);

    const firstIncomplete = subjectProgress.starsByPhase.findIndex((stars, index) => {
      return stars === 0 && index <= subjectProgress.unlockedPhaseIndex;
    });

    if (firstIncomplete !== -1) return firstIncomplete;
    return subject.phases.length > 0 ? 0 : -1;
  }

  function renderHome() {
    state.screen = "home";
    setBackVisibility(false);

    app.innerHTML = `
      <section class="panel hero" aria-labelledby="home-title">
        <div>
          <span class="eyebrow">🎮 Plataforma educativa anual</span>
          <h1 id="home-title">Escolha uma disciplina e comece a aventura!</h1>
          <p>
            Agora são 5 disciplinas, 10 fases por disciplina e 5 questões por fase.
            A experiência continua responsiva para celular, tablet, notebook, desktop e Smart TV.
          </p>

          <div class="actions">
            <button class="primary-button" type="button" data-action="quick-start">Começar Matemática 🚀</button>
            <button class="secondary-button" type="button" data-action="open-report">Ver relatório 📊</button>
            <button class="secondary-button" type="button" data-action="speak-intro">Ouvir apresentação 🔈</button>
          </div>
        </div>

        <div class="hero-art" aria-hidden="true">
          <div class="planet"></div>
        </div>
      </section>

      <section class="stat-grid" aria-label="Resumo geral do progresso">
        <div class="stat-card">
          <strong>${getTotalStars()}</strong>
          <span>estrelas conquistadas</span>
        </div>
        <div class="stat-card">
          <strong>${getAvailableSubjects().length}</strong>
          <span>disciplinas ativas</span>
        </div>
        <div class="stat-card">
          <strong>${getAllTotalQuestions()}</strong>
          <span>questões cadastradas</span>
        </div>
      </section>

      <section aria-labelledby="subjects-title">
        <div class="section-head">
          <div>
            <h2 id="subjects-title">Disciplinas</h2>
            <p>Cada disciplina possui 10 fases para apoiar várias aulas ao longo do ano letivo.</p>
          </div>
        </div>
        <div class="subject-grid">
          ${data.subjects.map(renderSubjectCard).join("")}
        </div>
      </section>
    `;

    focusApp();
  }

  function renderSubjectCard(subject) {
    const subjectProgress = getSubjectProgress(subject.id);
    const totalQuestions = getTotalQuestions(subject);
    const completed = getCompletedPhases(subject.id);
    const disabled = !subject.available;

    return `
      <button class="card-button" type="button" data-action="select-subject" data-subject="${escapeHTML(subject.id)}" ${disabled ? "disabled" : ""}>
        <div>
          <div class="card-button__icon" style="background:${hexToSoft(subject.color)}" aria-hidden="true">${subject.icon}</div>
          <h3>${escapeHTML(subject.title)}</h3>
          <p>${escapeHTML(subject.description)}</p>
        </div>
        <div>
          <div class="stars" aria-label="${sumArray(subjectProgress.starsByPhase)} estrelas nesta disciplina">
            ⭐ ${sumArray(subjectProgress.starsByPhase)}
          </div>
          <div class="card-meta">
            <span class="badge ${disabled ? "badge--locked" : ""}">${disabled ? "🔒 Em breve" : "▶️ Jogar"}</span>
            <span class="badge">${completed}/${subject.phases.length || 0} fases</span>
            <span class="badge">${totalQuestions} questões</span>
          </div>
        </div>
      </button>
    `;
  }

  function renderPhaseSelect(subjectId = state.subjectId) {
    const subject = getSubject(subjectId);
    state.screen = "phases";
    state.subjectId = subject.id;
    setBackVisibility(true);

    const subjectProgress = getSubjectProgress(subject.id);

    app.innerHTML = `
      <section class="panel" aria-labelledby="phase-title">
        <span class="eyebrow">${subject.icon} ${escapeHTML(subject.shortTitle)}</span>
        <h1 id="phase-title">Escolha uma fase</h1>
        <p class="lead">Complete cada fase para desbloquear a próxima. Para avançar, conquiste pelo menos uma estrela.</p>

        <section class="stat-grid" aria-label="Resumo da disciplina">
          <div class="stat-card">
            <strong>${sumArray(subjectProgress.starsByPhase)}</strong>
            <span>estrelas em ${escapeHTML(subject.title)}</span>
          </div>
          <div class="stat-card">
            <strong>${getCompletedPhases(subject.id)}/${subject.phases.length}</strong>
            <span>fases com estrela</span>
          </div>
          <div class="stat-card">
            <strong>${getTotalQuestions(subject)}</strong>
            <span>questões nesta disciplina</span>
          </div>
        </section>

        <div class="section-head">
          <div>
            <h2>Fases disponíveis</h2>
            <p>Funciona com toque, mouse, teclado e controle remoto.</p>
          </div>
        </div>

        <div class="phase-grid">
          ${subject.phases.map((phase, index) => renderPhaseCard(subject, phase, index)).join("")}
        </div>
      </section>
    `;

    focusApp();
  }

  function renderPhaseCard(subject, phase, index) {
    const subjectProgress = getSubjectProgress(subject.id);
    const locked = index > subjectProgress.unlockedPhaseIndex;
    const stars = subjectProgress.starsByPhase[index] || 0;
    const status = locked ? "🔒 Bloqueada" : stars > 0 ? "✅ Jogar novamente" : "▶️ Jogar";

    return `
      <button class="card-button" type="button" data-action="start-phase" data-phase="${index}" ${locked ? "disabled" : ""}>
        <div>
          <div class="card-button__icon" style="background:${hexToSoft(subject.color)}" aria-hidden="true">${phase.icon}</div>
          <h3>Fase ${index + 1}: ${escapeHTML(phase.title)}</h3>
          <p>${escapeHTML(phase.description)}</p>
        </div>
        <div>
          <div class="stars" aria-label="${stars} de 3 estrelas">${starsText(stars)}</div>
          <div class="card-meta">
            <span class="badge ${locked ? "badge--locked" : ""}">${status}</span>
            <span class="badge">${phase.questions.length} questões</span>
          </div>
        </div>
      </button>
    `;
  }

  function startPhase(phaseIndex) {
    const subject = getSubject();
    const subjectProgress = getSubjectProgress(subject.id);

    if (!subject.available || phaseIndex > subjectProgress.unlockedPhaseIndex) {
      playTone(false);
      showToast("Essa fase ainda está bloqueada. Ganhe pelo menos uma estrela na fase anterior.");
      return;
    }

    state.screen = "game";
    state.phaseIndex = phaseIndex;
    state.questionIndex = 0;
    state.selectedAnswer = null;
    state.isAnswered = false;
    state.score = 0;
    state.review = [];

    setBackVisibility(true);
    renderQuestion();
  }

  function renderQuestion() {
    const subject = getSubject();
    const phase = subject.phases[state.phaseIndex];
    const question = phase.questions[state.questionIndex];
    const currentNumber = state.questionIndex + 1;
    const total = phase.questions.length;
    const progressPercent = (state.questionIndex / total) * 100;

    app.innerHTML = `
      <section class="game-card" aria-labelledby="question-title">
        <div class="game-head">
          <div>
            <div class="game-meta">
              <span class="badge">${subject.icon} ${escapeHTML(subject.title)}</span>
              <span class="badge">${phase.icon} Fase ${state.phaseIndex + 1}</span>
              <span class="badge">⭐ ${state.score}</span>
              <span class="badge">🧩 ${currentNumber}/${total}</span>
            </div>
            <h1 id="question-title">${escapeHTML(phase.title)}</h1>
          </div>
          <button class="pill-button" type="button" data-action="speak-question">Ouvir pergunta 🔈</button>
        </div>

        <div class="progress-wrap" aria-label="Progresso da fase">
          <div class="progress-bar" style="width: ${progressPercent}%"></div>
        </div>

        <div class="question-layout">
          <div class="visual-panel" aria-label="Ilustração da questão">
            <div class="visual-content ${isLongVisual(question.visual) ? "is-text" : ""}">${escapeHTML(question.visual)}</div>
          </div>

          <div class="question-panel">
            <div class="question-count">Pergunta ${currentNumber} de ${total} • Habilidade: ${escapeHTML(question.skill || "Geral")}</div>
            <p class="question-text">${escapeHTML(question.question)}</p>

            <div class="choice-grid" role="group" aria-label="Alternativas">
              ${question.options.map((option, index) => renderChoiceButton(question, option, index)).join("")}
            </div>

            ${state.isAnswered ? renderFeedback(question) : ""}
          </div>
        </div>
      </section>
    `;

    if (!state.isAnswered) focusFirstChoice();
  }

  function renderChoiceButton(question, option, index) {
    const selected = state.selectedAnswer === option;
    const isCorrect = option === question.answer;
    let statusClass = "";

    if (state.isAnswered && isCorrect) statusClass = "is-correct";
    if (state.isAnswered && selected && !isCorrect) statusClass = "is-wrong";

    return `
      <button
        class="choice-button ${statusClass}"
        type="button"
        data-action="answer"
        data-answer="${escapeHTML(JSON.stringify(option))}"
        ${state.isAnswered ? "disabled" : ""}
      >
        <span aria-hidden="true">${index + 1}.</span> ${escapeHTML(option)}
      </button>
    `;
  }

  function renderFeedback(question) {
    const correct = state.selectedAnswer === question.answer;
    const lastQuestion = state.questionIndex === getSubject().phases[state.phaseIndex].questions.length - 1;

    return `
      <div class="feedback ${correct ? "is-success" : "is-danger"}" role="status">
        <strong>${correct ? "✅ Muito bem! Resposta correta!" : "💡 Quase lá! Vamos aprender juntos."}</strong>
        <p>${escapeHTML(question.explanation)}</p>
        <div class="feedback-actions">
          <button class="primary-button" type="button" data-action="next-question">
            ${lastQuestion ? "Ver resultado 🏆" : "Próxima pergunta ➜"}
          </button>
        </div>
      </div>
    `;
  }

  function answerQuestion(answer) {
    if (state.isAnswered) return;

    const subject = getSubject();
    const phase = subject.phases[state.phaseIndex];
    const question = phase.questions[state.questionIndex];
    const correct = answer === question.answer;

    state.selectedAnswer = answer;
    state.isAnswered = true;

    if (correct) {
      state.score += 1;
      playTone(true);
      launchConfetti(["⭐", "✨", "🎉", "🌟"], 18);
    } else {
      playTone(false);
    }

    const record = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      date: new Date().toISOString(),
      subjectId: subject.id,
      subjectTitle: subject.title,
      phaseIndex: state.phaseIndex,
      phaseTitle: phase.title,
      questionIndex: state.questionIndex,
      question: question.question,
      visual: question.visual,
      selected: answer,
      correctAnswer: question.answer,
      isCorrect: correct,
      skill: question.skill || "Geral",
      explanation: question.explanation
    };

    state.review.push(record);
    progress.answerLog.push(record);
    progress.answerLog = progress.answerLog.slice(-500);
    saveProgress();

    renderQuestion();
  }

  function nextQuestion() {
    const phase = getSubject().phases[state.phaseIndex];

    if (state.questionIndex < phase.questions.length - 1) {
      state.questionIndex += 1;
      state.selectedAnswer = null;
      state.isAnswered = false;
      renderQuestion();
      return;
    }

    finishPhase();
  }

  function finishPhase() {
    const subject = getSubject();
    const phase = subject.phases[state.phaseIndex];
    const total = phase.questions.length;
    const stars = calculateStars(state.score, total);
    const subjectProgress = getSubjectProgress(subject.id);
    const previousStars = subjectProgress.starsByPhase[state.phaseIndex] || 0;

    subjectProgress.starsByPhase[state.phaseIndex] = Math.max(previousStars, stars);
    subjectProgress.bestScores[state.phaseIndex] = Math.max(subjectProgress.bestScores[state.phaseIndex] || 0, state.score);

    if (stars >= 1 && state.phaseIndex < subject.phases.length - 1) {
      subjectProgress.unlockedPhaseIndex = Math.max(subjectProgress.unlockedPhaseIndex, state.phaseIndex + 1);
    }

    saveProgress();

    if (stars > 0) {
      playVictory();
      launchConfetti(["⭐", "🎉", "🏆", "✨", "💛"], 45);
    }

    renderResult(stars);
  }

  function renderResult(stars) {
    state.screen = "result";

    const subject = getSubject();
    const phase = subject.phases[state.phaseIndex];
    const total = phase.questions.length;
    const canGoNext = state.phaseIndex < subject.phases.length - 1 && state.phaseIndex + 1 <= getSubjectProgress(subject.id).unlockedPhaseIndex;

    const message = stars === 3
      ? "Excelente! Você brilhou nessa fase!"
      : stars === 2
        ? "Muito bom! Você está aprendendo muito!"
        : stars === 1
          ? "Boa! Você desbloqueou a próxima fase. Continue treinando!"
          : "Não desista! Tente novamente para ganhar uma estrela e avançar.";

    const phaseReport = buildReportData(state.review);

    app.innerHTML = `
      <section class="result-card" aria-labelledby="result-title">
        <div class="result-icon" aria-hidden="true">${stars > 0 ? "🏆" : "🦉"}</div>
        <span class="eyebrow">${subject.icon} ${escapeHTML(subject.title)} • ${phase.icon} ${escapeHTML(phase.title)}</span>
        <h1 id="result-title">Resultado da fase</h1>
        <div class="score-big">${state.score}/${total}</div>
        <div class="stars" aria-label="${stars} de 3 estrelas">${starsText(stars)}</div>
        <p>${message}</p>

        <section class="report-grid" aria-label="Resumo da fase">
          <div class="stat-card"><strong>${phaseReport.correct}</strong><span>acertos nesta fase</span></div>
          <div class="stat-card"><strong>${phaseReport.wrong}</strong><span>erros nesta fase</span></div>
          <div class="stat-card"><strong>${phaseReport.percent}%</strong><span>aproveitamento</span></div>
        </section>

        ${renderImprovementSummary(phaseReport)}

        <div class="result-actions">
          <button class="primary-button" type="button" data-action="retry-phase">Jogar novamente 🔁</button>
          <button class="secondary-button" type="button" data-action="phase-menu">Escolher fase 🏠</button>
          <button class="secondary-button" type="button" data-action="open-report">Relatório completo 📊</button>
          ${canGoNext ? `<button class="secondary-button" type="button" data-action="next-phase">Próxima fase ➜</button>` : ""}
        </div>

        <div class="review-list" aria-label="Revisão das respostas">
          ${state.review.map((item, index) => renderReviewItem(item, index)).join("")}
        </div>
      </section>
    `;

    focusApp();
  }

  function renderReport() {
    state.screen = "report";
    setBackVisibility(true);

    const history = progress.answerLog || [];
    const report = buildReportData(history);
    const bySubject = groupReport(history, "subjectTitle");
    const bySkill = groupReport(history, "skill");
    const wrongItems = history.filter((item) => !item.isCorrect).slice(-MAX_REPORT_ITEMS).reverse();

    app.innerHTML = `
      <section class="panel" aria-labelledby="report-title">
        <span class="eyebrow">📊 Relatório pedagógico</span>
        <h1 id="report-title">Resumo de aprendizagem</h1>
        <p class="lead">
          Este relatório mostra acertos, erros e habilidades que merecem reforço. Ele é atualizado a cada resposta da criança.
        </p>

        ${history.length === 0 ? `
          <div class="feedback is-danger" role="status">
            <strong>💡 Ainda não há respostas registradas.</strong>
            <p>Jogue uma fase para gerar o relatório de desempenho.</p>
          </div>
        ` : `
          <section class="report-grid" aria-label="Resumo geral">
            <div class="stat-card"><strong>${report.total}</strong><span>respostas registradas</span></div>
            <div class="stat-card"><strong>${report.correct}</strong><span>acertos</span></div>
            <div class="stat-card"><strong>${report.wrong}</strong><span>erros</span></div>
            <div class="stat-card"><strong>${report.percent}%</strong><span>aproveitamento</span></div>
          </section>

          ${renderImprovementSummary(report)}

          <section class="report-section" aria-labelledby="subject-performance-title">
            <h2 id="subject-performance-title">Desempenho por disciplina</h2>
            <div class="improvement-grid">
              ${bySubject.map(renderGroupCard).join("")}
            </div>
          </section>

          <section class="report-section" aria-labelledby="skill-performance-title">
            <h2 id="skill-performance-title">Habilidades que precisam de atenção</h2>
            <div class="improvement-grid">
              ${bySkill.filter((item) => item.wrong > 0).slice(0, 8).map((item) => renderGroupCard(item, true)).join("") || `
                <div class="improvement-card"><strong>🎉 Nenhum erro registrado por habilidade.</strong><span>Continue avançando para novos desafios.</span></div>
              `}
            </div>
          </section>

          <section class="report-section" aria-labelledby="mistakes-title">
            <h2 id="mistakes-title">Últimos erros para revisar</h2>
            <div class="report-list">
              ${wrongItems.length ? wrongItems.map((item, index) => renderMistakeItem(item, index)).join("") : `
                <div class="report-item"><div class="report-item__mark">✅</div><div><strong>Sem erros registrados.</strong><span>Excelente! Continue praticando.</span></div></div>
              `}
            </div>
          </section>
        `}

        <div class="actions" style="margin-top:1.2rem">
          <button class="primary-button" type="button" data-action="home">Voltar ao início 🏠</button>
          <button class="secondary-button" type="button" data-action="quick-start">Continuar jogando 🚀</button>
        </div>
      </section>
    `;

    focusApp();
  }

  function buildReportData(items) {
    const total = items.length;
    const correct = items.filter((item) => item.isCorrect).length;
    const wrong = total - correct;
    const percent = total ? Math.round((correct / total) * 100) : 0;
    const wrongBySkill = groupReport(items.filter((item) => !item.isCorrect), "skill");

    return {
      total,
      correct,
      wrong,
      percent,
      mainImprovements: wrongBySkill.slice(0, 4)
    };
  }

  function groupReport(items, key) {
    const map = new Map();

    items.forEach((item) => {
      const label = item[key] || "Geral";
      if (!map.has(label)) {
        map.set(label, { label, total: 0, correct: 0, wrong: 0, percent: 0 });
      }

      const current = map.get(label);
      current.total += 1;
      if (item.isCorrect) current.correct += 1;
      else current.wrong += 1;
      current.percent = Math.round((current.correct / current.total) * 100);
    });

    return [...map.values()].sort((a, b) => {
      if (b.wrong !== a.wrong) return b.wrong - a.wrong;
      return a.percent - b.percent;
    });
  }

  function renderImprovementSummary(report) {
    if (!report.total) return "";

    if (report.wrong === 0) {
      return `
        <section class="feedback is-success" aria-label="Pontos de melhoria">
          <strong>🎉 Excelente desempenho!</strong>
          <p>Nenhum erro registrado neste recorte. Para continuar evoluindo, avance para fases mais desafiadoras.</p>
        </section>
      `;
    }

    const suggestions = report.mainImprovements.length
      ? report.mainImprovements.map((item) => `<strong>${escapeHTML(item.label)}</strong> (${item.wrong} erro${item.wrong > 1 ? "s" : ""})`).join(", ")
      : "os conteúdos em que houve erro";

    return `
      <section class="feedback is-danger" aria-label="Pontos de melhoria">
        <strong>💡 Pontos para melhorar</strong>
        <p>Reforce ${suggestions}. Sugestão: refazer a fase, conversar sobre os erros e usar objetos reais, desenhos ou exemplos do cotidiano.</p>
      </section>
    `;
  }

  function renderGroupCard(item, alert = false) {
    return `
      <div class="improvement-card ${alert ? "is-alert" : ""}">
        <strong>${escapeHTML(item.label)}</strong>
        <span>${item.correct} acertos • ${item.wrong} erros • ${item.percent}% de aproveitamento</span>
        <div class="progress-line" aria-hidden="true"><span style="width:${item.percent}%"></span></div>
      </div>
    `;
  }

  function renderReviewItem(item, index) {
    return `
      <div class="review-item">
        <div class="review-item__mark" aria-hidden="true">${item.isCorrect ? "✅" : "💡"}</div>
        <div>
          <strong>${index + 1}. ${escapeHTML(item.question)}</strong>
          <span>Habilidade: ${escapeHTML(item.skill)} • Sua resposta: ${escapeHTML(item.selected)} • Correta: ${escapeHTML(item.correctAnswer)}</span>
        </div>
      </div>
    `;
  }

  function renderMistakeItem(item, index) {
    return `
      <div class="report-item">
        <div class="report-item__mark" aria-hidden="true">💡</div>
        <div>
          <strong>${index + 1}. ${escapeHTML(item.subjectTitle)} • ${escapeHTML(item.phaseTitle)}</strong>
          <span>${escapeHTML(item.question)}</span><br>
          <span>Sua resposta: ${escapeHTML(item.selected)} • Correta: ${escapeHTML(item.correctAnswer)} • Habilidade: ${escapeHTML(item.skill)}</span><br>
          <span>${escapeHTML(item.explanation)}</span>
        </div>
      </div>
    `;
  }

  function handleAppClick(event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const action = target.dataset.action;

    if (action === "quick-start") {
      state.subjectId = "matematica";
      startPhase(getNextPlayablePhase("matematica"));
    }

    if (action === "home") {
      renderHome();
    }

    if (action === "open-report") {
      renderReport();
    }

    if (action === "select-subject") {
      const subject = getSubject(target.dataset.subject);
      if (!subject.available) {
        showToast("Essa disciplina está preparada para expansão, mas ainda não possui fases cadastradas.");
        return;
      }
      renderPhaseSelect(subject.id);
    }

    if (action === "start-phase") {
      startPhase(Number(target.dataset.phase));
    }

    if (action === "answer") {
      answerQuestion(JSON.parse(target.dataset.answer));
    }

    if (action === "next-question") {
      nextQuestion();
    }

    if (action === "retry-phase") {
      startPhase(state.phaseIndex);
    }

    if (action === "phase-menu") {
      renderPhaseSelect(state.subjectId);
    }

    if (action === "next-phase") {
      startPhase(state.phaseIndex + 1);
    }

    if (action === "speak-question") {
      speakCurrentQuestion();
    }

    if (action === "speak-intro") {
      speak("Bem-vindo ao EducaPlay Kids. Escolha uma disciplina, responda aos desafios e ganhe estrelas. O relatório mostra acertos, erros e pontos para melhorar.");
    }
  }

  function handleKeyboard(event) {
    const key = event.key;

    if (key === "Escape" || key === "Backspace") {
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
        event.preventDefault();
        goBack();
      }
      return;
    }

    if (state.screen === "game") {
      if (!state.isAnswered) {
        const number = Number(key);
        if (number >= 1 && number <= 4) {
          const question = getSubject().phases[state.phaseIndex].questions[state.questionIndex];
          const option = question.options[number - 1];
          if (option !== undefined) answerQuestion(option);
        }
      } else if (key === "Enter" || key === " ") {
        event.preventDefault();
        nextQuestion();
      }
    }

    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(key)) {
      event.preventDefault();
      moveFocus(key);
    }
  }

  function moveFocus(key) {
    const focusable = [...document.querySelectorAll("button:not(:disabled), a[href]")]
      .filter((element) => element.offsetParent !== null);

    if (focusable.length === 0) return;

    const currentIndex = focusable.indexOf(document.activeElement);
    const direction = key === "ArrowRight" || key === "ArrowDown" ? 1 : -1;
    const nextIndex = currentIndex === -1
      ? 0
      : (currentIndex + direction + focusable.length) % focusable.length;

    focusable[nextIndex].focus();
  }

  function goBack() {
    if (state.screen === "home") return;
    if (state.screen === "phases" || state.screen === "report") renderHome();
    else if (state.screen === "game" || state.screen === "result") renderPhaseSelect(state.subjectId);
  }

  function setBackVisibility(show) {
    backBtn.classList.toggle("hidden", !show);
  }

  function focusApp() {
    requestAnimationFrame(() => app.focus({ preventScroll: true }));
  }

  function focusFirstChoice() {
    requestAnimationFrame(() => {
      const firstChoice = document.querySelector(".choice-button:not(:disabled)");
      if (firstChoice) firstChoice.focus({ preventScroll: true });
      else app.focus({ preventScroll: true });
    });
  }

  function calculateStars(score, total) {
    const percent = score / total;
    if (percent >= 0.9) return 3;
    if (percent >= 0.7) return 2;
    if (percent >= 0.5) return 1;
    return 0;
  }

  function starsText(stars) {
    return "⭐".repeat(stars) + "☆".repeat(3 - stars);
  }

  function sumArray(values) {
    return values.reduce((total, value) => total + Number(value || 0), 0);
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function isLongVisual(value) {
    return String(value).length > 16;
  }

  function escapeHTML(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function hexToSoft(hex) {
    const clean = String(hex).replace("#", "");
    if (clean.length !== 6) return "#eee8ff";

    const red = parseInt(clean.slice(0, 2), 16);
    const green = parseInt(clean.slice(2, 4), 16);
    const blue = parseInt(clean.slice(4, 6), 16);

    return `rgba(${red}, ${green}, ${blue}, 0.16)`;
  }

  function speakCurrentQuestion() {
    const question = getSubject().phases[state.phaseIndex].questions[state.questionIndex];
    speak(`${question.question}. As opções são: ${question.options.join(", ")}.`);
  }

  function speak(text) {
    if (!state.soundEnabled) {
      stopSpeech();
      showToast("Som e leitura por voz estão desativados.");
      return;
    }

    if (!("speechSynthesis" in window)) {
      showToast("Este navegador não possui leitura por voz.");
      return;
    }

    stopSpeech();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;

    if (!state.soundEnabled) {
      stopSpeech();
      soundBtn.textContent = "🔇";
      soundBtn.setAttribute("aria-label", "Sons e voz desativados");
      showToast("Som e leitura por voz desativados.");
      return;
    }

    soundBtn.textContent = "🔊";
    soundBtn.setAttribute("aria-label", "Sons e voz ativados");
    showToast("Som e leitura por voz ativados.");
    playTone(true);
  }

  function playTone(success) {
    if (!state.soundEnabled) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = success ? 740 : 190;

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start();
      oscillator.stop(ctx.currentTime + 0.24);
    } catch (error) {
      // Se o navegador bloquear áudio, o jogo continua normalmente.
    }
  }

  function playVictory() {
    if (!state.soundEnabled) return;
    setTimeout(() => playTone(true), 80);
    setTimeout(() => playTone(true), 230);
    setTimeout(() => playTone(true), 380);
  }

  function launchConfetti(symbols, amount) {
    for (let i = 0; i < amount; i += 1) {
      const particle = document.createElement("span");
      particle.className = "confetti";
      particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.animationDelay = `${Math.random() * 0.22}s`;
      particle.style.animationDuration = `${0.72 + Math.random() * 0.75}s`;

      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1700);
    }
  }

  function resetProgress() {
    const confirmReset = confirm("Deseja reiniciar todo o progresso e limpar o relatório?");
    if (!confirmReset) return;

    progress = buildDefaultProgress();
    saveProgress();
    stopSpeech();
    playTone(true);
    showToast("Progresso e relatório reiniciados com sucesso.");
    renderHome();
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      return;
    }

    document.exitFullscreen?.();
  }

  function showToast(message) {
    clearTimeout(toastTimer);

    const oldToast = document.querySelector(".toast");
    if (oldToast) oldToast.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;

    document.body.appendChild(toast);

    toastTimer = setTimeout(() => toast.remove(), 2800);
  }
})();
