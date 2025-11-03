// script.js - Lengkap dan Diperbaiki

// Login Logic (untuk index.html)
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        // Simulasi autentikasi sederhana (dalam aplikasi nyata, gunakan backend)
        if (email && password) {
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('username', email.split('@')[0]); // Ambil bagian sebelum @
            window.location.href = 'dashboard.html';
        } else {
            alert('Email dan password diperlukan!');
        }
    });

    // Tombol Daftar (opsional, bisa diarahkan ke halaman register)
    document.querySelector('.btn-register').addEventListener('click', function() {
        alert('Fitur daftar belum diimplementasi. Gunakan email dan password apa saja untuk login.');
    });
}

// Dashboard Logic (untuk dashboard.html)
if (window.location.pathname.includes('dashboard.html')) {
    // Periksa apakah sudah login
    if (!localStorage.getItem('loggedIn')) {
        window.location.href = 'index.html';
    }

    // Set username di navbar
    const username = localStorage.getItem('username') || 'User';
    document.getElementById('username').textContent = username;

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('username');
        window.location.href = 'index.html';
    });

    // Data dummy untuk grafik (bisa diganti dengan API nyata)
    const chartData = {
        '1D': [44000, 44500, 45000, 45500],
        '1W': [42000, 43000, 44000, 45000],
        '1M': [40000, 41000, 42000, 45000],
        '1Y': [30000, 35000, 40000, 45000],
        'All': [10000, 20000, 30000, 40000, 45000]
    };

    // Inisialisasi Chart.js
    const ctx = document.getElementById('priceChart').getContext('2d');
    let chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Point 1', 'Point 2', 'Point 3', 'Point 4', 'Point 5'], // Label dummy
            datasets: [{
                label: 'Bitcoin Price',
                data: chartData['1D'], // Default ke 1D
                borderColor: '#00d4ff',
                backgroundColor: 'rgba(0, 212, 255, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#ffffff' },
                    grid: { color: '#94a3b8' }
                },
                y: {
                    ticks: { color: '#ffffff' },
                    grid: { color: '#94a3b8' }
                }
            }
        }
    });

    // Filter buttons (ubah data grafik berdasarkan periode)
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Hapus active dari semua button
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Tambah active ke button yang diklik
            this.classList.add('active');
            const period = this.dataset.period;
            // Update data grafik
            if (chartData[period]) {
                chart.data.datasets[0].data = chartData[period];
                chart.data.labels = Array.from({ length: chartData[period].length }, (_, i) => `Point ${i + 1}`);
                chart.update();
            }
        });
    });

    // Klik kartu untuk mengubah grafik (dummy, bisa diperluas untuk data coin berbeda)
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function() {
            const coin = this.dataset.coin;
            // Ubah label grafik
            chart.data.datasets[0].label = coin + ' Price';
            // Dummy: Gunakan data Bitcoin untuk semua (dalam aplikasi nyata, ambil data per coin)
            chart.update();
            // Tambah efek visual (opsional)
            this.style.boxShadow = '0 0 30px #00d4ff';
            setTimeout(() => {
                this.style.boxShadow = '0 0 10px rgba(0, 212, 255, 0.5)';
            }, 500);
        });
    });
}
// script.js - Lengkap dan Diperbarui

// Register Logic (untuk register.html)
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        if (password !== confirmPassword) {
            alert('Password tidak cocok!');
            return;
        }
        if (name && email && password) {
            localStorage.setItem('registered', 'true');
            localStorage.setItem('username', name);
            localStorage.setItem('email', email);
            alert('Pendaftaran berhasil! Silakan login.');
            window.location.href = 'index.html';
        } else {
            alert('Semua field diperlukan!');
        }
    });
}

// Login Logic (untuk index.html)
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        if (localStorage.getItem('email') === email && password) { // Simulasi
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('username', localStorage.getItem('username') || email.split('@')[0]);
            window.location.href = 'dashboard.html';
        } else {
            alert('Email atau password salah!');
        }
    });

    document.querySelector('.btn-register').addEventListener('click', function() {
        window.location.href = 'register.html';
    });
}

