const data = $('*').textContent.split('\n').slice(0,-1);
const count = {};
for (let i = 0; i < data.length; i++) {
    const v = data[i];
    count[v] = (count[v] || 0) + 1;
}
const sorted = Object.entries(count)
    .sort((a,b) => b[1] - a[1]);
const top3 = sorted.slice(0,3);
const bottom3 = sorted.slice(-3);
let r1 = 1;
top3.forEach(v => r1 = r1*Number(v[0]));
console.log('Part 1 ->', r1);
let r2 = 1;
bottom3.forEach(v => r2 = r2*Number(v[0]));
console.log('Part 2 ->', r2);
