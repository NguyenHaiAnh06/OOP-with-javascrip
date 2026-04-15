let studen = {
    fullname: "Nguyen Hai Anh",
    bithday: 2006,
    address: {
        city: "Hanoi",
        country: "Viet Nam",
    },
    getAge2: function () {
        this.age = 2026 - this.bithday;
        return this.age;
    },
    // diem so
    score: [9, 10, 7.5],
    Age: function () {
        return 2026 - this.bithday;
    },
    diemtb: function () {
        sumscore = this.score.reduce((a, b) => a + b, 0);
        return sumscore / 3;
    },
};

console.log(studen.Age());
console.log(studen.diemtb());
console.log(studen.fullname);
let inputkey = 'score';
console.log(studen[inputkey]);
if (studen[inputkey]) {
    console.log(studen[inputkey]);
} else {
    console.log('Nhap lai cho dung dinh dang');
}
studen.getAge2();
console.log(studen.age);
studen.gmail = '25001346@gmail.com';
console.log(studen.gmail);