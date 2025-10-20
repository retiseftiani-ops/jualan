let keranjang = [];
let total = 0;

function tambahKeranjang(nama, harga) {
  keranjang.push({ nama, harga });
  total += harga;
  tampilkanKeranjang();
}

function tampilkanKeranjang() {
  const daftar = document.getElementById('daftarKeranjang');
  daftar.innerHTML = '';
  keranjang.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.nama} - Rp${item.harga.toLocaleString()}`;
    daftar.appendChild(li);
  });
  document.getElementById('totalHarga').textContent = `Total: Rp${total.toLocaleString()}`;
}

function checkout() {
  if (keranjang.length === 0) {
    alert("Keranjang kamu masih kosong 💬");
  } else {
    alert(`Terima kasih telah berbelanja 🛍️ Total belanja: Rp${total.toLocaleString()}`);
    keranjang = [];
    total = 0;
    tampilkanKeranjang();
  }
}
