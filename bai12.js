const a = "toi cham chi hoc chiu kho toi dep trai";
let tagert = "toi";
let count = 0;
for (let i = 0; i < a.length; i++) {
    if (a.slice(i, i + tagert.length) == tagert) {
        count++;
    }
}
console.log(count);