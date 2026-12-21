import {
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESEARCH_PUBLICATION,
  SKILL_CATEGORIES,
} from '@/src/data/portfolioData';

function escapePdfText(input: string): string {
  const asciiSafe = input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[^\x20-\x7E]/g, ' ');
  return asciiSafe
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildResumePdfBlob(): Blob {
  const commands: string[] = [];
  let y = 762;

  const drawText = (
    text: string,
    x: number,
    size: number,
    font: 'F1' | 'F2' = 'F1',
    r = 0.1,
    g = 0.12,
    b = 0.18,
  ) => {
    commands.push(
      `BT /${font} ${size} Tf ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`,
    );
  };

  const drawRule = (x1: number, x2: number, ruleY: number) => {
    commands.push(`0.82 0.85 0.91 RG 0.7 w ${x1} ${ruleY} m ${x2} ${ruleY} l S`);
  };

  // Header
  drawText(PROFILE.name, 48, 19, 'F2', 0.05, 0.08, 0.16);
  y -= 16;
  drawText(
    `${PROFILE.role}  |  ${PROFILE.email}`,
    48,
    9.5,
    'F1',
    0.25,
    0.34,
    0.52,
  );
  y -= 10;
  drawRule(48, 564, y);
  y -= 16;

  // Summary
  drawText('SUMMARY', 48, 9.5, 'F2', 0.15, 0.38, 0.85);
  y -= 13;
  for (const line of wrapText(PROFILE.introduction, 96)) {
    drawText(line, 48, 9, 'F1', 0.16, 0.2, 0.27);
    y -= 12;
  }
  y -= 6;

  // Education
  drawText('EDUCATION', 48, 9.5, 'F2', 0.15, 0.38, 0.85);
  y -= 13;
  drawText(
    `${PROFILE.education.degree} (${PROFILE.education.period})`,
    48,
    9.5,
    'F2',
    0.08,
    0.11,
    0.18,
  );
  y -= 12;
  drawText(
    `${PROFILE.education.institution}  -  CGPA: ${PROFILE.education.cgpa} (${PROFILE.education.cgpaNote})`,
    48,
    9,
    'F1',
    0.2,
    0.24,
    0.32,
  );
  y -= 16;

  // Technical Skills
  drawText('TECHNICAL SKILLS', 48, 9.5, 'F2', 0.15, 0.38, 0.85);
  y -= 13;
  for (const category of SKILL_CATEGORIES) {
    const itemsText = category.items
      .map((item) => (item.detail ? `${item.name} (${item.detail})` : item.name))
      .join(', ');
    drawText(`${category.title}: ${itemsText}`, 48, 9, 'F1', 0.14, 0.18, 0.25);
    y -= 12;
  }
  y -= 6;

  // Projects
  drawText('PROJECTS', 48, 9.5, 'F2', 0.15, 0.38, 0.85);
  y -= 13;
  for (const project of PROJECTS) {
    const heading = project.subtitle
      ? `${project.title} - ${project.subtitle}`
      : project.title;
    drawText(
      `${heading} [${project.classification}]`,
      48,
      9.2,
      'F2',
      0.08,
      0.11,
      0.18,
    );
    y -= 11.5;
    for (const bullet of project.highlights) {
      for (const line of wrapText(`- ${bullet}`, 94)) {
        drawText(line, 56, 8.8, 'F1', 0.2, 0.24, 0.32);
        y -= 11;
      }
    }
    if (project.liveDemoUrl) {
      drawText(`Live Demo: ${project.liveDemoUrl}`, 56, 8.8, 'F1', 0.15, 0.38, 0.85);
      y -= 11;
    }
    if (project.githubUrl) {
      drawText(`GitHub: ${project.githubUrl}`, 56, 8.8, 'F1', 0.15, 0.38, 0.85);
      y -= 11;
    }
    y -= 4;
  }

  // Experience
  if (EXPERIENCES.length > 0) {
    drawText('EXPERIENCE', 48, 9.5, 'F2', 0.15, 0.38, 0.85);
    y -= 12;
    for (const exp of EXPERIENCES) {
      const expHeader = `${exp.role} - ${exp.organization} (${exp.duration})`;
      for (const line of wrapText(expHeader, 94)) {
        drawText(line, 48, 8.8, 'F2', 0.08, 0.11, 0.18);
        y -= 10.5;
      }
      if (exp.grade) {
        drawText(exp.grade, 56, 8.4, 'F1', 0.15, 0.38, 0.85);
        y -= 10;
      }
      for (const bullet of exp.responsibilities.slice(0, 2)) {
        for (const line of wrapText(`- ${bullet}`, 94)) {
          drawText(line, 56, 8.4, 'F1', 0.2, 0.24, 0.32);
          y -= 10;
        }
      }
      y -= 4;
    }
  }

  // Research Publication
  drawText('RESEARCH PUBLICATION', 48, 9.5, 'F2', 0.15, 0.38, 0.85);
  y -= 12;
  for (const line of wrapText(RESEARCH_PUBLICATION.title, 94)) {
    drawText(line, 48, 8.8, 'F2', 0.08, 0.11, 0.18);
    y -= 10.5;
  }
  drawText(
    `${RESEARCH_PUBLICATION.journal}, ${RESEARCH_PUBLICATION.year}`,
    48,
    8.5,
    'F1',
    0.2,
    0.24,
    0.32,
  );
  y -= 13;

  // Certifications
  drawText('CERTIFICATIONS', 48, 9.5, 'F2', 0.15, 0.38, 0.85);
  y -= 12;
  for (const cert of CERTIFICATIONS) {
    const meta = cert.yearOrEdition ? ` (${cert.yearOrEdition})` : '';
    const lineText = `- ${cert.issuerOrProgram} - ${cert.title}${meta}`;
    for (const line of wrapText(lineText, 96)) {
      drawText(line, 48, 8.6, 'F1', 0.14, 0.18, 0.25);
      y -= 10.5;
    }
  }

  const stream = commands.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], {type: 'application/pdf'});
}

export function triggerResumePdfDownload(): void {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mythili_Kumar_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
