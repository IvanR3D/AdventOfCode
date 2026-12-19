const raw = $('*').textContent.split('\n');
const seed = raw[0].split(': ')[1];
const start = Number(raw[1].split(': ')[1]);
const len = Number(raw[2].split(': ')[1]);
function charAt(p) {
    while (p >= seed.length) {
        const d = p - seed.length;
        let N = Math.floor((Math.sqrt(1 + 8 * d) - 1) / 2);
        while (N * (N + 1) / 2 <= d) N++;          // fix float error upward
        while (N > 1 && (N - 1) * N / 2 > d) N--;  // ...and downward
        const k = d - (N - 1) * N / 2;
        p = 2 * N - 2 - k;
    }
    return seed[p];
}
function password(start, len) {
    let out = '';
    for (let i = 0; i < len; i++) out += charAt(start - 1 + i);
    return out;
}
console.log('Part 1 ->', password(start, len));
console.log('Part 2 ->', password(start + 100000000000000, len));
