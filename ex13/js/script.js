// Hàm ánh xạ chữ số (0 -> 9) sang đường dẫn ảnh 00.gif -> 09.gif
function layDuongDanSo(chuSo) {
    return "images/0" + chuSo + ".gif";
}

// Hàm cập nhật đồng hồ và lời chào theo thời gian thực
function capNhat() {
    const hienTai = new Date();
    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    // Tách chữ số hàng chục và hàng đơn vị
    document.getElementById("gio-chuc").src = layDuongDanSo(Math.floor(gio / 10));
    document.getElementById("gio-don-vi").src = layDuongDanSo(gio % 10);

    document.getElementById("phut-chuc").src = layDuongDanSo(Math.floor(phut / 10));
    document.getElementById("phut-don-vi").src = layDuongDanSo(phut % 10);

    document.getElementById("giay-chuc").src = layDuongDanSo(Math.floor(giay / 10));
    document.getElementById("giay-don-vi").src = layDuongDanSo(giay % 10);

    // Cập nhật lời chào theo giờ hệ thống
    const loiChaoEl = document.getElementById("loi-chao");
    if (gio < 12) {
        loiChaoEl.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        loiChaoEl.textContent = "Chào buổi chiều";
    } else {
        loiChaoEl.textContent = "Chào buổi tối";
    }
}

// Gọi ngay khi tải trang và cập nhật mỗi 1000ms (1 giây)
capNhat();
setInterval(capNhat, 1000);
