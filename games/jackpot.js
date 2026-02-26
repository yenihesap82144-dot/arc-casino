// =========================================
// ARC CASINO — Jackpot PvP / Bot UI
// =========================================

const Jackpot = {
    audioContext: null,
    tickAudioBuffer: null,
    isSpinning: false,

    viewMode: 'lobbylist', // 'lobbylist' | 'room'

    mockLobbies: [
        { id: 'room_1', name: 'Büyük İkramiye', host: 'KralBedirhan', entry: 500, players: 3, maxPlayers: 5 },
        { id: 'room_2', name: 'Küçük Kapışma', host: 'Bot_Delta', entry: 50, players: 2, maxPlayers: 8 },
        { id: 'room_3', name: 'Sadece Cesurlar', host: 'Whale_Watcher', entry: 2500, players: 1, maxPlayers: 3 }
    ],

    currentRoom: null,
    pool: [],
    userAmount: 0,
    totalPool: 0,
    countdownInterval: null,
    timeLeft: 0,

    initAudio() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    },

    playTick() {
        if (!this.audioContext) return;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, this.audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.05);
        gain.gain.setValueAtTime(0.5, this.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(this.audioContext.destination);
        osc.start();
        osc.stop(this.audioContext.currentTime + 0.05);
    },

    render() {
        if (this.viewMode === 'room') return this.renderRoom();
        return this.renderLobbyList();
    },

    renderLobbyList() {
        return `
        <div class="game-wrapper">
            <div class="game-top-bar" style="background:var(--bg-secondary); border-bottom:1px solid var(--border-color); padding:10px 20px;">
                <span class="game-back" onclick="navigateTo('lobby')">← Lobiye Dön</span>
                <span class="game-title">JACKPOT LOBİSİ 🎯</span>
                <span class="game-balance">Bakiye: <span id="jackpotBalance">${Auth.getBalance().toLocaleString('tr-TR')}</span> ARC</span>
            </div>
            
            <div class="jackpot-lobby-container" style="max-width:900px; margin: 0 auto; padding: 40px 20px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 20px;">
                    <h2>Aktif Jackpot Odaları</h2>
                    <button class="btn btn-primary" onclick="Jackpot.showCreateRoomModal()">+ Yeni Lobi Kur</button>
                </div>

                <div class="lobbies-grid">
                    ${this.mockLobbies.map(room => `
                    <div class="lobby-card">
                        <div class="lobby-card-header">
                            <div>
                                <h3 style="margin:0; font-family:var(--font-display); color:var(--accent-gold)">${room.name}</h3>
                                <small style="color:var(--text-secondary)">Kurucu: ${room.host}</small>
                            </div>
                            <div class="lobby-players">${room.players}/${room.maxPlayers}</div>
                        </div>
                        <div class="lobby-card-body">
                            <div style="display:flex; justify-content:space-between; align-items:center;">
                                <span>Giriş Ücreti:</span>
                                <span style="color:#FFF; font-weight:bold">${room.entry} ARC</span>
                            </div>
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                                <span>Şu Anki Pot:</span>
                                <span style="color:var(--accent-green); font-weight:bold">${room.entry * room.players} ARC</span>
                            </div>
                        </div>
                        <button class="btn btn-secondary btn-full mt-16" onclick="Jackpot.joinRoom('${room.id}')">Odaya Katıl</button>
                    </div>
                    `).join('')}
                </div>
            </div>
        </div>

        <div id="createJpRoomModal" class="modal hidden">
            <div class="modal-content">
                <button class="btn-close" onclick="document.getElementById('createJpRoomModal').classList.add('hidden')">✕</button>
                <h3 class="modal-title">Lobi Kur</h3>
                <div class="form-group mt-16">
                    <label class="form-label">Lobi Adı</label>
                    <input type="text" class="form-input" id="newRoomName" placeholder="Oda ismini girin">
                </div>
                <div class="form-group mt-16">
                    <label class="form-label">Giriş Bahsi (ARC)</label>
                    <input type="number" class="form-input" id="newRoomBet" value="100" min="10">
                </div>
                <button class="btn btn-primary btn-full mt-24" onclick="Jackpot.createRoom()">Kapat ve Lobi Kur</button>
            </div>
        </div>

        <style>
            .lobbies-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
            .lobby-card { background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 20px; transition: transform 0.2s; }
            .lobby-card:hover { transform: translateY(-5px); border-color: var(--accent-gold); box-shadow: 0 5px 15px rgba(255,215,0,0.1); }
            .lobby-card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 10px; }
            .lobby-players { background: rgba(0,229,255,0.1); color: #00e5ff; padding: 4px 8px; border-radius: 20px; font-size: 12px; font-weight: bold; }
        </style>
        `;
    },

    renderRoom() {
        return `
        <div class="game-wrapper">
            <div class="game-top-bar" style="background:var(--bg-secondary); border-bottom:1px solid var(--border-color); padding:10px 20px;">
                <span class="game-back" onclick="Jackpot.leaveRoom()">← Odadan Çık</span>
                <span class="game-title">${this.currentRoom.name} 🎯</span>
                <span class="game-balance">Bakiye: <span id="jackpotBalance">${Auth.getBalance().toLocaleString('tr-TR')}</span> ARC</span>
            </div>
            
            <div class="jackpot-container">
                <div class="jackpot-wheel-wrapper">
                    <div class="jackpot-wheel" id="jackpotWheel">
                        <canvas id="jackpotCanvas" width="400" height="400"></canvas>
                    </div>
                    <div class="jackpot-pointer"></div>
                    <div class="jackpot-center">💸</div>
                </div>

                <div class="jackpot-sidebar">
                    <h3 style="display:flex; justify-content:space-between">
                        <span>Pot: <span class="jackpot-total" id="jackpotTotalVal">${this.totalPool}</span> ARC</span>
                        <span id="jackpotTimer" style="color:var(--accent-red); font-family:var(--font-display)"></span>
                    </h3>
                    <div class="jackpot-players" id="jackpotPlayers">
                        <!-- Filled by JS -->
                    </div>
                    
                    ${this.currentRoom && this.currentRoom.host === Auth.getCurrentUser().username ?
                `<button class="btn btn-primary btn-full mt-16" id="hostStartBtn" onclick="Jackpot.hostStartGame()" disabled>Oyunu Başlat</button>
                         <button class="btn btn-danger btn-full mt-8" id="hostEndBtn" onclick="Jackpot.hostEndGame()">Lobiyi Sil / İptal</button>`
                :
                `<button class="btn btn-secondary btn-full mt-16" id="spinJackpotBtn" disabled>Kurucu Bekleniyor...</button>`
            }
                    <div id="jackpotResult" class="jackpot-result hide"></div>
                </div>
            </div>
        </div>
        <style>
            .jackpot-container { display:flex; gap: 40px; padding: 40px; justify-content:center; align-items:center; }
            .jackpot-wheel-wrapper { position: relative; width: 400px; height: 400px; border-radius: 50%; box-shadow: 0 0 40px rgba(0,0,0,0.8), 0 0 15px rgba(255,215,0,0.4); border: 4px solid var(--accent-gold); }
            .jackpot-pointer { position: absolute; top: -15px; left: 50%; transform: translateX(-50%); width: 0; height: 0; border-left: 20px solid transparent; border-right: 20px solid transparent; border-top: 40px solid #FFF; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.5)); z-index: 10; }
            .jackpot-center { position: absolute; top: 50%; left: 50%; width: 60px; height: 60px; transform: translate(-50%, -50%); background: #1a0a20; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; z-index: 5; border: 3px solid var(--accent-gold); }
            .jackpot-sidebar { width: 320px; background: var(--bg-secondary); padding: 24px; border-radius: var(--radius-lg); border: 1px solid var(--border-color); }
            .jackpot-players { display: flex; flex-direction: column; gap: 8px; margin-top: 16px; max-height: 200px; overflow-y: auto; }
            .jp-player { display: flex; justify-content: space-between; padding: 8px 12px; background: var(--bg-tertiary); border-radius: var(--radius-sm); border-left: 4px solid #fff; }
            .jackpot-total { font-family: var(--font-display); font-size: 28px; color: var(--accent-gold); text-shadow: 0 0 10px rgba(255,215,0,0.5); }
            .jackpot-result { margin-top: 20px; text-align: center; font-family: var(--font-display); font-size: 20px; font-weight: bold; padding: 10px; border-radius: 8px; }
            .jackpot-result.hide { display: none; }
            .jackpot-result.win { background: rgba(76,175,80,0.2); color: #4CAF50; border: 1px solid #4CAF50; }
            .jackpot-result.lose { background: rgba(244,67,54,0.2); color: #F44336; border: 1px solid #F44336; }
        </style>
        `;
    },

    afterRender() {
        if (this.viewMode === 'room') {
            this.updatePlayerList();
            document.getElementById('jackpotResult').className = 'jackpot-result hide';

            // Otomatik başlama kaldırıldı, sadece butonun durumu güncellenir
            this.updateHostButtons();
        }
    },

    showCreateRoomModal() {
        document.getElementById('createJpRoomModal').classList.remove('hidden');
    },

    createRoom() {
        const name = document.getElementById('newRoomName').value || 'PvP Arena';
        const bet = parseInt(document.getElementById('newRoomBet').value);

        if (isNaN(bet) || bet < 10) { showToast('Min bahis 10 ARC!', 'error'); return; }
        if (Auth.getBalance() < bet) { showToast('Yetersiz bakiye!', 'error'); return; }

        Auth.updateBalance(-bet);

        const newRoom = {
            id: 'room_custom_' + Date.now(),
            name: name,
            host: Auth.getCurrentUser().username,
            entry: bet,
            players: 1,
            maxPlayers: 5
        };

        this.mockLobbies.unshift(newRoom);

        // Form the pool
        this.pool = [
            { name: 'Sen', amount: bet, color: '#FFD700' }
        ];
        this.totalPool = bet;
        this.userAmount = bet;
        this.currentRoom = newRoom;

        document.getElementById('createJpRoomModal').classList.add('hidden');
        this.viewMode = 'room';
        document.getElementById('app').innerHTML = this.render();
        this.afterRender();

        showToast('Lobi kuruldu, rakipler bekleniyor...', 'success');

        // Mock a bot joining shortly
        setTimeout(() => this.botJoin(), 3000);
    },

    joinRoom(roomId) {
        const room = this.mockLobbies.find(r => r.id === roomId);
        if (!room) return;
        if (room.players >= room.maxPlayers) { showToast('Oda dolu!', 'error'); return; }
        if (Auth.getBalance() < room.entry) { showToast('Yetersiz bakiye!', 'error'); return; }

        Auth.updateBalance(-room.entry);
        room.players++;

        // Reconstruct pool from mock data
        const colors = ['#F44336', '#2196F3', '#4CAF50', '#9C27B0'];
        this.pool = [];
        for (let i = 0; i < room.players - 1; i++) {
            this.pool.push({ name: i === 0 ? room.host : 'Bot_User' + i, amount: room.entry, color: colors[i % colors.length] });
        }
        // Add you
        this.pool.push({ name: 'Sen', amount: room.entry, color: '#FFD700' });

        this.totalPool = room.entry * room.players;
        this.userAmount = room.entry;
        this.currentRoom = room;

        this.viewMode = 'room';
        document.getElementById('app').innerHTML = this.render();
        this.afterRender();
        showToast('Odaya katıldın! Çark dönmek üzere...', 'success');

        // Eğer kurucu biz değilsek (bot ise), oyunu otonom olarak başlatıyoruz.
        if (this.currentRoom.host !== Auth.getCurrentUser().username) {
            this.startCountdown();
        }
    },

    botJoin() {
        if (this.viewMode !== 'room' || this.isSpinning) return;
        if (this.currentRoom.players >= this.currentRoom.maxPlayers) return;

        const colors = ['#F44336', '#2196F3', '#4CAF50', '#9C27B0', '#FF9800'];
        this.pool.push({
            name: 'Bot_' + Math.floor(Math.random() * 999),
            amount: this.currentRoom.entry,
            color: colors[this.pool.length % colors.length]
        });
        this.currentRoom.players++;
        this.totalPool += this.currentRoom.entry;

        // Update mock lobby globally so other users (if real) would see it
        const lobbyIdx = this.mockLobbies.findIndex(l => l.id === this.currentRoom.id);
        if (lobbyIdx !== -1) {
            this.mockLobbies[lobbyIdx].players = this.currentRoom.players;
        }

        this.updatePlayerList();
        this.updateHostButtons();
        showToast('Bir oyuncu odaya katıldı!', 'info');
    },

    leaveRoom() {
        if (this.isSpinning) {
            showToast('Çark dönerken odadan çıkamazsın!', 'error');
            return;
        }
        if (this.countdownInterval) clearInterval(this.countdownInterval);
        this.viewMode = 'lobbylist';
        document.getElementById('app').innerHTML = this.render();
    },

    updateHostButtons() {
        const startBtn = document.getElementById('hostStartBtn');
        const endBtn = document.getElementById('hostEndBtn');
        if (startBtn && endBtn) {
            startBtn.disabled = this.isSpinning || this.pool.length < 2;
            endBtn.disabled = this.isSpinning;
        }
    },

    hostStartGame() {
        if (this.pool.length < 2) {
            showToast('Rakip bekleniyor!', 'error');
            return;
        }
        if (this.countdownInterval) clearInterval(this.countdownInterval);

        const startBtn = document.getElementById('hostStartBtn');
        const endBtn = document.getElementById('hostEndBtn');
        if (startBtn) startBtn.disabled = true;
        if (endBtn) endBtn.disabled = true;

        this.spin();
    },

    hostEndGame() {
        if (this.isSpinning) return;
        if (this.countdownInterval) clearInterval(this.countdownInterval);

        // Delete room
        this.mockLobbies = this.mockLobbies.filter(l => l.id !== this.currentRoom.id);

        // Refund if lonely host deletes it
        Auth.updateBalance(this.userAmount);
        showToast(`Oda silindi. ${this.userAmount} ARC giriş ücretin iade edildi.`, 'info');

        this.viewMode = 'lobbylist';
        document.getElementById('app').innerHTML = this.render();
    },

    startCountdown() {
        if (this.countdownInterval) clearInterval(this.countdownInterval);
        this.timeLeft = 5;
        this.updateTimerUI();

        this.countdownInterval = setInterval(() => {
            this.timeLeft--;
            this.updateTimerUI();
            if (this.timeLeft <= 0) {
                clearInterval(this.countdownInterval);
                this.spin();
            }
        }, 1000);
    },

    updateTimerUI() {
        const tEl = document.getElementById('jackpotTimer');
        const btn = document.getElementById('spinJackpotBtn');
        if (tEl) {
            tEl.textContent = this.isSpinning ? 'DÖNÜYOR!' : '';
        }
        if (btn) {
            btn.textContent = this.isSpinning ? 'Şansını Bekle!' : 'Kurucu Bekleniyor...';
        }
    },

    updatePlayerList() {
        const list = document.getElementById('jackpotPlayers');
        if (!list) return;
        let html = '';
        this.pool.forEach(p => {
            const chance = ((p.amount / this.totalPool) * 100).toFixed(1);
            const isMe = p.name === 'Sen';
            html += `<div class="jp-player" style="border-color: ${p.color}; ${isMe ? 'background:rgba(255,215,0,0.1)' : ''}">
                        <span>${p.name}</span>
                        <span>${p.amount} ARC <small style="color:${isMe ? '#FFD700' : '#aaa'}">(%${chance})</small></span>
                     </div>`;
        });

        document.getElementById('jackpotTotalVal').textContent = this.totalPool;
        list.innerHTML = html;
        this.drawWheel();
    },

    drawWheel() {
        const canvas = document.getElementById('jackpotCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const cx = 200, cy = 200, r = 200;
        let startAngle = -Math.PI / 2;
        ctx.clearRect(0, 0, 400, 400);

        this.pool.forEach(seg => {
            const sliceAngle = (seg.amount / this.totalPool) * 2 * Math.PI;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, r, startAngle, startAngle + sliceAngle);
            ctx.closePath();
            ctx.fillStyle = seg.color;
            ctx.fill();
            ctx.stroke();
            startAngle += sliceAngle;
        });
    },

    async spin() {
        if (this.isSpinning) return;
        this.isSpinning = true;
        this.initAudio();

        const wheel = document.getElementById('jackpotCanvas');
        const segments = this.pool;

        // Random winner calculation
        let randVal = Math.random() * this.totalPool;
        let winnerIndex = 0;
        let cumulative = 0;
        for (let i = 0; i < segments.length; i++) {
            cumulative += segments[i].amount;
            if (randVal <= cumulative) {
                winnerIndex = i;
                break;
            }
        }

        const winner = segments[winnerIndex];

        let winnerStartAngle = 0;
        for (let i = 0; i < winnerIndex; i++) {
            winnerStartAngle += (segments[i].amount / this.totalPool) * 360;
        }
        let winnerSliceAngle = (winner.amount / this.totalPool) * 360;
        let stopAngle = winnerStartAngle + (winnerSliceAngle / 2);

        const targetDeg = (360 * 6) - Math.floor(stopAngle);

        let ticks = 0;
        wheel.style.transition = 'transform 6.5s cubic-bezier(0.15, 0.85, 0.15, 1)';
        wheel.style.transform = `rotate(${targetDeg}deg)`;

        const tickInterval = setInterval(() => {
            if (ticks < 32) {
                this.playTick();
                ticks++;
            } else {
                clearInterval(tickInterval);
            }
        }, 200);

        setTimeout(() => {
            clearInterval(tickInterval);
            this.handleResult(winner);
        }, 6500);
    },

    handleResult(winner) {
        this.isSpinning = false;
        const resEl = document.getElementById('jackpotResult');
        resEl.className = 'jackpot-result';

        if (winner.name === 'Sen') {
            resEl.textContent = `💸 KAZANDIN! ${this.totalPool} ARC 💸`;
            resEl.classList.add('win');
            Auth.updateBalance(this.totalPool);
            Auth.addStats(this.totalPool, 0);
            showToast(`Jackpot senin! +${this.totalPool} ARC`, 'success');
        } else {
            resEl.textContent = `💀 ${winner.name} kazandı...`;
            resEl.classList.add('lose');
            Auth.addStats(0, this.userAmount);
            showToast('Kaybettin, sonraki elde bol şans!', 'error');
        }

        document.getElementById('jackpotBalance').textContent = Auth.getBalance().toLocaleString('tr-TR');
        updateBalanceDisplay();

        // Remove the room because it's finished
        this.mockLobbies = this.mockLobbies.filter(l => l.id !== this.currentRoom.id);

        setTimeout(() => {
            this.leaveRoom(); // Auto leave after game concludes
        }, 4000);
    }
};
