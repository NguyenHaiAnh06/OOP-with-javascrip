let currentDate = new Date();
let currentYear = currentDate.getDate();

console.log(currentYear);
function hello() {
    console.log("alo: ");
}
setTimeout(hello, 3000);

function spam() {
    console.log("vũ à vũ");
}
setInterval(spam, 4000);
function loichao() {
    console.log("khong phai anh oi");
}
setInterval(loichao, 5000);
function domixi() {
    console.log("em la vu em dung co choi");
}
setInterval(domixi, 6000);
function domixi2() {
    console.log("anh co het thong tin cua vu day");
}
setInterval(domixi2, 7000);
