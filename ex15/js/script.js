const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const danhSachNut = document.querySelectorAll(".luoi-phim button");

let bieuThuc = "";

// Cập nhật màn hình
function capNhatManHinh() {
    phepTinhEl.textContent = bieuThuc === "" ? "0" : bieuThuc;
}

// Tính giá trị biểu thức toán học an toàn
function tinhKetQua() {
    if (bieuThuc.trim() === "") return;

    // Chuyển ký hiệu hiển thị ×, ÷ thành *, / để JavaScript tính toán
    const chuoiTinh = bieuThuc
        .replace(/×/g, "*")
        .replace(/÷/g, "/");

    // Kiểm tra chỉ cho phép các ký tự toán học hợp lệ
    if (!/^[0-9+\-*/().\s]+$/.test(chuoiTinh)) {
        ketQuaEl.textContent = "Lỗi";
        return;
    }

    try {
        const ketQua = Function('"use strict"; return (' + chuoiTinh + ')')();

        if (typeof ketQua === "number" && Number.isFinite(ketQua)) {
            // Làm tròn gọn nếu là số thập phân dài
            const ketQuaHienThi = Number.isInteger(ketQua)
                ? ketQua
                : parseFloat(ketQua.toFixed(6));

            ketQuaEl.textContent = ketQuaHienThi;
        } else {
            ketQuaEl.textContent = "Lỗi";
        }
    } catch (error) {
        ketQuaEl.textContent = "Lỗi";
    }
}

// Lắng nghe sự kiện bấm cho từng nút
danhSachNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
        const giaTri = nut.getAttribute("data-value");

        if (giaTri === "C") {
            bieuThuc = "";
            ketQuaEl.textContent = "0";
            capNhatManHinh();
            return;
        }

        if (giaTri === "=") {
            tinhKetQua();
            return;
        }

        bieuThuc += giaTri;
        capNhatManHinh();
    });
});
