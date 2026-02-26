// =========================================
// ARC CASINO — Mines Game
// =========================================

const Mines = {
    gridSize: 25,
    numMines: 3,
    minesPositions: [],
    revealedCount: 0,
    betAmount: 0,
    currentMulti: 1.0,
    isPlaying: false,

    render() {
        return `
        <div class="game-wrapper">
            <div class="game-top-bar" style="background:var(--bg-secondary); border-bottom:1px solid var(--border-color); padding:10px 20px;">
                <span class="game-back" onclick="navigateTo('lobby')">← Lobiye Dön</span>
                <span class="game-title">MINES 💣</span>
                <span class="game-balance">Bakiye: <span id="minesBalance">${Auth.getBalance().toLocaleString('tr-TR')}</span> ARC</span>
            </div>
            
            <div class="mines-layout" style="display:flex; gap:30px; padding:30px; justify-content:center; align-items:flex-start;">
                <!-- Sidebar Controls -->
                <div class="mines-sidebar" style="width:280px; background:var(--bg-primary); padding:24px; border-radius:var(--radius-lg); border:2px solid var(--border-color);">
                    <div class="form-group">
                        <label class="form-label">Bahis (ARC)</label>
                        <input type="number" class="form-input" id="minesBet" value="10" min="5" max="5000" \${this.isPlaying ? 'disabled':''}>
                    </div>
                    
                    <div class="form-group mt-16">
                        <label class="form-label">Mayın Sayısı</label>
                        <select class="form-input" id="minesCount" \${this.isPlaying ? 'disabled':''}>
                            <option value="1">1 Mayın</option>
                            <option value="3" selected>3 Mayın</option>
                            <option value="5">5 Mayın</option>
                            <option value="10">10 Mayın</option>
                            <option value="24">24 Mayın</option>
                        </select>
                    </div>

                    <div class="mines-multi mt-24" style="background:#1a0a20; border:1px solid #FFD700; border-radius:8px; padding:15px; text-align:center;">
                        <span style="color:#aaa; font-size:12px; font-family:var(--font-display);">ÇARPAN</span>
                        <div id="minesMultiValue" style="color:#FFD700; font-size:32px; font-weight:800; font-family:var(--font-display);">1.00x</div>
                        <div style="color:#4CAF50; font-size:14px; margin-top:5px;">Olası Kazanç: <span id="minesPotentialWin">0</span> ARC</div>
                    </div>

                    <button class="btn btn-primary btn-full mt-16" id="minesPlayBtn" onclick="Mines.startGame()" \${this.isPlaying ? 'style="display:none"':''}>OYUNU BAŞLAT</button>
                    <button class="btn btn-success btn-full mt-16" id="minesCashoutBtn" onclick="Mines.cashout()" style="display:\${this.isPlaying ? 'block':'none'}">CASH OUT</button>
                    <div id="minesResult" class="jackpot-result hide" style="margin-top:20px; text-align:center; padding:10px; border-radius:8px;"></div>
                </div>

                <!-- Grid -->
                <div class="mines-grid" id="minesGrid" style="display:grid; grid-template-columns:repeat(5, 70px); gap:10px; background:var(--bg-secondary); padding:20px; border-radius:var(--radius-lg); box-shadow:0 0 30px rgba(0,0,0,0.5), inset 0 0 10px rgba(0,0,0,0.5);">
                    <!-- Generated via JS -->
                </div>
            </div>
        </div>
        <style>
            .mine-cell { width: 70px; height: 70px; background: #2f2540; border-radius: 8px; border: 2px solid #4a3b60; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 32px; transition: all 0.2s ease; box-shadow: inset 0 -4px 0 rgba(0,0,0,0.3); }
            .mine-cell:hover { background: #3c2f52; transform: translateY(-2px); }
            .mine-cell.revealed { background: #1a0a20; border-color: #2f2540; cursor: default; box-shadow: none; transform: none; }
            .mine-cell.gem { animation: gemPop 0.4s cubic-bezier(0.1, 0.8, 0.3, 1); }
            .mine-cell.bomb { animation: bombExplode 0.5s ease; background: rgba(244,67,54,0.3); border-color: #F44336; }
            @keyframes gemPop { 0% { transform: scale(0); opacity: 0; } 50% { transform: scale(1.3); } 100% { transform: scale(1); opacity: 1; } }
            @keyframes bombExplode { 0% { transform: scale(1); } 50% { transform: scale(1.4); background: #F44336; } 100% { transform: scale(1); background: rgba(244,67,54,0.3); } }
        </style>
        `;
    },

    afterRender() {
        this.isPlaying = false;
        this.drawEmptyGrid();
    },

    drawEmptyGrid() {
        const grid = document.getElementById('minesGrid');
        grid.innerHTML = '';
        for (let i = 0; i < 25; i++) {
            const cell = document.createElement('div');
            cell.className = 'mine-cell';
            cell.dataset.index = i;
            // Removed direct onclick, game handles it via event delegation or listeners.
            cell.onclick = () => this.clickCell(i);
            grid.appendChild(cell);
        }
    },

    startGame() {
        if (this.isPlaying) return;
        this.betAmount = parseInt(document.getElementById('minesBet').value);
        if (isNaN(this.betAmount) || this.betAmount < 5) { showToast('Min bahis 5 ARC!', 'error'); return; }
        if (Auth.getBalance() < this.betAmount) { showToast('Yetersiz bakiye!', 'error'); return; }

        this.numMines = parseInt(document.getElementById('minesCount').value);
        Auth.updateBalance(-this.betAmount);
        document.getElementById('minesBalance').textContent = Auth.getBalance().toLocaleString('tr-TR');
        updateBalanceDisplay();

        this.currentMulti = 1.0;
        this.revealedCount = 0;
        this.isPlaying = true;
        this.generateMines();

        document.getElementById('minesPlayBtn').style.display = 'none';
        document.getElementById('minesCashoutBtn').style.display = 'block';
        document.getElementById('minesBet').disabled = true;
        document.getElementById('minesCount').disabled = true;
        document.getElementById('minesMultiValue').textContent = '1.00x';
        document.getElementById('minesPotentialWin').textContent = this.betAmount;

        const resEl = document.getElementById('minesResult');
        resEl.className = 'jackpot-result hide';

        this.drawEmptyGrid();
        showToast('Oyun başladı! Mayınlara dikkat.', 'success');
    },

    generateMines() {
        this.minesPositions = [];
        while (this.minesPositions.length < this.numMines) {
            const r = Math.floor(Math.random() * 25);
            if (!this.minesPositions.includes(r)) {
                this.minesPositions.push(r);
            }
        }
    },

    calculateMultiplier(revealed, totalMines) {
        // Based on hypergeometric distribution probability simplified
        let prob = 1.0;
        for (let i = 0; i < revealed; i++) {
            prob *= (25 - totalMines - i) / (25 - i);
        }
        // House edge around 4%
        const multiplier = (1 / prob) * 0.96;
        return multiplier < 1.01 ? 1.01 : multiplier;
    },

    clickCell(index) {
        if (!this.isPlaying) return;
        const cell = document.querySelector(`.mine-cell[data-index="${index}"]`);
        if (cell.classList.contains('revealed')) return;

        cell.classList.add('revealed');

        if (this.minesPositions.includes(index)) {
            // Hit a mine!
            this.playBombSound();
            cell.classList.add('bomb');
            cell.textContent = '💣';
            this.loseGame();
        } else {
            // Safe!
            this.playGemSound();
            cell.classList.add('gem');
            cell.textContent = '💎';
            this.revealedCount++;

            this.currentMulti = this.calculateMultiplier(this.revealedCount, this.numMines);
            document.getElementById('minesMultiValue').textContent = this.currentMulti.toFixed(2) + 'x';

            const winAmount = Math.floor(this.betAmount * this.currentMulti);
            document.getElementById('minesPotentialWin').textContent = winAmount.toLocaleString('tr-TR');

            // Check if user revealed all safe spots (Jackpot scenario)
            if (this.revealedCount === 25 - this.numMines) {
                this.cashout();
            }
        }
    },

    playGemSound() {
        if (!Jackpot.audioContext) Jackpot.initAudio();
        if (!Jackpot.audioContext) return;
        const osc = Jackpot.audioContext.createOscillator();
        const gain = Jackpot.audioContext.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800 + (this.revealedCount * 100), Jackpot.audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200 + (this.revealedCount * 100), Jackpot.audioContext.currentTime + 0.1);
        gain.gain.setValueAtTime(0.3, Jackpot.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, Jackpot.audioContext.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(Jackpot.audioContext.destination);
        osc.start();
        osc.stop(Jackpot.audioContext.currentTime + 0.1);
    },

    playBombSound() {
        if (!Jackpot.audioContext) Jackpot.initAudio();
        if (!Jackpot.audioContext) return;
        const osc = Jackpot.audioContext.createOscillator();
        const gain = Jackpot.audioContext.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(100, Jackpot.audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, Jackpot.audioContext.currentTime + 0.3);
        gain.gain.setValueAtTime(0.8, Jackpot.audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, Jackpot.audioContext.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(Jackpot.audioContext.destination);
        osc.start();
        osc.stop(Jackpot.audioContext.currentTime + 0.3);
    },

    revealAll() {
        for (let i = 0; i < 25; i++) {
            const c = document.querySelector(`.mine-cell[data-index="${i}"]`);
            if (!c.classList.contains('revealed')) {
                c.classList.add('revealed');
                c.style.opacity = '0.5';
                if (this.minesPositions.includes(i)) c.textContent = '💣';
                else c.textContent = '💎';
            }
        }
    },

    cashout() {
        if (!this.isPlaying) return;
        this.isPlaying = false;
        const winAmount = Math.floor(this.betAmount * this.currentMulti);

        Auth.updateBalance(winAmount);
        Auth.addStats(winAmount, 0);
        document.getElementById('minesBalance').textContent = Auth.getBalance().toLocaleString('tr-TR');
        updateBalanceDisplay();

        const resEl = document.getElementById('minesResult');
        resEl.className = 'jackpot-result win';
        resEl.textContent = `💸 BAŞARILI CASH OUT: +${winAmount.toLocaleString('tr-TR')} ARC`;

        showToast(`Güvendesin! ${winAmount} ARC hesabına eklendi.`, 'success');
        this.revealAll();
        this.resetUI();
    },

    loseGame() {
        this.isPlaying = false;
        Auth.addStats(0, this.betAmount);

        const resEl = document.getElementById('minesResult');
        resEl.className = 'jackpot-result lose';
        resEl.textContent = `💀 MAYINA BASTIN! ${this.betAmount} ARC Kaybedildi.`;

        this.revealAll();
        this.resetUI();
    },

    resetUI() {
        document.getElementById('minesPlayBtn').style.display = 'block';
        document.getElementById('minesCashoutBtn').style.display = 'none';
        document.getElementById('minesBet').disabled = false;
        document.getElementById('minesCount').disabled = false;
    }
};
