// Data disimpan di sini
let daftar = [];

// ========== FUNGSI PEMBANTU ==========
function idBaru() {
    return daftar.length ? daftar[daftar.length-1].id + 1 : 1;
}

function tanggalSekarang() {
    const h = new Date();
    const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    const bulan = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
    return `${hari[h.getDay()]}, ${h.getDate()} ${bulan[h.getMonth()]} ${h.getFullYear()}`;
}

// ========== TAMPILKAN ==========
function tampilkanSemua() {
    const kontainerTodo = document.getElementById('daftarTodo');
    const kontainerDone = document.getElementById('daftarDone');

    const todo = daftar.filter(item => !item.selesai);
    const done = daftar.filter(item => item.selesai);

    // Render To-Do
    if (todo.length === 0) {
        kontainerTodo.innerHTML = '<p style="color:#999;">Belum ada tugas.</p>';
    } else {
        kontainerTodo.innerHTML = todo.map(item => `
            <div class="item">
                <input type="checkbox" onchange="toggleSelesai(${item.id})">
                <span class="teks">${item.teks}</span>
                <span class="badge ${item.prioritas}">${item.prioritas}</span>
                <button class="btn-hapus" onclick="hapusSatu(${item.id})">🗑️</button>
            </div>
        `).join('');
    }

    // Render Done
    if (done.length === 0) {
        kontainerDone.innerHTML = '<p style="color:#999;">Belum ada yang selesai.</p>';
    } else {
        kontainerDone.innerHTML = done.map(item => `
            <div class="item">
                <input type="checkbox" checked disabled>
                <span class="teks selesai">${item.teks}</span>
                <span class="badge ${item.prioritas}">${item.prioritas}</span>
                <button class="btn-hapus" onclick="hapusSatu(${item.id})">🗑️</button>
            </div>
        `).join('');
    }
}

// ========== AKSI ==========
function tambahTugas() {
    const teks = document.getElementById('inputTugas').value.trim();
    const prioritas = document.getElementById('pilihPrioritas').value;

    if (!teks) {
        alert('Tugas tidak boleh kosong!');
        return;
    }

    daftar.push({
        id: idBaru(),
        teks: teks,
        prioritas: prioritas,
        tanggal: tanggalSekarang(),
        selesai: false
    });

    document.getElementById('inputTugas').value = '';
    tampilkanSemua();
}

function toggleSelesai(id) {
    const item = daftar.find(i => i.id === id);
    if (item) {
        item.selesai = !item.selesai;
        tampilkanSemua();
    }
}

function hapusSatu(id) {
    if (confirm('Hapus tugas ini?')) {
        daftar = daftar.filter(i => i.id !== id);
        tampilkanSemua();
    }
}

function hapusSemua() {
    if (daftar.length === 0) {
        alert('Tidak ada tugas.');
        return;
    }
    if (confirm('Hapus SEMUA tugas?')) {
        daftar = [];
        tampilkanSemua();
    }
}

// ========== EVENT SAAT HALAMAN SIAP ==========
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('tanggalHariIni').textContent = tanggalSekarang();
    document.getElementById('btnTambah').addEventListener('click', tambahTugas);
    document.getElementById('btnHapusSemua').addEventListener('click', hapusSemua);
    // Bisa juga tekan Enter di textarea
    document.getElementById('inputTugas').addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            tambahTugas();
        }
    });
    tampilkanSemua();
});