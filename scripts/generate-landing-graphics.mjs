import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'images');

const logoDataUri =
  'data:image/png;base64,' +
  fs.readFileSync(path.join(ROOT, 'public', 'logo-clean.png')).toString('base64');
const interBlackB64 = fs
  .readFileSync(path.join(ROOT, 'src', 'app', 'api', 'og', 'fonts', 'Inter-Black.ttf'))
  .toString('base64');
const interBoldB64 = fs
  .readFileSync(path.join(ROOT, 'src', 'app', 'api', 'og', 'fonts', 'Inter-Bold.ttf'))
  .toString('base64');

const BASE_CSS = `
  @font-face {
    font-family: 'InterBrand';
    src: url(data:font/ttf;base64,${interBoldB64}) format('truetype');
    font-weight: 700;
    font-style: normal;
  }
  @font-face {
    font-family: 'InterBrand';
    src: url(data:font/ttf;base64,${interBlackB64}) format('truetype');
    font-weight: 900;
    font-style: normal;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 900px;
    overflow: hidden;
    font-family: 'InterBrand', sans-serif;
    background: #1B0619;
  }
  .canvas {
    position: relative;
    width: 1200px;
    height: 900px;
    overflow: hidden;
    background:
      radial-gradient(circle at 86% 18%, rgba(232, 93, 4, 0.28) 0%, rgba(232, 93, 4, 0) 44%),
      radial-gradient(circle at 12% 10%, rgba(230, 180, 34, 0.22) 0%, rgba(230, 180, 34, 0) 40%),
      radial-gradient(circle at 50% 62%, rgba(124, 34, 110, 0.35) 0%, rgba(45, 11, 40, 0) 60%),
      linear-gradient(155deg, #21071F 0%, #43123C 52%, #240822 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .grid-pattern {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(circle at 50% 42%, black 20%, transparent 82%);
    pointer-events: none;
  }
  .top-waves {
    position: absolute;
    top: 0;
    left: 0;
    width: 1200px;
    height: 290px;
    pointer-events: none;
  }
  .bottom-waves {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 1200px;
    height: 150px;
    pointer-events: none;
  }
  .logo-medallion {
    position: relative;
    z-index: 10;
    width: 450px;
    height: 194px;
    margin: 0 auto;
    background: #ffffff;
    border-radius: 0 0 120px 120px;
    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.38), 0 0 0 6px rgba(230, 180, 34, 0.92);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 8px 40px 20px;
  }
  .logo-medallion img {
    width: 256px;
    height: auto;
    object-fit: contain;
    display: block;
  }
  .content {
    position: relative;
    z-index: 10;
    padding: 18px 72px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 20px;
    flex: 1;
    justify-content: center;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 10px 26px;
    border-radius: 999px;
    background: rgba(232, 93, 4, 0.22);
    border: 2px solid rgba(255, 196, 61, 0.55);
    color: #FFD166;
    font-size: 20px;
    font-weight: 900;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  .badge-dot {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    background: #FF9F1C;
    box-shadow: 0 0 12px rgba(255, 159, 28, 0.9);
  }
  .hero-art {
    width: 1040px;
    height: 215px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .title {
    color: #FFFFFF;
    font-weight: 900;
    font-size: 56px;
    line-height: 1.06;
    letter-spacing: -0.025em;
    text-shadow: 0 8px 26px rgba(0, 0, 0, 0.35);
    max-width: 1040px;
  }
  .title .accent {
    color: #FFD166;
  }
  .subtitle {
    color: #F3E4F1;
    font-weight: 700;
    font-size: 26px;
    line-height: 1.32;
    max-width: 960px;
  }
  .pills {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
    margin-top: 6px;
    flex-wrap: nowrap;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 13px 26px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.11);
    border: 1.8px solid rgba(255, 255, 255, 0.24);
    color: #FFFFFF;
    font-size: 22px;
    font-weight: 900;
    white-space: nowrap;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.2);
  }
  .pill.highlight {
    background: linear-gradient(135deg, #E85D04 0%, #C2410C 100%);
    border-color: rgba(255, 209, 102, 0.65);
  }
  .pill .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #FFD166;
  }
  .footer-bar {
    position: relative;
    z-index: 10;
    height: 82px;
    margin-top: 18px;
    padding: 0 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 2px solid rgba(230, 180, 34, 0.65);
    background: rgba(18, 4, 17, 0.72);
    color: #F8EDF6;
    font-size: 21px;
    font-weight: 700;
    letter-spacing: 0.01em;
  }
  .footer-sep {
    color: #E6B422;
    font-weight: 900;
  }
  .footer-web {
    color: #FFD166;
    font-weight: 900;
  }
`;

