function chekcpassword(key) {
    if (key.length < 6) {
        return false;
    }
    let demchuhoa = false;
    let demchuso = false;
    let demchuthuong = false;

    for (let i = 0; i < key.length; i++) {
        let char = key[i];
        if (char >= "A" && char <= "Z") {
            demchuhoa = true;
        } else if (char >= "0" && char <= "9") {
            demchuso = true;
        } else if (char >= "a" && char <= "z") {
            demchuthuong = true;
        }
    }
    return demchuhoa && demchuso && demchuthuong;
}

function ktrmatkhau() {
    let key = "Oerd3d2";
    if (chekcpassword(key)) {
        console.log("Mat khau hop le, mat khau cua ban la: ", key);
        return key;
    } else {
        console.log("Mat khau ko hop le yeu cau :", "\n 1:Co it nhat 6 ky tu", "\nCo it nhat 1 chu hoa", "\nCo it nhat 1 chu thuong", "\n co it nhat 1 so");

    }

}
// ktrmatkhau();
// cái ktr mật khẩu này cũng thế nếu nhập sai push lên web được nhập lại
let dangnhap = ktrmatkhau();
let demsolansai = 0;
while (true) { // neu push lên web thì cho lặp để nhập khi nào đúng thì thôi
    let passwordlogin = "Oerd3d2";
    if (passwordlogin == dangnhap) {
        console.log("Ban da nhap dung mk");
        break;
    } else {
        demsolansai++;
        if (demsolansai <= 5) {
            console.log("ban da nhap sai", demsolansai, "/5 lan");
        } else {
            console.log("Ban da nhap sai qua 5 lan.Vui long bam cskh");
            break;
        }
    }
}
