// =========================================
// ARC CASINO — App Router & Global Functions
// =========================================

// Particle Background
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.3 + 0.05
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha})`;
            ctx.fill();
        });
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 240, 255, ${0.05 * (1 - dist / 120)})`;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Toast Notifications
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Balance Display Update
function updateBalanceDisplay() {
    const el = document.getElementById('balanceAmount');
    if (el) el.textContent = Auth.getBalance().toLocaleString('tr-TR');
}

// User Dropdown
function toggleUserDropdown() {
    const dd = document.getElementById('userDropdown');
    dd.classList.toggle('hidden');
}

// Close dropdown on outside click
document.addEventListener('click', (e) => {
    const dd = document.getElementById('userDropdown');
    const avatar = document.getElementById('userAvatar');
    if (dd && avatar && !avatar.contains(e.target) && !dd.contains(e.target)) {
        dd.classList.add('hidden');
    }
});

// Logout
function logout() {
    Auth.logout();
    navigateTo('login');
}

// UI Toggles
function toggleSidebarLeft() {
    const sb = document.getElementById('sidebarLeft');
    if (sb) sb.classList.toggle('hidden');
}

function toggleSidebarRight() {
    const sb = document.getElementById('sidebarRight');
    if (sb) sb.classList.toggle('hidden');
}

