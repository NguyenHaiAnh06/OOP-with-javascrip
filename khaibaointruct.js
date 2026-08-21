function Studden(Fullname, ID, Age, Hometown) {
    this.Fullname = Fullname;
    this.ID = ID;
    this.Age = Age;
    this.Hometown = Hometown;

    this.ShowInfor = function () {
        return `${this.Fullname} ${this.ID} ${this.Hometown} ${this.ID}`;
    };
};

const Sinhvien1 = new Studden('Nguyen Viet Bach', '1111111', 2007, 'Hanoi');
const Sinhvien2 = new Studden('Pham Quang Minh', '9999999', 2007, 'Yenbai');
const Sinhvien3 = new Studden('Nguyen Hai Anh', '1234567', 2006, 'Nghe An');
console.log(Sinhvien1.ShowInfor());
Sinhvien1.gmail = 'okk95';
console.log(Sinhvien1)