// All links and policy text work without this enhancement.
const menu = document.querySelector('.contents');
const toggle = menu.querySelector('button');
const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const current = document.querySelector('#current');

function expand(open) {
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.hidden = false;
menu.classList.add('ready');
toggle.addEventListener('click', () => expand(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    expand(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) expand(false);
});
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) expand(false);
});

let active;
function update() {
  const edge = toggle.offsetHeight + 48;
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let next = links[0];
  sections.forEach((section, index) => {
    if (bottom || section.getBoundingClientRect().top <= edge) next = links[index];
  });
  if (active === next) return;
  active?.removeAttribute('aria-current');
  next.setAttribute('aria-current', 'location');
  current.textContent = next.textContent;
  active = next;
}
window.addEventListener('scroll', update, { passive: true });
window.addEventListener('resize', update);
window.addEventListener('pageshow', update);
update();
