// Ambil elemen form dan tombol
const btnReservasi = document.getElementById("btnReservasi");

btnReservasi.addEventListener("click", function() {
    const nama = document.getElementById("nama").value.trim();
    const tanggal = document.getElementById("tanggal").value;
    const waktu = document.getElementById("waktu").value;
    const jumlah = document.getElementById("jumlah").value;

    // Validasi sederhana
    if (nama === "" || tanggal === "" || waktu === "" || jumlah === "") {
        alert("Harap isi semua data reservasi terlebih dahulu!");
    } else {
        alert(`Terima kasih ${nama}! Reservasi Anda untuk ${jumlah} orang pada ${tanggal} pukul ${waktu} telah diterima.`);
        document.getElementById("formReservasi").reset();
    }
});
