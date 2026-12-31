/**
 * Prüft und zeichnet die übersetzten Lektionsgrafiken ohne Gerät.
 *
 *   npm run preview-lesson-visuals -- check [Teil/Teile]        jede Grafik anordnen und bedienen
 *   npm run preview-lesson-visuals -- html [name …]             .preview/lessons-<n>.html erzeugen
 *
 * Umgebung: LANG_=en, SCHEME=dark, WIDTH=328, REFERENCE=<Ordner mit <name>.png aus der iOS-App> (steht dann links)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { lessonVisuals } from '../src/visuals/lessons';
import { canvasMarks } from '../src/visuals/swift/canvas';
import type { Item } from '../src/visuals/swift/layout';
import { colorValue } from '../src/visuals/swift/palette';
import { glyphPath, movePath } from '../src/visuals/swift/math';
import { Session as Core } from '../src/visuals/swift/session';

 
const WIDTH = Number(process.env.WIDTH ?? 328);
const scheme = process.env.SCHEME === 'dark' ? 'dark' : 'light';
const english = process.env.LANG_ === 'en';
const [mode = 'check', ...rest] = process.argv.slice(2);
const col = (c: any) => colorValue(c, scheme);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const weight = (w: string) => ({ regular: 400, medium: 500, semibold: 600, bold: 700, display: 700 })[w];
let clipId = 0;

/** Wie in der App: zeichnen, dann Nebenwirkungen melden, bis sich nichts mehr ändert */
class Session {
  private core: Core;
  constructor(name: string) {
    this.core = new Core(lessonVisuals[name]()());
  }
  layout() {
    for (let i = 0; ; i++) {
      const r = this.core.layout(WIDTH, english);
      const version = this.core.snapshot();
      this.core.settle(r.effects);
      if (this.core.snapshot() === version || i > 5) return r;
    }
  }
}

const walk = (items: Item[], f: (i: Item, x: number, y: number) => void, x = 0, y = 0) => {
  for (const it of items) {
    f(it, x + it.x, y + it.y);
    if (it.k === 'group') walk(it.children, f, x + it.x, y + it.y);
  }
};

