import { domains, questions } from "./questions.js";
import { practicalQuestions } from "./practical-questions.js";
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
const selectionIds = new Set([7, 10, 16, 19, 21, 24, 26, 27, 28, 29, 31, 34, 36, 38, 40, 49]);
const examQuestions = [...practicalQuestions, ...questions.filter(question => selectionIds.has(question.id))];
const questionById = new Map([...questions, ...practicalQuestions].map(question => [question.id, question]));
let attempt = readAttempt();
let confirmAction;
let filter = "all";
let timerNode;
let announcedWarning = false;
let draggedOption = null;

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
    const bank = value.version === 2 ? examQuestions : questions;
    const allowedIds = new Set(bank.map(question => question.id));
    if (items.length !== bank.length || new Set(items.map(item => item.id)).size !== bank.length) return null;
    if (!Number.isInteger(started) || deadline !== started + timeLimit) return null;
    if (!Number.isInteger(index) || index < 0 || index >= items.length) return null;
    if (phase === "results" && (!Number.isInteger(ended) || ended < started || ended > deadline)) return null;
    const validItems = items.every(item => {
      if (!allowedIds.has(item.id) || typeof item.marked !== "boolean") return false;
      const question = questionById.get(item.id);
      if (!Array.isArray(item.order) || item.order.length !== question.options.length
        || !question.options.every((_, index) => item.order.includes(index))) return false;
      if (!question.targets) return item.selected === null || item.order.includes(item.selected);
      if (!Array.isArray(item.selected) || item.selected.length !== question.targets.length) return false;
      const placed = item.selected.filter(value => value !== null);
      return new Set(placed).size === placed.length && placed.every(value => item.order.includes(value));
    });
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
    version: 2, phase: "exam", started, deadline: started + timeLimit, index: 0,
    items: shuffled(examQuestions).map(({ id, targets, options }) => ({
      id, order: shuffled(options.map((_, index) => index)),
      selected: targets ? targets.map(() => null) : null, marked: false,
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
        <p class="hero-copy">Resuelve casos de logs y Cyber Kill Chain con ejercicios de arrastrar y soltar y preguntas de selección. Revisa las soluciones al entregar.</p>
        <div class="actions">
          <button class="button primary" type="button" data-action="begin">Iniciar simulacro</button>
          <a class="hero-about" href="#acerca">Acerca del simulador</a>
        </div>
        <p class="credit hero-credit">${escape(credits.signature)}</p>
      </div>
      <div class="hero-details">
        <h2>Formato de práctica</h2>
        <div class="metrics">
          <div class="metric"><strong>${examQuestions.length}</strong><span>preguntas</span></div>
          <div class="metric"><strong>50</strong><span>minutos</span></div>
          <div class="metric"><strong>${domains.length}</strong><span>dominios</span></div>
        </div>
        <p class="format-note">${practicalQuestions.length} ejercicios de arrastrar y soltar · ${selectionIds.size} de selección</p>
      </div>
    </section>
    <section aria-labelledby="domains-title">
      <h2 class="section-heading" id="domains-title">Dominios evaluados</h2>
      <ul class="domain-list">
        ${domains.map(domain => `<li><h3>${escape(domain.name)}</h3>
          <span class="domain-count">${examQuestions.filter(question => question.domain === domain.id).length} preguntas</span></li>`).join("")}
      </ul>
    </section>`;
}

function answeredCount() {
  return attempt.items.filter(item => completionStatus(item) === "complete").length;
}

function completionStatus(item) {
  if (!Array.isArray(item.selected)) return item.selected === null ? "empty" : "complete";
  const placed = item.selected.filter(value => value !== null).length;
  if (placed === 0) return "empty";
  return placed === item.selected.length ? "complete" : "partial";
}

function jumpMarkup(item, index) {
  const status = completionStatus(item);
  const labels = { empty: "sin responder", partial: "incompleta", complete: "respondida" };
  const label = [`Pregunta ${index + 1}`, labels[status]];
  if (item.marked) label.push("marcada");
  const current = attempt.index === index ? ' aria-current="step"' : "";
  return `<button class="jump ${status === "complete" ? "answered" : status} ${item.marked ? "flag" : ""}" type="button" data-jump="${index}" aria-label="${label.join(", ")}"${current}>${index + 1}</button>`;
}

function evidenceMarkup(question) {
  if (!question.evidence?.length) return "";
  return `<pre class="evidence" aria-label="Evidencia del caso">${escape(question.evidence.join("\n"))}</pre>`;
}

function matchingMarkup(question, item) {
  const available = item.order.filter(option => !item.selected.includes(option));
  return `
    <p class="match-help" id="match-help">Arrastra las tarjetas a sus destinos o usa los menús. Completa todas las filas para puntuar.</p>
    <ul class="match-bank" aria-label="Tarjetas disponibles">
      ${available.map(option => `<li data-drag-option="${option}">${escape(question.options[option])}</li>`).join("") || "<li>Todas las tarjetas están asignadas.</li>"}
    </ul>
    <div class="match-rows" aria-describedby="match-help">
      ${question.targets.map((target, slot) => {
        const placed = item.selected[slot];
        return `<div class="match-row" data-drop-slot="${slot}">
          <label for="match-slot-${slot}">${escape(target)}</label>
          ${placed === null ? "" : `<span class="placed-card" data-drag-option="${placed}">${escape(question.options[placed])}</span>`}
          <select id="match-slot-${slot}" data-match-slot="${slot}">
            <option value="">Seleccionar tarjeta</option>
            ${item.order.map(option => `<option value="${option}" ${placed === option ? "selected" : ""}>${escape(question.options[option])}</option>`).join("")}
          </select>
        </div>`;
      }).join("")}
    </div>`;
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
        ${evidenceMarkup(question)}
        ${question.targets ? `<div id="matching">${matchingMarkup(question, item)}</div>` : `<fieldset class="choices">
          <legend class="hidden-visually">Selecciona una respuesta</legend>
          ${item.order.map((option, position) => `<label class="choice">
              <input class="hidden-visually" type="radio" name="choice" value="${option}" ${item.selected === option ? "checked" : ""}>
              <span class="option-key" aria-hidden="true">${letters[position]}</span>
              <span>${escape(question.options[option])}</span>
            </label>`).join("")}
        </fieldset>`}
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
        <p class="legend">Verde · respondida. Ámbar · incompleta. Punto · marcada.</p>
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
  if (question.targets) {
    if (completionStatus(item) === "empty") return "blank";
    return item.selected.every((option, index) => option === index) ? "correct" : "wrong";
  }
  return item.selected === null ? "blank" : item.selected === question.correct ? "correct" : "wrong";
}

function formatAnswer(item, value) {
  if (value === null) return "Sin responder";
  return `${letters[item.order.indexOf(value)]}. ${questionById.get(item.id).options[value]}`;
}

function reviewAnswer(question, item) {
  if (!question.targets) {
    return `<p><strong>Tu respuesta</strong> · ${escape(formatAnswer(item, item.selected))}</p>
      <p><strong>Respuesta correcta</strong> · ${escape(formatAnswer(item, question.correct))}</p>`;
  }
  return `<ul class="review-matches">${question.targets.map((target, index) => {
    const placed = item.selected[index];
    return `<li>
      <strong>${escape(target)}</strong>
      <span>Tu respuesta · ${placed === null ? "Sin asignar" : escape(question.options[placed])}</span>
      <span>Respuesta correcta · ${escape(question.options[index])}</span>
    </li>`;
  }).join("")}</ul>`;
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
        ${evidenceMarkup(question)}
        ${reviewAnswer(question, item)}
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
  const blanks = attempt.items.filter(item => check(item) === "blank").length;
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
        <div class="score-meta"><span>${summary.incorrect} incorrectas</span><span>${summary.blanks} sin responder</span><span>Tiempo · ${summary.elapsed}</span></div>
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
        ? `Te quedan ${pending} ${pending === 1 ? "pregunta sin completar" : "preguntas sin completar"}. Al entregar verás el resultado y las explicaciones.`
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
  if (input.matches("[data-match-slot]")) {
    placeOption(Number(input.dataset.matchSlot), input.value === "" ? null : Number(input.value));
  }
  if (input.matches('input[name="choice"]') && attempt?.phase === "exam") {
    if (Date.now() >= attempt.deadline) {
      submit("timeout");
      return;
    }
    attempt.items[attempt.index].selected = Number(input.value);
    updateProgress();
  }
  if (input.id === "review-filter") {
    filter = input.value;
    renderReview();
  }
});

function updateProgress() {
  saveAttempt();
  const completed = answeredCount();
  document.querySelector("#completion").value = completed;
  document.querySelector("#answer-count").textContent = `${completed} de ${attempt.items.length} respondidas`;
  updateNavigationItem(attempt.index);
}

function placeOption(slot, option) {
  if (attempt?.phase !== "exam") return;
  if (Date.now() >= attempt.deadline) {
    submit("timeout");
    return;
  }
  const item = attempt.items[attempt.index];
  if (!Array.isArray(item.selected) || slot < 0 || slot >= item.selected.length
    || (option !== null && !item.order.includes(option))) return;
  if (option !== null) {
    const previousSlot = item.selected.indexOf(option);
    if (previousSlot >= 0) item.selected[previousSlot] = null;
  }
  item.selected[slot] = option;
  const question = questionById.get(item.id);
  document.querySelector("#matching").innerHTML = matchingMarkup(question, item);
  document.querySelector(`#match-slot-${slot}`).focus({ preventScroll: true });
  updateProgress();
}

app.addEventListener("pointerdown", event => {
  const card = event.target.closest("[data-drag-option]");
  if (!card || event.button !== 0 || draggedOption || attempt?.phase !== "exam") return;
  const ghost = card.cloneNode(true);
  ghost.removeAttribute("data-drag-option");
  ghost.classList.add("drag-ghost");
  ghost.setAttribute("aria-hidden", "true");
  document.body.append(ghost);
  draggedOption = {
    pointerId: event.pointerId, item: attempt.items[attempt.index],
    option: Number(card.dataset.dragOption), ghost, target: null,
  };
  app.setPointerCapture(event.pointerId);
  moveCard(event);
});

function moveCard(event) {
  if (!draggedOption || draggedOption.pointerId !== event.pointerId) return;
  const { ghost, target } = draggedOption;
  ghost.style.left = `${event.clientX + 12}px`;
  ghost.style.top = `${event.clientY + 12}px`;
  const next = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-drop-slot]") ?? null;
  if (target === next) return;
  target?.classList.remove("drop-active");
  next?.classList.add("drop-active");
  draggedOption.target = next;
}

function finishDrag(event) {
  if (!draggedOption || draggedOption.pointerId !== event.pointerId) return;
  if (event.type === "pointerup") moveCard(event);
  const { ghost, target, option, item } = draggedOption;
  draggedOption = null;
  ghost.remove();
  target?.classList.remove("drop-active");
  if (event.type === "pointerup" && target && attempt?.phase === "exam" && item === attempt.items[attempt.index]) {
    placeOption(Number(target.dataset.dropSlot), option);
  }
}

app.addEventListener("pointermove", moveCard);
app.addEventListener("pointerup", finishDrag);
app.addEventListener("pointercancel", finishDrag);
app.addEventListener("lostpointercapture", finishDrag);

if (attempt?.phase === "exam") renderExam();
else if (attempt?.phase === "results") renderResults();
else renderHome();

window.setInterval(updateTimer, 250);
document.addEventListener("visibilitychange", updateTimer);
