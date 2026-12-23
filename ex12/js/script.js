// 1. Tự động hiển thị lời chào theo giờ thực tế của máy tính
function capNhatLoiChao() {
    const gio = new Date().getHours();
    const loiChaoEl = document.getElementById("loi-chao");

    if (gio < 12) {
        loiChaoEl.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChaoEl.textContent = "Chào buổi chiều!";
    } else {
        loiChaoEl.textContent = "Chào buổi tối!";
    }
}

// 2. Hàm cập nhật tờ lịch theo Ngày - Tháng - Năm
function inLich(ngay, thang, nam) {
    // Lưu ý: trong JS, monthIndex bắt đầu từ 0 (tháng 1 là 0, tháng 12 là 11)
    const ngayDate = new Date(nam, thang - 1, ngay);

    // Kiểm tra ngày hợp lệ (ví dụ tránh 31/02 bị nhảy sang tháng 3)
    if (
        ngayDate.getFullYear() !== nam ||
        ngayDate.getMonth() !== thang - 1 ||
        ngayDate.getDate() !== ngay
    ) {
        alert("Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.");
        return;
    }

    // Định dạng thứ trong tuần bằng tiếng Việt
    const thuTrongTuan = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(ngayDate);

    // Viết hoa chữ cái đầu (ví dụ: "thứ năm" -> "Thứ năm")
    const thuHienThi = thuTrongTuan.charAt(0).toUpperCase() + thuTrongTuan.slice(1);

    document.getElementById("hien-thi-nam").textContent = nam;
    document.getElementById("hien-thi-thang").textContent = "Tháng " + thang;
    document.getElementById("hien-thi-ngay").textContent = ngay;
    document.getElementById("hien-thi-thu").textContent = thuHienThi;
}

// 3. Xử lý sự kiện submit biểu mẫu và chặn tải lại trang
const formLich = document.getElementById("form-lich");
formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(document.getElementById("ngay").value, 10);
    const thang = parseInt(document.getElementById("thang").value, 10);
    const nam = parseInt(document.getElementById("nam").value, 10);

    inLich(ngay, thang, nam);
});

// Chạy ngay khi tải trang
capNhatLoiChao();
inLich(24, 12, 2026);