function wrapPage({ badge, titleHtml, subtitle, artHtml, pills }) {
  const pillsHtml = pills
    .map(
      (p) =>
        `<div class="pill ${p.highlight ? 'highlight' : ''}"><span class="dot"></span><span>${p.label}</span></div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8" />
<style>${BASE_CSS}</style>
</head>
<body>
  <div class="canvas">
    <div class="grid-pattern"></div>

    <!-- Ondas superiores de identidad Montaño -->
    <svg class="top-waves" viewBox="0 0 1200 290" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 0 H1200 V110 Q900 215 600 165 Q300 115 0 205 Z" fill="#5E1754" fill-opacity="0.58"/>
      <path d="M0 198 Q300 108 600 158 Q900 208 1200 102 L1200 124 Q900 230 600 180 Q300 130 0 220 Z" fill="#E6B422"/>
      <path d="M0 220 Q300 130 600 180 Q900 230 1200 124 L1200 134 Q900 240 600 190 Q300 140 0 230 Z" fill="#E85D04" fill-opacity="0.88"/>
    </svg>

    <!-- Medallón superior con Logo Oficial -->
    <div class="logo-medallion">
      <img src="${logoDataUri}" alt="Inmobiliaria Montaño" />
    </div>

    <!-- Bloque principal -->
    <div class="content">
      <div class="badge"><span class="badge-dot"></span><span>${badge}</span></div>

      <div class="hero-art">${artHtml}</div>

      <h1 class="title">${titleHtml}</h1>
      <p class="subtitle">${subtitle}</p>
      <div class="pills">${pillsHtml}</div>
    </div>

    <!-- Franja NAP oficial -->
    <div class="footer-bar">
      <span>25 de Mayo 338, San José de Mayo</span>
      <span class="footer-sep">|</span>
      <span>092 776 715</span>
      <span class="footer-sep">|</span>
      <span class="footer-web">www.inmobiliariamontano.uy</span>
    </div>
  </div>
</body>
</html>`;
}

const SLIDES = [
  {
    output: 'placa-gastos-vender-uruguay.jpg',
    html: wrapPage({
      badge: 'Guía y Calculadora • Uruguay',
      titleHtml: 'GASTOS AL VENDER <span class="accent">TU PROPIEDAD</span>',
      subtitle: 'Estimá ITP, IRPF y tu neto aproximado antes de publicar',
      pills: [
        { label: 'ITP 2% Catastro' },
        { label: 'IRPF 1,8% / 12%' },
        { label: '0 Costo Inicial', highlight: true },
      ],
      artHtml: `
        <svg width="780" height="205" viewBox="0 0 780 205" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Tarjeta fondo translúcida -->
          <rect x="65" y="14" width="650" height="178" rx="34" fill="rgba(255,255,255,0.08)" stroke="rgba(255,209,102,0.42)" stroke-width="2.5"/>
          <!-- Conectores dorados -->
          <path d="M275 103 H322" stroke="#FFD166" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
          <path d="M458 103 H505" stroke="#FFD166" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>

          <!-- Icono 1: Calculadora -->
          <g transform="translate(135, 36)">
            <rect x="0" y="0" width="128" height="134" rx="20" fill="#5E1754" stroke="#FFD166" stroke-width="4"/>
            <rect x="18" y="18" width="92" height="32" rx="8" fill="#1F061D" stroke="#E6B422" stroke-width="2"/>
            <text x="64" y="42" text-anchor="middle" fill="#FFD166" font-family="InterBrand" font-weight="900" font-size="22">USD</text>
            <rect x="18" y="64" width="24" height="20" rx="5" fill="#F8EDF6"/>
            <rect x="52" y="64" width="24" height="20" rx="5" fill="#F8EDF6"/>
            <rect x="86" y="64" width="24" height="20" rx="5" fill="#E85D04"/>
            <rect x="18" y="94" width="24" height="20" rx="5" fill="#F8EDF6"/>
            <rect x="52" y="94" width="24" height="20" rx="5" fill="#F8EDF6"/>
            <rect x="86" y="94" width="24" height="20" rx="5" fill="#E6B422"/>
          </g>

          <!-- Icono 2: Documento fiscal verificado -->
          <g transform="translate(332, 32)">
            <path d="M18 0 H86 L116 30 V126 C116 135 109 142 100 142 H18 C9 142 2 135 2 126 V16 C2 7 9 0 18 0 Z" fill="#FFFFFF" stroke="#FFD166" stroke-width="4"/>
            <path d="M84 0 V32 H116" fill="#FDE68A"/>
            <rect x="20" y="34" width="48" height="8" rx="4" fill="#5E1754"/>
            <rect x="20" y="56" width="76" height="8" rx="4" fill="#C4B5C2"/>
            <rect x="20" y="76" width="60" height="8" rx="4" fill="#C4B5C2"/>
            <circle cx="80" cy="108" r="24" fill="#E85D04" stroke="#FFFFFF" stroke-width="4"/>
            <path d="M70 108 L77 115 L91 100" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          </g>

          <!-- Icono 3: Llave de casa -->
          <g transform="translate(520, 40)">
            <circle cx="64" cy="64" r="64" fill="#5E1754" stroke="#FFD166" stroke-width="4"/>
            <circle cx="46" cy="64" r="22" fill="none" stroke="#FFD166" stroke-width="6"/>
            <circle cx="42" cy="64" r="5" fill="#FFFFFF"/>
            <path d="M68 64 H104" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>
            <path d="M88 64 V79" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>
            <path d="M100 64 V75" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>
          </g>
        </svg>
      `,
    }),
  },
  {
    output: 'placa-propiedad-heredada-sucesion.jpg',
    html: wrapPage({
      badge: 'Familias y Herederos • San José',
      titleHtml: 'PROPIEDADES<br/><span class="accent">HEREDADAS Y SUCESIÓN</span>',
      subtitle: 'Tasación real imparcial para herederos y venta acompañada',
      pills: [
        { label: 'Tasación Imparcial' },
        { label: 'Entrega 24–48 hs' },
        { label: 'Respaldo Notarial', highlight: true },
      ],
      artHtml: `
        <svg width="780" height="205" viewBox="0 0 780 205" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="65" y="14" width="650" height="178" rx="34" fill="rgba(255,255,255,0.08)" stroke="rgba(255,209,102,0.42)" stroke-width="2.5"/>
          <path d="M275 103 H322" stroke="#FFD166" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>
          <path d="M458 103 H505" stroke="#FFD166" stroke-width="4" stroke-dasharray="8 8" stroke-linecap="round"/>

          <!-- Icono 1: Casa familiar -->
          <g transform="translate(132, 36)">
            <circle cx="64" cy="66" r="64" fill="#5E1754" stroke="#FFD166" stroke-width="4"/>
            <path d="M24 68 L64 34 L104 68" stroke="#FFD166" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M36 62 V100 H92 V62" fill="#FFFFFF" stroke="#FFD166" stroke-width="4" stroke-linejoin="round"/>
            <rect x="55" y="74" width="18" height="26" rx="3" fill="#E85D04"/>
            <rect x="42" y="71" width="9" height="9" rx="1.5" fill="#5E1754"/>
            <rect x="77" y="71" width="9" height="9" rx="1.5" fill="#5E1754"/>
          </g>

          <!-- Icono 2: Balanza de equidad -->
          <g transform="translate(324, 34)">
            <circle cx="66" cy="68" r="66" fill="#FFFFFF" stroke="#FFD166" stroke-width="4"/>
            <path d="M66 28 V108" stroke="#5E1754" stroke-width="5" stroke-linecap="round"/>
            <path d="M44 108 H88" stroke="#5E1754" stroke-width="6" stroke-linecap="round"/>
            <path d="M30 46 H102" stroke="#E85D04" stroke-width="5" stroke-linecap="round"/>
            <circle cx="66" cy="30" r="6" fill="#E6B422"/>
            <!-- Platillo izquierdo -->
            <path d="M32 46 L20 78 H44 L32 46 Z" stroke="#5E1754" stroke-width="3" fill="rgba(230,180,34,0.22)" stroke-linejoin="round"/>
            <path d="M16 78 Q32 90 48 78 Z" fill="#5E1754"/>
            <!-- Platillo derecho -->
            <path d="M100 46 L88 78 H112 L100 46 Z" stroke="#5E1754" stroke-width="3" fill="rgba(230,180,34,0.22)" stroke-linejoin="round"/>
            <path d="M84 78 Q100 90 116 78 Z" fill="#5E1754"/>
          </g>

          <!-- Icono 3: Sello notarial -->
          <g transform="translate(520, 36)">
            <circle cx="64" cy="66" r="64" fill="#5E1754" stroke="#FFD166" stroke-width="4"/>
            <circle cx="64" cy="56" r="28" fill="#E6B422" stroke="#FFFFFF" stroke-width="3.5"/>
            <path d="M51 56 L60 65 L78 47" stroke="#2D0B28" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M50 82 L44 110 L64 99 L84 110 L78 82" fill="#E85D04" stroke="#FFD166" stroke-width="2.5" stroke-linejoin="round"/>
          </g>
        </svg>
      `,
    }),
  },
  {
    output: 'placa-ruta1-libertad-kiyu.jpg',
    html: wrapPage({
      badge: 'Corredor Ruta 1 • San José',
      titleHtml: 'VENDÉ O TASÁ <span class="accent">EN RUTA 1</span>',
      subtitle: 'Libertad · Ciudad del Plata · Kiyú · Rafael Perazza · Ecilda Paullier',
      pills: [
        { label: 'Tasación Presencial' },
        { label: 'Casas · Terrenos · Chacras' },
        { label: '0 Costo Inicial', highlight: true },
      ],
      artHtml: `
        <svg width="980" height="212" viewBox="0 0 980 212" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="8" width="932" height="196" rx="34" fill="rgba(255,255,255,0.08)" stroke="rgba(255,209,102,0.42)" stroke-width="2.5"/>
          <!-- Costa suave Río de la Plata al pie -->
          <path d="M54 180 Q240 164 490 174 Q740 184 926 168" stroke="rgba(125,211,252,0.28)" stroke-width="11" stroke-linecap="round"/>

          <!-- Traza luminosa Ruta 1 -->
          <path d="M120 92 C250 50, 360 122, 490 84 C620 46, 740 118, 860 82" stroke="#E6B422" stroke-width="9" stroke-linecap="round"/>
          <path d="M120 92 C250 50, 360 122, 490 84 C620 46, 740 118, 860 82" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="10 12" stroke-linecap="round"/>

          <!-- Badge Ruta 1 -->
          <g transform="translate(46, 22)">
            <rect x="0" y="0" width="96" height="34" rx="10" fill="#E85D04" stroke="#FFD166" stroke-width="2.5"/>
            <text x="48" y="23" text-anchor="middle" fill="#FFFFFF" font-family="InterBrand" font-weight="900" font-size="18">RUTA 1</text>
          </g>

          <!-- Nodo 1: Ecilda Paullier -->
          <g transform="translate(120, 92)">
            <circle cx="0" cy="0" r="14" fill="#E85D04" stroke="#FFFFFF" stroke-width="4"/>
            <text x="0" y="38" text-anchor="middle" fill="#FFFFFF" font-family="InterBrand" font-weight="900" font-size="18">Ecilda</text>
            <text x="0" y="58" text-anchor="middle" fill="#FDE68A" font-family="InterBrand" font-weight="700" font-size="16">Paullier</text>
          </g>

          <!-- Nodo 2: Rafael Perazza -->
          <g transform="translate(305, 88)">
            <circle cx="0" cy="0" r="14" fill="#E85D04" stroke="#FFFFFF" stroke-width="4"/>
            <text x="0" y="-26" text-anchor="middle" fill="#FFFFFF" font-family="InterBrand" font-weight="900" font-size="18">Rafael Perazza</text>
          </g>

          <!-- Nodo 3: Kiyú -->
          <g transform="translate(490, 84)">
            <circle cx="0" cy="0" r="18" fill="#E6B422" stroke="#FFFFFF" stroke-width="4.5"/>
            <circle cx="0" cy="0" r="6" fill="#2D0B28"/>
            <text x="0" y="46" text-anchor="middle" fill="#FFD166" font-family="InterBrand" font-weight="900" font-size="22">Kiyú</text>
          </g>

          <!-- Nodo 4: Libertad -->
          <g transform="translate(675, 88)">
            <circle cx="0" cy="0" r="18" fill="#E6B422" stroke="#FFFFFF" stroke-width="4.5"/>
            <circle cx="0" cy="0" r="6" fill="#2D0B28"/>
            <text x="0" y="-28" text-anchor="middle" fill="#FFD166" font-family="InterBrand" font-weight="900" font-size="22">Libertad</text>
          </g>

          <!-- Nodo 5: Ciudad del Plata -->
          <g transform="translate(860, 82)">
            <circle cx="0" cy="0" r="16" fill="#E85D04" stroke="#FFFFFF" stroke-width="4"/>
            <text x="0" y="38" text-anchor="middle" fill="#FFFFFF" font-family="InterBrand" font-weight="900" font-size="18">Ciudad</text>
            <text x="0" y="58" text-anchor="middle" fill="#FDE68A" font-family="InterBrand" font-weight="700" font-size="16">del Plata</text>
          </g>
        </svg>
      `,
    }),
  },
];

async function launchBrowser() {
  for (const channel of ['msedge', 'chrome']) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch {
      // probar siguiente navegador disponible
    }
  }
  return await chromium.launch({ headless: true });
}

async function main() {
  const browser = await launchBrowser();
  try {
    const context = await browser.newContext({
      viewport: { width: 1200, height: 900 },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    for (const slide of SLIDES) {
      await page.setContent(slide.html, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const rawPng = await page.screenshot({ type: 'png' });
      const outPath = path.join(OUT_DIR, slide.output);
      const info = await sharp(rawPng)
        .resize(1200, 900, { fit: 'cover' })
        .jpeg({ quality: 88, mozjpeg: true })
        .toFile(outPath);
      console.log(`Generated ${slide.output}: ${info.width}x${info.height} (${Math.round(info.size / 1024)}KB)`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
