(() => {
'use strict';
const nav = document.querySelector('[data-nav]');

const projects = [...document.querySelectorAll('[data-project]')];
const filters = [...document.querySelectorAll('[data-filter]')];
function filterProjects(category) {
  let count = 0;
  projects.forEach(project => {
    const visible = category === 'all' || project.dataset.category.split(' ').includes(category);
    project.hidden = !visible;
    if (visible) count++;
  });
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  document.querySelector('[data-project-count]').textContent = `${count} project${count === 1 ? '' : 's'}`;
}
filters.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
filterProjects('all');

// Reveal the story before the browser follows its fragment link.
const story = document.getElementById('simplems');
function revealStory() {
  if (story.hidden) filterProjects('engineering');
}
document.querySelector('a[href="#simplems"]').addEventListener('click', revealStory);
window.addEventListener('hashchange', () => {
  if (location.hash === '#simplems' && story.hidden) {
    revealStory();
    story.scrollIntoView();
  }
});

const orderSize = document.getElementById('order-size');
const stock = Number(document.getElementById('stock').textContent);
const loaves = n => n === 1 ? '1 loaf' : `${n} loaves`;
function updateOrder() {
  const quantity = orderSize.valueAsNumber;
  const balance = stock - quantity;
  document.getElementById('order-quantity').textContent = loaves(quantity);
  orderSize.setAttribute('aria-valuetext', loaves(quantity));
  document.getElementById('production').value = balance < 0
    ? `Bake ${-balance} more ${balance === -1 ? 'loaf' : 'loaves'}`
    : balance === 0 ? 'Exactly enough in stock' : `${loaves(balance)} left after the order`;
}
orderSize.addEventListener('input', updateOrder);
updateOrder();

const inputs = { a: true, b: true };
function updateCircuit() {
  const on = inputs.a && inputs.b;
  const output = document.querySelector('[data-output]');
  output.dataset.on = String(on);
  output.querySelector('b').textContent = on ? '1' : '0';
  document.querySelector('[data-logic-result]').textContent = `${Number(inputs.a)} AND ${Number(inputs.b)} = ${Number(on)} · ${on ? 'Both inputs are on.' : 'Both inputs must be on for output 1.'}`;
  document.querySelectorAll('[data-input]').forEach(button => {
    const value = inputs[button.dataset.input];
    button.setAttribute('aria-pressed', String(value));
    button.setAttribute('aria-label', `Input ${button.dataset.input.toUpperCase()}, ${value ? 'on' : 'off'}`);
    button.querySelector('b').textContent = value ? '1' : '0';
  });
}
document.querySelectorAll('[data-input]').forEach(button => button.addEventListener('click', () => {
  inputs[button.dataset.input] = !inputs[button.dataset.input];
  updateCircuit();
}));
updateCircuit();

if ('IntersectionObserver' in window) {
  const sections = [...document.querySelectorAll('main > section[id]')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      nav.querySelectorAll('a').forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}
})();
