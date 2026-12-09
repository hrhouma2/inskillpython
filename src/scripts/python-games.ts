import { gamesText, type GameId } from '../lib/games';
import type { Locale } from '../lib/i18n';

document.querySelectorAll<HTMLElement>('.python-game').forEach((panel) => {
  const game = panel.dataset.game as GameId;
  const text = gamesText[panel.dataset.locale as Locale];
  const status = panel.querySelector<HTMLElement>('.game-status')!;
  const start = panel.querySelector<HTMLButtonElement>('.game-start')!;
  const cancel = panel.querySelector<HTMLButtonElement>('.game-cancel')!;
  const controls = panel.querySelector<HTMLElement>('.game-controls')!;
  const reset = panel.querySelector<HTMLButtonElement>('.game-reset')!;
  const input = panel.querySelector<HTMLInputElement>('input');
  let worker: Worker | undefined;
  let timeout: ReturnType<typeof setTimeout>;
  let request = 0;
  let waiting = false;
  let finished = false;
  let initialized = false;
  let returnFocus: HTMLButtonElement | undefined;
  const cellButtons = [...panel.querySelectorAll<HTMLButtonElement>('.ttt-cell')];
  const output = (selector: string, value: string | number) => {
    const node = panel.querySelector(selector);
    if (node) node.textContent = String(value);
  };
  function setBusy(busy: boolean) {
    waiting = busy;
    controls.querySelectorAll<HTMLButtonElement>('button').forEach((button) => {
      button.disabled = busy || (button !== reset && (finished || !!button.dataset.symbol));
    });
    if (input) input.disabled = busy || finished;
  }
  function fail() {
    clearTimeout(timeout);
    worker?.terminate(); worker = undefined;
    initialized = false; waiting = false;
    delete panel.dataset.initialized;
    start.hidden = false; start.disabled = false; start.textContent = text.retry;
    controls.hidden = true; cancel.hidden = true;
    output('.game-runtime', '');
    status.textContent = text.error;
  }
  function send(action: string, value?: string | number) {
    if (waiting) return;
    setBusy(true);
    request += 1;
    timeout = setTimeout(fail, action === 'init' ? 120_000 : 10_000);
    worker?.postMessage({ id: request, action, game, value });
  }
  start.addEventListener('click', () => {
    if (waiting) return;
    status.textContent = text.loading;
    start.disabled = true; cancel.hidden = false;
    try {
      worker = new Worker(new URL('./python-game.worker.ts', import.meta.url), { type: 'module' });
      worker.onerror = fail;
      worker.onmessage = ({ data }) => {
        if (data.id !== request) return;
        clearTimeout(timeout);
        if (data.error) { fail(); return; }
        const state = data.state;
        const first = !initialized;
        initialized = true;
        panel.dataset.initialized = 'true';
        panel.dataset.feedback = '';
        requestAnimationFrame(() => { panel.dataset.feedback = state.status; });
        finished = state.done;
        output('.game-runtime', `CPython ${data.python}`);
        if (game === 'plus-ou-moins') {
          status.textContent = ({ ready: text.ready, higher: text.higher, lower: text.lower, win: text.win, invalid: text.invalid } as Record<string, string>)[state.status];
          output('[data-attempts]', state.attempts);
          output('[data-history]', state.history.join(' · ') || '—');
          const last = state.history.at(-1);
          output('[data-visual-number]', last ?? '?');
          const marker = panel.querySelector<HTMLElement>('.number-track span');
          if (marker) marker.style.left = `${last ?? 50}%`;
        } else if (game === 'pierre-feuille-ciseaux') {
          status.textContent = ({ ready: text.ready, win: text.rpsWin, loss: text.rpsLoss, draw: text.draw } as Record<string, string>)[state.status];
          const names: Record<string, string> = { rock: text.rock, paper: text.paper, scissors: text.scissors };
          output('[data-player]', names[state.player] ?? '—'); output('[data-computer]', names[state.computer] ?? '—');
          output('[data-player-score]', state.player_score); output('[data-computer-score]', state.computer_score); output('[data-rounds]', state.rounds);
          panel.dataset.computerChoice = state.computer ?? '';
          controls.querySelectorAll<HTMLButtonElement>('[data-move]').forEach(button => { button.dataset.selected = String(button.dataset.move === state.player); });
        } else {
          status.textContent = ({ ready: text.turn, X: text.xWins, O: text.oWins, draw: text.draw } as Record<string, string>)[state.status];
          cellButtons.forEach((button, index) => {
            const symbol = state.board[index];
            if (symbol) button.dataset.symbol = symbol;
            else delete button.dataset.symbol;
            delete button.dataset.winner;
            button.querySelector('span')!.textContent = symbol || String(index + 1);
            button.setAttribute('aria-label', `${text.cell} ${index + 1} : ${symbol || text.empty}`);
          });
          if (state.status === 'X' || state.status === 'O') {
            const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
            lines.filter(line => line.every(index => state.board[index] === state.status)).flat().forEach(index => { cellButtons[index].dataset.winner = 'true'; });
          }
        }
        start.hidden = true; cancel.hidden = true; controls.hidden = false;
        setBusy(false);
        if (finished) reset.focus();
        else if (input) { input.focus(); if (!first) input.select(); }
        else if (returnFocus && !returnFocus.disabled) returnFocus.focus();
        else controls.querySelector<HTMLButtonElement>('[data-move]:enabled')?.focus();
      };
      send('init');
    } catch { fail(); }
  });
  cancel.addEventListener('click', () => {
    clearTimeout(timeout); worker?.terminate(); worker = undefined;
    waiting = false; initialized = false;
    delete panel.dataset.initialized;
    start.hidden = false; start.disabled = false;
    cancel.hidden = true; status.textContent = text.cancelled; start.focus();
  });
  panel.querySelector('form')?.addEventListener('submit', (event) => {
    event.preventDefault(); if (!waiting && !finished && initialized) send('move', input!.value);
  });
  panel.querySelectorAll<HTMLButtonElement>('[data-move]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!waiting && !finished && initialized) { returnFocus = button; send('move', game === 'morpion' ? Number(button.dataset.move) : button.dataset.move); }
    });
  });
  reset.addEventListener('click', () => {
    if (!waiting && initialized) { returnFocus = undefined; if (input) input.value = ''; send('reset'); }
  });
  window.addEventListener('pagehide', () => { clearTimeout(timeout); worker?.terminate(); });
});
