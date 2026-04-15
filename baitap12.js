function offline(times) {
    let now = new Date();
    console.log(now.getTime());
    let diffiren = now - times;
    let seccen = Math.floor(diffiren / 1000);
    let phut = Math.floor(seccen / 60);
    let time = Math.floor(phut / 60);
    let days = Math.floor(time / 24);
    let moth = Math.floor(days / 30);
    let year = Math.floor(moth / 12);
    if (year > 0) {
        return `nguoi dung nay hd ${year} nam truoc`;
    } else if (moth > 0) {
        return `nguoi dung nay hd ${moth} thang truoc`
    } else if (days > 0) {
        return `nguoi dung nay hd ${days} ngay truoc`
    } else if (time > 0) {
        return `nguoi dung nay hd ${time} gio truoc`
    } else if (phut > 0) {
        return `nguoi dung nay hd ${phut} phut truoc`
    } else if (seccen > 0) {
        return `nguoi dung nay hd ${seccen} giay truoc`
    }
}
let timeoffline = 1768669977943;
console.log(offline(timeoffline));