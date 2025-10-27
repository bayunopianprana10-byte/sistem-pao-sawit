// Fungsi untuk mengganti tampilan halaman
function showPage(pageId) {
    // Sembunyikan semua halaman detail
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('detail-kriteria').style.display = 'none';
    document.getElementById('detail-bunga').style.display = 'none';
    document.getElementById('detail-kumbang').style.display = 'none';
    document.getElementById('detail-kavel').style.display = 'none';
    document.getElementById('detail-ancak').style.display = 'none';
    document.getElementById('detail-rotasi').style.display = 'none';
    document.getElementById('detail-taksasi').style.display = 'none';
    document.getElementById('detail-perhitungan').style.display = 'none';
    document.getElementById('detail-panen').style.display = 'none';
    document.getElementById('detail-olah').style.display = 'none';


    // Tampilkan halaman yang diminta
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        window.scrollTo(0, 0); // Gulir ke atas halaman
    }
}

// Fungsi Menghitung Rasio Bunga Jantan dan Betina (untuk detail-bunga)
function hitungRasioBunga() {
    const betina = parseFloat(document.getElementById('bunga-betina').value);
    const jantan = parseFloat(document.getElementById('bunga-jantan').value);
    
    if (isNaN(betina) || isNaN(jantan) || betina < 0 || jantan < 0) {
        alert("Mohon masukkan input jumlah bunga yang valid.");
        return;
    }

    const totalBunga = betina + jantan;
    let rasioBetina = 0;
    
    if (totalBunga > 0) {
        // Rumus Rasio = (Jumlah Bunga Betina / Jumlah Total Bunga) * 100%
        rasioBetina = (betina / totalBunga) * 100;
    }

    document.getElementById('output-total-bunga').innerText = totalBunga;
    document.getElementById('output-rasio-bunga').innerText = rasioBetina.toFixed(1) + "%";
}


// FUNGSI UNTUK MENGGANTI TEMA (DARK/LIGHT MODE)
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');

    // Cek apakah body saat ini memiliki kelas 'light-mode'
    if (body.classList.contains('light-mode')) {
        // Jika sedang Light Mode, kembalikan ke Dark Mode
        body.classList.remove('light-mode');
        themeToggle.innerHTML = '🌙'; // Ganti ikon menjadi bulan
        localStorage.setItem('theme', 'dark'); // Simpan preferensi
    } else {
        // Jika sedang Dark Mode, ubah ke Light Mode
        body.classList.add('light-mode');
        themeToggle.innerHTML = '☀️'; // Ganti ikon menjadi matahari
        localStorage.setItem('theme', 'light'); // Simpan preferensi
    }
}


// --- FUNGSI BARU UNTUK ANIMASI SCROLL ---

const faders = document.querySelectorAll('.fade-in');

// Observer untuk mendeteksi kapan elemen terlihat
const appearOptions = {
    threshold: 0.35, // Ditingkatkan menjadi 35% agar animasi terpicu lebih awal
    rootMargin: "0px 0px -100px 0px" 
};

const appearOnScroll = new IntersectionObserver(function(
    entries, 
    appearOnScroll
) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            // Hentikan pengamatan setelah elemen muncul
            appearOnScroll.unobserve(entry.target); 
        }
    });
}, appearOptions);

// Mengamati semua elemen dengan kelas .fade-in
faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
// --- AKHIR FUNGSI ANIMASI SCROLL ---


// Menambahkan event listener dan memuat tema yang tersimpan
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    
    // 1. Tambahkan listener ke tombol tema
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // 2. Memeriksa preferensi tema saat halaman dimuat
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeToggle) {
             themeToggle.innerHTML = '☀️';
        }
    }
});


// WAJIB ADA: Jalankan fungsi untuk menampilkan Landing Page saat pertama kali load
window.onload = () => showPage('landing-page');