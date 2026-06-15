// Fungsi untuk pindah ke halaman Scrapbook
function pindahSlide(event) {
    event.preventDefault(); // Mencegah halaman reload otomatis
    
    // Ambil data yang diketik user
    const nama = document.getElementById('namaInput').value;
    const usia = document.getElementById('usiaInput').value;
    
    // Taruh datanya ke teks sapaan di slide 2
    document.getElementById('sapaanTeman').innerText = `Halo, ${nama}! 👋`;
    document.getElementById('usiaTeman').innerText = usia;
    
    // Sembunyikan halaman login, tampilkan halaman scrapbook
    document.getElementById('halamanLogin').style.display = 'none';
    document.getElementById('halamanScrapbook').style.display = 'block';

    // 🎵 PUTAR MUSIK OTOMATIS SAAT MASUK
    const musik = document.getElementById('musikScrapbook');
    const tombol = document.getElementById('tombolMusik');
    
    musik.play();
    tombol.classList.add('berputar'); // Bikin ikonnya berputar biar lucu
    tombol.innerText = '🎵';
}

// Fungsi buat tombol keluar / kembali ke login
function kembaliLogin() {
    document.getElementById('halamanScrapbook').style.display = 'none';
    document.getElementById('halamanLogin').style.display = 'block';
    
    // 🎵 JEDA MUSIK SAAT KELUAR
    const musik = document.getElementById('musikScrapbook');
    const tombol = document.getElementById('tombolMusik');
    musik.pause();
    tombol.classList.remove('berputar');
}

// Fungsi jika tombol musik di kanan diklik manual (Play/Pause)
function aturMusik() {
    const musik = document.getElementById('musikScrapbook');
    const tombol = document.getElementById('tombolMusik');
    
    if (musik.paused) {
        musik.play();
        tombol.classList.add('berputar');
        tombol.innerText = '🎵';
    } else {
        musik.pause();
        tombol.classList.remove('berputar');
        tombol.innerText = '🔇'; // Berubah jadi ikon bisu kalau di-pause
    }
}

// Fungsi untuk mengulang musik dari awal (detik 0)
function ulangMusik() {
    const musik = document.getElementById('musikScrapbook');
    const tombol = document.getElementById('tombolMusik');
    
    musik.currentTime = 0; // ⏪ Bagian sakti: mengembalikan durasi lagu ke detik 0
    musik.play();          // Langsung otomatis mainkan lagi
    
    // Pastikan ikon play/pause kembali berputar dan tandanya jadi musik aktif
    tombol.classList.add('berputar');
    tombol.innerText = '🎵';
}

// Fungsi pindah dari Scrapbook Foto ke Slide Surat
function pindahKeSurat() {
    // Ambil nama dari input login tadi biar kesebut di surat
    const nama = document.getElementById('namaInput').value;
    document.getElementById('namaTemanSurat').innerText = nama;

    // Sembunyikan foto, tampilkan surat
    document.getElementById('halamanScrapbook').style.display = 'none';
    document.getElementById('halamanSurat').style.display = 'block';
}

// Fungsi kembali dari Surat ke Scrapbook Foto
function kembaliKeScrapbook() {
    document.getElementById('halamanSurat').style.display = 'none';
    document.getElementById('halamanScrapbook').style.display = 'block';
}
