// =========================================
// ARC CASINO — Authentication System
// =========================================

const Auth = {
    STORAGE_KEY: 'arc_casino_users',
    SESSION_KEY: 'arc_casino_session',
    ADMIN_USER: 'admin',
    ADMIN_PASS: 'admin123',
    REQUESTS_KEY: 'arc_casino_requests',

    WEAPONS: {
        'RENEGADE': { name: 'RENEGADE (Savaş Tüfeği)', price: 2000, img: `renegade.png` },
        'BOBCAT': { name: 'BOBCAT (Hafif Makineli)', price: 1000, img: `bobcat.png` },
        'TEMPEST': { name: 'TEMPEST (Taarruz Tüfeği)', price: 1500, img: `tempest.png` },
        'VENATOR': { name: 'VENATOR (Tabanca)', price: 500, img: `venator.png` }
    },

    init() {
        const users = this.getUsers();
        if (!users.find(u => u.username === this.ADMIN_USER)) {
            users.push({
                username: this.ADMIN_USER,
                password: this.hashPassword(this.ADMIN_PASS),
                balance: 0,
                role: 'admin',
                createdAt: new Date().toISOString(),
                gamesPlayed: 0,
                totalWon: 0,
                totalLost: 0,
                inventory: [],
                notifications: []
            });
            this.saveUsers(users);
        }
    },

    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash |= 0;
        }
        return hash.toString(36);
    },

    getUsers() {
        try {
            return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
        } catch { return []; }
    },

    saveUsers(users) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
    },

    getUser(username) {
        return this.getUsers().find(u => u.username === username);
    },

    updateUser(username, updates) {
        const users = this.getUsers();
        const idx = users.findIndex(u => u.username === username);
        if (idx !== -1) {
            users[idx] = { ...users[idx], ...updates };
            this.saveUsers(users);
            return users[idx];
        }
        return null;
    },

    register(username, password) {
        if (!username || !password) return { ok: false, msg: 'Tüm alanları doldurun!' };
        if (username.length < 3) return { ok: false, msg: 'Kullanıcı adı en az 3 karakter olmalı!' };
        if (password.length < 4) return { ok: false, msg: 'Şifre en az 4 karakter olmalı!' };
        const users = this.getUsers();
        if (users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
            return { ok: false, msg: 'Bu kullanıcı adı zaten alınmış!' };
        }
        const newUser = {
            username: username,
            password: this.hashPassword(password),
            balance: 0,
            role: 'user',
            createdAt: new Date().toISOString(),
            gamesPlayed: 0,
            totalWon: 0,
            totalLost: 0,
            inventory: [],
            notifications: []
        };
        users.push(newUser);
        this.saveUsers(users);
        this.setSession(newUser);
        return { ok: true, user: newUser };
    },

    login(username, password) {
        if (!username || !password) return { ok: false, msg: 'Tüm alanları doldurun!' };
        const user = this.getUser(username);
        if (!user) return { ok: false, msg: 'Kullanıcı bulunamadı!' };
        if (user.password !== this.hashPassword(password)) return { ok: false, msg: 'Şifre yanlış!' };
        this.setSession(user);
        return { ok: true, user };
    },

    setSession(user) {
        localStorage.setItem(this.SESSION_KEY, JSON.stringify({
            username: user.username,
            role: user.role,
            loggedInAt: new Date().toISOString()
        }));
    },

    getSession() {
        try {
            return JSON.parse(localStorage.getItem(this.SESSION_KEY));
        } catch { return null; }
    },

    getCurrentUser() {
        const session = this.getSession();
        if (!session) return null;
        return this.getUser(session.username);
    },

    isLoggedIn() {
        return !!this.getSession();
    },

    isAdmin() {
        const session = this.getSession();
        return session && session.role === 'admin';
    },

    logout() {
        localStorage.removeItem(this.SESSION_KEY);
    },

    getBalance() {
        const user = this.getCurrentUser();
        return user ? user.balance : 0;
    },

    updateBalance(amount) {
        const user = this.getCurrentUser();
        if (!user) return false;
        const newBalance = user.balance + amount;
        if (newBalance < 0) return false;
        this.updateUser(user.username, { balance: newBalance });
        updateBalanceDisplay();
        return true;
    },

    addStats(won, lost) {
        const user = this.getCurrentUser();
        if (!user) return;
        this.updateUser(user.username, {
            gamesPlayed: (user.gamesPlayed || 0) + 1,
            totalWon: (user.totalWon || 0) + won,
            totalLost: (user.totalLost || 0) + lost
        });
    },

    // --- WEAPON & INVENTORY SYSTEM --- //

    getWeaponRequests() {
        try {
            return JSON.parse(localStorage.getItem(this.REQUESTS_KEY)) || [];
        } catch { return []; }
    },

    saveWeaponRequests(requests) {
        localStorage.setItem(this.REQUESTS_KEY, JSON.stringify(requests));
    },

    addWeaponRequest(username, weaponId, tier, amount, type = 'deposit') {
        const reqs = this.getWeaponRequests();
        const id = 'req_' + Date.now();
        reqs.push({
            id: id,
            username,
            weaponId,
            tier,
            amount,
            type, // 'deposit' or 'withdraw'
            status: 'pending', // pending, approved, rejected
            messages: [{ sender: username, text: `Silah işlemi talebi oluşturuldu: ${type === 'deposit' ? 'OYUNA AKTAR' : 'OYUNDAN ÇEK'}`, time: new Date().toISOString() }],
            createdAt: new Date().toISOString()
        });
        this.saveWeaponRequests(reqs);
        return id;
    },

    addMessageToRequest(requestId, sender, text) {
        const reqs = this.getWeaponRequests();
        const req = reqs.find(r => r.id === requestId);
        if (req) {
            req.messages = req.messages || [];
            req.messages.push({ sender, text, time: new Date().toISOString() });
            this.saveWeaponRequests(reqs);
            if (sender === 'admin') {
                this.addNotification(req.username, `Destek Talebi (#${requestId}): Yeni bir mesajınız var.`, 'info');
            }
            return true;
        }
        return false;
    },

    approveWeaponRequest(requestId) {
        const reqs = this.getWeaponRequests();
        const req = reqs.find(r => r.id === requestId);
        if (!req || req.status !== 'pending') return false;

        req.status = 'approved';
        this.saveWeaponRequests(reqs);

        if (req.type === 'deposit') {
            // Add to inventory
            this.addWeaponToInventory(req.username, req.weaponId, req.tier, req.amount);
            this.addNotification(req.username, `Talebiniz Onaylandı: ${req.amount}x ${this.WEAPONS[req.weaponId].name} (Seviye ${req.tier}) envanterinize eklendi!`, 'success');
        } else if (req.type === 'withdraw') {
            // Already removed from inventory at request time, just notify
            this.addNotification(req.username, `Çekim Talebi Onaylandı: ${req.amount}x ${this.WEAPONS[req.weaponId].name} (Seviye ${req.tier}) karakterinize gönderildi!`, 'success');
        }

        return true;
    },

    rejectWeaponRequest(requestId) {
        const reqs = this.getWeaponRequests();
        const req = reqs.find(r => r.id === requestId);
        if (!req || req.status !== 'pending') return false;

        req.status = 'rejected';
        this.saveWeaponRequests(reqs);

        if (req.type === 'deposit') {
            this.addNotification(req.username, `Talebiniz Reddedildi: ${req.amount}x ${this.WEAPONS[req.weaponId].name} (Seviye ${req.tier}) yükleme talebiniz reddedildi.`, 'error');
        } else if (req.type === 'withdraw') {
            // Refund the item back to inventory
            this.addWeaponToInventory(req.username, req.weaponId, req.tier, req.amount);
            this.addNotification(req.username, `Çekim Reddedildi: ${req.amount}x ${this.WEAPONS[req.weaponId].name} (Seviye ${req.tier}) çekim talebiniz reddedildi ve envantere iade edildi.`, 'error');
        }

        return true;
    },

    addWeaponToInventory(username, weaponId, tier, amount) {
        const users = this.getUsers();
        const idx = users.findIndex(u => u.username === username);
        if (idx !== -1) {
            let inv = users[idx].inventory || [];
            const existing = inv.find(i => i.weaponId === weaponId && i.tier === tier);
            if (existing) {
                existing.amount += parseInt(amount);
            } else {
                inv.push({ weaponId, tier, amount: parseInt(amount) });
            }
            users[idx].inventory = inv;
            this.saveUsers(users);
            return true;
        }
        return false;
    },

    removeWeaponFromInventory(username, weaponId, tier, amount) {
        const users = this.getUsers();
        const idx = users.findIndex(u => u.username === username);
        if (idx !== -1) {
            let inv = users[idx].inventory || [];
            const existing = inv.find(i => i.weaponId === weaponId && i.tier === tier);
            if (existing && existing.amount >= amount) {
                existing.amount -= parseInt(amount);
                if (existing.amount <= 0) {
                    users[idx].inventory = inv.filter(i => i !== existing);
                } else {
                    users[idx].inventory = inv;
                }
                this.saveUsers(users);
                return true;
            }
        }
        return false;
    },

    addNotification(username, message, type = 'info') {
        const users = this.getUsers();
        const idx = users.findIndex(u => u.username === username);
        if (idx !== -1) {
            let notifs = users[idx].notifications || [];
            notifs.push({ message, type, date: new Date().toISOString() });
            users[idx].notifications = notifs;
            this.saveUsers(users);
        }
    },

    clearNotifications() {
        const user = this.getCurrentUser();
        if (user) {
            this.updateUser(user.username, { notifications: [] });
        }
    }
};

Auth.init();
