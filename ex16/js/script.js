// Mảng trạng thái công việc mẫu ban đầu giống giao diện mục tiêu
let danhSachViec = [
    { ten: "Đọc chương HTML5 cơ bản", done: true },
    { ten: "Làm bài tập CSS Grid", done: false },
    { ten: "Quay video OBS nộp bài", done: false }
];

const formViec = document.getElementById("form-viec");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSachEl = document.getElementById("danh-sach-viec");
const demViecEl = document.getElementById("dem-viec");

// Kết xuất danh sách công việc và cập nhật bộ đếm
function hienThiDanhSach() {
    danhSachEl.innerHTML = "";

    danhSachViec.forEach(function (viec, chiSo) {
        const li = document.createElement("li");
        if (viec.done) {
            li.classList.add("done");
        }

        // Phần bấm để bật/tắt trạng thái hoàn thành
        const vungChon = document.createElement("div");
        vungChon.className = "noi-dung-viec";
        vungChon.addEventListener("click", function () {
            danhSachViec[chiSo].done = !danhSachViec[chiSo].done;
            hienThiDanhSach();
        });

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        vungChon.appendChild(oKiem);
        vungChon.appendChild(tenViec);

        // Nút Xoá
        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";
        nutXoa.addEventListener("click", function () {
            danhSachViec.splice(chiSo, 1);
            hienThiDanhSach();
        });

        li.appendChild(vungChon);
        li.appendChild(nutXoa);
        danhSachEl.appendChild(li);
    });

    // Tự động đếm số việc chưa hoàn thành
    const soChuaXong = danhSachViec.filter(function (viec) {
        return !viec.done;
    }).length;

    demViecEl.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
}

// Xử lý thêm công việc mới (hỗ trợ cả bấm nút Thêm và nhấn Enter)
formViec.addEventListener("submit", function (event) {
    event.preventDefault();

    const noiDung = oNhapViec.value.trim();
    if (noiDung === "") return;

    danhSachViec.push({
        ten: noiDung,
        done: false
    });

    oNhapViec.value = "";
    oNhapViec.focus();
    hienThiDanhSach();
});

// Khởi tạo giao diện ban đầu
hienThiDanhSach();
