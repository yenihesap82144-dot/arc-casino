// =========================================
// ARC CASINO — Sweet Bonanza Slot
// =========================================

const SweetBonanza = {
    symbols: ['🍬', '🍭', '🍇', '🍎', '🍊', '🍌', '💎', '💰'],
    rows: 5,
    cols: 6,
    grid: [],
    spinning: false,

    getPayouts() {
        return {
            '💰': { 8: 50, 10: 100, 12: 250 },
            '💎': { 8: 25, 10: 50, 12: 100 },
            '🍬': { 8: 8, 10: 15, 12: 30 },
            '🍭': { 8: 6, 10: 12, 12: 25 },
            '🍇': { 8: 4, 10: 8, 12: 15 },
            '🍎': { 8: 3, 10: 6, 12: 12 },
            '🍊': { 8: 2, 10: 4, 12: 8 },
            '🍌': { 8: 1.5, 10: 3, 12: 6 }
        };
    },

    render() {
        return `
        <div class="game-container">
            <div class="game-header">
                <span class="game-back" onclick="navigateTo('lobby')">← Lobiye Dön</span>
                <span class="game-title">🍬 Sweet Bonanza</span>
                <span></span>
            </div>
            <div class="game-panel">
                <div class="slot-machine">
                    <div class="slot-info">
                        <div class="slot-info-item">
                            <span class="slot-info-label">SON KAZANÇ</span>
                            <span class="slot-info-value" id="sbLastWin">0</span>
                        </div>
                        <div class="slot-info-item">
                            <span class="slot-info-label">BAKİYE</span>
                            <span class="slot-info-value" id="sbBalance">${Auth.getBalance().toLocaleString('tr-TR')}</span>
                        </div>
                    </div>
                    <div class="slot-grid" id="sbGrid" style="grid-template-columns:repeat(6,1fr)">
                        ${this.renderGrid()}
                    </div>
                    <div class="game-controls">
                        <div class="bet-input-group">
                            <label>BAHİS</label>
                            <button class="bet-btn" onclick="SweetBonanza.changeBet(-10)">-</button>
                            <input type="number" class="bet-input" id="sbBet" value="50" min="10" max="10000">
                            <button class="bet-btn" onclick="SweetBonanza.changeBet(10)">+</button>
                        </div>
                        <button class="btn btn-primary btn-lg" id="sbSpinBtn" onclick="SweetBonanza.spin()">🎰 DÖNDÜR</button>
                    </div>
                    <div class="win-display" id="sbWinDisplay"></div>
                </div>
            </div>
        </div>`;
    },

    renderGrid() {
        if (this.grid.length === 0) this.fillGrid();
        let html = '';
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                html += `<div class="slot-cell" id="sb-${r}-${c}">${this.grid[r][c]}</div>`;
            }
        }
        return html;
    },

    fillGrid() {
        this.grid = [];
        for (let r = 0; r < this.rows; r++) {
            this.grid[r] = [];
            for (let c = 0; c < this.cols; c++) {
                this.grid[r][c] = this.symbols[Math.floor(Math.random() * this.symbols.length)];
            }
        }
    },

    changeBet(delta) {
        const input = document.getElementById('sbBet');
        let val = parseInt(input.value) + delta;
        val = Math.max(10, Math.min(10000, val));
        input.value = val;
    },

    async spin() {
        if (this.spinning) return;
        const bet = parseInt(document.getElementById('sbBet').value);
        if (bet <= 0) { showToast('Geçerli bahis girin!', 'error'); return; }
        if (Auth.getBalance() < bet) { showToast('Yetersiz bakiye!', 'error'); return; }

        this.spinning = true;
        Auth.updateBalance(-bet);
        document.getElementById('sbSpinBtn').disabled = true;
        document.getElementById('sbWinDisplay').className = 'win-display';

        // Spin animation
        const cells = document.querySelectorAll('#sbGrid .slot-cell');
        cells.forEach(c => { c.classList.add('spinning'); c.classList.remove('winning'); });

        // Randomize during spin
        for (let i = 0; i < 8; i++) {
            await this.delay(80);
            this.fillGrid();
            cells.forEach((c, idx) => {
                const r = Math.floor(idx / this.cols);
                const col = idx % this.cols;
                c.textContent = this.grid[r][col];
            });
        }

        cells.forEach(c => c.classList.remove('spinning'));

        // Check wins
        const result = this.checkWins(bet);
        if (result.totalWin > 0) {
            Auth.updateBalance(result.totalWin);
            Auth.addStats(result.totalWin, 0);
            result.winCells.forEach(key => {
                const el = document.getElementById('sb-' + key);
                if (el) el.classList.add('winning');
            });
            const winEl = document.getElementById('sbWinDisplay');
            winEl.className = 'win-display show win';
            winEl.textContent = `🎉 +${result.totalWin.toLocaleString('tr-TR')} ARC!`;
            document.getElementById('sbLastWin').textContent = result.totalWin.toLocaleString('tr-TR');
        } else {
            Auth.addStats(0, bet);
            const winEl = document.getElementById('sbWinDisplay');
            winEl.className = 'win-display show lose';
            winEl.textContent = '😔 Kazanç yok...';
        }

        document.getElementById('sbBalance').textContent = Auth.getBalance().toLocaleString('tr-TR');
        document.getElementById('sbSpinBtn').disabled = false;
        this.spinning = false;
    },

    checkWins(bet) {
        let totalWin = 0;
        const winCells = new Set();
        const payouts = this.getPayouts();
        const counts = {};

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const sym = this.grid[r][c];
                if (!counts[sym]) counts[sym] = [];
                counts[sym].push(`${r}-${c}`);
            }
        }

        for (const sym in counts) {
            if (payouts[sym]) {
                const ct = counts[sym].length;
                let multi = 0;
                if (ct >= 12) multi = payouts[sym][12];
                else if (ct >= 10) multi = payouts[sym][10];
                else if (ct >= 8) multi = payouts[sym][8];
                if (multi > 0) {
                    totalWin += Math.floor(bet * multi);
                    counts[sym].forEach(k => winCells.add(k));
                }
            }
        }

        return { totalWin, winCells };
    },

    delay(ms) { return new Promise(r => setTimeout(r, ms)); }
};
