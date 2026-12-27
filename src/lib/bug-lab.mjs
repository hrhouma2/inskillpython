// Each trace reports the two programs' return values on successive prefixes.
// The buttons and shared URLs only accept the finite input alphabet below.
export const missions = /** @type {const} */ (['battery', 'streak', 'sensor']);
/** @typedef {typeof missions[number]} Mission */

export const snippets = {
  battery: {
    buggy: `def buggy(xs):
    return max(0, sum(xs))`,
    fixed: `def fixed(xs):
    charge = 0
    for x in xs:
        charge = max(0, charge + x)
    return charge`,
  },
  streak: {
    buggy: `def buggy(xs):
    return xs.count(1)`,
    fixed: `def fixed(xs):
    best = run = 0
    for x in xs:
        run = run + 1 if x == 1 else 0
        best = max(best, run)
    return best`,
  },
  sensor: {
    buggy: `def buggy(xs):
    return sum(1 for x in xs if x)`,
    fixed: `def fixed(xs):
    return sum(1 for x in xs if x >= 0)`,
  },
};

/** @param {Mission} key @param {number[]} xs */
export function trace(key, xs) {
  let actual = 0, expected = 0, total = 0, run = 0;
  return xs.map(x => {
    switch (key) {
      case 'battery':
        total += x;
        actual = Math.max(0, total);
        expected = Math.max(0, expected + x);
        break;
      case 'streak':
        if (x === 1) actual++;
        run = x === 1 ? run + 1 : 0;
        expected = Math.max(expected, run);
        break;
      case 'sensor':
        if (x !== 0) actual++;
        if (x >= 0) expected++;
        break;
    }
    return {actual, expected};
  });
}

/** @param {Mission} key @param {number[]} xs */
export function shrink(key, xs) {
  const result = trace(key, xs).at(-1);
  if (!result || result.actual === result.expected) return [];
  // At most 63 nonempty subsequences. Testing all avoids getting stuck at a
  // local minimum when several inputs must be removed together.
  let best = xs.slice();
  for (let mask = 1; mask < (1 << xs.length) - 1; mask++) {
    const candidate = xs.filter((_, i) => mask & (1 << i));
    if (candidate.length >= best.length) continue;
    const last = trace(key, candidate).at(-1);
    if (last && last.actual !== last.expected) best = candidate;
  }
  return best;
}

/** @param {Mission} key @param {number[]} xs */
export function twin(key, xs) {
  const result = trace(key, xs).at(-1);
  if (!result || result.actual === result.expected) return null;
  // Preserve the faulty return while constructing a passing input. Positive
  // events first prevent underflow and make every win consecutive. The sensor
  // ignores order, so replace each counted event with one valid measurement.
  return key === 'sensor' ? Array(result.actual).fill(1) : xs.slice().sort((a, b) => b - a);
}

/** @param {Mission} key @param {number[]} xs */
export function python(key, xs) {
  const rows = trace(key, xs);
  const {buggy, fixed} = snippets[key];
  const other = twin(key, xs);
  const comparison = other ? `
    twin = [${other.join(', ')}]
    print(twin, buggy(twin), fixed(twin), ${rows.at(-1)?.actual}, sep=" | ")
    assert buggy(xs) == buggy(twin) == fixed(twin) == ${rows.at(-1)?.actual}
    assert fixed(xs) != fixed(twin)
` : '';
  // Freeze the expected results so changing the learner's function cannot
  // silently change the reference. Only literal integers enter the file.
  return `# InSkill Python | ${key} | Python 3
# https://inskillpython.com/exercices/chasse-aux-bugs-python/
${buggy}


${fixed}


xs = [${xs.join(', ')}]
expected = [0${rows.map(row => ', ' + row.expected).join('')}]

if __name__ == "__main__":
    print("xs | buggy | fixed | expected")
    for i, target in enumerate(expected):
        prefix = xs[:i]
        print(prefix, buggy(prefix), fixed(prefix), target, sep=" | ")
        assert fixed(prefix) == target, (prefix, target)${comparison}
`;
}

/** @param {string} hash */
export function replay(hash) {
  const match = /^#lab-(battery|streak|sensor)-([mzp]{1,6})$/.exec(hash);
  if (!match) return null;
  return { index: missions.findIndex(key => key === match[1]),
    values: Array.from(match[2], c => 'mzp'.indexOf(c) - 1) };
}

/** @param {Mission} key @param {number[]} xs */
export function fragment(key, xs) {
  return '#lab-' + key + '-' + xs.map(n => 'mzp'[n + 1]).join('');
}
