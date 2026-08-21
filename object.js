let testobject = {
    age: 2006,
    gmail: '2500xxxx@gmail.com',
};
let keyobject = Object.keys(testobject);
console.log(keyobject);
let gtri = Object.values(testobject);
console.log(gtri);
let entri = Object.entries(testobject);
console.log(entri);
let taget = { a: 2 };
let number = { b: 3 };
let siro = { c: 4 };
console.log(Object.assign(taget, number, siro));
let prosenno = {
    name: 'okfen',
    country: 'Viet Nam',
};
console.log(prosenno.hasOwnProperty('name'));
console.log(prosenno.hasOwnProperty('job'));
Object.freeze(prosenno); // ko duoc them,sua,xoa
let prosenno3 = {
    name: 'test',
    phone: 'iphone',
};
Object.seal(prosenno3);
prosenno3.gamil = 'helloword'; // ko the thuc thi
delete prosenno3.phone; // ko the thuc thi
prosenno3.name = 'thay doi'; // ok
console.log(prosenno3);
