import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { domains, questions } from "../dist/questions.js";
import { practicalQuestions } from "../dist/practical-questions.js";
import { createPerformanceReport } from "../dist/report.js";

const html = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const source = readFileSync(new URL("../dist/app.js", import.meta.url), "utf8").replace(/^import .*;\n/gm, "");
const signature = html.match(/id="firma-del-simulador">([^<]+)/)?.[1];
const legalNotice = html.match(/id="aviso-legal">([^<]+)/)?.[1];

function render(savedAttempt = null) {
  const elements = new Map([
    ["#firma-del-simulador", { textContent: signature }],
    ["#aviso-legal", { textContent: legalNotice }],
  ]);
  const element = selector => {
    if (!elements.has(selector)) elements.set(selector, {
      innerHTML: "", textContent: "", addEventListener() {}, setAttribute() {},
    });
    return elements.get(selector);
  };
  runInNewContext(source, {
    domains, questions, practicalQuestions, createPerformanceReport,
    localStorage: { getItem: () => JSON.stringify(savedAttempt) },
    document: { querySelector: element, addEventListener() {} },
    window: { setInterval() {} },
  });
  return elements;
}

test("la firma y el aviso de independencia permanecen en el pie y en Acerca", () => {
  assert.equal(signature, "Simulador creado por Luis Nuila");
  assert.equal(legalNotice, "Este simulador es una herramienta educativa independiente creada por Luis Nuila para la preparación de la certificación IT Specialist – Cybersecurity. No está afiliado, patrocinado ni respaldado oficialmente por Certiport o Pearson VUE");
  assert.match(html, /<footer[\s\S]*id="firma-del-simulador"/);
  assert.match(html, /id="acerca"[\s\S]*id="aviso-legal"[\s\S]*<\/section>/);
  const elements = render();
  assert.equal(elements.get(".credits-section [data-credit]").textContent, signature);
  assert.ok(elements.get("#app").innerHTML.includes(signature));
});

test("los resultados guardados muestran la firma y ofrecen la descarga", () => {
  const started = Date.now() - 3000;
  const items = questions.map(question => ({
    id: question.id, order: [0, 1, 2, 3], selected: null, marked: false,
  }));
  const elements = render({
    phase: "results", started, ended: started + 3000,
    deadline: started + 50 * 60 * 1000, index: 0, items, reason: "manual",
  });
  const results = elements.get("#app").innerHTML;
  assert.match(results, /Resultados del simulacro/);
  assert.ok(results.includes(signature));
  assert.match(results, /Descargar informe PDF/);
});

test("el informe PDF conserva firma, aviso, conteos y dominio", async () => {
  const pdf = createPerformanceReport({
    total: 50, correct: 40, incorrect: 6, blanks: 4, percentage: 80,
    elapsed: "32:15", completed: "7 de diciembre de 2026",
    domains: [{ name: "Seguridad de redes", correct: 8, total: 10 }],
  }, { signature, legalNotice });
  assert.equal(pdf.type, "application/pdf");
  const contents = await pdf.text();
  assert.match(contents, /^%PDF-1\.4/);
  const fragments = [...contents.matchAll(/<([0-9a-f]+)> Tj/g)]
    .map(([, hex]) => new TextDecoder("windows-1252").decode(Buffer.from(hex, "hex")));
  assert.equal(fragments.filter(fragment => fragment === signature).length, 2);
  assert.ok(fragments.join(" ").includes(legalNotice));
  assert.ok(fragments.includes("80 %"));
  assert.match(fragments.join(" "), /40 correctas.*6 incorrectas.*4 sin responder.*32:15.*Seguridad de redes.*8\/10/);
  const xref = Number(contents.match(/startxref\n(\d+)/)?.[1]);
  assert.equal(contents.slice(xref, xref + 4), "xref");
});
