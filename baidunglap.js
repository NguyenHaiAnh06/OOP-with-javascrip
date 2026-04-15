// let count = 0;
// function stop() {
//     console.log(count++);
//     if (count == 6) {
//         clearInterval(s);
//     }
// }
// let s = setInterval(stop, 1000);

function checknamsinh(inputyear) {
    // nhap nam sinh ep kieu number
    let bithday = Number(inputyear);
    console.log(bithday)
    if (!Number.isInteger(bithday) || bithday <= 0) {
        console.log("Dm nhap lai nam sinh con me may");
        return;
    }
    let nam = new Date().getFullYear();
    let age = nam - bithday;
    console.log(age);
}
let namsinh = "aloalo";
checknamsinh(namsinh);
