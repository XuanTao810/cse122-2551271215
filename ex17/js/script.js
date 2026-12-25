const form = document.getElementById("form-dang-ky");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhanMk = document.getElementById("xac-nhan-mk");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhanMk = document.getElementById("tb-xac-nhan-mk");

// Biểu thức chính quy kiểm tra định dạng Email chuẩn
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Hàm hiển thị trạng thái lỗi / hợp lệ
function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
    if (hopLe) {
        inputEl.classList.remove("loi");
        inputEl.classList.add("ok");
        tbEl.className = "tb ok";
        tbEl.textContent = "✓ Hợp lệ";
    } else {
        inputEl.classList.remove("ok");
        inputEl.classList.add("loi");
        tbEl.className = "tb loi";
        tbEl.textContent = "✗ " + thongBao;
    }
    return hopLe;
}

// Kiểm tra từng trường dữ liệu
function kiemTraHoTen() {
    const giaTri = hoTen.value.trim();
    if (giaTri.length < 2) {
        return datTrangThai(hoTen, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return datTrangThai(hoTen, tbHoTen, true);
}

function kiemTraEmail() {
    const giaTri = email.value.trim();
    if (giaTri === "") {
        return datTrangThai(email, tbEmail, false, "Email không được để trống");
    }
    if (!regexEmail.test(giaTri)) {
        return datTrangThai(email, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    }
    return datTrangThai(email, tbEmail, true);
}

function kiemTraMatKhau() {
    const giaTri = matKhau.value;
    if (giaTri.length < 6) {
        return datTrangThai(matKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(matKhau, tbMatKhau, true);
}

function kiemTraXacNhanMk() {
    const giaTri = xacNhanMk.value;
    if (giaTri === "") {
        return datTrangThai(xacNhanMk, tbXacNhanMk, false, "Vui lòng xác nhận mật khẩu");
    }
    if (giaTri !== matKhau.value) {
        return datTrangThai(xacNhanMk, tbXacNhanMk, false, "Mật khẩu xác nhận không khớp");
    }
    return datTrangThai(xacNhanMk, tbXacNhanMk, true);
}

// Kiểm tra ngay khi người dùng gõ sửa (input event)
hoTen.addEventListener("input", kiemTraHoTen);
email.addEventListener("input", kiemTraEmail);
matKhau.addEventListener("input", function () {
    kiemTraMatKhau();
    if (xacNhanMk.value !== "") {
        kiemTraXacNhanMk();
    }
});
xacNhanMk.addEventListener("input", kiemTraXacNhanMk);

// Kiểm tra toàn bộ khi bấm nút Đăng ký
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const okHoTen = kiemTraHoTen();
    const okEmail = kiemTraEmail();
    const okMatKhau = kiemTraMatKhau();
    const okXacNhanMk = kiemTraXacNhanMk();

    if (okHoTen && okEmail && okMatKhau && okXacNhanMk) {
        alert("Đăng ký tài khoản thành công!");
    }
});
