/* =========================================================
   DATA LAYER
   Semua hal yang berkaitan dengan penyimpanan data (localStorage)
   ditempatkan di bagian ini.
   ========================================================= */

// Key yang digunakan untuk menyimpan data di localStorage
const STORAGE_KEY = "risol_orders";

// TODO UAS: ubah struktur data di sini bila produk/harga berubah
// Data harga produk ditempatkan pada satu object agar mudah diubah.
const DAFTAR_HARGA = {
  "Risol Mayo": 5000,
  "Risol Ayam": 4500,
  "Risol Sayur": 4000
};

// Mengambil seluruh data pesanan dari localStorage.
// Jika belum ada data, kembalikan array kosong.
function getData() {
  const dataMentah = localStorage.getItem(STORAGE_KEY);
  if (!dataMentah) {
    return [];
  }
  try {
    return JSON.parse(dataMentah);
  } catch (error) {
    return [];
  }
}

// Menyimpan seluruh data pesanan ke localStorage.
function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}


/* =========================================================
   HELPERS
   Fungsi-fungsi kecil yang dipakai berulang kali.
   ========================================================= */

// Mengubah angka menjadi format Rupiah sederhana.
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// Mengambil satu data pesanan berdasarkan id.
function getDataById(id) {
  const semuaData = getData();
  for (let i = 0; i < semuaData.length; i++) {
    if (String(semuaData[i].id) === String(id)) {
      return semuaData[i];
    }
  }
  return null;
}

// Mengambil nilai parameter dari URL, contoh: layanan.html?edit=123
function getQueryParam(nama) {
  const params = new URLSearchParams(window.location.search);
  return params.get(nama);
}


/* =========================================================
   FORM HANDLING
   Semua logika untuk halaman layanan.html (form pemesanan).
   ========================================================= */

function initForm() {
  const form = document.getElementById("formPesanan");
  if (!form) {
    return; // Hentikan jika bukan halaman form
  }

  const errorBox = document.getElementById("formError");
  const editIdInput = document.getElementById("editId");
  const btnSubmit = document.getElementById("btnSubmit");
  const formTitle = document.getElementById("formTitle");

  // Jika ada parameter ?edit=ID, isi ulang form dengan data lama
  const editId = getQueryParam("edit");
  if (editId) {
    const dataLama = getDataById(editId);
    if (dataLama) {
      document.getElementById("nama").value = dataLama.nama;
      document.getElementById("telepon").value = dataLama.telepon;
      document.getElementById("produk").value = dataLama.produk;
      document.getElementById("jumlah").value = dataLama.jumlah;
      document.getElementById("tanggal").value = dataLama.tanggal;
      document.getElementById("metode").value = dataLama.metode;
      document.getElementById("catatan").value = dataLama.catatan;

      editIdInput.value = dataLama.id;
      btnSubmit.textContent = "Simpan Perubahan";
      formTitle.textContent = "Ubah Pesanan";
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    hideError();

    // Ambil nilai input
    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const produk = document.getElementById("produk").value;
    const jumlah = document.getElementById("jumlah").value.trim();
    const tanggal = document.getElementById("tanggal").value;
    const metode = document.getElementById("metode").value;
    const catatan = document.getElementById("catatan").value.trim();

    // TODO UAS: ubah validasi di sini
    // Validasi field wajib
    if (nama === "" || telepon === "" || produk === "" || jumlah === "" || tanggal === "" || metode === "") {
      showError("Semua field wajib diisi, kecuali catatan tambahan.");
      return;
    }

    // Validasi nomor telepon: hanya angka, panjang wajar (8-15 digit)
    const teleponRegexAngka = /^[0-9]+$/;
    if (!teleponRegexAngka.test(telepon) || telepon.length < 8 || telepon.length > 15) {
      showError("Nomor telepon harus berupa angka dengan panjang 8-15 digit.");
      return;
    }

    // Validasi jumlah: harus angka dan lebih besar dari nol
    const jumlahAngka = Number(jumlah);
    if (isNaN(jumlahAngka) || jumlahAngka <= 0) {
      showError("Jumlah pesanan harus berupa angka lebih besar dari nol.");
      return;
    }

    // Validasi produk harus ada di daftar harga
    if (!DAFTAR_HARGA.hasOwnProperty(produk)) {
      showError("Produk yang dipilih tidak valid.");
      return;
    }

    // Hitung total harga
    const total = DAFTAR_HARGA[produk] * jumlahAngka;

    const semuaData = getData();

    if (editIdInput.value) {
      // Mode edit: perbarui data yang sudah ada
      for (let i = 0; i < semuaData.length; i++) {
        if (String(semuaData[i].id) === String(editIdInput.value)) {
          semuaData[i].nama = nama;
          semuaData[i].telepon = telepon;
          semuaData[i].produk = produk;
          semuaData[i].jumlah = jumlahAngka;
          semuaData[i].tanggal = tanggal;
          semuaData[i].metode = metode;
          semuaData[i].catatan = catatan;
          semuaData[i].total = total;
          break;
        }
      }
      saveData(semuaData);
      showSuccess("Perubahan berhasil disimpan.");
    } else {
      // Mode tambah data baru
      const pesananBaru = {
        id: Date.now(),
        nama: nama,
        telepon: telepon,
        produk: produk,
        jumlah: jumlahAngka,
        tanggal: tanggal,
        metode: metode,
        catatan: catatan,
        total: total
      };
      semuaData.push(pesananBaru);
      saveData(semuaData);
      showSuccess("Pesanan berhasil disimpan.");
      form.reset();
    }
  });
}