// Modal System
function openModal(id) {
    const modal = document.getElementById(id);
    const overlay = document.getElementById('modalOverlay');
    if (modal && overlay) {
        // close all first
        closeAllModals();
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');

        if (id === 'walletModal') renderWallet('deposit');
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
    const overlay = document.getElementById('modalOverlay');
    if (overlay) overlay.classList.add('hidden');
}

function showPromoModal() { showToast('Bonus sistemi yükleniyor...', 'info'); }
function showVipModal() { showToast('VIP Club verileri hazırlanıyor...', 'info'); }
function showAffiliateModal() { showToast('Ortaklık linkleriniz yükleniyor...', 'info'); }

// Wallet Logic
function switchWalletTab(tab) {
    document.querySelectorAll('#walletModal .modal-tab').forEach(t => t.classList.remove('active'));
    event.currentTarget.classList.add('active');
    renderWallet(tab);
}

function renderWallet(tab) {
    const body = document.getElementById('walletBody');
    if (tab === 'deposit') {
        body.innerHTML = `
            <div class="form-group">
                <label class="form-label">Yatırım Yöntemi</label>
                <select class="form-input" id="depositMethod">
                    <option value="usdt">Tether (USDT TRC20)</option>
                    <option value="btc">Bitcoin (BTC)</option>
                    <option value="eth">Ethereum (ERC20)</option>
                </select>
            </div>
            <div class="form-group mt-16">
                <label class="form-label">Cüzdan Adresi (Kopyalamak için tıklayın)</label>
                <input type="text" class="form-input" readonly value="TTheTestWalletAddressExample123456" onclick="copyToClipboard(this.value)">
            </div>
            <button class="btn btn-success btn-full mt-24" onclick="mockDeposit()">1000 ARC Test Bakiyesi Yükle</button>
        `;
    } else if (tab === 'withdraw') {
        body.innerHTML = `
            <div class="form-group">
                <label class="form-label">Çekim Adresi</label>
                <input type="text" class="form-input" placeholder="TRC20 Cüzdan adresiniz...">
            </div>
            <div class="form-group mt-16">
                <label class="form-label">Tutar (ARC)</label>
                <input type="number" class="form-input" placeholder="Çekmek istediğiniz tutar...">
            </div>
            <button class="btn btn-orange btn-full mt-24" onclick="showToast('Çekim talebiniz inceleniyor.', 'info')">Çekim Talebi Ver</button>
        `;
    } else {
        body.innerHTML = `<p style="text-align:center; color:var(--text-secondary); margin-top:20px;">İşlem geçmişi bulunamadı.</p>`;
    }
}

function mockDeposit() {
    Auth.updateBalance(1000);
    updateBalanceDisplay();
    showToast('1000 ARC Hesabınıza eklendi!', 'success');
}

function copyToClipboard(val) {
    navigator.clipboard.writeText(val);
    showToast('Adres kopyalandı!', 'success');
}

// Inventory & Market Logic Namespace
const AppInventory = {
    selectedSlots: new Set(),

    render() {
        const user = Auth.getCurrentUser();
        if (!user) return '';

        let invHtml = '';
        if (!user.inventory || user.inventory.length === 0) {
            invHtml = '<p style="color:var(--text-secondary); text-align:center; padding:50px;" data-i18n="Envanteriniz boş.">Envanteriniz boş.</p>';
        } else {
            invHtml = user.inventory.map(item => `
                <div class="inv-slot" onclick="AppInventory.toggleSlot(this, '${item.weaponId}', ${item.tier}, ${item.amount})" data-wepid="${item.weaponId}" data-tier="${item.tier}">
                    <img src="${Auth.WEAPONS[item.weaponId] ? Auth.WEAPONS[item.weaponId].img : ''}" alt="Weapon">
                    <div style="font-weight:bold; color:#FFF; font-size:12px; text-align:center;">${Auth.WEAPONS[item.weaponId] ? Auth.WEAPONS[item.weaponId].name.split(' ')[0] : 'Bilinmeyen'}</div>
                    <div class="inv-tier">T${item.tier}</div>
                    <div class="inv-amount">x${item.amount}</div>
                </div>
            `).join('');
        }

        return `
        <div class="container" style="padding:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-color); padding-bottom:15px; margin-bottom:20px;">
                <h2 style="font-family:var(--font-display); color:var(--accent-cyan);"><span data-i18n="Silah Envanteri">Silah Envanteri</span></h2>
                <button class="btn btn-secondary btn-sm" onclick="navigateTo('lobby')" data-i18n="Lobiye Dön">← Lobiye Dön</button>
            </div>
            
            <p style="color:var(--text-secondary); font-size:14px; margin-bottom:20px;" data-i18n="Oyun içinden kullanmak istediğiniz...">Oyun içinden kullanmak istediğiniz eşyalara sol tık ile seçip 'Withdraw' talebi verebilir, veya doğrudan satabilirsiniz.</p>

            <div class="inventory-grid" id="invGridContainer">
                ${invHtml}
            </div>

            <!-- ActionBar Popup for Withdraw / Sell -->
            <div class="inv-actions-bar hidden" id="invActionBar">
                <div style="color:#FFF; font-weight:bold;"><span id="invSelectedCount">0</span> <span data-i18n="eşya seçildi">eşya seçildi</span></div>
                <button class="btn btn-danger btn-sm" onclick="AppInventory.sellSelected()" data-i18n="Sat (Sell)">Sat (Sell)</button>
                <button class="btn btn-success btn-sm" onclick="AppInventory.withdrawSelected()" data-i18n="Talebi İlet (Withdraw)">Talebi İlet (Withdraw)</button>
            </div>
            
            <h3 style="color:var(--accent-green); margin-top:40px; margin-bottom:10px; border-bottom:1px solid var(--border-color); padding-bottom:5px;" data-i18n="MARKET (YENİ SİLAH AL)">MARKET (YENİ SİLAH AL)</h3>
            <div style="display:flex; gap:10px; margin-bottom:10px; max-width:600px;">
                <select id="marketWepId" class="form-input" style="flex:2">
                    ${Object.keys(Auth.WEAPONS).map(k => `<option value="${k}">${Auth.WEAPONS[k].name} (${Auth.WEAPONS[k].price} ARC/Kademe)</option>`).join('')}
                </select>
                <select id="marketWepTier" class="form-input" style="flex:1">
                    <option value="1" data-i18n="Kademe 1">Kademe 1</option><option value="2" data-i18n="Kademe 2">Kademe 2</option>
                    <option value="3" data-i18n="Kademe 3">Kademe 3</option><option value="4" data-i18n="Kademe 4">Kademe 4</option>
                </select>
                <button class="btn btn-success" onclick="AppInventory.buyItem()" data-i18n="Satın Al">Satın Al</button>
            </div>
        </div>
        `;
    },

    toggleSlot(el, wepId, tier, maxAmt) {
        const key = wepId + '_' + tier;
        if (this.selectedSlots.has(key)) {
            this.selectedSlots.delete(key);
            el.classList.remove('selected');
        } else {
            this.selectedSlots.add(key);
            el.classList.add('selected');
        }

        const bar = document.getElementById('invActionBar');
        if (this.selectedSlots.size > 0) {
            bar.classList.remove('hidden');
            document.getElementById('invSelectedCount').textContent = this.selectedSlots.size;
        } else {
            bar.classList.add('hidden');
        }
    },

    withdrawSelected() {
        if (this.selectedSlots.size === 0) return;
        const user = Auth.getCurrentUser();
        let anySent = false;

        this.selectedSlots.forEach(key => {
            const [wepId, tierStr] = key.split('_');
            const tier = parseInt(tierStr);
            // Withdraw all amount of this tier for simplicity of the UI check
            const invItem = user.inventory.find(i => i.weaponId === wepId && i.tier === tier);
            if (invItem && invItem.amount > 0) {
                Auth.removeWeaponFromInventory(user.username, wepId, tier, invItem.amount);
                Auth.addWeaponRequest(user.username, wepId, tier, invItem.amount, 'withdraw');
                anySent = true;
            }
        });
        this.selectedSlots.clear();
        if (anySent) showToast('Seçili eşyalar için çekim talebi (Withdraw) gönderildi!', 'success');
        if (window.location.hash === '#inventory') {
            document.getElementById('app').innerHTML = routes['inventory']();
            AppLang.apply();
        } else {
            navigateTo('inventory');
        }
    },

    sellSelected() {
        if (this.selectedSlots.size === 0) return;
        const user = Auth.getCurrentUser();
        let totalRefund = 0;

        this.selectedSlots.forEach(key => {
            const [wepId, tierStr] = key.split('_');
            const tier = parseInt(tierStr);
            const invItem = user.inventory.find(i => i.weaponId === wepId && i.tier === tier);
            if (invItem && invItem.amount > 0) {
                const baseprice = Auth.WEAPONS[wepId].price;
                const refund = Math.floor((baseprice * tier) * 0.80) * invItem.amount;

                Auth.removeWeaponFromInventory(user.username, wepId, tier, invItem.amount);
                totalRefund += refund;
            }
        });

        this.selectedSlots.clear();
        if (totalRefund > 0) {
            Auth.updateBalance(totalRefund);
            showToast(`Eşyalar satıldı! Toplam +${totalRefund} ARC yüklendi.`, 'success');
            updateBalanceDisplay();
        }

        if (window.location.hash === '#inventory') {
            document.getElementById('app').innerHTML = routes['inventory']();
            AppLang.apply();
        } else {
            navigateTo('inventory');
        }
    },

    buyItem() {
        const id = document.getElementById('marketWepId').value;
        const tier = parseInt(document.getElementById('marketWepTier').value) || 1;
        const baseprice = Auth.WEAPONS[id].price;
        const cost = baseprice * tier;

        if (Auth.getBalance() < cost) {
            showToast('Bakiye yetersiz! Gerekli: ' + cost + ' ARC', 'error'); return;
        }
        Auth.updateBalance(-cost);
        Auth.addWeaponToInventory(Auth.getCurrentUser().username, id, tier, 1);
        showToast(`Satın Alındı: 1x ${Auth.WEAPONS[id].name} (Kademe ${tier})`, 'success');
        updateBalanceDisplay();

        if (window.location.hash === '#inventory') {
            document.getElementById('app').innerHTML = routes['inventory']();
            AppLang.apply();
        } else {
            navigateTo('inventory');
        }
    }
};

// Provably Fair Mock Logic
function generateNewSeeds() {
    const chars = 'abcdef0123456789';
    let hash = '';
    for (let i = 0; i < 64; i++) hash += chars.charAt(Math.floor(Math.random() * chars.length));
    document.getElementById('serverSeedHash').value = hash;
    showToast('Yeni sunucu ve cihaz seedleri oluşturuldu.', 'success');
}

function updateClientSeed() {
    showToast('Client Seed Güncellendi!', 'success');
}

function verifyFair() {
    showToast('Doğrulama başarılı! Kodlar eşleşiyor.', 'success');
}

// Chat Mock Logic
function sendMockChat() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    const chat = document.getElementById('chatMessages');
    const user = Auth.getCurrentUser();
    const username = user ? user.username : 'Guest';

    chat.innerHTML += `<div class="chat-msg"><span class="chat-user">${username}:</span> ${msg}</div>`;
    input.value = '';
    chat.scrollTop = chat.scrollHeight;
}

