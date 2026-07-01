// Simpan & Ambil Data Tebakan
function simpanTebakan(data) {
    let daftar = JSON.parse(localStorage.getItem("tebakanSkor")) || [];
    daftar.push(data);
    localStorage.setItem("tebakanSkor", JSON.stringify(daftar));
    return true;
}

function ambilSemuaTebakan() {
    return JSON.parse(localStorage.getItem("tebakanSkor")) || [];
}

function simpanJuara(nama, negara) {
    localStorage.setItem("tebakanJuara", JSON.stringify({ nama, negara }));
}

function ambilTebakanJuara() {
    return JSON.parse(localStorage.getItem("tebakanJuara")) || null;
}

function simpanBagan() {
    const semua = document.querySelectorAll('.input-bagan');
    const data = [];
    semua.forEach(el => {
        data.push({
            babak: el.dataset.babak,
            id: el.dataset.id,
            nilai: el.value
        });
    });
    localStorage.setItem("baganPrediksi", JSON.stringify(data));
    document.getElementById("pesanBagan").innerHTML = "✅ Bagan tersimpan!";
    document.getElementById("pesanBagan").className = "pesan sukses";
}