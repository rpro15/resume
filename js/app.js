/**
 * DevOps Junior Resume Site — Tab switching, i18n, language switcher
 */
const CONFIG = {
  defaultLanguage: 'en',
  languages: ['en', 'ru']
};

let currentContent = null;
let currentLang = CONFIG.defaultLanguage;

// Tab switching with keyboard support (Arrow keys, Enter)
function initTabs() {
  const tablist = document.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = document.querySelectorAll('[role="tabpanel"]');

  function showPanel(index) {
    tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', i === index);
      t.setAttribute('tabindex', i === index ? 0 : -1);
    });
    panels.forEach((p, i) => {
      p.hidden = i !== index;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => showPanel(index));
    tab.addEventListener('keydown', (e) => {
      let next = index;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[next].focus();
      showPanel(next);
    });
  });
}

// Fetch i18n and render content
async function loadContent(lang) {
  try {
    const res = await fetch(`i18n/${lang}.json`);
    if (!res.ok) throw new Error(`Failed to load ${lang}`);
    currentContent = await res.json();
  } catch (err) {
    if (lang !== CONFIG.defaultLanguage) return loadContent(CONFIG.defaultLanguage);
    currentContent = null;
  }
}

function renderContent() {
  if (!currentContent) return;

  document.title = currentContent.meta?.title || 'Resume';
  document.documentElement.lang = currentContent.meta?.lang || currentLang;

  // Update tab labels
  const tabs = document.querySelectorAll('[role="tab"]');
  const tabKeys = ['about', 'experience', 'skills', 'contact'];
  tabKeys.forEach((key, i) => {
    if (currentContent.tabs?.[key]) tabs[i].textContent = currentContent.tabs[key];
  });

  // About
  const about = currentContent.about;
  if (about) {
    document.getElementById('content-about').innerHTML = `
      <h2>${escapeHtml(about.name)}</h2>
      <p class="subtitle">${escapeHtml(about.title)}</p>
      <p>${escapeHtml(about.bio)}</p>
    `;
  }

  // Experience
  const exp = currentContent.experience || [];
  document.getElementById('content-experience').innerHTML = `
    <h2>Experience</h2>
    ${exp.length ? exp.map(j => `
      <div class="job">
        <h3>${escapeHtml(j.role)} — ${escapeHtml(j.company)}</h3>
        <p class="period">${escapeHtml(j.period)}</p>
        <p>${escapeHtml(j.description)}</p>
      </div>
    `).join('') : '<p>No experience entries yet.</p>'}
  `;

  // Skills
  const skills = currentContent.skills || [];
  document.getElementById('content-skills').innerHTML = `
    <h2>Skills</h2>
    ${skills.length ? skills.map(s => `
      <div class="skill-category">
        ${s.category ? `<h3>${escapeHtml(s.category)}</h3>` : ''}
        <ul><li>${(s.items || []).map(i => escapeHtml(i)).join('</li><li>')}</li></ul>
      </div>
    `).join('') : '<p>No skills entries yet.</p>'}
  `;

  // Contact + CTAs
  const contact = currentContent.contact || {};
  document.getElementById('content-contact').innerHTML = `
    <h2>Contact</h2>
    <p><a href="mailto:${escapeHtml(contact.email || '')}">${escapeHtml(contact.email || '')}</a></p>
    <ul class="contact-links">
      ${(contact.links || []).map(l => `
        <li><a href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a></li>
      `).join('')}
    </ul>
  `;

  // Update CTA labels
  const cta = currentContent.cta || {};
  const contactLink = document.getElementById('cta-contact');
  const downloadBtn = document.getElementById('cta-download');
  const printBtn = document.getElementById('cta-print');
  if (cta.contact) contactLink.textContent = cta.contact;
  if (contact.email) contactLink.href = `mailto:${contact.email}`;
  if (cta.downloadPdf) downloadBtn.textContent = cta.downloadPdf;
  if (cta.print) printBtn.textContent = cta.print;
}

function escapeHtml(s) {
  if (s == null) return '';
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

// Language switcher
function initLangSwitcher() {
  const container = document.getElementById('lang-switcher');
  CONFIG.languages.forEach(lang => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn';
    btn.textContent = lang.toUpperCase();
    btn.dataset.lang = lang;
    btn.setAttribute('aria-pressed', lang === currentLang);
    btn.addEventListener('click', () => switchLanguage(lang));
    container.appendChild(btn);
  });
}

async function switchLanguage(lang) {
  currentLang = lang;
  await loadContent(lang);
  renderContent();
  document.querySelectorAll('#lang-switcher .lang-btn').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.lang === lang);
  });
}

// Print button
function initPrint() {
  document.getElementById('cta-print').addEventListener('click', () => window.print());
}

// Init
async function init() {
  await loadContent(currentLang);
  renderContent();
  initTabs();
  initLangSwitcher();
  initPrint();
  document.getElementById('year').textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', init);