// Ensure enter key sends message
document.addEventListener('DOMContentLoaded', () => {
    const ci = document.getElementById('chatInput');
    if (ci) {
        ci.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMockChat();
        });
    }
});


// Router Update
const routes = {
    login: renderLoginPage,
    register: renderRegisterPage,
    lobby: renderLobby,
    admin: renderAdmin,
    profile: renderProfile,
    inventory: () => { AppInventory.selectedSlots.clear(); return AppInventory.render(); },
    'sweet-bonanza': () => SweetBonanza.render(),
    'olympus': () => Olympus.render(),
    'blackjack': () => Blackjack.render(),
    'roulette': () => Roulette.render(),
    'coinflip': () => Coinflip.render(),
    'case-opening': () => CaseOpening.render(),
    'jackpot': () => {
        const h = Jackpot.render();
        setTimeout(() => Jackpot.afterRender(), 50);
        return h;
    },
    'mines': () => {
        const h = Mines.render();
        setTimeout(() => Mines.afterRender(), 50);
        return h;
    }
};

function navigateTo(page) {
    window.location.hash = page;
}

function handleRoute() {
    const hash = window.location.hash.slice(1) || 'login';
    const app = document.getElementById('app');

    const header = document.getElementById('mainHeader');
    const sbLeft = document.getElementById('sidebarLeft');
    const sbRight = document.getElementById('sidebarRight');
    const uMenu = document.getElementById('userMenu');
    const authArea = document.getElementById('headerAuthArea');

    // Auth guard
    const publicPages = ['login', 'register'];
    if (!Auth.isLoggedIn() && !publicPages.includes(hash)) {
        navigateTo('login');
        return;
    }
    if (Auth.isLoggedIn() && publicPages.includes(hash)) {
        navigateTo('lobby');
        return;
    }

    // Active link states in sidebar
    document.querySelectorAll('.sidebar-left .nav-link').forEach(l => l.classList.remove('active'));
    const activeLink = document.querySelector(`.sidebar-left .nav-link[href="#${hash}"]`);
    if (activeLink) activeLink.classList.add('active');

    // Show/hide UI framework
    if (publicPages.includes(hash)) {
        if (header) header.classList.add('hidden');
        if (sbLeft) sbLeft.classList.add('hidden');
        if (sbRight) sbRight.classList.add('hidden');
    } else {
        if (header) header.classList.remove('hidden');
        if (sbLeft) sbLeft.classList.remove('hidden');
        // Let chat remain user-toggled (default hidden)

        updateBalanceDisplay();
        updateUserMenu();

        if (Auth.isLoggedIn()) {
            if (uMenu) uMenu.classList.remove('hidden');
            if (authArea) authArea.classList.add('hidden');
        } else {
            if (uMenu) uMenu.classList.add('hidden');
            if (authArea) authArea.classList.remove('hidden');
        }
    }

    // Close Modals
    closeAllModals();

    // Render page
    const renderFn = routes[hash];
    if (renderFn) {
        app.innerHTML = renderFn();
        AppLang.apply(); // Ensure innerHTML translates too
    } else {
        app.innerHTML = `<div class="auth-container"><div class="auth-card"><h2 class="auth-title">404</h2><p style="text-align:center;color:var(--text-secondary)">Sayfa bulunamadı.</p><button class="btn btn-primary btn-full mt-16" onclick="navigateTo('lobby')">Lobiye Dön</button></div></div>`;
    }
}