// Dashboard

// Settings Logic (untuk settings.html)
if (window.location.pathname.includes('setting.html')) {
    // Periksa login
    if (!localStorage.getItem('loggedIn')) {
        window.location.href = 'index.html';
    }

    // Set username dan email dari localStorage
    const username = localStorage.getItem('username') || 'User';
    const email = localStorage.getItem('email') || 'user@example.com';
    document.getElementById('accountName').textContent = username;
    document.getElementById('accountEmail').textContent = email;

    // Muat preferensi tema dan bahasa saat halaman load
    const currentTheme = localStorage.getItem('theme') || 'dark';
    const currentLanguage = localStorage.getItem('language') || 'en';
    if (currentTheme === 'light') {
        document.body.classList.remove('dark-mode');
        document.getElementById('toggleTheme').textContent = 'Switch to Dark Mode';
    } else {
        document.body.classList.add('dark-mode');
        document.getElementById('toggleTheme').textContent = 'Switch to Light Mode';
    }
    if (currentLanguage === 'id') {
        switchToIndonesian();
        document.getElementById('toggleLanguage').textContent = 'Switch to English';
    } else {
        document.getElementById('toggleLanguage').textContent = 'Switch to Indonesian';
    }

    // Fungsi untuk mengubah bahasa ke Indonesia
    function switchToIndonesian() {
        document.querySelector('h2').textContent = 'Pengaturan';
        document.querySelectorAll('h3')[0].textContent = 'Info Akun';
        document.querySelectorAll('h3')[1].textContent = 'Tema';
        document.querySelectorAll('h3')[2].textContent = 'Bahasa';
        document.getElementById('editAccount').textContent = 'Edit Akun';
        document.getElementById('toggleTheme').textContent = 'Alihkan Mode Gelap';
        document.getElementById('toggleLanguage').textContent = 'Alihkan ke Inggris';
        // Tambah lebih banyak teks jika perlu
    }

    // Fungsi untuk mengubah bahasa ke Inggris
    function switchToEnglish() {
        document.querySelector('h2').textContent = 'Setting';
        document.querySelectorAll('h3')[0].textContent = 'Account Info';
        document.querySelectorAll('h3')[1].textContent = 'Theme';
        document.querySelectorAll('h3')[2].textContent = 'Language';
        document.getElementById('editAccount').textContent = 'Edit Account';
        document.getElementById('toggleTheme').textContent = 'Toggle Dark Mode';
        document.getElementById('toggleLanguage').textContent = 'Switch to Indonesian';
    }

    // Event untuk Edit Akun
    document.getElementById('editAccount').addEventListener('click', function() {
        const newName = prompt('Masukkan nama baru:', username);
        const newEmail = prompt('Masukkan email baru:', email);
        if (newName && newEmail) {
            localStorage.setItem('username', newName);
            localStorage.setItem('email', newEmail);
            document.getElementById('accountName').textContent = newName;
            document.getElementById('accountEmail').textContent = newEmail;
            alert('Akun berhasil diperbarui!');
        }
    });

    // Event untuk Toggle Tema
    document.getElementById('toggleTheme').addEventListener('click', function() {
        const body = document.body;
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
            this.textContent = currentLanguage === 'id' ? 'Alihkan Mode Gelap' : 'Switch to Dark Mode';
        } else {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
            this.textContent = currentLanguage === 'id' ? 'Alihkan Mode Terang' : 'Switch to Light Mode';
        }
    });

    // Event untuk Toggle Bahasa
    document.getElementById('toggleLanguage').addEventListener('click', function() {
        const currentLang = localStorage.getItem('language') || 'en';
        if (currentLang === 'en') {
            switchToIndonesian();
            localStorage.setItem('language', 'id');
            this.textContent = 'Switch to English';
        } else {
            switchToEnglish();
            localStorage.setItem('language', 'en');
            this.textContent = 'Switch to Indonesian';
        }
    });
}