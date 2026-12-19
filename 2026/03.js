const grid = $('*').textContent.split('\n').slice(0,-1).map(r => r.split(''));
const rows = grid.length;
const cols = grid[0].length;
let count = 0;
for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (grid[r][c] !== '#') continue;

        for (let i = 1; r+i < rows && c+i < cols; i++) {
            const topRight = grid[r][c+i] === '#';
            const bottomLeft = grid[r+i][c] === '#';
            const bottomRight = grid[r+i][c+i] === '#';

            if(topRight && bottomLeft && bottomRight) count++;
        }
    }
}
console.log('Part 1 ->', count);

const squares = new Set();
for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (grid[r][c] !== '#') continue;

        for (let dx = 0; dx < rows; dx++) {
            for (let dy = 0; dy < cols; dy++) {
                if (dx === 0 && dy === 0) continue;

                const r2 = r + dx;
                const c2 = c + dy;
                const r3 = r - dy;
                const c3 = c + dx;
                const r4 = r + dx - dy;
                const c4 = c + dy + dx;

                if (r2 < 0 || r2 >= rows ||
                   c2 < 0 || c2 >= cols ||
                   r3 < 0 || r3 >= rows ||
                   c3 < 0 || c3 >= cols ||
                   r4 < 0 || r4 >= rows ||
                   c4 < 0 || c4 >= cols) continue;
                
                const tr = grid[r2][c2] === '#';
                const bl = grid[r3][c3] === '#';
                const br = grid[r4][c4] === '#';

                if(tr && bl && br) {
                    const v = [`${r}-${c}`,
                              `${r2}-${c2}`,
                              `${r3}-${c3}`,
                              `${r4}-${c4}`];
                    v.sort();
                        squares.add(v.join(''));
                }
            }
        }
    }
}
console.log('Part 2 ->', squares.size);
