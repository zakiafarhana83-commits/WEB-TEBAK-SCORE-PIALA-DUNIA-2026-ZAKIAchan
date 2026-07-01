// Aktifkan Menu Garis Tiga
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// Isi Daftar Pertandingan di Halaman Utama
window.addEventListener('load', function() {
    const pilih = document.getElementById("pilihPertandingan");
    if (pilih && typeof jadwal16Besar !== "undefined") {
        pilih.innerHTML = "";
        const opsiKosong = document.createElement("option");
        opsiKosong.value = "";
        opsiKosong.textContent = "-- Pilih Pertandingan --";
        pilih.appendChild(opsiKosong);

        jadwal16Besar.forEach(p => {
            const opsi = document.createElement("option");
            opsi.value = p.id;
            opsi.textContent = `${p.tim1} vs ${p.tim2}`;
            pilih.appendChild(opsi);
        });
    }
});

// Proses Simpan Tebakan
const tebakForm = document.getElementById("tebakForm");
if (tebakForm) {
    tebakForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const pertandingan = document.getElementById("pilihPertandingan").value;
        if (!pertandingan) {
            document.getElementById("pesan").innerHTML = "❌ Harap pilih pertandingan dulu!";
            document.getElementById("pesan").className = "pesan info";
            return;
        }

        const data = {
            nama: document.getElementById("namaPengguna").value.trim(),
            pertandingan: parseInt(pertandingan),
            skor1: parseInt(document.getElementById("skor1").value) || 0,
            skor2: parseInt(document.getElementById("skor2").value) || 0,
            waktu: new Date().toLocaleString()
        };

        simpanTebakan(data);
        document.getElementById("pesan").innerHTML = "✅ Tebakan berhasil disimpan!";
        document.getElementById("pesan").className = "pesan sukses";
        tebakForm.reset();
    });
}sx