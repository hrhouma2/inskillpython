/// <reference lib="webworker" />
// A module worker keeps Python initialization and moves off the UI thread.
const runtimeUrl = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs';
let python: any;
const allowed = new Set(['plus-ou-moins', 'pierre-feuille-ciseaux', 'morpion']);
self.onmessage = async ({ data }: MessageEvent) => {
  try {
    if (data.action === 'init') {
      if (!allowed.has(data.game)) throw new Error('Unknown game');
      const { loadPyodide } = await import(/* @vite-ignore */ runtimeUrl);
      python = await loadPyodide({ indexURL: runtimeUrl.slice(0, runtimeUrl.lastIndexOf('/') + 1) });
      const response = await fetch(`/jeux/code/${data.game}.py`);
      if (!response.ok) throw new Error('Missing source');
      python.globals.set('_source', await response.text());
      python.runPython('import json\n_scope = {"__name__": "inskill_game"}\nexec(_source, _scope)\n_game = _scope["Game"]()');
    } else if (data.action === 'reset') {
      python.runPython('_game = _scope["Game"]()');
    } else if (data.action === 'move') {
      python.globals.set('_move_json', JSON.stringify(data.value));
      python.runPython('_game.move(json.loads(_move_json))');
    } else throw new Error('Unknown action');
    self.postMessage({ id: data.id, state: JSON.parse(python.runPython('json.dumps(_game.snapshot())')), python: python.runPython('import platform; platform.python_version()') });
  } catch {
    self.postMessage({ id: data.id, error: true });
  }
};
export {};
