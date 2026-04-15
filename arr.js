let arr1 = [2, 7, 1, 9, 2];
console.log(arr1.lastIndexOf(2));
let arr2 = [1, 2, 3, 6];
let newarr = arr2.concat(arr1);
console.log(newarr);

for (let i = 0; i < arr2.length; i++) {
    arr2[i] *= 2;
    console.log(arr2[i]);
}

let arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
let count = 0;
let sum = 0;
arr3.push(2);
arr3.unshift(11, 13, 15, 14);
console.log(arr3);
for (let i = 0; i < arr3.length; i++) {
    if (arr3[i] % 2 == 0) {
        count++;
        sum += arr3[i];
    }
}
console.log("cac gia tri arr chan la: ", count);
console.log("Tong cac phan tu chan la: ", sum);
let arr4 = [1, 2, 3, 4, 5, 6];
arr4.slice(2, 0, 7);
console.log(arr4);

function lala(a, b, c, d) {
    return a + b + c + d;
}
let number = [1, 2, 3];
let resul = lala(...number, 6);
console.log(resul);
let abc = "hello";
let char = [...abc];
console.log(char);