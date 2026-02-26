// =========================================
// ARC CASINO — Admin Panel
// =========================================

function renderAdmin() {
    if (!Auth.isAdmin()) {
        return `<div class="auth-container"><div class="auth-card"><h2 class="auth-title">⛔ Erişim Engellendi</h2><p style="text-align:center;color:var(--text-secondary)">Bu sayfaya erişim yetkiniz yok.</p><button class="btn btn-primary btn-full mt-16" onclick="navigateTo('lobby')">Lobiye Dön</button></div></div>`;
    }

    const users = Auth.getUsers();
    const totalBalance = users.reduce((s, u) => s + u.balance, 0);

    const reqs = Auth.getWeaponRequests().filter(r => r.status === 'pending');

    return `
    <div class="admin-container">
        <div class="admin-header">
            <div class="admin-title">🔧 Admin Panel</div>
            <button class="btn btn-secondary btn-sm" onclick="navigateTo('lobby')">← Lobiye Dön</button>
        </div>

        <div class="admin-stats">
            <div class="admin-stat-card">
                <span class="admin-stat-label">TOPLAM KULLANICI</span>
                <span class="admin-stat-value">${users.length}</span>
            </div>
            <div class="admin-stat-card">
                <span class="admin-stat-label">TOPLAM BAKİYE</span>
                <span class="admin-stat-value">${totalBalance.toLocaleString('tr-TR')}</span>
            </div>
            <div class="admin-stat-card">
                <span class="admin-stat-label">AKTİF OTURUM</span>
                <span class="admin-stat-value">${Auth.isLoggedIn() ? '1' : '0'}</span>
            </div>
        </div>

        <div class="admin-tabs mt-24" style="display:flex; gap:10px; margin-bottom:20px;">
            <button class="btn btn-primary" id="btnTabUsers" onclick="switchAdminTab('users')">Kullanıcı Yönetimi</button>
            <button class="btn btn-secondary" id="btnTabWeapons" onclick="switchAdminTab('weapons')">Silah & Envanter Talepleri (${reqs.length})</button>
        </div>

        <div id="adminTabUsers" class="admin-tab-content">
            <div class="admin-table-container">
                <div class="admin-table-header">
                    <span class="admin-table-title">KULLANICILAR</span>
                    <input type="text" class="admin-search" placeholder="Kullanıcı ara..." oninput="filterAdminTable(this.value)" id="adminSearchInput">
                </div>
                <table class="admin-table">
                    <thead>
                        <tr>
                            <th>KULLANICI</th>
                            <th>ROL</th>
                            <th>BAKİYE</th>
                            <th>OYUN</th>
                            <th>İŞLEMLER</th>
                        </tr>
                    </thead>
                    <tbody id="adminTableBody">
                        ${users.map(u => `
                        <tr data-username="${u.username}">
                            <td class="username-cell">${u.username}</td>
                            <td><span style="color:${u.role === 'admin' ? 'var(--accent-orange)' : 'var(--text-secondary)'}">${u.role === 'admin' ? 'ADMIN' : 'USER'}</span></td>
                            <td class="balance-cell" id="bal-${u.username}">${u.balance.toLocaleString('tr-TR')}</td>
                            <td>${u.gamesPlayed || 0}</td>
                            <td class="actions-cell">
                                <input type="number" class="admin-balance-input" id="input-${u.username}" placeholder="Miktar" value="1000">
                                <button class="btn btn-success btn-sm" onclick="adminAddBalance('${u.username}')">+ Ekle</button>
                                <button class="btn btn-danger btn-sm" onclick="adminRemoveBalance('${u.username}')">- Çıkar</button>
                                ${u.role !== 'admin' ? `<button class="btn btn-danger btn-sm" onclick="adminDeleteUser('${u.username}')">🗑️</button>` : ''}
                            </td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <div id="adminTabWeapons" class="admin-tab-content" style="display:none;">
            <div style="display:flex; gap: 20px; flex-wrap:wrap;">
                
                <!-- Doğrudan Silah Ekleme -->
                <div style="flex:1; min-width:300px; background:var(--bg-secondary); padding:20px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
                    <h3>Kullanıcıya Doğrudan Silah Gönder</h3>
                    <select id="adminWepUser" class="form-input mt-16">
                        ${users.filter(u => u.role !== 'admin').map(u => `<option value="${u.username}">${u.username}</option>`).join('')}
                    </select>
                    <select id="adminWepId" class="form-input mt-8">
                        ${Object.keys(Auth.WEAPONS).map(k => `<option value="${k}">${Auth.WEAPONS[k].name}</option>`).join('')}
                    </select>
                    <select id="adminWepTier" class="form-input mt-8">
                        <option value="1">Kademe 1 (Tier 1)</option>
                        <option value="2">Kademe 2 (Tier 2)</option>
                        <option value="3">Kademe 3 (Tier 3)</option>
                        <option value="4">Kademe 4 (Tier 4)</option>
                    </select>
                    <input type="number" id="adminWepAmount" class="form-input mt-8" value="1" min="1" placeholder="Adet">
                    <button class="btn btn-success btn-full mt-16" onclick="adminDirectAddWeapon()">Oyuncuya Gönder</button>
                </div>

                <!-- Silah Yükleme Talepleri -->
                <div style="flex:2; min-width:300px; background:var(--bg-secondary); padding:20px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
                    <h3>Bekleyen Destek Talepleri (Tickets)</h3>
                    <div style="margin-top:16px;">
                        ${reqs.length === 0 ? `<p style="text-align:center; padding:20px; color:var(--text-secondary);">Bekleyen destek talebi yok.</p>` :
            reqs.map(r => `
                                <div style="background:var(--bg-tertiary); padding:10px; border-radius:var(--radius-sm); margin-bottom:15px; border-left:3px solid var(--accent-orange);">
                                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                                        <div style="font-weight:bold; color:var(--accent-cyan); font-size:14px;">Talep ID: #${r.id} | Kullanıcı: ${r.username}</div>
                                        <div style="font-size:12px; font-weight:bold; color:var(--accent-orange);">BEKLİYOR</div>
                                    </div>
                                    <div style="display:flex; align-items:center; margin-bottom:10px; background:rgba(255,255,255,0.05); padding:5px; border-radius:4px;">
                                        <img src="${Auth.WEAPONS[r.weaponId].img}" style="width:30px; height:30px; border-radius:4px; margin-right:8px; border:1px solid rgba(255,255,255,0.2)">
                                        <span style="font-size:13px; font-weight:bold;">Tipi: ${r.type === 'deposit' ? 'OYUNA AKTAR' : 'OYUNDAN ÇEK'} | ${Auth.WEAPONS[r.weaponId].name} - ${r.amount} Adet (T${r.tier})</span>
                                    </div>
                                    
                                    <div style="background:rgba(0,0,0,0.3); padding:10px; border-radius:4px; max-height:150px; overflow-y:auto; margin-bottom:10px; font-size:13px; display:flex; flex-direction:column; gap:5px;">
                                        ${(r.messages || []).map(m => `
                                            <div style="text-align:${m.sender === 'admin' ? 'right' : 'left'}; color:${m.sender === 'admin' ? 'var(--accent-cyan)' : 'var(--accent-orange)'};">
                                                <strong>${m.sender === 'admin' ? 'Siz' : m.sender}:</strong> ${m.text} <span style="font-size:10px; opacity:0.6;">(${new Date(m.time).toLocaleTimeString()})</span>
                                            </div>
                                        `).join('')}
                                    </div>

                                    <div style="display:flex; gap:10px; margin-bottom:10px;">
                                        <input type="text" id="admin_tmsg_${r.id}" class="form-input" placeholder="Kullanıcıya mesaj yaz..." style="flex:1; padding:5px 10px; font-size:13px;">
                                        <button class="btn btn-secondary btn-sm" onclick="adminSendMsg('${r.id}')">Mesaj Gönder</button>
                                    </div>
                                    
                                    <div style="display:flex; gap:10px; justify-content:flex-end;">
                                        <button class="btn btn-success btn-sm" onclick="adminHandleRequest('${r.id}', 'approve')">Talebi Onayla</button>
                                        <button class="btn btn-danger btn-sm" onclick="adminHandleRequest('${r.id}', 'reject')">Talebi Reddet</button>
                                    </div>
                                </div>
                                `).join('')}
                    </div>
                </div>

            </div>
        </div>

    </div > `;
}

function adminAddBalance(username) {
    const input = document.getElementById('input-' + username);
    const amount = parseInt(input.value);
    if (!amount || amount <= 0) { showToast('Geçerli bir miktar girin!', 'error'); return; }
    const user = Auth.getUser(username);
    if (user) {
        Auth.updateUser(username, { balance: user.balance + amount });
        document.getElementById('bal-' + username).textContent = (user.balance + amount).toLocaleString('tr-TR');
        showToast(`${username} hesabına ${amount.toLocaleString('tr-TR')} ARC eklendi!`, 'success');
        updateBalanceDisplay();
    }
}

function adminRemoveBalance(username) {
    const input = document.getElementById('input-' + username);
    const amount = parseInt(input.value);
    if (!amount || amount <= 0) { showToast('Geçerli bir miktar girin!', 'error'); return; }
    const user = Auth.getUser(username);
    if (user) {
        const newBal = Math.max(0, user.balance - amount);
        Auth.updateUser(username, { balance: newBal });
        document.getElementById('bal-' + username).textContent = newBal.toLocaleString('tr-TR');
        showToast(`${username} hesabından ${amount.toLocaleString('tr-TR')} ARC çıkarıldı!`, 'success');
        updateBalanceDisplay();
    }
}

function adminDeleteUser(username) {
    if (!confirm(`"${username}" kullanıcısını silmek istediğinize emin misiniz ? `)) return;
    const users = Auth.getUsers().filter(u => u.username !== username);
    Auth.saveUsers(users);
    showToast(`${username} silindi!`, 'success');
    navigateTo('admin');
}

function filterAdminTable(query) {
    const rows = document.querySelectorAll('#adminTableBody tr');
    rows.forEach(row => {
        const name = row.dataset.username.toLowerCase();
        row.style.display = name.includes(query.toLowerCase()) ? '' : 'none';
    });
}

function switchAdminTab(tab) {
    document.getElementById('btnTabUsers').className = tab === 'users' ? 'btn btn-primary' : 'btn btn-secondary';
    document.getElementById('btnTabWeapons').className = tab === 'weapons' ? 'btn btn-primary' : 'btn btn-secondary';

    document.getElementById('adminTabUsers').style.display = tab === 'users' ? 'block' : 'none';
    document.getElementById('adminTabWeapons').style.display = tab === 'weapons' ? 'block' : 'none';
}

function adminDirectAddWeapon() {
    const user = document.getElementById('adminWepUser');
    const wep = document.getElementById('adminWepId').value;
    const tier = parseInt(document.getElementById('adminWepTier').value);
    const amount = parseInt(document.getElementById('adminWepAmount').value);

    if (!user) { showToast('Kullanıcı seçilmedi!', 'error'); return; }
    if (!amount || amount <= 0) { showToast('Geçerli bir adet girin!', 'error'); return; }

    Auth.addWeaponToInventory(user.value, wep, tier, amount);
    Auth.addNotification(user.value, `Yönetici tarafından sana ${amount}x ${Auth.WEAPONS[wep].name} (Seviye ${tier}) gönderildi!`, 'success');
    showToast(`${user.value} oyuncusuna silah eklendi!`, 'success');
}

function adminSendMsg(reqId) {
    const input = document.getElementById('admin_tmsg_' + reqId);
    const text = input.value.trim();
    if (!text) return;

    Auth.addMessageToRequest(reqId, 'admin', text);

    // Refresh admin UI to reflect changes
    document.getElementById('app').innerHTML = renderAdmin();
    switchAdminTab('weapons'); // stay on tickets tab
}

function adminHandleRequest(reqId, action) {
    if (action === 'approve') {
        Auth.approveWeaponRequest(reqId);
        showToast('Talep onaylandı ve oyuncunun envanterine eklendi.', 'success');
    } else {
        Auth.rejectWeaponRequest(reqId);
        showToast('Talep reddedildi.', 'error');
    }

    // Refresh admin UI to reflect changes
    document.getElementById('app').innerHTML = renderAdmin();
    switchAdminTab('weapons'); // keep staying on weapons tab
}
