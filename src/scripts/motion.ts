// Motion presets for every section (the motion package, motion.dev). Sections import what they need:
//   import { reveal, depth, lift } from '../../scripts/motion';
// Every helper is a no-op under prefers-reduced-motion and only animates transform, opacity and filter.
//
// Markup contract: an element with [data-m] starts hidden (global.css, only when JS runs and motion is allowed) and is
// shown by reveal(). data-y="40" sets how far it rises. Four entrances, so neighbouring sections don't move alike:
//   data-m            rises out of a blur
//   data-m="words"    a heading, word by word out of a blur
//   data-m="mask"     a heading, word by word from behind a mask (no blur)
//   data-m="blur"     comes into focus in place, without moving
import { animate, inView, scroll, stagger } from 'motion';

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

export const ease = { outExpo: [0.16, 1, 0.3, 1], outQuart: [0.25, 1, 0.5, 1] } as const;
export const spring = {
  soft: { type: 'spring', stiffness: 110, damping: 20, mass: 1 }, // entrances, ~1 s settle, no visible overshoot
  snappy: { type: 'spring', stiffness: 420, damping: 32, mass: 1 }, // hovers and tabs, ~0.3 s
} as const;

// Split a heading's words into spans (the text stays readable through aria-label).
function splitWords(el: HTMLElement, mask = false) {
  el.setAttribute('aria-label', el.textContent?.trim().replace(/\s+/g, ' ') ?? '');
  const words: HTMLElement[] = [];
  const fill = (from: Node, into: Node) => {
    for (const n of [...from.childNodes]) {
      if (n.nodeType === Node.TEXT_NODE) {
        for (const w of n.textContent!.split(/(\s+)/)) {
          if (!w) continue;
          if (/^\s+$/.test(w)) { into.appendChild(document.createTextNode(' ')); continue; }
          const s = document.createElement('span');
          s.textContent = w; s.style.display = 'inline-block'; s.setAttribute('aria-hidden', 'true');
          if (mask) { // the word rides inside a clipped box, with room for descenders
            const box = document.createElement('span');
            box.style.cssText = 'display:inline-block;overflow:clip;overflow-clip-margin:0.04em;vertical-align:top;padding-bottom:0.12em;margin-bottom:-0.12em';
            box.setAttribute('aria-hidden', 'true'); box.appendChild(s); into.appendChild(box);
          } else into.appendChild(s);
          words.push(s);
        }
      } else if (n instanceof Element) {
        const copy = n.cloneNode(false); into.appendChild(copy); fill(n, copy);
      }
    }
  };
  const src = el.cloneNode(true); el.textContent = ''; fill(src, el);
  return words;
}

// Entrance: the [data-m] elements inside root rise out of a blur, staggered, once root enters the viewport.
export function reveal(root: Element, { delay = 0, gap = 0.08, y = 24 } = {}) {
  const els = [...root.querySelectorAll<HTMLElement>('[data-m]')];
  const show = () => els.forEach((e) => { e.style.opacity = '1'; e.style.clipPath = 'none'; });
  if (reduced()) { show(); return; }
  // Keyboard focus never lands on faded content: before the entrance, show everything at once; during it, jump to the end.
  const anims: { complete(): void }[] = [];
  let started = false, done = false;
  root.addEventListener('focusin', () => { if (!started) { done = true; show(); } else anims.forEach((a) => a.complete()); });
  inView(root, () => {
    if (done) return;
    started = true;
    let t = delay;
    for (const el of els) {
      if (el.dataset.m === 'mask') {
        const words = splitWords(el, true);
        el.style.clipPath = 'none';
        anims.push(animate(words, { y: ['110%', '0%'] }, { duration: 1, ease: ease.outExpo, delay: stagger(0.06, { startDelay: t }) }));
        t += Math.min(words.length, 8) * 0.06;
      } else if (el.dataset.m === 'blur') {
        anims.push(animate(el, { opacity: [0, 1], filter: ['blur(14px)', 'blur(0px)'], scale: [1.03, 1] }, { duration: 1.2, ease: ease.outQuart, delay: t }));
        t += gap;
      } else if (el.dataset.m === 'words') {
        const words = splitWords(el);
        el.style.opacity = '1';
        anims.push(animate(words, { y: ['0.5em', 0], opacity: [0, 1], filter: ['blur(8px)', 'blur(0px)'] }, { duration: 0.9, ease: ease.outExpo, delay: stagger(0.05, { startDelay: t }) }));
        t += Math.min(words.length, 8) * 0.05;
      } else {
        anims.push(animate(el, { y: [Number(el.dataset.y ?? y), 0], opacity: [0, 1], filter: ['blur(8px)', 'blur(0px)'] }, { duration: 1, ease: ease.outExpo, delay: t }));
        t += gap;
      }
    }
  }, { amount: 0.15 });
}

// Scroll-linked depth: maps el's trip through the viewport to keyframes, e.g. depth(img, { y: [40, -40] }).
export function depth(el: HTMLElement, keyframes: Record<string, (string | number)[]>, target: Element = el) {
  if (reduced()) return;
  return scroll(animate(el, keyframes, { ease: 'linear' }), { target, offset: ['start end', 'end start'] });
}

// Hover lift: springs the element up a few pixels under the pointer. Fine pointers only.
export function lift(el: HTMLElement, y = -4) {
  if (reduced() || !finePointer()) return;
  el.addEventListener('pointerenter', () => animate(el, { y }, spring.snappy));
  el.addEventListener('pointerleave', () => animate(el, { y: 0 }, spring.snappy));
}

// Hover tilt toward the pointer (max degrees), springing back on leave. Fine pointers only.
export function tilt(el: HTMLElement, max = 5) {
  if (reduced() || !finePointer()) return;
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    animate(el, { rotateY: x * max, rotateX: -y * max }, spring.snappy);
  });
  el.addEventListener('pointerleave', () => animate(el, { rotateY: 0, rotateX: 0 }, spring.soft));
}

// Magnetic pull: the element leans toward the pointer while it is over it and springs back. Fine pointers only.
export function magnetic(el: HTMLElement, pull = 0.28) {
  if (reduced() || !finePointer()) return;
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    animate(el, { x: (e.clientX - r.left - r.width / 2) * pull, y: (e.clientY - r.top - r.height / 2) * pull }, spring.snappy);
  });
  el.addEventListener('pointerleave', () => animate(el, { x: 0, y: 0 }, { type: 'spring', stiffness: 260, damping: 14 }));
}

// Pointer light: keeps --mx / --my on a .spot card at the pointer, for the glow in global.css. Fine pointers only.
export function spot(el: HTMLElement) {
  if (!finePointer()) return;
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
}

// Runs fn(true) while el is on screen and fn(false) when it leaves: small demos play only when they can be seen.
export function whileVisible(el: Element, fn: (on: boolean) => void) {
  inView(el, () => { fn(true); return () => fn(false); }, { amount: 0.25 });
}

// Every section root gets reveal() once, so a new section only has to mark its parts with data-m.
// Solid buttons are magnetic and .spot cards follow the pointer everywhere.
export function mountMotion() {
  document.querySelectorAll('main > *').forEach((s) => reveal(s));
  document.querySelectorAll<HTMLElement>('.btn--solid, .hd__cta').forEach((b) => magnetic(b));
  document.querySelectorAll<HTMLElement>('.spot').forEach(spot);
}
