const raw = $('*').textContent.split('\n');
const input = raw.slice(0,-1);
function findPattern(barcode) {
    const len = barcode.length;
    for (let i = 1; i <= len; i++) {
        const arr = Array(i).fill(null);
        let valid = true;
        for (let j = 0; j < len; j++) {
            const char = barcode[j];
            if (char === '?') continue;
            const index = j % i;
            if(arr[index] === null) {
                arr[index] = char;
            } else if (arr[index] !== char) {
                valid = false;
                break;
            }
        }
        if (valid) return i;
    }
}
let sum = 0;
for (let i = 0; i < input.length; i++) {
    sum += findPattern(input[i]);
}
console.log('Part 1 ->', sum);

const input2 = raw.join('');
console.log('Part 2 ->', findPattern(input2));
