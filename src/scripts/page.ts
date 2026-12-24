// Small page behaviours: the header state and the contact form. Each part only runs when its markup is on the page.

/** Header: glass after 40px of scroll; slides away while you scroll down and comes back as soon as you scroll up. */
export function header() {
  const hd = document.querySelector<HTMLElement>('.hd');
  if (!hd) return;
  let last = scrollY;
  const update = () => {
    const y = scrollY;
    hd.classList.toggle('is-scrolled', y > 40);
    if (Math.abs(y - last) > 6) { hd.classList.toggle('is-away', y > last && y > 240 && !hd.contains(document.activeElement)); last = y; }
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

const WEB3FORMS = 'https://api.web3forms.com/submit';
/** The one sender of the site (Web3Forms, key in src/content/site.ts → form.accessKey). 'sent' only when the service
 *  answers success; 'off' while no key is set (data-demo on the form): nothing is sent and the form says so. */
export async function send(form: HTMLFormElement, url = form.getAttribute('action') || WEB3FORMS): Promise<'sent' | 'off' | 'failed'> {
  if ('demo' in form.dataset) return 'off';
  try {
    const r = await fetch(url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    return r.ok && (await r.json()).success ? 'sent' : 'failed';
  } catch { return 'failed'; }
}

/** Every form marked data-form goes through send() without leaving the page; its status line says what happened. */
export function forms() {
  document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach((form) => {
    const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const out = form.querySelector<HTMLElement>('.form__status')!;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const label = btn.innerHTML;
      btn.disabled = true; btn.textContent = btn.dataset.sending ?? '…';
      const res = await send(form);
      out.textContent = (res === 'sent' ? out.dataset.sent : res === 'off' ? out.dataset.off : out.dataset.error)!;
      out.classList.toggle('is-error', res === 'failed');
      btn.disabled = false; btn.innerHTML = label;
      if (res === 'sent') form.reset();
    });
  });
}
