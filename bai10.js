let PI = Math.PI;
// console.log(PI);
// // alert("Xin chao den voi web cua chung toi ");
// let chieudai = 7;
// let chieurong = 9;
// // chieudai = prompt("Nhap chieu dai: ");
// // chieurong = prompt("Nhap chieu rong ");
// let dientich = chieudai * chieurong;
// console.log(dientich);
// let diemtoan = 9;
// let diemly = 10;
// let = diemhoa = 7;
// let tbc = (diemly + diemtoan + diemhoa) / 3
// tbc = tbc.toFixed(2);
// console.log("diem trung binh cong 3 mon hoc: ", tbc);
// let b = "1";
// var a = 2
// console.log(a > b)
// console.log(a >= b)
// console.log(a === b);
// let test = parseInt(Math.random() * 10);
// console.log(test);
let gpa = 4;
// let gpa = Number(prompt("Xin moi nhap diem: "));
if (gpa >= 5) {
    console.log("Chuc mung ban AN CHAT ");
} else {
    console.log("GAAA");
}
let number = 12;
let number2 = number <= 0 ? 1 : 2;
console.log(number2);
let stt = 3;
// stt = parseInt(prompt("Xin moi nhap de ktr chan le: "));
switch (stt % 2) {
    case 0:
        console.log("Day la so chan");
        break;
    case 1:
        console.log("Day la so le");
        break;
    default:
        console.log("Ko phai la so");

}
while (stt <= 6) {
    console.log("Ok");
    stt++;
}
for (let i = 0; i < 5; i++) {
    if (i == 2) {
        continue;
    }
    if (i == 4) {
        break;
    }
    console.log(i);
}
let giaithua = 1;
let sum = 0;
for (let i = 1; i <= 5; i++) {
    console.log(i, "!   =", giaithua *= i);
    sum += giaithua;
}
console.log("Tong giai thua la: ", sum);


let ktrso = 20;
let tong = 0;
while (!Number.isInteger(ktrso)) {
    console.log("Vi pham dk vui long nhap lai:");
}
if (ktrso % 2 == 0) {
    for (let i = 0; i <= ktrso; i++) {
        if (i % 2 == 0) {
            tong += i;
        }
    }
    console.log("Tong cua nhung so chan la:", tong);
} else {
    console.log("Toi ko tinh so le bai bai");
}
let chaoban = "Bach"
function chaomung(name) {
    console.log('Chao mung', name, 'da den choi');
}
chaomung(chaoban);
