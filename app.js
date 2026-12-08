import { domains, questions } from "./questions.js";
import { createPerformanceReport } from "./report.js";

const app = document.querySelector("#app");
const confirmDialog = document.querySelector("#confirm");
const credits = {
  signature: document.querySelector("#firma-del-simulador").textContent.trim(),
  legalNotice: document.querySelector("#aviso-legal").textContent.trim(),
};
document.querySelector(".credits-section [data-credit]").textContent = credits.signature;
const storeKey = "it-specialist-cybersecurity-attempt-v1";
const timeLimit = 50 * 60 * 1000;
const letters = ["A", "B", "C", "D"];
const questionById = new Map(questions.map(question => [question.id, question]));
let attempt = readAttempt();
let confirmAction;
let filter = "all";
let timerNode;
let announcedWarning = false;

function escape(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function shuffled(values) {
  const items = [...values];
  for (let index = items.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [items[index], items[other]] = [items[other], items[index]];
  }
  return items;
}

function readAttempt() {
  try {
    const value = JSON.parse(localStorage.getItem(storeKey));
    if (!value || !["exam", "results"].includes(value.phase) || !Array.isArray(value.items)) return null;
    const { items, started, deadline, ended, index, phase } = value;
    if (items.length !== questions.length || new Set(items.map(item => item.id)).size !== questions.length) return null;
    if (!Number.isInteger(started) || deadline !== started + timeLimit) return null;
    if (!Number.isInteger(index) || index < 0 || index >= items.length) return null;
    if (phase === "results" && (!Number.isInteger(ended) || ended < started || ended > deadline)) return null;
    const validItems = items.every(item => questionById.has(item.id)
      && Array.isArray(item.order) && item.order.length === letters.length
      && letters.every((_, position) => item.order.includes(position))
      && (item.selected === null || item.order.includes(item.selected))
      && typeof item.marked === "boolean");
    return validItems ? value : null;
  } catch {
    return null;
  }
}

function saveAttempt() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(attempt));
  } catch {
    // The exam remains usable for the current page if storage is disabled.
  }
}

function begin() {
  const started = Date.now();
  attempt = {
    phase: "exam", started, deadline: started + timeLimit, index: 0,
    items: shuffled(questions).map(({ id }) => ({
      id, order: shuffled(letters.map((_, index) => index)), selected: null, marked: false,
    })),
  };
  announcedWarning = false;
  saveAttempt();
  renderExam(true);
  window.scrollTo(0, 0);
}

function submit(reason = "manual") {
  if (attempt?.phase !== "exam") return;
  attempt.phase = "results";
  attempt.ended = Math.max(attempt.started, Math.min(Date.now(), attempt.deadline));
  attempt.reason = reason;
  if (confirmDialog.open) confirmDialog.close("cancel");
  saveAttempt();
  filter = "all";
  renderResults(true);
  window.scrollTo(0, 0);
}

function timeText(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const minutesText = String(Math.floor(seconds / 60)).padStart(2, "0");
  return `${minutesText}:${String(seconds % 60).padStart(2, "0")}`;
}

function updateTimer() {
  if (attempt?.phase !== "exam" || !timerNode) return;
  const remaining = attempt.deadline - Date.now();
  if (remaining <= 0) {
    submit("timeout");
    return;
  }
  timerNode.textContent = timeText(remaining);
  timerNode.classList.toggle("urgent", remaining <= 5 * 60 * 1000);
  if (remaining <= 5 * 60 * 1000 && !announcedWarning) {
    announcedWarning = true;
    document.querySelector("#timer-warning").textContent = "Quedan cinco minutos o menos.";
  }
}

