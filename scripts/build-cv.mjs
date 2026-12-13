#!/usr/bin/env node
/**
 * Builds the printable CV pages in `public/cv/` from `src/data/cv.json`
 * and, when Chromium is available, the matching PDFs.
 *
 *   npm run cv
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = join(ROOT, 'public', 'cv');
const cv = JSON.parse(await readFile(join(ROOT, 'src', 'data', 'cv.json'), 'utf8'));
// Content hash used to bust browser caches when the PDF changes.
const VERSION = createHash('sha1').update(JSON.stringify(cv)).digest('hex').slice(0, 8);

const escape = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const link = (href, label) => `<a href="${escape(href)}">${escape(label)}</a>`;
const shortLink = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function render(lang) {
  const t = (value) => escape(value[lang]);
  const labels = cv.labels[lang];
  const isPt = lang === 'pt-BR';

  const skills = cv.skills[lang]
    .map((row) => `<dt>${escape(row.label)}</dt><dd>${escape(row.value)}</dd>`)
    .join('\n        ');

  const projects = cv.projects
    .map(
      (project) => `
      <article class="project">
        <h3>${escape(project.name)} <span class="stack">${escape(project.stack)}</span></h3>
        <ul>
          ${project.bullets[lang].map((bullet) => `<li>${escape(bullet)}</li>`).join('\n          ')}
        </ul>
        <p class="project-link">${link(project.url, shortLink(project.url))}</p>
      </article>`
    )
    .join('');

  const experience = cv.experience
    .map(
      (job) => `
      <div class="job">
        <div class="job-head">
          <h3>${escape(job.title[lang])} <span class="company">· ${escape(job.company)}</span></h3>
          <span class="date">${escape(job.date[lang])}</span>
        </div>
        <p class="meta">${escape(job.location[lang])}</p>
        <ul>
          ${job.bullets[lang].map((bullet) => `<li>${escape(bullet)}</li>`).join('\n          ')}
        </ul>
      </div>`
    )
    .join('');

  const education = cv.education[lang]
    .map(
      (item) => `
      <div class="edu">
        <div class="job-head">
          <h3>${escape(item.degree)}</h3>
          <span class="date">${escape(item.meta)}</span>
        </div>
        <p class="meta">${escape(item.school)}</p>
      </div>`
    )
    .join('');

  const oss = cv.openSource[lang]
    .map(
      (item) => `<li><strong>${escape(item.title)}</strong> — ${escape(item.repo)} ${escape(item.num)}
        <span class="meta">${escape(item.meta)}</span></li>`
    )
    .join('\n        ');

  const pdfFile = isPt ? 'guilherme-carvalho-cv-pt.pdf' : 'guilherme-carvalho-cv-en.pdf';
  const downloadLabel = isPt ? 'Baixar PDF' : 'Download PDF';

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escape(cv.name)} — ${t(cv.role)}</title>
<meta name="description" content="${t(cv.profile)}" />
<link rel="alternate" hreflang="${isPt ? 'en' : 'pt-BR'}" href="${isPt ? 'en.html' : 'index.html'}" />
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 28px 20px 56px;
    font: 10pt/1.38 Inter, "Segoe UI", Helvetica, Arial, sans-serif;
    color: #111827; background: #f8fafc;
  }
  main { max-width: 190mm; margin: 0 auto; background: #fff; padding: 12mm 13mm; border-radius: 6px; }
  header { border-bottom: 2px solid #1d4ed8; padding-bottom: 10px; }
  h1 { margin: 0; font-size: 23pt; letter-spacing: -0.6px; }
  .role { margin: 4px 0 6px; font-size: 12.5pt; font-weight: 600; color: #1d4ed8; }
  .contact { margin: 0; font-size: 9.3pt; color: #4b5563; }
  .contact a { color: #4b5563; text-decoration: none; }
  h2 {
    margin: 12px 0 6px; font-size: 8.8pt; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: #1d4ed8; border-bottom: 1px solid #dbeafe; padding-bottom: 3px;
  }
  p { margin: 0; }
  dl { display: grid; grid-template-columns: 105px 1fr; gap: 2px 10px; margin: 0; }
  dt { font-weight: 600; }
  dd { margin: 0; color: #374151; }
  section { break-inside: avoid; }
  .job, .edu { margin-bottom: 7px; break-inside: avoid; }
  .job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .job-head h3 { margin: 0; font-size: 10.4pt; }
  .job-head .company { font-weight: 500; color: #374151; }
  .job-head .date { font-size: 8.8pt; color: #4b5563; white-space: nowrap; }
  .job .meta, .edu .meta { font-size: 8.7pt; color: #6b7280; }
  .project { margin-bottom: 7px; }
  .project h3 { margin: 0 0 3px; font-size: 10.8pt; }
  .stack { font-weight: 400; font-size: 8.8pt; color: #6b7280; }
  ul { margin: 0; padding-left: 15px; }
  li { margin: 1px 0; }
  .project-link { font-size: 8.6pt; color: #1d4ed8; margin-top: 2px; }
  .project-link a { color: #1d4ed8; text-decoration: none; }
  li .meta { color: #6b7280; font-size: 8.8pt; }
  .actions {
    position: fixed; right: 20px; bottom: 20px; display: flex; gap: 10px; align-items: center;
  }
  .print-btn, .pdf-btn {
    display: inline-block; border: 0; border-radius: 999px; padding: 12px 20px;
    font: inherit; font-weight: 600; cursor: pointer; text-decoration: none;
  }
  .print-btn {
    background: #1d4ed8; color: #fff; box-shadow: 0 6px 20px rgba(29, 78, 216, 0.35);
  }
  .pdf-btn {
    background: #fff; color: #1d4ed8; border: 1px solid #bfdbfe;
  }
  @media print {
    body { padding: 0; background: #fff; }
    main { max-width: none; padding: 0; border-radius: 0; }
    .actions { display: none; }
    a { color: inherit !important; }
  }
  @page { size: A4; margin: 11mm 14mm; }
</style>
</head>
<body>
  <main>
    <header>
      <h1>${escape(cv.name)}</h1>
      <p class="role">${t(cv.role)}</p>
      <p class="contact">
        ${t(cv.location)} · ${link(`mailto:${cv.email}`, cv.email)} ·
        ${link(cv.site, shortLink(cv.site))} · ${link(cv.github, shortLink(cv.github))} ·
        ${link(cv.linkedin, shortLink(cv.linkedin))}
      </p>
    </header>

    <section>
      <h2>${escape(labels.profile)}</h2>
      <p>${t(cv.profile)}</p>
    </section>

    <section>
      <h2>${escape(labels.experience)}</h2>
      ${experience}
    </section>

    <section>
      <h2>${escape(labels.skills)}</h2>
      <dl>
        ${skills}
      </dl>
    </section>

    <section>
      <h2>${escape(labels.projects)}</h2>
      ${projects}
    </section>

    <section>
      <h2>${escape(labels.openSource)}</h2>
      <ul class="oss">
        ${oss}
      </ul>
    </section>

    <section>
      <h2>${escape(labels.education)}</h2>
      ${education}
    </section>

    <section>
      <h2>${escape(labels.languages)}</h2>
      <p>${t(cv.languages)}</p>
    </section>

    <section>
      <h2>${escape(labels.availability)}</h2>
      <p>${t(cv.availability)}</p>
    </section>
  </main>

  <div class="actions">
    <a class="pdf-btn" href="${pdfFile}?v=${VERSION}" download>${downloadLabel}</a>
    <button class="print-btn" type="button" onclick="window.print()">${isPt ? 'Salvar' : 'Save'} PDF</button>
  </div>
</body>
</html>
`;
}

await mkdir(OUT_DIR, { recursive: true });
await writeFile(join(ROOT, 'src', 'data', 'cv-version.json'), `${JSON.stringify({ version: VERSION }, null, 2)}\n`);
const pages = [
  { lang: 'pt-BR', file: 'index.html', pdf: 'guilherme-carvalho-cv-pt.pdf' },
  { lang: 'en', file: 'en.html', pdf: 'guilherme-carvalho-cv-en.pdf' },
];

for (const page of pages) {
  const htmlPath = join(OUT_DIR, page.file);
  await writeFile(htmlPath, render(page.lang));
  console.log(`[cv] wrote ${htmlPath}`);

  const chrome = process.env.CHROME_BIN || 'chromium';
  try {
    execFileSync(
      chrome,
      [
        '--headless=new',
        '--no-sandbox',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--print-to-pdf=${join(OUT_DIR, page.pdf)}`,
        `file://${htmlPath}`,
      ],
      { stdio: 'ignore' }
    );
    console.log(`[cv] wrote ${join(OUT_DIR, page.pdf)}`);
  } catch {
    console.warn('[cv] chromium not available; skipped PDF (open the HTML and print to PDF)');
  }
}
