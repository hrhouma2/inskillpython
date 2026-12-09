const root = document.documentElement;
const media = matchMedia('(prefers-reduced-motion: reduce)');
const toggles = [...document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]')];
let preference: string | null = null;
try { preference = localStorage.getItem('inskill-motion'); } catch {}
function updateMotion() {
  const on = !media.matches && preference !== 'off';
  root.dataset.motion = on ? 'on' : 'off';
  toggles.forEach(button => {
    button.setAttribute('aria-pressed', String(on));
    button.setAttribute('aria-label', (on ? button.dataset.on : button.dataset.off)!);
    button.disabled = media.matches;
    button.title = media.matches ? button.dataset.reduced! : '';
  });
}
toggles.forEach(button => button.addEventListener('click', () => {
  preference = root.dataset.motion === 'on' ? 'off' : 'on';
  try { localStorage.setItem('inskill-motion', preference); } catch {}
  updateMotion();
}));
media.addEventListener('change', updateMotion);
updateMotion();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(node => observer.observe(node));
  root.classList.add('motion-ready');
}
document.addEventListener('visibilitychange', () => { root.dataset.visible = document.hidden ? 'off' : 'on'; });
