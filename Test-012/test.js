//ข้อที่ 26 หาจุดผิด

function checkUsername(username) {
    if (username.length <= 15) {
        return false;
    }
    else {
        return true;
    }
}
//สร้างโจทย์

function hasNoSpaces(username) {
    if (username.includes(" ")) {
        return false;
    }
    else
    {
        return true;
    }
}

console.log(hasNoSpaces("Tan"));
console.log(hasNoSpaces("Tan Phon"));
