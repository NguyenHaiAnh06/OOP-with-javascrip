function Studden(Fullname, ID, Age, Hometown) {
    this.Fullname = Fullname;
    this.ID = ID;
    this.Age = Age;
    this.Hometown = Hometown;

    this.ShowInfor = function () {
        return `${this.Fullname} ${this.ID} ${this.Hometown}`;
    };
};
const Sinhvien1 = new Studden('Nguyen Viet Bach', '25001234', 2007, 'Hanoi');
const Sinhvien2 = new Studden('Pham Quang Minh', '25003456', 2007, 'Yenbai');
const Sinhvien3 = new Studden('Nguyen Hai Anh', '25001346', 2006, 'Nghe An');
// ham kiem tra cha me cua ham khai bao
console.log(Object.getPrototypeOf(Sinhvien1));
// kiem tra kieu cha me cua ham khai bao
console.log(Studden.prototype === Object.getPrototypeOf(Sinhvien1));
// them huong doi tuong vao ham ke thua cha me
Studden.prototype.calcage = function () {
    console.log(2024 - this.Age);
};
console.log(Sinhvien1.ShowInfor());
Sinhvien1.calcage();
Studden.prototype.nogmial = 'okgmail.comn';  // thuoc tinh duoc them vao cha
console.log(Sinhvien2.nogmial);
console.log(Sinhvien3.nogmial);
// kiem tra xem co phai key ko , hay con goi la thuoc tinh doi tuong hay thuoc tinhs cha
console.log(Sinhvien1.hasOwnProperty('nogmial'));
console.log(Sinhvien1.hasOwnProperty('ID'));