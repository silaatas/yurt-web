document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. GENEL PANEL NAVİGASYONU (Öğrenci ve Yönetici İçin Ortak) ---
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const titleEl = document.getElementById('current-title');

    if (navItems.length > 0) {
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                const targetId = this.getAttribute('data-section');
                
                // Menüdeki aktif görüntüsünü temizle ve yenisini ata
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');

                // İlgili bölümü göster, diğerlerini gizle
                sections.forEach(sec => {
                    sec.classList.remove('active');
                    if (sec.id === targetId) {
                        sec.classList.add('active');
                    }
                });

                // Başlığı buton ismine göre güncelle
                if (titleEl) {
                    const cleanText = this.innerText.replace(/[^\w\sğüşıöçĞÜŞİÖÇ]/gi, '').trim();
                    titleEl.innerText = cleanText;
                }
            });
        });
    }

    // --- 2. GİRİŞ SAYFASI İŞLEMLERİ ---
    window.handleRoleSelection = function(role) {
        localStorage.setItem('selectedRole', role);
        const loginForm = document.getElementById('login-form');
        const loginTitle = document.getElementById('login-title');
        
        if (loginTitle) {
            loginTitle.innerText = role === 'student' ? '🎓 Öğrenci Girişi' : '🔑 Yönetici Girişi';
        }
        if (loginForm) {
            loginForm.classList.add('form-active');
        }
    };

    const loginBtn = document.getElementById('login-trigger-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            const role = localStorage.getItem('selectedRole');
            if (!role) {
                alert("Lütfen önce bir giriş türü seçin!");
                return;
            }
            // Dosya adlarının senin MacBook'undaki isimlerle aynı olduğundan emin ol
            if (role === 'student') {
                window.location.href = 'student-dashboard.html'; 
            } else {
                window.location.href = 'dashboard.html'; 
            }
        });
    }

    // --- 3. EKSTRA ETKİLEŞİMLER (Çamaşırhane vb.) ---
    const timeButtons = document.querySelectorAll('.time-btn');
    timeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            timeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// Arıza Bildirimi Fonksiyonu
function sendReport() {
    const title = document.getElementById('issueTitle');
    if (title && title.value.trim()) {
        alert("Bildiriminiz başarıyla teknik ekibe iletildi.");
        title.value = "";
    } else {
        alert("Lütfen arıza konusunu belirtin.");
    }
}
// Ödeme Simülasyonu
document.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('pay-btn')) {
        const row = e.target.closest('tr');
        const tutar = row.cells[2].innerText;
        
        if(confirm(`${tutar} tutarındaki ödemeyi onaylıyor musunuz?`)) {
            alert("Ödeme sistemine yönlendiriliyorsunuz... (Sanal POS)");
        }
    }
});