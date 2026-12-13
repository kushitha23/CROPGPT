export function downloadReportFile(filename: string, title: string, sections: Array<{ heading: string; lines: string[] }>) {
  const generatedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)} — CropGPT Report</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #142018; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
    header { border-bottom: 2px solid #14532D; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { font-size: 13px; font-weight: 700; color: #15803D; letter-spacing: 0.04em; text-transform: uppercase; }
    h1 { margin: 6px 0 4px; font-size: 24px; color: #14532D; }
    .meta { font-size: 13px; color: #4B5E52; }
    section { margin-bottom: 22px; padding: 16px; background: #F7F8F5; border: 1px solid #DDE5D9; border-radius: 10px; }
    h2 { margin: 0 0 10px; font-size: 16px; color: #14532D; }
    ul { margin: 0; padding-left: 20px; }
    li { margin-bottom: 6px; font-size: 14px; }
    footer { margin-top: 32px; font-size: 12px; color: #5D7064; border-top: 1px solid #DDE5D9; padding-top: 12px; }
  </style>
</head>
<body>
  <header>
    <div class="brand">CropGPT Agronomic Report</div>
    <h1>${escapeHtml(title)}</h1>
    <div class="meta">Generated on ${escapeHtml(generatedAt)}</div>
  </header>
  ${sections
    .map(
      (sec) => `
  <section>
    <h2>${escapeHtml(sec.heading)}</h2>
    <ul>
      ${sec.lines.map((line) => `<li>${escapeHtml(line)}</li>`).join('\n      ')}
    </ul>
  </section>`,
    )
    .join('\n')}
  <footer>
    CropGPT Digital Farming Companion — Keep a copy for your Krishi Vigyan Kendra (KVK) or agri-input dealer consultation.
  </footer>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename.endsWith('.html') ? filename : `${filename}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
