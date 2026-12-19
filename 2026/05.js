const input = $('*').textContent.slice(0,-1).split(' ');

function getCombs(btns, md) {
    const combs = [];
    function gen(c) {
        combs.push([...c]);
        if(c.length === md) return;
        for (let b of btns) {
            c.push(b);
            gen(c);
            c.pop();
        }
    }
    gen([]);
    return combs;
}

const combs = getCombs(input, 3);

function getNumber(current, op) {
    if (op.length === 0) return;
    op = op.replace('[','').replace(']','')
    if (op.includes('*')) {
        current *= Number(op.slice(1));
    }
    else if (op.includes('/')) {
        current = Math.floor(current / Number(op.slice(1)));
    } 
    else if (op.includes('->')) {
        const c = op.slice(0,1);
        const n = op.slice(-1);
        current = Number(current.toString().replaceAll(c, n));
    }
    else if (op.includes('oct')) {
        current = Number(Number(current).toString(8));
    }
    else if (op.includes('bksp')) {
        current = Math.floor(Number(current)/10);
    }
    else {
        if (current === '0') current = Number(op);
        current = current.toString() + op;
    }

    return Number(current);
}

const numbs = new Set();
for (let comb of combs) {
    let sum = 0;
    for (let i = 0; i < comb.length; i++) {
        sum = getNumber(sum, comb[i]);
    }
    numbs.add(sum);
}
let r1 = 0;
for (let n of numbs) {
    r1 += n;
}
console.log('Part 1 ->',r1);

function getNumber2(current, op) {
    if (op.length === 0) return;
    let nxt;
    op = op.replace('[','').replace(']','')
    if (op.includes('*')) {
        nxt = current * Number(op.slice(1));
    }
    else if (op.includes('/')) {
        nxt = Math.floor(current / Number(op.slice(1)));
    } 
    else if (op.includes('->')) {
        const c = op.slice(0,1);
        const n = op.slice(-1);
        nxt = Number(current.toString().replaceAll(c, n));
    }
    else if (op.includes('oct')) {
        nxt = Number(Number(current).toString(8));
    }
    else if (op.includes('bksp')) {
        nxt = Math.floor(Number(current)/10);
    }
    else {
        nxt = current === '0' ? Number(op) :
        current.toString() + op;
    }

    return Number(nxt) > 9999 ? Number(current) : Number(nxt);
}

const v = new Set([0]);
const q = [0];
let h = 0;

while(h < q.length) {
    const c = q[h++];
    for(btn of input) {
        const nxt = getNumber2(c, btn);
        if(!v.has(nxt)) {
            v.add(nxt);
            q.push(nxt);
        }
    }
}
let r2 = 0;
for (let n of [...v]) {
    r2 += n;
}
console.log('Part 2 ->',r2);
