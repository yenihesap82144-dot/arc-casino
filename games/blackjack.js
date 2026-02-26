// =========================================
// ARC CASINO — Blackjack
// =========================================

const Blackjack = {
    deck: [],
    playerHand: [],
    dealerHand: [],
    gameActive: false,
    bet: 0,
    suits: ['♠', '♥', '♦', '♣'],
    ranks: ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'],

    render() {
        return `
        <div class="game-container">
            <div class="game-header">
                <span class="game-back" onclick="navigateTo('lobby')">← Lobiye Dön</span>
                <span class="game-title">🃏 Blackjack</span>
                <span></span>
            </div>
            <div class="game-panel">
                <div class="bj-table">
                    <div class="bj-hand">
                        <span class="bj-hand-label">KRUPIYE</span>
                        <span class="bj-hand-value" id="bjDealerValue">-</span>
                        <div class="bj-cards" id="bjDealerCards"></div>
                    </div>
                    <div class="bj-divider"></div>
                    <div class="bj-hand">
                        <span class="bj-hand-label">SENİN ELİN</span>
                        <span class="bj-hand-value" id="bjPlayerValue">-</span>
                        <div class="bj-cards" id="bjPlayerCards"></div>
                    </div>
                    <div id="bjActions">
                        <div class="game-controls" id="bjBetControls">
                            <div class="bet-input-group">
                                <label>BAHİS</label>
                                <button class="bet-btn" onclick="Blackjack.changeBet(-10)">-</button>
                                <input type="number" class="bet-input" id="bjBet" value="50" min="10" max="10000">
                                <button class="bet-btn" onclick="Blackjack.changeBet(10)">+</button>
                            </div>
                            <button class="btn btn-primary btn-lg" onclick="Blackjack.deal()">🃏 DAĞIT</button>
                        </div>
                        <div class="bj-actions hidden" id="bjGameActions">
                            <button class="btn btn-primary" onclick="Blackjack.hit()">HIT</button>
                            <button class="btn btn-orange" onclick="Blackjack.stand()">STAND</button>
                            <button class="btn btn-secondary" onclick="Blackjack.doubleDown()" id="bjDoubleBtn">DOUBLE</button>
                        </div>
                    </div>
                    <div class="win-display" id="bjWinDisplay"></div>
                </div>
            </div>
        </div>`;
    },

    changeBet(delta) {
        const input = document.getElementById('bjBet');
        input.value = Math.max(10, Math.min(10000, parseInt(input.value) + delta));
    },

    createDeck() {
        this.deck = [];
        for (const suit of this.suits) {
            for (const rank of this.ranks) {
                this.deck.push({ rank, suit });
            }
        }
        // Shuffle
        for (let i = this.deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
        }
    },

    drawCard() { return this.deck.pop(); },

    cardValue(hand) {
        let total = 0, aces = 0;
        for (const card of hand) {
            if (card.rank === 'A') { total += 11; aces++; }
            else if (['K', 'Q', 'J'].includes(card.rank)) total += 10;
            else total += parseInt(card.rank);
        }
        while (total > 21 && aces > 0) { total -= 10; aces--; }
        return total;
    },

    renderCard(card, faceDown) {
        if (faceDown) return '<div class="playing-card face-down"></div>';
        const isRed = ['♥', '♦'].includes(card.suit);
        return `<div class="playing-card ${isRed ? 'red' : 'black'}">
            <span class="card-rank">${card.rank}</span>
            <span class="card-suit">${card.suit}</span>
        </div>`;
    },

    updateDisplay(revealDealer) {
        const pc = document.getElementById('bjPlayerCards');
        const dc = document.getElementById('bjDealerCards');
        pc.innerHTML = this.playerHand.map(c => this.renderCard(c)).join('');
        dc.innerHTML = this.dealerHand.map((c, i) => this.renderCard(c, !revealDealer && i === 1)).join('');
        document.getElementById('bjPlayerValue').textContent = this.cardValue(this.playerHand);
        if (revealDealer) {
            document.getElementById('bjDealerValue').textContent = this.cardValue(this.dealerHand);
        } else {
            const firstCard = this.dealerHand[0];
            let v = firstCard.rank === 'A' ? 11 : (['K', 'Q', 'J'].includes(firstCard.rank) ? 10 : parseInt(firstCard.rank));
            document.getElementById('bjDealerValue').textContent = v + ' + ?';
        }
    },

    deal() {
        this.bet = parseInt(document.getElementById('bjBet').value);
        if (this.bet <= 0) { showToast('Geçerli bahis girin!', 'error'); return; }
        if (Auth.getBalance() < this.bet) { showToast('Yetersiz bakiye!', 'error'); return; }

        Auth.updateBalance(-this.bet);
        this.gameActive = true;
        this.createDeck();
        this.playerHand = [this.drawCard(), this.drawCard()];
        this.dealerHand = [this.drawCard(), this.drawCard()];

        document.getElementById('bjBetControls').classList.add('hidden');
        document.getElementById('bjGameActions').classList.remove('hidden');
        document.getElementById('bjDoubleBtn').disabled = Auth.getBalance() < this.bet;
        document.getElementById('bjWinDisplay').className = 'win-display';

        this.updateDisplay(false);

        // Check natural blackjack
        if (this.cardValue(this.playerHand) === 21) {
            this.stand();
        }
    },

    hit() {
        if (!this.gameActive) return;
        this.playerHand.push(this.drawCard());
        this.updateDisplay(false);
        document.getElementById('bjDoubleBtn').disabled = true;
        if (this.cardValue(this.playerHand) > 21) {
            this.endGame('bust');
        }
    },

    stand() {
        if (!this.gameActive) return;
        this.updateDisplay(true);
        this.dealerPlay();
    },

    doubleDown() {
        if (!this.gameActive || Auth.getBalance() < this.bet) return;
        Auth.updateBalance(-this.bet);
        this.bet *= 2;
        this.playerHand.push(this.drawCard());
        this.updateDisplay(false);
        if (this.cardValue(this.playerHand) > 21) {
            this.endGame('bust');
        } else {
            this.stand();
        }
    },

    async dealerPlay() {
        this.gameActive = false;
        const pv = this.cardValue(this.playerHand);
        if (pv > 21) { this.endGame('bust'); return; }

        while (this.cardValue(this.dealerHand) < 17) {
            await new Promise(r => setTimeout(r, 500));
            this.dealerHand.push(this.drawCard());
            this.updateDisplay(true);
        }

        const dv = this.cardValue(this.dealerHand);
        if (dv > 21) this.endGame('dealer_bust');
        else if (pv > dv) this.endGame('win');
        else if (pv < dv) this.endGame('lose');
        else this.endGame('push');
    },

    endGame(result) {
        this.gameActive = false;
        this.updateDisplay(true);
        const winEl = document.getElementById('bjWinDisplay');
        let winAmount = 0;

        switch (result) {
            case 'bust':
                winEl.className = 'win-display show lose';
                winEl.textContent = `💥 BUST! -${this.bet.toLocaleString('tr-TR')} ARC`;
                Auth.addStats(0, this.bet);
                break;
            case 'dealer_bust':
                winAmount = this.bet * 2;
                Auth.updateBalance(winAmount);
                winEl.className = 'win-display show win';
                winEl.textContent = `🎉 Krupiye Battı! +${winAmount.toLocaleString('tr-TR')} ARC`;
                Auth.addStats(winAmount, 0);
                break;
            case 'win':
                const isBlackjack = this.playerHand.length === 2 && this.cardValue(this.playerHand) === 21;
                winAmount = isBlackjack ? Math.floor(this.bet * 2.5) : this.bet * 2;
                Auth.updateBalance(winAmount);
                winEl.className = 'win-display show win';
                winEl.textContent = isBlackjack
                    ? `🔥 BLACKJACK! +${winAmount.toLocaleString('tr-TR')} ARC`
                    : `🎉 Kazandın! +${winAmount.toLocaleString('tr-TR')} ARC`;
                Auth.addStats(winAmount, 0);
                break;
            case 'lose':
                winEl.className = 'win-display show lose';
                winEl.textContent = `😔 Kaybettin! -${this.bet.toLocaleString('tr-TR')} ARC`;
                Auth.addStats(0, this.bet);
                break;
            case 'push':
                Auth.updateBalance(this.bet);
                winEl.className = 'win-display show';
                winEl.style.background = 'var(--accent-cyan-dim)';
                winEl.style.color = 'var(--accent-cyan)';
                winEl.style.border = '1px solid var(--accent-cyan)';
                winEl.textContent = '🤝 Berabere! Bahis iade edildi.';
                break;
        }

        document.getElementById('bjBetControls').classList.remove('hidden');
        document.getElementById('bjGameActions').classList.add('hidden');
        updateBalanceDisplay();
    }
};
