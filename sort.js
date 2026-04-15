let m1 = ['c', 'd', 'a'];
let m3 = [56, 34, 12, 21];
for (let element of m1) {
    console.log(element.charCodeAt())
} let m2 = m3.sort((a, b) => a - b);
console.log(m2);
console.log(m3.sort((a, b) => b - a));
let m4 = [1, 2, 3, 4];
let evennumber = m4.filter(
    (value, index, array) => value % 2 == 0
);
console.log(evennumber);
let sum = m4.reduce(
    (accmulator, currentValue, currentIndex, array) => accmulator + currentValue
);
console.log(sum);