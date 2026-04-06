import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function shadows(n) {
  const r = () => Math.floor(Math.random() * 2000);
  return Array.from({ length: n }, () => `${r()}px ${r()}px #fff`).join(',\n    ');
}

const s1 = shadows(400);
const s2 = shadows(200);
const s3 = shadows(100);

const css = `/* Starfield — technique inspired by Uiverse.io / jaykdoe (box-shadow stars + scroll animation) */
.starfield-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
}

.starfield-bg #stars {
  width: 1px;
  height: 1px;
  background: transparent;
  box-shadow:
    ${s1};
  animation: animStar 50s linear infinite;
}

.starfield-bg #stars::after {
  content: ' ';
  position: absolute;
  top: 2000px;
  width: 1px;
  height: 1px;
  background: transparent;
  box-shadow:
    ${s1};
}

.starfield-bg #stars2 {
  width: 2px;
  height: 2px;
  background: transparent;
  box-shadow:
    ${s2};
  animation: animStar 100s linear infinite;
}

.starfield-bg #stars2::after {
  content: ' ';
  position: absolute;
  top: 2000px;
  width: 2px;
  height: 2px;
  background: transparent;
  box-shadow:
    ${s2};
}

.starfield-bg #stars3 {
  width: 3px;
  height: 3px;
  background: transparent;
  box-shadow:
    ${s3};
  animation: animStar 150s linear infinite;
}

.starfield-bg #stars3::after {
  content: ' ';
  position: absolute;
  top: 2000px;
  width: 3px;
  height: 3px;
  background: transparent;
  box-shadow:
    ${s3};
}

.starfield-bg #stars,
.starfield-bg #stars2,
.starfield-bg #stars3 {
  position: absolute;
  left: 0;
  top: 0;
}

@keyframes animStar {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-2000px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .starfield-bg #stars,
  .starfield-bg #stars2,
  .starfield-bg #stars3 {
    animation: none;
  }
}
`;

const out = path.join(__dirname, '..', 'src', 'styles', 'starfield.css');
fs.writeFileSync(out, css, 'utf8');
console.log('Wrote', out);
