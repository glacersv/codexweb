/* ==========================================================================
   EVALUACION.TS — MÓDULO 08: EVALUACIÓN DEL PROYECTO WEB DESDE CERO
   ========================================================================== */
import { showToast } from '../utils/dom.js';

const RULES = [
    {
        id: 'h-doctype', group: 'HTML', points: 5,
        label: 'DOCTYPE correcto y <html lang="es">',
        test: (h) => /<!doctype\s+html>/i.test(h) && /<html[^>]*\blang\s*=\s*["']es["']/i.test(h)
    },
    {
        id: 'h-link', group: 'HTML', points: 5,
        label: 'Enlace a css/estilos.css en el <head>',
        test: (h) => /<link[^>]+href\s*=\s*["'][^"']*css\/estilos\.css["']/i.test(h)
    },
    {
        id: 'h-script', group: 'HTML', points: 5,
        label: 'Carga de js/script.js antes de cerrar <body>',
        test: (h) => /<script[^>]+src\s*=\s*["'][^"']*js\/script\.js["'][^>]*>\s*<\/script>\s*<\/body>/i.test(h)
    },
    {
        id: 'h-nav', group: 'HTML', points: 5,
        label: 'Barra: .site-wrapper, .navbar, .brand-logo y .nav-links con 5 enlaces',
        test: (h) => {
            const nav = h.match(/<ul[^>]*class\s*=\s*["'][^"']*nav-links[\s\S]*?<\/ul>/i)?.[0] || '';
            return /class\s*=\s*["'][^"']*\bsite-wrapper\b/i.test(h)
                && /class\s*=\s*["'][^"']*\bnavbar\b/i.test(h)
                && /class\s*=\s*["'][^"']*\bbrand-logo\b/i.test(h)
                && (nav.match(/<a\b/gi) || []).length >= 5;
        }
    },
    {
        id: 'h-hero', group: 'HTML', points: 5,
        label: 'Hero completo: eyebrow, título, subtítulo, CTA y visual',
        test: (h) => ['hero-title', 'hero-subtitle', 'hero-visual', 'open-modal']
            .every(c => new RegExp(`class\\s*=\\s*["'][^"']*\\b${c}\\b`, 'i').test(h))
    },
    {
        id: 'h-pillars', group: 'HTML', points: 5,
        label: 'Tres tarjetas .pillar-card con icono, título y descripción',
        test: (h) => (h.match(/class\s*=\s*["'][^"']*\bpillar-card\b/gi) || []).length >= 3
            && (h.match(/class\s*=\s*["'][^"']*\bpillar-title\b/gi) || []).length >= 3
    },
    {
        id: 'h-stats', group: 'HTML', points: 5,
        label: 'Tres métricas .stat-number con data-target',
        test: (h) => (h.match(/class\s*=\s*["'][^"']*\bstat-number\b[^>]*data-target\s*=/gi) || []).length >= 3
    },
    {
        id: 'h-services', group: 'HTML', points: 5,
        label: 'Tres .service-card dentro de .services-list',
        test: (h) => /class\s*=\s*["'][^"']*\bservices-list\b/i.test(h)
            && (h.match(/class\s*=\s*["'][^"']*\bservice-card\b/gi) || []).length >= 3
    },
    {
        id: 'h-modal', group: 'HTML', points: 5,
        label: 'Modal: #contactModal, #closeModal, #projectForm y #formFeedback',
        test: (h) => ['contactModal', 'closeModal', 'projectForm', 'formFeedback']
            .every(id => new RegExp(`id\\s*=\\s*["']${id}["']`, 'i').test(h))
    },

    {
        id: 'c-root', group: 'CSS', points: 5,
        label: 'Variables en :root (--primary, --text-dark, --bg-page)',
        test: (_h, c) => /:root\s*\{[\s\S]*?\}/i.test(c)
            && /--primary\s*:/.test(c) && /--text-dark\s*:/.test(c) && /--bg-page\s*:/.test(c)
    },
    {
        id: 'c-wrapper', group: 'CSS', points: 5,
        label: '.site-wrapper con max-width, margin automático y tarjeta blanca',
        test: (_h, c) => /\.site-wrapper\s*\{[^}]*max-width\s*:/i.test(c)
            && /\.site-wrapper\s*\{[^}]*margin\s*:\s*0\s+auto/i.test(c)
    },
    {
        id: 'c-grids', group: 'CSS', points: 5,
        label: 'Tres rejillas de 3 columnas (pilares, métricas y servicios)',
        test: (_h, c) => (c.match(/grid-template-columns\s*:\s*repeat\(\s*3\s*,\s*1fr\s*\)/gi) || []).length >= 3
    },
    {
        id: 'c-estados', group: 'CSS', points: 5,
        label: 'Estados .modal-overlay.open y .reveal.visible',
        test: (_h, c) => /\.modal-overlay\.open\s*\{/i.test(c) && /\.reveal\.visible\s*\{/i.test(c)
    },
    {
        id: 'c-960', group: 'CSS', points: 5,
        label: 'Media query @media (max-width: 960px)',
        test: (_h, c) => /@media\s*\(\s*max-width\s*:\s*960px\s*\)/i.test(c)
    },
    {
        id: 'c-680', group: 'CSS', points: 5,
        label: 'Media query @media (max-width: 680px) con menú móvil',
        test: (_h, c) => /@media\s*\(\s*max-width\s*:\s*680px\s*\)/i.test(c)
            && /\.nav-links\.show\s*\{/i.test(c)
    },

    {
        id: 'j-menu', group: 'JS', points: 5,
        label: 'Menú móvil: menuToggle alterna la clase show',
        test: (_h, _c, j) => /menuToggle/.test(j) && /classList\.toggle\(\s*["']show["']\s*\)/.test(j)
    },
    {
        id: 'j-activos', group: 'JS', points: 5,
        label: 'Enlace activo: quitar y poner clase active en .nav-links a',
        test: (_h, _c, j) => /querySelectorAll\(\s*["']\.nav-links a["']\s*\)/.test(j)
            && /classList\.remove\(\s*["']active["']\s*\)/.test(j)
            && /classList\.add\(\s*["']active["']\s*\)/.test(j)
    },
    {
        id: 'j-modal', group: 'JS', points: 5,
        label: 'Modal: abrir con .open-modal y cerrar con X o clic fuera',
        test: (_h, _c, j) => /contactModal/.test(j)
            && /classList\.add\(\s*["']open["']\s*\)/.test(j)
            && /classList\.remove\(\s*["']open["']\s*\)/.test(j)
            && /open-modal/.test(j)
    },
    {
        id: 'j-form', group: 'JS', points: 5,
        label: 'Formulario: preventDefault, ocultar form y mostrar formFeedback',
        test: (_h, _c, j) => /addEventListener\(\s*["']submit["']/.test(j)
            && /preventDefault\(/.test(j)
            && /formFeedback/.test(j)
            && /projectForm/.test(j)
    },
    {
        id: 'j-contadores', group: 'JS', points: 5,
        label: 'Contadores: .stat-number, data-target y animación con setInterval',
        test: (_h, _c, j) => /querySelectorAll\(\s*["']\.stat-number["']\s*\)/.test(j)
            && /data-target/.test(j)
            && /setInterval\s*\(|requestAnimationFrame\s*\(/.test(j)
    }
];

function val(id) {
    return (document.getElementById(id)?.value) || '';
}
function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function initEvaluacion() {
    document.getElementById('btn-eval-check')?.addEventListener('click', runEvaluation);

    document.getElementById('btn-eval-preview')?.addEventListener('click', () => {
        const frame = document.getElementById('eval-preview');
        if (frame) frame.srcdoc = buildPreviewDocument();
        showToast('Vista previa actualizada');
    });

    document.getElementById('btn-eval-clear')?.addEventListener('click', clearAll);

    lockGuide();

    const frame = document.getElementById('eval-preview');
    if (frame) {
        frame.srcdoc = '<!DOCTYPE html><html><body style="font-family:system-ui;padding:28px;color:#6b7280;background:#f4f7fb;">Pega tu código y haz clic en <b>Ver mi proyecto</b>.</body></html>';
    }
}

function lockGuide() {
    document.querySelectorAll('.eval-locked').forEach(el => {
        ['contextmenu', 'selectstart', 'copy', 'cut', 'dragstart'].forEach(evt => {
            el.addEventListener(evt, (e) => e.preventDefault());
        });
    });
}

function runEvaluation() {
    const html = val('eval-html');
    const css = val('eval-css');
    const js = val('eval-js');
    const results = RULES.map(rule => ({ ...rule, ok: rule.test(html, css, js) }));
    const total = results.reduce((sum, r) => sum + (r.ok ? r.points : 0), 0);

    renderResults(results, total);

    const frame = document.getElementById('eval-preview');
    if (frame) frame.srcdoc = buildPreviewDocument();

    showToast(total === 100 ? 'Evaluación completa: 100/100' : `Resultado: ${total}/100`);
}

function renderResults(results, total) {
    const box = document.getElementById('eval-results');
    const score = document.getElementById('eval-score');
    const feedback = document.getElementById('eval-feedback');
    const bar = document.getElementById('eval-scorebar-fill');

    if (score) score.textContent = `${total}/100`;
    if (bar) bar.style.width = `${total}%`;

    if (feedback) {
        if (total === 100) feedback.textContent = 'Excelente: tu proyecto cumple toda la rúbrica.';
        else if (total >= 75) feedback.textContent = 'Muy bien. Te faltan pocos detalles para llegar a 100.';
        else if (total >= 50) feedback.textContent = 'Vas por buen camino. Revisa los puntos en rojo.';
        else feedback.textContent = 'Revisa la consigna y vuelve a comprobar tu proyecto.';
    }

    if (!box) return;
    box.innerHTML = results.map(r => `
    <div class="eval-result ${r.ok ? 'is-pass' : 'is-fail'}">
      <span class="eval-result-icon">${r.ok ? '✓' : '✕'}</span>
      <span class="eval-result-body">
        <span class="eval-result-group">${r.group}</span>
        <span class="eval-result-label">${esc(r.label)}</span>
      </span>
      <span class="eval-result-points">${r.ok ? '+' : ''}${r.points}</span>
    </div>
  `).join('');
}

function clearAll() {
    ['eval-html', 'eval-css', 'eval-js'].forEach(id => {
        const area = document.getElementById(id);
        if (area) area.value = '';
    });
    const score = document.getElementById('eval-score');
    if (score) score.textContent = '0/100';
    const bar = document.getElementById('eval-scorebar-fill');
    if (bar) bar.style.width = '0%';
    const feedback = document.getElementById('eval-feedback');
    if (feedback) feedback.textContent = 'Pega tu código y haz clic en Comprobar proyecto.';
    const results = document.getElementById('eval-results');
    if (results) results.innerHTML = '<p class="hint">Todavía no hay resultados.</p>';
    const frame = document.getElementById('eval-preview');
    if (frame) {
        frame.srcdoc = '<!DOCTYPE html><html><body style="font-family:system-ui;padding:28px;color:#6b7280;background:#f4f7fb;">Pega tu código y haz clic en <b>Ver mi proyecto</b>.</body></html>';
    }
    showToast('Evaluación limpiada');
}

function buildPreviewDocument() {
    const html = val('eval-html').trim();
    const css = val('eval-css').trim();
    const js = val('eval-js').replace(/<\/script>/gi, '<\\/script>');
    const base = 'body{font-family:system-ui,-apple-system,sans-serif;margin:0;padding:16px;background:#f4f7fb;color:#111827;}';
    const styleTag = `<style>${base}\n${css}</style>`;
    const scriptTag = `<script>${js}<\/script>`;

    if (/<html[\s>]/i.test(html)) {
        let doc = html;
        if (/<\/head>/i.test(doc)) doc = doc.replace(/<\/head>/i, `${styleTag}\n</head>`);
        else if (/<head[^>]*>/i.test(doc)) doc = doc.replace(/<head[^>]*>/i, `$&\n${styleTag}`);
        else doc = `${styleTag}\n${doc}`;

        if (/<\/body>/i.test(doc)) doc = doc.replace(/<\/body>/i, `${scriptTag}\n</body>`);
        else doc = `${doc}\n${scriptTag}`;
        return doc;
    }

    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ${styleTag}
</head>
<body>
${html || '<!-- Escribe tu HTML aquí -->'}
${scriptTag}
</body>
</html>`;
}
