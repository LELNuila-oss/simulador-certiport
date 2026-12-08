const wideDashes = { "–": 0x96, "—": 0x97 };

function pdfText(text) {
  // ASCII hex keeps PDF offsets byte-accurate while WinAnsi preserves Spanish accents.
  const bytes = Array.from(text, character => {
    const code = character.charCodeAt(0);
    return (wideDashes[character] ?? (code <= 0xff ? code : 0x3f)).toString(16).padStart(2, "0");
  });
  return `<${bytes.join("")}>`;
}

function wrapText(text, columns) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && line.length + word.length + 1 > columns) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function createPerformanceReport(summary, credits) {
  const ink = "0.07 0.14 0.23";
  const muted = "0.31 0.38 0.46";
  const green = "0.04 0.41 0.36";
  const surface = "0.94 0.96 0.97";
  const white = "1 1 1";
  const streamCommands = [];
  const rect = (x, y, width, height, color) => {
    streamCommands.push(`${color} rg ${x} ${y} ${width} ${height} re f`);
  };
  const label = (text, x, y, size, { color = ink, bold = false } = {}) => {
    streamCommands.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm ${pdfText(text)} Tj ET`);
  };

  rect(0, 642, 612, 150, ink);
  label("IT SPECIALIST CYBERSECURITY", 48, 735, 11, { color: "0.65 0.94 0.84", bold: true });
  label("Informe de rendimiento", 48, 695, 28, { color: white, bold: true });
  label(credits.signature, 48, 666, 12, { color: white });

  label(`Intento completado el ${summary.completed}`, 48, 612, 11, { color: muted });
  rect(48, 512, 516, 78, surface);
  label(`${summary.percentage} %`, 66, 541, 32, { color: green, bold: true });
  label(`${summary.correct} correctas   ·   ${summary.incorrect} incorrectas   ·   ${summary.blanks} sin responder`, 183, 558, 12);
  label(`${summary.total} preguntas   ·   Tiempo total ${summary.elapsed}`, 183, 538, 11, { color: muted });

  label("Rendimiento por dominio", 48, 472, 17, { bold: true });
  for (const [index, domain] of summary.domains.entries()) {
    const y = 437 - index * 44;
    label(domain.name, 48, y, 12);
    label(`${domain.correct}/${domain.total}`, 523, y, 12, { bold: true });
    rect(48, y - 13, 516, 5, surface);
    if (domain.correct > 0) {
      rect(48, y - 13, (516 * domain.correct / domain.total).toFixed(2), 5, green);
    }
  }

  rect(48, 94, 516, 106, surface);
  label("Aviso de independencia", 64, 176, 12, { bold: true });
  for (const [index, line] of wrapText(credits.legalNotice, 88).entries()) {
    label(line, 64, 153 - index * 15, 10, { color: muted });
  }
  label(credits.signature, 48, 60, 10, { color: muted });
  label("1 / 1", 540, 60, 10, { color: muted });

  const stream = streamCommands.join("\n") + "\n";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R /Lang (es) >>",
    "<< /Type /Pages /Count 1 /Kids [3 0 R] >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}endstream`,
    `<< /Title ${pdfText("Informe de rendimiento · IT Specialist Cybersecurity")} /Subject ${pdfText(credits.signature)} >>`,
  ];
  let document = "%PDF-1.4\n";
  const offsets = objects.map((object, index) => {
    const offset = document.length;
    document += `${index + 1} 0 obj\n${object}\nendobj\n`;
    return offset;
  });
  const xrefOffset = document.length;
  document += `xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    document += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  document += `trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return new Blob([document], { type: "application/pdf" });
}
