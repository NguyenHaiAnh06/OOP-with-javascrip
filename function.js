//funcion expression
// la đặt tên biến sau đó truyền tham số funcition 
// tương tự đệ quy cũng là tham số khi được truyền
let tong = function (a, b) {
    return a + b;
}
console.log(tong(6, 8));

// arrow funcition:
let sumArrow = (a, b) => a * b;
console.log(sumArrow(5, 7));

// thuc hanh tinh giai thua

let giaithua = function (n) {
    let sumgt = 1;
    for (let i = 1; i <= n; i++) {
        sumgt *= i;
    }
    return sumgt;
}
console.log(giaithua(5));