// App Theme & App Lang Modules
const AppTheme = {
    isLight: localStorage.getItem('arc_theme_light') === 'true',
    toggleTheme() {
        this.isLight = !this.isLight;
        localStorage.setItem('arc_theme_light', this.isLight);
        this.apply();
    },
    apply() {
        const btn = document.getElementById('themeToggleBtn');
        if (this.isLight) {
            document.body.classList.add('light-mode');
            if (btn) btn.textContent = '☀️';
            if (btn) btn.title = "Dark Mode";
        } else {
            document.body.classList.remove('light-mode');
            if (btn) btn.textContent = '🌙';
            if (btn) btn.title = "Light Mode";
        }
    }
};

const AppLang = {
    current: localStorage.getItem('arc_lang') || 'tr',
    dict: {
        en: {
            'GİRİŞ YAP': 'LOGIN', 'KAYIT OL': 'REGISTER', 'CÜZDAN': 'WALLET', 'OYNANAN': 'PLAYED', 'KAZANILAN': 'WON', 'KAYBEDİLEN': 'LOST',
            'Casino Games': 'Casino Games', 'Özel Lobi': 'Private Lobby', 'Slotlar': 'Slots', 'Canlı Casino': 'Live Casino', 'ARC Originals': 'ARC Originals',
            'Market & Profil': 'Market & Profile', 'Silah Envanteri': 'Weapon Inventory', 'Profilim': 'My Profile',
            'Promosyonlar': 'Promotions', 'Bonus & Kampanyalar': 'Bonuses & Campaigns', 'VIP & Cashback': 'VIP & Cashback', 'Ortaklık (Affiliate)': 'Affiliate',
            'Güven & Altyapı': 'Fairness & Infrastructure', 'Açık İspat (Provably Fair)': 'Provably Fair', 'Canlı Destek': 'Live Support',
            'Oyunu Oyna': 'Play Game', 'Masa Seç': 'Select Table', 'Kutuları Aç': 'Open Cases', 'Bahis Yap': 'Place Bet',
            'BAKİYE': 'BALANCE', 'Giriş Yap': 'Login', 'Kayıt Ol': 'Register',
            'Cüzdan & Finans': 'Wallet & Finance', 'Para Yatır': 'Deposit', 'Çekim Yap': 'Withdraw', 'İşlem Geçmişi': 'History', 'Çıkış Yap': 'Logout'
        }
    },
    toggleLang() {
        this.current = this.current === 'tr' ? 'en' : 'tr';
        localStorage.setItem('arc_lang', this.current);
        this.apply();
        const btn = document.getElementById('langToggleBtn');
        if (btn) btn.innerHTML = this.current === 'tr' ? '🇹🇷 TR' : '🇬🇧 EN';
    },
    apply() {
        const btn = document.getElementById('langToggleBtn');
        if (btn) btn.innerHTML = this.current === 'tr' ? '🇹🇷 TR' : '🇬🇧 EN';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (this.current === 'en' && this.dict.en[key]) {
                el.innerText = this.dict.en[key];
            } else {
                el.innerText = key; // default tr
            }
        });
    }
};

