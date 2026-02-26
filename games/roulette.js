// =========================================
// ARC CASINO — Roulette
// =========================================

const Roulette = {
    numbers: [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26],
    redNumbers: [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36],
    selectedBet: null,
    spinning: false,
    currentRotation: 0,

    render() {
        return `
        <div class="game-container">
            <div class="game-header">
                <span class="game-back" onclick="navigateTo('lobby')">← Lobiye Dön</span>
                <span class="game-title">🎡 Rulet</span>
                <span></span>
            </div>
            <div class="game-panel">
                <div class="roulette-container">
                    <div class="roulette-wheel-container">
                        <div class="roulette-pointer">🔻</div>
                        <div class="roulette-wheel" id="rlWheel"></div>
                        <div class="roulette-center" id="rlResult">-</div>
                    </div>

                    <div class="roulette-bets">
                        <button class="roulette-bet-btn red-btn" onclick="Roulette.selectBet('red')" id="rlBetRed">🔴 Kırmızı (2x)</button>
                        <button class="roulette-bet-btn black-btn" onclick="Roulette.selectBet('black')" id="rlBetBlack">⚫ Siyah (2x)</button>
                        <button class="roulette-bet-btn green-btn" onclick="Roulette.selectBet('green')" id="rlBetGreen">🟢 Yeşil (36x)</button>
                        <button class="roulette-bet-btn" onclick="Roulette.selectBet('odd')" id="rlBetOdd">Tek (2x)</button>
                        <button class="roulette-bet-btn" onclick="Roulette.selectBet('even')" id="rlBetEven">Çift (2x)</button>
                        <button class="roulette-bet-btn" onclick="Roulette.selectBet('1-18')" id="rlBet1-18">1-18 (2x)</button>
                        <button class="roulette-bet-btn" onclick="Roulette.selectBet('19-36')" id="rlBet19-36">19-36 (2x)</button>
                        <button class="roulette-bet-btn" onclick="Roulette.selectBet('1-12')" id="rlBet1-12">1.Düzine (3x)</button>
                        <button class="roulette-bet-btn" onclick="Roulette.selectBet('13-24')" id="rlBet13-24">2.Düzine (3x)</button>
                        <button class="roulette-bet-btn" onclick="Roulette.selectBet('25-36')" id="rlBet25-36">3.Düzine (3x)</button>
                    </div>

                    <div class="game-controls">
                        <div class="bet-input-group">
                            <label>BAHİS</label>
                            <button class="bet-btn" onclick="Roulette.changeBet(-10)">-</button>
                            <input type="number" class="bet-input" id="rlBet" value="50" min="10" max="10000">
                            <button class="bet-btn" onclick="Roulette.changeBet(10)">+</button>
                        </div>
                        <button class="btn btn-primary btn-lg" id="rlSpinBtn" onclick="Roulette.spin()">🎡 ÇEVİR</button>
                    </div>
                    <div class="win-display" id="rlWinDisplay"></div>
                </div>
            </div>
        </div>`;
    },

    changeBet(delta) {
        const input = document.getElementById('rlBet');
        input.value = Math.max(10, Math.min(10000, parseInt(input.value) + delta));
    },

    selectBet(type) {
        document.querySelectorAll('.roulette-bet-btn').forEach(b => b.classList.remove('selected'));
        const btn = document.getElementById('rlBet' + type.charAt(0).toUpperCase() + type.slice(1));
        if (btn) btn.classList.add('selected');
        else {
            const btn2 = document.getElementById('rlBet' + type);
            if (btn2) btn2.classList.add('selected');
        }
        this.selectedBet = type;
    },

    async spin() {
        if (this.spinning) return;
        if (!this.selectedBet) { showToast('Önce bahis türü seçin!', 'error'); return; }
        const bet = parseInt(document.getElementById('rlBet').value);
        if (bet <= 0) { showToast('Geçerli bahis girin!', 'error'); return; }
        if (Auth.getBalance() < bet) { showToast('Yetersiz bakiye!', 'error'); return; }

        this.spinning = true;
        Auth.updateBalance(-bet);
        document.getElementById('rlSpinBtn').disabled = true;
        document.getElementById('rlWinDisplay').className = 'win-display';

        // Pick random number
        const resultIdx = Math.floor(Math.random() * this.numbers.length);
        const resultNum = this.numbers[resultIdx];
        const sliceDeg = 360 / this.numbers.length;
        const targetAngle = 360 - (resultIdx * sliceDeg + sliceDeg / 2);
        const spins = 5 + Math.floor(Math.random() * 3);
        const finalRotation = this.currentRotation + spins * 360 + targetAngle - (this.currentRotation % 360);

        const wheel = document.getElementById('rlWheel');
        wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
        wheel.style.transform = `rotate(${finalRotation}deg)`;
        this.currentRotation = finalRotation;

        await new Promise(r => setTimeout(r, 4200));

        const isRed = this.redNumbers.includes(resultNum);
        const color = resultNum === 0 ? 'green' : (isRed ? 'red' : 'black');
        const center = document.getElementById('rlResult');
        center.textContent = resultNum;
        center.style.color = color === 'red' ? '#e74c3c' : (color === 'green' ? '#00b894' : '#ecf0f1');

        // Check win
        let won = false;
        let multi = 0;

        switch (this.selectedBet) {
            case 'red': won = isRed && resultNum !== 0; multi = 2; break;
            case 'black': won = !isRed && resultNum !== 0; multi = 2; break;
            case 'green': won = resultNum === 0; multi = 36; break;
            case 'odd': won = resultNum % 2 === 1; multi = 2; break;
            case 'even': won = resultNum !== 0 && resultNum % 2 === 0; multi = 2; break;
            case '1-18': won = resultNum >= 1 && resultNum <= 18; multi = 2; break;
            case '19-36': won = resultNum >= 19 && resultNum <= 36; multi = 2; break;
            case '1-12': won = resultNum >= 1 && resultNum <= 12; multi = 3; break;
            case '13-24': won = resultNum >= 13 && resultNum <= 24; multi = 3; break;
            case '25-36': won = resultNum >= 25 && resultNum <= 36; multi = 3; break;
        }

        const winEl = document.getElementById('rlWinDisplay');
        if (won) {
            const winAmount = bet * multi;
            Auth.updateBalance(winAmount);
            Auth.addStats(winAmount, 0);
            winEl.className = 'win-display show win';
            winEl.textContent = `🎉 ${resultNum} ${color === 'red' ? '🔴' : (color === 'green' ? '🟢' : '⚫')} — +${winAmount.toLocaleString('tr-TR')} ARC!`;
        } else {
            Auth.addStats(0, bet);
            winEl.className = 'win-display show lose';
            winEl.textContent = `😔 ${resultNum} ${color === 'red' ? '🔴' : (color === 'green' ? '🟢' : '⚫')} — Kaybettin!`;
        }

        updateBalanceDisplay();
        document.getElementById('rlSpinBtn').disabled = false;
        this.spinning = false;
    }
};
