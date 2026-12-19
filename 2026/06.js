const manual = $('*').textContent.split('\n').slice(0,-1);
const graph = new Map();
const counts = new Map();
for (let m of manual) {
    const [c1, conns] = m.split('-');
    const c2 = conns.split(',');

    if(!graph.has(c1)) graph.set(c1, new Set());

    for (let c of c2) {
        if(!graph.has(c)) graph.set(c, new Set());
        graph.get(c1).add(c);
        graph.get(c).add(c1);
    }
}
const corners = [];
for (const [node, n] of graph) {
    counts.set(node, n.size);
    if (n.size === 2) corners.push(node);
}

function bfs(start) {
    const v = new Map([[start, 0]]);
    const q = [start];
    let h = 0;
    while (h < q.length) {
        const c = q[h++];
        for (const n of graph.get(c)) {
            if(v.has(n)) continue;
            v.set(n, v.get(c) + 1);
            q.push(n);
        }
    }
    return v;
}

const dists = corners.map(c => bfs(c));

let center;
let maxDist = -1;
for (const node of graph.keys()) {
    const minDist = Math.min(...dists.map(d => d.get(node)));
    if (minDist > maxDist) {
        maxDist = minDist;
        center = node;
    }
}

console.log('Part 1 ->', center);

const known = new Map([
    ['1', [47,30]],
    ['2', [29,59]],
    ['3', [56,35]]
]);
const L = Math.sqrt(graph.size) - 1;
const coords = new Map();
// IMPORTANT: I'm choosing 3 random corners instead of knowing which ones are the adjacents (I will fix this someday). If after executing you are not getting the solution, try changing one of the corners; for my input these 3 (0, 1 and 3) worked well.
for (let node of graph.keys()) {
    const x = (dists[0].get(node) - dists[1].get(node) + L) / 2;
    const y = (dists[0].get(node) - dists[3].get(node) + L) / 2;
    coords.set(node, [x,y]);
}
function transform(x, y, L, rotation, reflect) {
    if (reflect) {
        x = L - x;
    }
    switch (rotation) {
        case 0: return [x, y];
        case 1: return [L - y, x];
        case 2: return [L - x, L - y];
        case 3: return [y, L - x];
    }
}
let solution = null;
for (let reflect = 0; reflect <= 1; reflect++) {
    for (let rotation = 0; rotation < 4; rotation++) {
        const transformed = new Map();
        for (const [node, [x, y]] of coords) {
            transformed.set(
                node,
                transform(x, y, L, rotation, reflect)
            );
        }
        const [x1, y1] = transformed.get('1');
        const dx = 47 - x1;
        const dy = 30 - y1;
        const matches = ['2', '3'].every(node => {
            const [x, y] = transformed.get(node);
            const [targetX, targetY] = known.get(node);
            return x + dx === targetX &&
                   y + dy === targetY;
        });
        if (matches) {
            solution = new Map();
            for (const [node, [x, y]] of transformed) {
                solution.set(node, [x + dx, y + dy]);
            }
        }
    }
}
console.log('Part 2 ->', solution.get('2026'));
