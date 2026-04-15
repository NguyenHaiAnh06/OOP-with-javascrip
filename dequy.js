function dequy(n) {
    if (n == 1 || n == 0) {
        return 1;
    } else {
        return n * dequy(n - 1);
    }
}
function fibonaci(n) {
    if (n <= 2) {
        return 1;
    } else {
        return fibonaci(n - 1) + fibonaci(n - 2);
    }
}
for (let i = 1; i <= 5; i++) {
    console.log(dequy(i));
}
// let ketqua = dequy(5);
// console.log(ketqua);
for (let i = 1; i < 2; i++) {
    console.log(fibonaci(i))
}
// let tongfibonaci = fibonaci(13);
// console.log(tongfibonaci);