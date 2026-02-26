// =========================================
// ARC CASINO — Coinflip
// =========================================

const Coinflip = {
    choice: null,
    flipping: false,

    render() {
        return `
        <div class="game-container">
            <div class="game-header">
                <span class="game-back" onclick="navigateTo('lobby')">← Lobiye Dön</span>
                <span class="game-title">🪙 Coinflip</span>
                <span></span>
            </div>
            <div class="game-panel">
                <div class="coinflip-container">
                    <div class="coin">
                        <div class="coin-inner" id="cfCoin">
                            <div class="coin-face coin-heads">👑</div>
                            <div class="coin-face coin-tails">🛡️</div>
                        </div>
                    </div>

                    <div class="coin-choice">
                        <button class="coin-choice-btn" id="cfHeads" onclick="Coinflip.choose('heads')">
                            👑 Yazı
                        </button>
                        <button class="coin-choice-btn" id="cfTails" onclick="Coinflip.choose('tails')">
                            🛡️ Tura
                        </button>
                    </div>

                    <div class="game-controls">
                        <div class="bet-input-group">
                            <label>BAHİS</label>
                            <button class="bet-btn" onclick="Coinflip.changeBet(-10)">-</button>
                            <input type="number" class="bet-input" id="cfBet" value="50" min="10" max="10000">
                            <button class="bet-btn" onclick="Coinflip.changeBet(10)">+</button>
                        </div>
                        <button class="btn btn-primary btn-lg" id="cfFlipBtn" onclick="Coinflip.flip()">🪙 FIRLANDIR</button>
                    </div>
                    <div class="win-display" id="cfWinDisplay"></div>
                </div>
            </div>
        </div>`;
    },

    changeBet(delta) {
        const input = document.getElementById('cfBet');
        input.value = Math.max(10, Math.min(10000, parseInt(input.value) + delta));
    },

    choose(side) {
        this.choice = side;
        document.getElementById('cfHeads').classList.toggle('selected', side === 'heads');
        document.getElementById('cfTails').classList.toggle('selected', side === 'tails');
    },

    async flip() {
        if (this.flipping) return;
        if (!this.choice) { showToast('Önce yazı veya tura seçin!', 'error'); return; }
        const bet = parseInt(document.getElementById('cfBet').value);
        if (bet <= 0) { showToast('Geçerli bahis girin!', 'error'); return; }
        if (Auth.getBalance() < bet) { showToast('Yetersiz bakiye!', 'error'); return; }

        this.flipping = true;
        Auth.updateBalance(-bet);
        document.getElementById('cfFlipBtn').disabled = true;
        document.getElementById('cfWinDisplay').className = 'win-display';

        const result = Math.random() < 0.5 ? 'heads' : 'tails';
        const coin = document.getElementById('cfCoin');

        // Animate
        coin.classList.remove('heads', 'tails');
        coin.style.transition = 'none';
        coin.style.transform = 'rotateY(0deg)';

        await new Promise(r => setTimeout(r, 50));

        coin.style.transition = 'transform 1.2s cubic-bezier(0.5, 0, 0.2, 1)';
        const spins = 5;
        const finalDeg = spins * 360 + (result === 'tails' ? 180 : 0);
        coin.style.transform = `rotateY(${finalDeg}deg)`;

        await new Promise(r => setTimeout(r, 1400));

        const won = this.choice === result;
        const winEl = document.getElementById('cfWinDisplay');

        if (won) {
            const winAmount = bet * 2;
            Auth.updateBalance(winAmount);
            Auth.addStats(winAmount, 0);
            winEl.className = 'win-display show win';
            winEl.textContent = `🎉 ${result === 'heads' ? '👑 Yazı' : '🛡️ Tura'}! +${winAmount.toLocaleString('tr-TR')} ARC!`;
        } else {
            Auth.addStats(0, bet);
            winEl.className = 'win-display show lose';
            winEl.textContent = `😔 ${result === 'heads' ? '👑 Yazı' : '🛡️ Tura'} geldi! -${bet.toLocaleString('tr-TR')} ARC`;
        }

        updateBalanceDisplay();
        document.getElementById('cfFlipBtn').disabled = false;
        this.flipping = false;
    }
};