function updateUserMenu() {
    const user = Auth.getCurrentUser();
    if (!user) return;
    document.getElementById('avatarLetter').textContent = user.username.charAt(0).toUpperCase();
    document.getElementById('dropdownUsername').textContent = user.username;
    document.getElementById('dropdownRole').textContent = user.role === 'admin' ? 'ADMIN' : 'OYUNCU';
    const adminLink = document.getElementById('adminLink');
    if (adminLink) adminLink.style.display = user.role === 'admin' ? 'block' : 'none';
}

// Auth Pages
function renderLoginPage() {
    return `
    <div class="auth-container">
        <div class="auth-card">
            <div class="auth-logo">
                <span class="logo-icon">⚡</span>
                <span class="logo-text" style="font-family:var(--font-display);font-size:28px;font-weight:800">ARC<span class="logo-accent">CASINO</span></span>
            </div>
            <h2 class="auth-title">Giriş Yap</h2>
            <form class="auth-form" onsubmit="handleLogin(event)">
                <div class="form-group">
                    <label class="form-label">Kullanıcı Adı</label>
                    <input type="text" class="form-input" id="loginUsername" placeholder="Kullanıcı adınız" autocomplete="username">
                </div>
                <div class="form-group">
                    <label class="form-label">Şifre</label>
                    <input type="password" class="form-input" id="loginPassword" placeholder="Şifreniz" autocomplete="current-password">
                </div>
                <button type="submit" class="btn btn-primary btn-full btn-lg">GİRİŞ YAP</button>
            </form>
            <div class="auth-switch">
                Hesabın yok mu? <a onclick="navigateTo('register')">Kayıt Ol</a>
            </div>
        </div>
    </div>`;
}

