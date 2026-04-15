function messenger(messenger) {
    const a = "abcdefghijklmnopqrstuvwxyz";
    const b = "zxcvbnmasdfghjklqwertyuiop";
    let resul = " ";

    for (let i = 0; i < messenger.length; i++) {
        let char = messenger[i];
        if (a.indexOf(char) != -1) {
            let index = a.indexOf(char);
            resul += b[index];
        } else {
            resul += char;
        }
    }
    return resul;
}
let c = "abcd";
let kq = messenger(c);
console.log(kq);