function renderHome() {
  app.innerHTML = `
    <section class="hero" aria-labelledby="hero-title">
      <div>
        <h1 id="hero-title">Simulacro de Cybersecurity</h1>
        <p class="hero-copy">Practica para IT Specialist con preguntas originales de los cinco dominios. Al entregar, revisa tus respuestas, la solución y la explicación de cada pregunta.</p>
        <div class="actions">
          <button class="button primary" type="button" data-action="begin">Iniciar simulacro</button>
          <a class="hero-about" href="#acerca">Acerca del simulador</a>
        </div>
        <p class="credit hero-credit">${escape(credits.signature)}</p>
      </div>
      <div class="hero-details">
        <h2>Formato de práctica</h2>
        <div class="metrics">
          <div class="metric"><strong>${questions.length}</strong><span>preguntas</span></div>
          <div class="metric"><strong>50</strong><span>minutos</span></div>
          <div class="metric"><strong>${domains.length}</strong><span>dominios</span></div>
        </div>
      </div>
    </section>
    <section aria-labelledby="domains-title">
      <h2 class="section-heading" id="domains-title">Dominios evaluados</h2>
      <ul class="domain-list">
        ${domains.map(domain => `<li><h3>${escape(domain.name)}</h3>
          <span class="domain-count">${questions.filter(question => question.domain === domain.id).length} preguntas</span></li>`).join("")}
      </ul>
    </section>`;
}

function answeredCount() {
  return attempt.items.filter(item => item.selected !== null).length;
}

function jumpMarkup(item, index) {
  const label = [`Pregunta ${index + 1}`, item.selected === null ? "sin responder" : "respondida"];
  if (item.marked) label.push("marcada");
  const current = attempt.index === index ? ' aria-current="step"' : "";
  return `<button class="jump ${item.selected === null ? "" : "answered"} ${item.marked ? "flag" : ""}" type="button" data-jump="${index}" aria-label="${label.join(", ")}"${current}>${index + 1}</button>`;
}

function renderExam(moveFocus = false) {
  const finished = Date.now() >= attempt.deadline;
  if (finished) {
    submit("timeout");
    return;
  }
  const { index, items } = attempt;
  const item = items[index];
  const question = questionById.get(item.id);
  const completed = answeredCount();
  const navigatorOpen = document.querySelector("#navigator")?.open ?? window.matchMedia("(min-width: 681px)").matches;
  app.innerHTML = `
    <section class="exam-header" aria-label="Estado del simulacro">
      <h1>Pregunta ${index + 1} <span class="brand-divider">de ${items.length}</span></h1>
      <div class="timer" id="exam-timer" role="timer" aria-label="Tiempo restante"></div>
      <div class="hidden-visually" id="timer-warning" role="status"></div>
      <div class="progress-wrap">
        <progress id="completion" value="${completed}" max="${items.length}" aria-label="Preguntas respondidas"></progress>
        <span id="answer-count" aria-live="polite">${completed} de ${items.length} respondidas</span>
      </div>
    </section>
    <div class="exam-layout">
      <section class="card" aria-labelledby="question-text">
        <h2 class="question-text" id="question-text" tabindex="-1">${escape(question.stem)}</h2>
        <fieldset class="choices">
          <legend class="hidden-visually">Selecciona una respuesta</legend>
          ${item.order.map((option, position) => `<label class="choice">
              <input class="hidden-visually" type="radio" name="choice" value="${option}" ${item.selected === option ? "checked" : ""}>
              <span class="option-key" aria-hidden="true">${letters[position]}</span>
              <span>${escape(question.options[option])}</span>
            </label>`).join("")}
        </fieldset>
        <div class="exam-actions">
          <div class="actions">
            <button class="button secondary" type="button" data-action="previous" ${index ? "" : "disabled"}>Anterior</button>
            <button class="button secondary ${item.marked ? "flagged" : ""}" type="button" data-action="mark" aria-pressed="${item.marked}">${item.marked ? "Quitar marca" : "Marcar para revisar"}</button>
          </div>
          ${index === items.length - 1
            ? '<button class="button primary" type="button" data-action="deliver">Entregar simulacro</button>'
            : '<button class="button primary" type="button" data-action="next">Siguiente</button>'}
        </div>
      </section>
      <details class="navigator" id="navigator" ${navigatorOpen ? "open" : ""}>
        <summary>Navegar por preguntas</summary>
        <div class="grid" id="question-grid">${items.map(jumpMarkup).join("")}</div>
        <p class="legend">Verde · respondida. Punto · marcada.</p>
        <button class="button secondary" type="button" data-action="deliver">Entregar simulacro</button>
      </details>
    </div>`;
  timerNode = document.querySelector("#exam-timer");
  updateTimer();
  if (moveFocus) document.querySelector("#question-text")?.focus({ preventScroll: true });
}

