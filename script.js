// Ngày Giao Thừa 2026: 17/02/2026
const targetDate = new Date('February 17, 2026 00:00:00').getTime();

const countdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Tính toán
    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    // Hiển thị lên web
    document.getElementById('days').innerText = d;
    document.getElementById('hours').innerText = h;
    document.getElementById('minutes').innerText = m;
    document.getElementById('seconds').innerText = s;

    // Khi đến ngày
    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById('countdown').innerHTML = "CHÚC MỪNG NĂM MỚI!";
    }
}, 1000);

function nhanLoc() {
    alert("Chúc bạn năm mới Bính Ngọ Vạn Sự Như Ý!");
}