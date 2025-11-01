// Mengambil elemen yang dibutuhkan
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Menambahkan 'click' 
hamburger.addEventListener("click", () => {
    // Toggle kelas 'active' pada hamburger dan navMenu
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Menutup menu saat sebuah link diklik
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));