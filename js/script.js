// 1. Ambil semua elemen yang dibutuhkan di awal
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");


// 2. Ketika hamburger menu diklik
hamburger.onclick = (e) => {
  navbarNav.classList.toggle("active");
  e.preventDefault(); // Mencegah halaman loncat ke atas saat diklik
};

// 3. Klik di luar sidebar untuk menutup navigasi
document.addEventListener('click', function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }
})