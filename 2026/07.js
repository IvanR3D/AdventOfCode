// IMPORTANT: it might take around 30 seconds to drop the answer for part 2.
const ins = $('*').textContent.trim().split('\n');
function solve(axis) {
    const pos = new Map();
    const fixed = new Set();
    const clues = new Map();
    const addClue = (name, fn) => {
        if (!clues.has(name)) clues.set(name, []);
        clues.get(name).push(fn);
        if (!pos.has(name)) pos.set(name, 0);
    };
    
    for (let i = 0; i < ins.length; i++) {
        const c = ins[i].trim().split(' ');
        const loc = c[0];
        if (c.includes('at')) {
            pos.set(loc, Number(c[3].split(',')[axis]));
            fixed.add(loc);
        }
        else if (c.includes('from')) {
            const d = Number(c[2].split(',')[axis]);
            const target = c[4];
            addClue(loc, () => pos.get(target) + d);          
            addClue(target, () => pos.get(loc) - d);
        }
        else if (c.includes('between')) {
            const a = c[3], b = c[5];
            addClue(loc, () => (pos.get(a) + pos.get(b)) / 2);
            addClue(a, () => 2 * pos.get(loc) - pos.get(b));
            addClue(b, () => 2 * pos.get(loc) - pos.get(a));
        }
    }

    let change = 1;
    while (change > 1e-6) {
        change = 0;
        for (const [name, list] of clues) {
            if (fixed.has(name)) continue;
            let sum = 0;
            for (const f of list) sum += f();
            const average = sum / list.length;
            change = Math.max(change, Math.abs(average - pos.get(name)));
            pos.set(name, average);
        }
    }
    return pos;
}

const px = solve(0);
const py = solve(1);
const where = name => [Math.round(px.get(name)), Math.round(py.get(name))];
console.log('Part 1 ->', where('SHOVEL'));
console.log('Part 2 ->', where('X'));
