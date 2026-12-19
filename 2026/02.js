const prog = $('*').textContent.split('\n')[0];
const pos = ['r','o','y','g','b','v'];

function getDist(p) {
    let cp = 0;
    let dist = 0;
    for (let i = 0; i < p.length; i++) {
        const v = pos.indexOf(p[i]);
        const m = v - cp === 0 ? 6 : ((v - cp) + 6) % 6;
        cp = v;
        dist += m;
    }
    return dist;
}
console.log("Part 1 ->",getDist(prog));

arr = prog.split('');
a = arr.map(function (v) { 
    return pos.indexOf(v) == 0 ? 6 : pos.indexOf(v);
});
a.sort().reverse();
a = a.map(function (v) {
    return v == 6 ? pos[0] : pos[v];
});
console.log("Part 2 ->",getDist(a.join('')));