function goTo(index) {
  if (attempt?.phase !== "exam" || index < 0 || index >= attempt.items.length) return;
  attempt.index = index;
  saveAttempt();
  renderExam(true);
  window.scrollTo(0, 0);
}

function updateNavigationItem(index) {
  const button = document.querySelector(`[data-jump="${index}"]`);
  if (button) button.outerHTML = jumpMarkup(attempt.items[index], index);
}

function check(item) {
  const question = questionById.get(item.id);
  return item.selected === null ? "blank" : item.selected === question.correct ? "correct" : "wrong";
}

function formatAnswer(item, value) {
  if (value === null) return "Sin responder";
  return `${letters[item.order.indexOf(value)]}. ${questionById.get(item.id).options[value]}`;
}

function renderReview() {
  const review = document.querySelector("#review-items");
  if (!review) return;
  const statuses = { correct: "Correcta", wrong: "Incorrecta", blank: "Sin responder" };
  const rows = attempt.items.map((item, index) => {
    const status = check(item);
    if (filter !== "all" && filter !== status) return "";
    const question = questionById.get(item.id);
    return `<details class="review-item">
      <summary><span>${index + 1}. ${escape(question.stem)}</span> <span class="status ${status}">${statuses[status]}</span></summary>
      <div class="review-body">
        <p><strong>Tu respuesta</strong> · ${escape(formatAnswer(item, item.selected))}</p>
        <p><strong>Respuesta correcta</strong> · ${escape(formatAnswer(item, question.correct))}</p>
        <p class="explanation">${escape(question.explanation)}</p>
        <p class="result-msg">Objetivo ${escape(question.objective)} · ${escape(domains.find(domain => domain.id === question.domain).name)}</p>
      </div></details>`;
  }).filter(Boolean);
  review.innerHTML = rows.join("") || '<p class="empty">No hay preguntas con este resultado.</p>';
  const toggle = document.querySelector('[data-action="expand"]');
  toggle.disabled = !rows.length;
  toggle.textContent = "Expandir todas";
}

function performanceSummary() {
  const total = attempt.items.length;
  const correct = attempt.items.filter(item => check(item) === "correct").length;
  const blanks = total - answeredCount();
  return {
    total, correct, blanks,
    incorrect: total - correct - blanks,
    percentage: Math.round(correct * 100 / total),
    elapsed: timeText(attempt.ended - attempt.started),
    completed: new Intl.DateTimeFormat("es-SV", { dateStyle: "long" }).format(attempt.ended),
    domains: domains.map(domain => {
      const items = attempt.items.filter(item => questionById.get(item.id).domain === domain.id);
      return {
        ...domain,
        total: items.length,
        correct: items.filter(item => check(item) === "correct").length,
      };
    }),
  };
}