function showError(pesan) {
  const errorBox = document.getElementById("formError");
  errorBox.textContent = pesan;
  errorBox.classList.remove("success");
  errorBox.classList.add("show");
}

function showSuccess(pesan) {
  const errorBox = document.getElementById("formError");
  errorBox.textContent = pesan;
  errorBox.classList.add("show", "success");
}

function hideError() {
  const errorBox = document.getElementById("formError");
  errorBox.textContent = "";
  errorBox.classList.remove("show", "success");
}


/* =========================================================
   TABLE RENDERING
   Semua logika untuk halaman riwayat.html (tabel pesanan).
   ========================================================= */

function initRiwayat() {
  const tbody = document.getElementById("tbodyRiwayat");
  if (!tbody) {
    return; // Hentikan jika bukan halaman riwayat
  }

  renderTable();

  const btnHapusSemua = document.getElementById("btnHapusSemua");
  btnHapusSemua.addEventListener("click", function () {
    const semuaData = getData();
    if (semuaData.length === 0) {
      return;
    }
    const konfirmasi = confirm("Yakin ingin menghapus SELURUH data pesanan?");
    if (konfirmasi) {
      saveData([]);
      renderTable();
    }
  });
}

// TODO UAS: tambah kolom tabel di sini
function renderTable() {
  const tbody = document.getElementById("tbodyRiwayat");
  const infoJumlah = document.getElementById("infoJumlah");
  const emptyState = document.getElementById("emptyState");
  const tableContainer = document.querySelector(".table-container");

  const semuaData = getData();

  // Kosongkan isi tbody sebelum diisi ulang
  tbody.textContent = "";

  infoJumlah.textContent = "Jumlah data: " + semuaData.length;

  if (semuaData.length === 0) {
    emptyState.classList.remove("hidden");
    tableContainer.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  tableContainer.classList.remove("hidden");

  semuaData.forEach(function (item, index) {
    const tr = document.createElement("tr");

    const tdNo = document.createElement("td");
    tdNo.textContent = index + 1;

    const tdNama = document.createElement("td");
    tdNama.textContent = item.nama;

    const tdProduk = document.createElement("td");
    tdProduk.textContent = item.produk;

    const tdJumlah = document.createElement("td");
    tdJumlah.textContent = item.jumlah;

    const tdTotal = document.createElement("td");
    tdTotal.textContent = formatRupiah(item.total);

    const tdTanggal = document.createElement("td");
    tdTanggal.textContent = item.tanggal;

    const tdAksi = document.createElement("td");
    tdAksi.classList.add("table-actions");

    const btnEdit = document.createElement("button");
    btnEdit.textContent = "Edit";
    btnEdit.classList.add("btn", "btn-outline", "btn-small");
    btnEdit.addEventListener("click", function () {
      editData(item.id);
    });

    const btnHapus = document.createElement("button");
    btnHapus.textContent = "Hapus";
    btnHapus.classList.add("btn", "btn-danger", "btn-small");
    btnHapus.addEventListener("click", function () {
      hapusData(item.id);
    });

    tdAksi.appendChild(btnEdit);
    tdAksi.appendChild(btnHapus);

    tr.appendChild(tdNo);
    tr.appendChild(tdNama);
    tr.appendChild(tdProduk);
    tr.appendChild(tdJumlah);
    tr.appendChild(tdTotal);
    tr.appendChild(tdTanggal);
    tr.appendChild(tdAksi);

    tbody.appendChild(tr);
  });
}


/* =========================================================
   EDIT AND DELETE
   ========================================================= */

// Mengarahkan pengguna ke halaman form dengan parameter edit.
function editData(id) {
  window.location.href = "layanan.html?edit=" + id;
}

// Menghapus satu data pesanan berdasarkan id.
function hapusData(id) {
  const konfirmasi = confirm("Yakin ingin menghapus data pesanan ini?");
  if (!konfirmasi) {
    return;
  }

  let semuaData = getData();
  semuaData = semuaData.filter(function (item) {
    return String(item.id) !== String(id);
  });

  saveData(semuaData);
  renderTable();
}


/* =========================================================
   INITIALIZATION
   ========================================================= */

// TODO UAS: tambah event baru di sini
document.addEventListener("DOMContentLoaded", function () {
  initForm();
  initRiwayat();
});
