function Studden(Fullname, ID, Age, Hometown) {
    this.Fullname = Fullname;
    this.ID = ID;
    this.Age = Age;
    this.Hometown = Hometown;

    this.ShowInfor = function () {
        return `${this.Fullname} ${this.ID} ${this.Hometown} ${this.ID}`;
    };
};

const Sinhvien1 = new Studden('Nguyen Viet Bach', '25001234', 2007, 'Hanoi');
const Sinhvien2 = new Studden('Pham Quang Minh', '25003456', 2007, 'Yenbai');
const Sinhvien3 = new Studden('Nguyen Hai Anh', '25001346', 2006, 'Nghe An');
console.log(Sinhvien1.ShowInfor());
Sinhvien1.gmail = 'vietbach95';
console.log(Sinhvien1)