let chuoi = "hellopro";
console.log(chuoi.length);
console.log(chuoi.slice(5, 8));

let test = "    ok pro   ";
let s1 = test.trimStart();
console.log(s1);

let lastname = "Hai";
let firtname = "Anh";
let fullname = lastname.concat(" ", firtname);
console.log(fullname);
// ham startsWith , end, index
let s30 = "abcxyz abcxzy";
console.log(s30.startsWith("b"));
console.log(s30.endsWith("y"));
console.log(s30.startsWith("x", 3));

// splip
let s31 = "ok fen,tao ne,may la ai";
console.log(s31.split(",", 3));

// giai bai tap
let input = "Hodvdkxa790 okMay";

let demchuthuong = 0;
let demchuhoa = 0;
let demkytucach = 0;
let demchuso = 0;
for (let i = 0; i < input.length; i++) {
    let char = input[i];
    if (char >= "a" && char <= "z") {
        demchuthuong++;
    } else if (char >= "A" && char <= "Z") {
        demchuhoa++;
    } else if (char == " ") {
        demkytucach++;
    } else if (char >= "0" && char <= 9) {
        demchuso++;
    }
}
console.log("Co", demchuthuong, "chu thuong", "\nCo", demchuhoa, "Chu in hoa", "\nco", demkytucach, "Ky tu cach", "\nCo", demchuso, "Chu so");