function renderRegisterPage() {
    return `
    <div class="auth-container">
        <div class="auth-card">
            <div class="auth-logo">
                <span class="logo-icon">⚡</span>
                <span class="logo-text" style="font-family:var(--font-display);font-size:28px;font-weight:800">ARC<span class="logo-accent">CASINO</span></span>
            </div>
            <h2 class="auth-title">Kayıt Ol</h2>
            <form class="auth-form" onsubmit="handleRegister(event)">
                <div class="form-group">
                    <label class="form-label">Kullanıcı Adı</label>
                    <input type="text" class="form-input" id="regUsername" placeholder="En az 3 karakter" autocomplete="username">
                </div>
                <div class="form-group">
                    <label class="form-label">Şifre</label>
                    <input type="password" class="form-input" id="regPassword" placeholder="En az 4 karakter" autocomplete="new-password">
                </div>
                <div class="form-group">
                    <label class="form-label">Şifre Tekrar</label>
                    <input type="password" class="form-input" id="regPassword2" placeholder="Şifrenizi tekrar girin" autocomplete="new-password">
                </div>
                <button type="submit" class="btn btn-primary btn-full btn-lg">KAYIT OL</button>
            </form>
            <div class="auth-switch">
                Zaten hesabın var mı? <a onclick="navigateTo('login')">Giriş Yap</a>
            </div>
        </div>
    </div>`;
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    const result = Auth.login(username, password);
    if (result.ok) {
        showToast('Hoş geldin, ' + username + '! 🎉', 'success');
        navigateTo('lobby');
        setTimeout(() => checkNotifications(), 600);
    } else {
        showToast(result.msg, 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const password2 = document.getElementById('regPassword2').value;
    if (password !== password2) { showToast('Şifreler eşleşmiyor!', 'error'); return; }
    const result = Auth.register(username, password);
    if (result.ok) {
        showToast('Hesap oluşturuldu! Hoş geldin, ' + username + '! 🎉', 'success');
        navigateTo('lobby');
    } else {
        showToast(result.msg, 'error');
    }
}

// Profile Page
function renderProfile() {
    const user = Auth.getCurrentUser();
    if (!user) return '';
    return `
    <div class="profile-container">
        <div class="profile-card">
            <div class="profile-avatar">${user.username.charAt(0).toUpperCase()}</div>
            <div class="profile-name">${user.username}</div>
            <span style="font-size:12px;color:${user.role === 'admin' ? 'var(--accent-orange)' : 'var(--accent-cyan)'};font-family:var(--font-display);letter-spacing:2px">${user.role === 'admin' ? 'ADMIN' : 'OYUNCU'}</span>
            <div class="profile-stats">
                <div class="profile-stat">
                    <span class="profile-stat-label">BAKİYE</span>
                    <span class="profile-stat-value" style="color:var(--accent-gold)">${user.balance.toLocaleString('tr-TR')}</span>
                </div>
                <div class="profile-stat">
                    <span class="profile-stat-label">OYNANAN</span>
                    <span class="profile-stat-value">${user.gamesPlayed || 0}</span>
                </div>
                <div class="profile-stat">
                    <span class="profile-stat-label">KAZANILAN</span>
                    <span class="profile-stat-value" style="color:var(--accent-green)">${(user.totalWon || 0).toLocaleString('tr-TR')}</span>
                </div>
                <div class="profile-stat">
                    <span class="profile-stat-label">KAYBEDİLEN</span>
                    <span class="profile-stat-value" style="color:var(--accent-red)">${(user.totalLost || 0).toLocaleString('tr-TR')}</span>
                </div>
            </div>
            
            <div class="form-group mt-24">
                <label class="form-label" style="text-align:center">Google 2FA Koruması</label>
                <button class="btn btn-secondary btn-full" onclick="showToast('2FA Kurulum bağlantısı mail adresinize gönderildi.', 'info')">2FA'yı Etkinleştir</button>
            </div>
        </div>

        <div class="profile-card" style="margin-top:20px; align-items:flex-start;">
            <h3 style="font-family:var(--font-display); color:var(--accent-cyan); margin-bottom:10px; width:100%; border-bottom:1px solid var(--border-color); padding-bottom:5px;">DESTEK TALEPLERİ (TICKETS)</h3>
            <p style="font-size:12px; color:var(--text-secondary); margin-bottom:10px;">Eklediğiniz veya çektiğiniz silahlara ait işlemler bu alandan yönetici onayına sunulur. Yöneticilerle buradan iletişim kurabilirsiniz.</p>
            <div id="profileTicketsArea" style="width:100%;">
                ${renderProfileTickets()}
            </div>
        </div>

        <button class="btn btn-secondary btn-full mt-16" style="max-width:500px;" onclick="navigateTo('lobby')">← Lobiye Dön</button>
    </div>`;
}

function renderProfileTickets() {
    const user = Auth.getCurrentUser();
    if (!user) return '';
    const reqs = Auth.getWeaponRequests().filter(r => r.username === user.username);
    if (reqs.length === 0) return '<p style="color:var(--text-secondary); font-size:14px; text-align:center;">Aktif bir talebiniz bulunmuyor.</p>';

    return reqs.reverse().map(req => {
        let statusColor = '#4CAF50';
        let statusText = 'ONAYLANDI';
        if (req.status === 'pending') { statusColor = '#FFC107'; statusText = 'BEKLİYOR'; }
        if (req.status === 'rejected') { statusColor = '#F44336'; statusText = 'REDDEDİLDİ'; }

        const msgs = req.messages || [];

        return `
        <div style="background:var(--bg-tertiary); padding:10px; border-radius:var(--radius-sm); margin-bottom:10px; border-left:3px solid ${statusColor}; width:100%;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <div style="font-weight:bold; color:#FFF; font-size:14px;">Talep ID: #${req.id}</div>
                <div style="font-size:12px; font-weight:bold; color:${statusColor};">${statusText}</div>
            </div>
            
            <div style="background:rgba(0,0,0,0.3); padding:10px; border-radius:4px; max-height:150px; overflow-y:auto; margin-bottom:10px; font-size:13px; display:flex; flex-direction:column; gap:5px;">
                ${msgs.map(m => `
                    <div style="text-align:${m.sender === user.username ? 'right' : 'left'}; color:${m.sender === user.username ? 'var(--accent-cyan)' : 'var(--accent-orange)'};">
                        <strong>${m.sender === 'admin' ? 'Yönetici' : 'Siz'}:</strong> ${m.text} <span style="font-size:10px; opacity:0.6;">(${new Date(m.time).toLocaleTimeString()})</span>
                    </div>
                `).join('')}
            </div>

            ${req.status === 'pending' ? `
            <div style="display:flex; gap:10px;">
                <input type="text" id="tmsg_${req.id}" class="form-input" placeholder="Yöneticiye yeni mesaj yaz..." style="flex:1; padding:5px 10px; font-size:13px;">
                <button class="btn btn-secondary btn-sm" onclick="AppSupport.sendMsg('${req.id}')">Gönder</button>
            </div>` : ''}
        </div>
        `;
    }).join('');
}

const AppSupport = {
    sendMsg(reqId) {
        const input = document.getElementById('tmsg_' + reqId);
        const text = input.value.trim();
        if (!text) return;
        const user = Auth.getCurrentUser();
        Auth.addMessageToRequest(reqId, user.username, text);
        // Refresh UI
        const ptArea = document.getElementById('profileTicketsArea');
        if (ptArea) ptArea.innerHTML = renderProfileTickets();
    }
};

// Check notifications helper
function checkNotifications() {
    const user = Auth.getCurrentUser();
    if (user && user.notifications && user.notifications.length > 0) {
        user.notifications.forEach((n, idx) => {
            setTimeout(() => showToast(n.message, n.type || 'info'), 500 + (idx * 500));
        });
        Auth.clearNotifications();
    }
}

// Initialize
window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', () => {
    initParticles();
    AppTheme.apply();
    AppLang.apply();
    handleRoute();
    if (Auth.isLoggedIn()) checkNotifications();
});
