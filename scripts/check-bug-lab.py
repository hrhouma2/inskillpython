"""Exhaustive independent check of the InSkillPython bug lab and its exports.

Run with Python 3 and Node installed. Supply a repository directory or .mjs file
as the optional first argument. Runs only locally generated, trusted Python.
"""

from contextlib import redirect_stdout
from io import StringIO
from itertools import combinations, groupby, product
import json
from pathlib import Path
import subprocess
import sys


MISSIONS = ("battery", "streak", "sensor")
INPUTS = [xs for n in range(7) for xs in product((-1, 0, 1), repeat=n)]
PROBE = """
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const lab = await import(pathToFileURL(process.argv[1]).href);
const inputs = JSON.parse(readFileSync(0, 'utf8'));
assert.deepStrictEqual(lab.missions, ['battery', 'streak', 'sensor']);
const cases = lab.missions.map(key => inputs.map(xs => {
    function call(name) {
        const sample = [...xs];
        const value = lab[name](key, sample);
        assert.deepStrictEqual(sample, xs, name + ' mutated its input in ' + key);
        return value;
    }
    const trace = call('trace');
    assert(Array.isArray(trace) && trace.length === xs.length, key + ' trace length: ' + xs);
    const steps = trace.map(({ actual, expected }) => {
        assert(Number.isInteger(actual) && Number.isInteger(expected), key + ' invalid step: ' + xs);
        return [actual, expected];
    });
    const minimal = call('shrink');
    assert(Array.isArray(minimal) && minimal.every(x => [-1, 0, 1].includes(x)));
    const twin = call('twin');
    const last = steps.at(-1) ?? [0, 0];
    if (last[0] === last[1]) assert.equal(twin, null);
    else {
        assert(twin.length <= 6 && twin.every(x => [-1, 0, 1].includes(x)));
        const pair = lab.trace(key, twin).at(-1) ?? {actual: 0, expected: 0};
        assert.equal(pair.actual, last[0]);
        assert.equal(pair.expected, last[0]);
        if (key !== 'sensor') assert.deepStrictEqual([...twin].sort(), [...xs].sort());
    }
    const program = call('python');
    assert.equal(typeof program, 'string');
    if (xs.length) {
        assert.deepStrictEqual(lab.replay(lab.fragment(key, xs)), {index: lab.missions.indexOf(key), values: xs});
    }
    return [steps, minimal, program];
}));
for (const invalid of ['#lab','', '#lab-battery-',' #lab-sensor-m', '#lab-streak-ppppppp','#lab-sensor-7','#lab-other-z']) {
    assert.equal(lab.replay(invalid), null);
}
process.stdout.write(JSON.stringify(cases));
"""


def oracle(key, xs):
    """Independent closed forms; no calls to either implementation."""
    if key == "battery":
        # The most recent zero discards earlier losses. Empty suffix gives 0.
        return max(0, sum(xs)), max(sum(xs[i:]) for i in range(len(xs) + 1))
    if key == "streak":
        lengths = [len(list(group)) for k, group in groupby(xs) if k == 1]
        return xs.count(1), max(lengths, default=0)
    if key == "sensor":
        return len(xs) - xs.count(0), len(xs) - xs.count(-1)
    raise ValueError(key)


def check_export(program, key, xs, results):
    # Reproduce the download as a standalone script, including embedded tests.
    namespace = {"__name__": "__main__"}
    with redirect_stdout(StringIO()):
        exec(compile(program, f"<{key} {xs}>", "exec"), namespace)
        assert namespace["xs"] == list(xs), ("wrong reproduction input", namespace["xs"])
        buggy, fixed = namespace["buggy"], namespace["fixed"]
        # Check each downloaded pair against every permitted input, not just
        # its pre-filled example, to detect constants or stale closures.
        for test, pair in results.items():
            observed = buggy(list(test)), fixed(list(test))
            assert observed == pair, ("export", test, observed, pair)
            assert all(type(x) is int for x in observed), ("non-integer result", test)


def check(key, cases):
    assert len(cases) == len(INPUTS) == 1093
    results = {xs: oracle(key, xs) for xs in INPUTS}
    failures = {xs for xs, (a, b) in results.items() if a != b}
    shortest = {}
    transient = 0
    for xs, (rows, minimal, program) in zip(INPUTS, cases):
        try:
            wanted = [list(results[xs[:i]]) for i in range(1, len(xs) + 1)]
            assert rows == wanted, ("trace", rows, wanted)
            if xs not in failures:
                assert minimal == [], ("passing final result must return []", minimal)
                transient += any(a != b for a, b in wanted)
            else:
                # All shortest solutions are legal, order and multiplicity matter.
                for n in range(1, len(xs) + 1):
                    valid = failures.intersection(combinations(xs, n))
                    if valid:
                        assert tuple(minimal) in valid, ("bad reduction", minimal, sorted(valid))
                        shortest[n] = shortest.get(n, 0) + 1
                        break
                else:
                    raise AssertionError("no failing subsequence despite failing input")
            check_export(program, key, xs, results)
        except Exception as exc:
            raise AssertionError(f"mission {key} with input {xs}: {exc}") from exc
    assert sum(shortest.values()) == len(failures)
    print(f"{key}: {len(cases)} downloads, {len(failures)} failures, "
          f"{len(cases) - len(failures)} passes including {transient} recovered, "
          f"minimal lengths {shortest}", flush=True)


def main():
    if not __debug__:
        sys.exit("Run without -O to keep assertions enabled")
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
    if path.is_dir():
        path = path / "src/lib/bug-lab.mjs"
    proc = subprocess.run(
        ["node", "--input-type=module", "-e", PROBE, str(path.resolve(strict=True))],
        input=json.dumps(INPUTS), stdout=subprocess.PIPE, encoding="utf-8",
        check=True, timeout=90,
    )
    data = json.loads(proc.stdout)
    assert len(data) == len(MISSIONS)
    for key, cases in zip(MISSIONS, data):
        check(key, cases)
    print(f"PASS: {len(MISSIONS) * len(INPUTS)} traces, reductions and runnable Python exports, "
          f"{len(MISSIONS) * len(INPUTS)**2} paired Python cross-checks")


if __name__ == "__main__":
    main()
