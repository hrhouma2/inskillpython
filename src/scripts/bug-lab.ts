import type labels from '../lib/bug-copy.json';
import { missions, python, replay, fragment, shrink, snippets, trace, twin } from '../lib/bug-lab.mjs';

export function mountBugLab(root: HTMLElement) {
  const t: typeof labels.fr = JSON.parse(root.dataset.copy!);
  const el = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>('[data-' + name + ']')!;
  const buttons = (name: string) => [...root.querySelectorAll<HTMLButtonElement>('[data-' + name + ']')];
  const link = el<HTMLInputElement>('link');
  // A passing example starts each challenge. A replay only contains the mission
  // and up to six input values. It never evaluates supplied code.
  const starts = [[1, 0, -1], [1, 1], [1, 1]];
  let index = 0;
  let xs: number[] = [];
  let history: number[][] = [];
  let revision = 0;
  const format = (value: number) => ['−1', '0', '+1'][value + 1];

  function draw() {
    revision++;
    link.hidden = true;
    el('share').textContent = t.share;
    const mission = missions[index];
    const rows = trace(mission, xs);
    const first = rows.findIndex(row => row.actual !== row.expected);
    const last = rows.at(-1) ?? {actual: 0, expected: 0};
    const found = last.actual !== last.expected;
    const compact = found && shrink(mission, xs).length === xs.length;
    el('length').textContent = xs.length + ' / 6';
    el('actual').textContent = String(last.actual);
    el('expected').textContent = String(last.expected);
    buttons('slot').forEach((button, i) => {
      button.disabled = i >= xs.length;
      button.textContent = button.disabled ? '·' : format(xs[i]);
      button.setAttribute('aria-label', t.remove.replace('{n}', String(i+1)) + ' ' + button.textContent);
    });
    buttons('add').forEach(button => button.disabled = xs.length >= 6);
    el<HTMLButtonElement>('undo').disabled = !history.length;
    for (const name of ['clear', 'share', 'save']) el<HTMLButtonElement>(name).disabled = !xs.length;
    el('shrink').hidden = !found || compact;
    el('next').hidden = !found;
    const other = twin(mission, xs);
    el('twin').hidden = !other;
    if (other) {
      el('why').textContent = t.why + (mission === 'sensor' ? ' ' + t.control : '');
      [xs, other].forEach((values, i) => {
        const row = el('twin').querySelectorAll('tbody tr')[i];
        const output = trace(mission, values).at(-1) ?? {actual: 0, expected: 0};
        row.querySelector('[data-case]')!.textContent = '[' + values.join(', ') + ']';
        row.querySelector('[data-result-a]')!.textContent = String(output.actual);
        row.querySelector('[data-result-b]')!.textContent = String(output.expected);
      });
    }
    const status = !xs.length ? t.empty : found ? t.found : first >= 0 ? t.masked : t.same;
    el('status').textContent = status.replace('{n}', String(first + 1)) + (compact ? ' ' + t.minimal : '');
    root.dataset.result = found ? 'found' : first >= 0 ? 'masked' : 'same';
    const points = [{actual: 0, expected: 0}, ...rows];
    const y = (n: number) => 126 - n * 19;
    const marker = root.querySelector('[data-marker]')!;
    marker.setAttribute('x', String(14 + (first + 1) * 48));
    marker.setAttribute('visibility', first < 0 ? 'hidden' : 'visible');
    (['actual', 'expected'] as const).forEach((key, j) => {
      const line = root.querySelector('[data-track="' + key + '"]')!;
      line.setAttribute('points', points.map((p, i) => [28 + i * 48, y(p[key])].join(',')).join(' '));
      root.querySelectorAll('[data-row="' + (j+1) + '"] td').forEach((td, i) => {
        td.textContent = String(rows[i]?.[key] ?? '·');
        td.classList.toggle('diverge', i === first);
      });
    });
    root.querySelectorAll('[data-point]').forEach((g, i) => {
      g.setAttribute('visibility', points[i] ? 'visible' : 'hidden');
      if (points[i]) {
        g.children[0].setAttribute('cy', String(y(points[i].expected)));
        g.children[1].setAttribute('y', String(y(points[i].actual) - 3));
      }
    });
  }

  function choose(i: number, values = starts[i].slice()) {
    index = i;
    history = [];
    xs = values;
    const source = snippets[missions[i]];
    buttons('mission').forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    el('rule').textContent = t.rules[i];
    el('buggy').textContent = source.buggy;
    el('fixed').textContent = source.fixed;
    for (const [name, text] of [['hint', t.hints[i]], ['fix', t.causes[i]]]) {
      const details = el<HTMLDetailsElement>(name);
      details.open = false;
      details.querySelector('p')!.textContent = text;
    }
    draw();
  }

  function change(values: number[]) {
    history.push(xs);
    if (history.length > 100) history.shift();
    xs = values;
    draw();
  }

  buttons('mission').forEach((button, i) => button.onclick = () => {
    if (i !== index) choose(i);
  });
  buttons('slot').forEach((button, i) => button.onclick = () => {
    change(xs.filter((_, n) => n !== i));
    if (button.disabled) (buttons('slot')[xs.length-1] ?? buttons('add')[0]).focus();
  });
  buttons('add').forEach(button => button.onclick = () => {
    if (xs.length < 6) change([...xs, Number(button.dataset.add)]);
    if (button.disabled) buttons('slot')[5].focus({preventScroll: true});
  });
  el('clear').onclick = () => { change([]); buttons('add')[0].focus({preventScroll:true}); };
  el('undo').onclick = () => {
    const prev = history.pop();
    if (prev) { xs = prev; draw(); }
    if (!history.length) buttons('add')[0].focus({preventScroll:true});
  };
  el('shrink').onclick = () => {
    const values = shrink(missions[index], xs);
    if (values.length) change(values);
    el('undo').focus({preventScroll:true});
  };
  el('next').onclick = () => {
    choose((index + 1) % missions.length);
    buttons('mission')[index].focus();
    root.scrollIntoView({block: 'start'});
  };
  el('save').onclick = () => {
    const blob = new Blob([python(missions[index], xs)], {type: 'text/plain;charset=utf-8'});
    const a = document.createElement('a');
    a.download = 'inskill-' + missions[index] + '.py';
    a.href = URL.createObjectURL(blob);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };
  el('share').onclick = async () => {
    const url = location.origin + location.pathname + fragment(missions[index], xs);
    const version = revision;
    try {
      await navigator.clipboard.writeText(url);
      if (version === revision) {
        el('share').textContent = t.copied;
        setTimeout(() => { if (version === revision) el('share').textContent = t.share; }, 2200);
      }
    } catch {
      if (version !== revision) return;
      link.value = url;
      link.hidden = false;
      link.select();
    }
  };

  function restore() {
    const saved = replay(location.hash);
    if (!saved) return;
    choose(saved.index, saved.values);
    root.scrollIntoView({block: 'start', behavior: 'instant'});
  }
  choose(0);
  el('console').hidden = false;
  restore();
  window.addEventListener('hashchange', restore);
}