function downloadReport() {
  const report = createPerformanceReport(performanceSummary(), credits);
  const url = URL.createObjectURL(report);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Informe-IT-Specialist-Cybersecurity.pdf";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

function renderResults(moveFocus = false) {
  timerNode = null;
  const summary = performanceSummary();
  app.innerHTML = `
    <section class="results-head" aria-labelledby="results-title">
      <div>
        <h1 id="results-title" tabindex="-1">Resultados del simulacro</h1>
        <p class="credit results-credit">${escape(credits.signature)}</p>
        <p class="result-msg">${attempt.reason === "timeout" ? "El tiempo terminó y el simulacro se entregó automáticamente." : "Tu intento está completo. Revisa tus respuestas y las explicaciones."}</p>
      </div>
      <button class="button secondary" type="button" data-action="report">Descargar informe PDF</button>
    </section>
    <div class="result-grid">
      <section class="card" aria-labelledby="score-title">
        <h2 id="score-title">Puntuación de práctica</h2>
        <p class="score">${summary.percentage} %</p>
        <p class="score-sub">${summary.correct} de ${summary.total} correctas</p>
        <div class="score-meta"><span>${summary.blanks} sin responder</span><span>Tiempo · ${summary.elapsed}</span></div>
      </section>
      <section class="card" aria-labelledby="domain-results-title">
        <h2 id="domain-results-title">Resultados por dominio</h2>
        ${summary.domains.map(domain => `<div class="domain-row"><span id="domain-label-${domain.id}">${escape(domain.name)}</span>
          <strong>${domain.correct}/${domain.total}</strong><progress value="${domain.correct}" max="${domain.total}" aria-labelledby="domain-label-${domain.id}"></progress></div>`).join("")}
      </section>
    </div>
    <section aria-labelledby="review-title">
      <div class="review-top">
        <h2 id="review-title">Revisión de respuestas</h2>
        <div class="review-controls">
          <label for="review-filter">Mostrar</label>
          <select id="review-filter">
            <option value="all">Todas</option><option value="correct">Correctas</option>
            <option value="wrong">Incorrectas</option><option value="blank">Sin responder</option>
          </select>
          <button class="button secondary" type="button" data-action="expand">Expandir todas</button>
        </div>
      </div>
      <div class="review-list" id="review-items"></div>
    </section>
    <div class="section-heading"><button class="button secondary" type="button" data-action="retry">Iniciar un nuevo intento</button></div>`;
  document.querySelector("#review-filter").value = filter;
  renderReview();
  if (moveFocus) document.querySelector("#results-title").focus({ preventScroll: true });
}

function ask(title, description, buttonLabel, onConfirm) {
  if (confirmDialog.open) return;
  document.querySelector("#confirm-title").textContent = title;
  document.querySelector("#confirm-description").textContent = description;
  document.querySelector("#confirm-action").textContent = buttonLabel;
  confirmAction = onConfirm;
  confirmDialog.returnValue = "cancel";
  confirmDialog.showModal();
}

confirmDialog.setAttribute("aria-labelledby", "confirm-title");
confirmDialog.setAttribute("aria-describedby", "confirm-description");
confirmDialog.addEventListener("close", () => {
  const action = confirmAction;
  confirmAction = null;
  if (confirmDialog.returnValue === "yes") action?.();
});

app.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.jump !== undefined) {
    goTo(Number(button.dataset.jump));
    return;
  }
  switch (button.dataset.action) {
    case "begin":
      begin();
      break;
    case "previous":
      goTo(attempt.index - 1);
      break;
    case "next":
      goTo(attempt.index + 1);
      break;
    case "mark": {
      const item = attempt.items[attempt.index];
      item.marked = !item.marked;
      saveAttempt();
      button.classList.toggle("flagged", item.marked);
      button.setAttribute("aria-pressed", item.marked);
      button.textContent = item.marked ? "Quitar marca" : "Marcar para revisar";
      updateNavigationItem(attempt.index);
      break;
    }
    case "deliver": {
      const pending = attempt.items.length - answeredCount();
      const description = pending
        ? `Te quedan ${pending} ${pending === 1 ? "pregunta sin responder" : "preguntas sin responder"}. Al entregar verás el resultado y las explicaciones.`
        : "Respondiste todas las preguntas. Al entregar verás el resultado y las explicaciones.";
      ask("Entregar simulacro", description, "Entregar ahora", () => submit());
      break;
    }
    case "report":
      downloadReport();
      break;
    case "expand": {
      const expanded = button.textContent === "Contraer todas";
      document.querySelectorAll(".review-item").forEach(item => { item.open = !expanded; });
      button.textContent = expanded ? "Expandir todas" : "Contraer todas";
      break;
    }
    case "retry":
      ask("Iniciar otro intento", "El nuevo intento se abrirá con 50 minutos y reemplazará el resultado guardado en este navegador.", "Iniciar intento", begin);
      break;
  }
});

app.addEventListener("change", event => {
  const input = event.target;
  if (input.matches('input[name="choice"]') && attempt?.phase === "exam") {
    if (Date.now() >= attempt.deadline) {
      submit("timeout");
      return;
    }
    attempt.items[attempt.index].selected = Number(input.value);
    saveAttempt();
    const completed = answeredCount();
    document.querySelector("#completion").value = completed;
    document.querySelector("#answer-count").textContent = `${completed} de ${attempt.items.length} respondidas`;
    updateNavigationItem(attempt.index);
  }
  if (input.id === "review-filter") {
    filter = input.value;
    renderReview();
  }
});

if (attempt?.phase === "exam") renderExam();
else if (attempt?.phase === "results") renderResults();
else renderHome();

window.setInterval(updateTimer, 250);
document.addEventListener("visibilitychange", updateTimer);