if (mode === 'check') {
  const [part, parts] = (rest[0] ?? '1/1').split('/').map(Number);
  const names = Object.keys(lessonVisuals).filter((_, i) => i % parts === part - 1);
  const errors = new Map<string, string[]>();
  const layoutNotes: string[] = [];
  const note = (name: string, e: unknown) => {
    const text = (e as Error).stack?.split('\n').slice(0, 3).map((l) => l.trim().replace(/\(?\/.*\/src\/visuals\//, '(')).join(' | ') ?? String(e);
    errors.set(text, [...(errors.get(text) ?? []), name]);
  };
  let steps = 0;
  for (const name of names) {
    try {
      const s = new Session(name);
      let r = s.layout();
      const inspect = (when: string) => {
        if (!Number.isFinite(r.height) || r.height <= 0) layoutNotes.push(`${name} ${when}: Höhe ${r.height}`);
        if (r.width > WIDTH + 1) layoutNotes.push(`${name} ${when}: Breite ${r.width}`);
        const bad: string[] = [];
        walk(r.items, (it, x) => {
          if (![it.x, it.y, it.w, it.h].every(Number.isFinite)) bad.push(`${it.k} ohne Maß`);
          else if (it.k === 'text' && (x < -1 || x + it.w > WIDTH + 1)) bad.push(`Text ragt hinaus: ${it.lines[0]?.map((q) => q.s).join('')}`);
          else if (it.k === 'math' && (x < -1 || x + it.w > WIDTH + 1)) bad.push('Formel ragt hinaus');
        });
        if (bad.length) layoutNotes.push(`${name} ${when}: ${[...new Set(bad)].slice(0, 2).join('; ')}`);
      };
      inspect('Start');
      // Zufällig, aber wiederholbar bedienen
      let seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let n = 0; n < 24; n++) {
        const acts: (() => void)[] = [];
        walk(r.items, (it) => {
          if (it.k === 'group' && it.tap && !it.disabled) acts.push(it.tap);
          if (it.k === 'group' && it.drag && !it.disabled)
            acts.push(() => {
              const at = { x: rnd() * it.w, y: rnd() * it.h };
              const g = { location: at, startLocation: { x: at.x - 5, y: at.y }, translation: { width: 5, height: 0 } };
              if (it.drag!.min >= 0) it.drag!.changed?.(g);
              it.drag!.ended?.(g);
            });
          if (it.k === 'slider')
            acts.push(() => {
              const [a, b] = it.range;
              const v = a + rnd() * (b - a);
              it.value.set(it.step ? Math.min(b, a + Math.round((v - a) / it.step) * it.step) : v);
              it.onEditing?.(false);
            });
        });
        if (!acts.length) break;
        acts[Math.floor(rnd() * acts.length)]();
        r = s.layout();
        steps++;
        inspect(`Schritt ${n + 1}`);
      }
      // auch die Zeichenbefehle in Text wandeln
      draw(r.items);
    } catch (e) {
      note(name, e);
    }
  }
  console.log(`${names.length} Grafiken, ${steps} Schritte, ${errors.size} verschiedene Fehler in ${[...errors.values()].flat().length} Grafiken`);
  for (const [e, l] of [...errors].sort((a, b) => b[1].length - a[1].length).slice(0, 25)) console.log(`${l.length}× ${e}\n     ${l.slice(0, 4).join(', ')}`);
  const once = new Map(layoutNotes.map((l) => [l.replace(/ Schritt \d+/, ''), l]));
  console.log(`${once.size} Hinweise zur Anordnung`);
  for (const l of [...once.values()].slice(0, 40)) console.log(`  ${l}`);
  if (errors.size) process.exitCode = 1;
}

// ---------------------------------------------------------------------------
// Zeichnen als HTML/SVG

function canvasSvg(ops: Extract<Item, { k: 'canvas' }>['ops']): string {
  let defs = '';
  const body = canvasMarks(ops, scheme)
    .map((k) => {
      const t = k.m ? ` transform="matrix(${k.m.map((v) => +v.toFixed(5)).join(' ')})"` : '';
      let out =
        k.k === 'fill'
          ? `<path d="${k.d}" fill="${k.color}"${k.evenOdd ? ' fill-rule="evenodd"' : ''}${k.stroke ? ` stroke="${k.stroke.color}" stroke-width="${k.stroke.width}" stroke-linecap="${k.stroke.cap}" stroke-linejoin="${k.stroke.join}"` : ''}${t}/>`
          : k.k === 'stroke'
            ? `<path d="${k.d}" fill="none" stroke="${k.color}" stroke-width="${k.width}" stroke-linecap="${k.cap}" stroke-linejoin="${k.join}"${k.dash ? ` stroke-dasharray="${k.dash.join(' ')}"` : ''}${t}/>`
            : `<g${t}>${k.words.map((w) => `<text x="${w.x.toFixed(1)}" y="${w.y.toFixed(1)}" fill="${w.color}" style="font:${weight(w.font.weight)} ${w.font.size}px Inter;white-space:pre">${esc(w.s)}</text>`).join('')}</g>`;
      for (const c of k.clips ?? []) {
        const id = `c${clipId++}`;
        defs += `<clipPath id="${id}"><path d="${c.d}" clip-rule="${c.evenOdd ? 'evenodd' : 'nonzero'}"/></clipPath>`;
        out = `<g clip-path="url(#${id})">${out}</g>`;
      }
      return k.opacity === undefined ? out : `<g opacity="${k.opacity}">${out}</g>`;
    })
    .join('');
  return (defs ? `<defs>${defs}</defs>` : '') + body;
}

function draw(items: Item[]): string {
  return items
    .map((it) => {
      const at = `position:absolute;left:${it.x.toFixed(2)}px;top:${it.y.toFixed(2)}px;width:${it.w.toFixed(2)}px;height:${it.h.toFixed(2)}px;`;
      const svg = (inner: string) => `<svg style="${at}overflow:visible" viewBox="0 0 ${Math.max(0.01, it.w)} ${Math.max(0.01, it.h)}">${inner}</svg>`;
      switch (it.k) {
        case 'text':
          return `<div style="${at}white-space:pre;text-align:${['left', 'center', 'right'][it.align * 2]}">${it.lines
            .map((l) => `<div style="height:${it.lineH}px;margin-bottom:${it.gap}px;line-height:${it.lineH}px">${l.map((r) => `<span style="font:${r.font.italic ? 'italic ' : ''}${weight(r.font.weight)} ${r.font.size}px ${r.font.mono ? 'monospace' : 'Inter'};line-height:inherit;color:${col(r.color)};${r.strike ? 'text-decoration:line-through;' : ''}${r.font.tabular ? 'font-variant-numeric:tabular-nums' : ''}">${esc(r.s)}</span>`).join('')}</div>`)
            .join('')}</div>`;
        case 'math':
          return svg(
            `<path d="${glyphPath(it.items)}" fill="${col(it.color)}"/>` +
              it.items.map((q) => (q.k === 'line' ? `<path d="${movePath(q.d, 0, 0)}" fill="none" stroke="${col(it.color)}" stroke-width="${q.w}" stroke-linecap="round" stroke-linejoin="round"/>` : q.k === 'word' ? `<text x="${q.x}" y="${q.y}" fill="${col(it.color)}" style="font:${weight(q.font.weight)} ${q.font.size}px Inter">${esc(q.s)}</text>` : '')).join(''),
          );
        case 'box':
          return `<div style="${at}box-sizing:border-box;border-radius:${it.radius}px;${it.fill ? `background:${col(it.fill)};` : ''}${it.stroke ? `border:${it.width}px solid ${col(it.stroke)}` : ''}"></div>`;
        case 'path':
          return svg(`<path d="${it.d}" fill="${it.fill ? col(it.fill) : 'none'}" stroke="${it.stroke ? col(it.stroke) : 'none'}" stroke-width="${it.style?.lineWidth ?? 1}" stroke-linecap="${it.style?.lineCap ?? 'butt'}" stroke-linejoin="${it.style?.lineJoin ?? 'miter'}" stroke-dasharray="${it.style?.dash.join(' ') ?? ''}"/>`);
        case 'canvas':
          return svg(canvasSvg(it.ops)).replace('overflow:visible', 'overflow:hidden');
        case 'icon':
          return `<div title="${it.name}" style="${at}border-radius:50%;box-sizing:border-box;border:2px solid ${col(it.color)}"></div>`;
        case 'slider': {
          const f = (it.value.get() - it.range[0]) / (it.range[1] - it.range[0]);
          return `<div style="${at}"><div style="position:absolute;left:0;right:0;top:13px;height:4px;border-radius:2px;background:${col({ c: 'border', a: 1 })}"></div><div style="position:absolute;left:0;width:${f * 100}%;top:13px;height:4px;border-radius:2px;background:${col(it.tint)}"></div><div style="position:absolute;left:calc(${f} * (100% - 26px));top:2px;width:26px;height:26px;border-radius:13px;background:#fff;box-shadow:0 1px 4px #0005"></div></div>`;
        }
        case 'group': {
          const tf = [it.rotate ? `rotate(${it.rotate}rad)` : '', it.scale ? `scale(${it.scale.join()})` : ''].join(' ').trim();
          return `<div style="${at}${it.opacity !== undefined ? `opacity:${it.opacity};` : ''}${it.clip !== undefined ? `overflow:hidden;border-radius:${it.clip}px;` : ''}${tf ? `transform:${tf};transform-origin:${(it.anchor?.x ?? 0.5) * 100}% ${(it.anchor?.y ?? 0.5) * 100}%` : ''}">${draw(it.children)}</div>`;
        }
      }
    })
    .join('');
}

if (mode === 'html') {
  const all = Object.keys(lessonVisuals);
  const names = rest.length ? all.filter((n) => rest.includes(n)) : all;
  const dir = join(resolve(__dirname, '..'), '.preview');
  mkdirSync(dir, { recursive: true });
  const PER = 40;
  const reference = process.env.REFERENCE;
  const taps = Number(process.env.TAPS ?? 0);
  for (let p = 0; p * PER < names.length; p++) {
    const cards = names.slice(p * PER, (p + 1) * PER).map((name) => {
      try {
        const s = new Session(name);
        let r = s.layout();
        for (let i = 0; i < taps; i++) {
          const acts: (() => void)[] = [];
          walk(r.items, (it) => {
            if (it.k === 'group' && it.tap && !it.disabled) acts.push(it.tap);
          });
          acts[(i * 7 + 1) % Math.max(1, acts.length)]?.();
          r = s.layout();
        }
        return `<div style="display:inline-block;vertical-align:top;margin:8px"><div style="font:11px monospace;color:#888">${name}</div>${reference ? `<img src="file://${reference}/${name}.png" width="${WIDTH}" style="vertical-align:top;margin-right:6px">` : ''}<div style="display:inline-block;vertical-align:top;position:relative;width:${WIDTH}px;height:${r.height}px">${draw(r.items)}</div></div>`;
      } catch (e) {
        return `<div style="display:inline-block;color:red">${name}: ${esc((e as Error).message)}</div>`;
      }
    });
    writeFileSync(
      join(dir, `lessons-${p + 1}.html`),
      `<!DOCTYPE html><meta charset="utf-8"><style>${['Regular:400', 'Medium:500', 'SemiBold:600', 'Bold:700'].map((f) => `@font-face{font-family:Inter;font-weight:${f.split(':')[1]};src:url(../assets/fonts/Inter-${f.split(':')[0]}.ttf)}`).join('')}body{margin:0;background:${col({ c: 'background', a: 1 })}}</style>${cards.join('')}`,
    );
  }
  console.log(`${names.length} Grafiken in .preview/lessons-*.html`);
}
