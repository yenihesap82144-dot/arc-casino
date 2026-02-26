// =========================================
// ARC CASINO — Case Opening
// =========================================

const CaseOpening = {
    items: [
        { name: 'Paslı Bıçak', emoji: '🔪', value: 10, rarity: 'common', chance: 30 },
        { name: 'Eski Kalkan', emoji: '🛡️', value: 25, rarity: 'common', chance: 25 },
        { name: 'Enerji Hücresi', emoji: '🔋', value: 50, rarity: 'uncommon', chance: 18 },
        { name: 'Plazma Tüfek', emoji: '🔫', value: 100, rarity: 'uncommon', chance: 12 },
        { name: 'Nano Zırh', emoji: '🦾', value: 250, rarity: 'rare', chance: 8 },
        { name: 'Kuantum Çekirdek', emoji: '⚛️', value: 500, rarity: 'rare', chance: 4 },
        { name: 'Arc Reaktör', emoji: '⚡', value: 1000, rarity: 'epic', chance: 2 },
        { name: 'Efsanevi Silah', emoji: '💎', value: 5000, rarity: 'legendary', chance: 1 }
    ],
    opening: false,
    casePrice: 100,

    render() {
        return `
        <div class="game-container">
            <div class="game-header">
                <span class="game-back" onclick="navigateTo('lobby')">← Lobiye Dön</span>
                <span class="game-title">📦 Case Opening</span>
                <span></span>
            </div>
            <div class="game-panel">
                <div class="case-container">
                    <div class="case-box" id="caseBox" onclick="CaseOpening.open()">📦</div>
                    <p style="color:var(--text-secondary);font-size:14px">Kutu Fiyatı: <span style="color:var(--accent-gold);font-family:var(--font-mono);font-weight:700">${this.casePrice} ARC</span></p>

                    <div class="case-roller" id="caseRoller">
                        <div class="case-roller-indicator"></div>
                        <div class="case-roller-strip" id="caseStrip"></div>
                    </div>

                    <div class="case-won-item" id="caseWonItem">
                        <span class="won-emoji" id="wonEmoji"></span>
                        <span class="won-name" id="wonName"></span>
                        <span class="won-value" id="wonValue"></span>
                    </div>

                    <div class="case-items-list">
                        <h3>OLASI İTEMLER</h3>
                        <div class="case-items-grid">
                            ${this.items.map(item => `
                                <div class="case-item-preview" style="border-color:${this.rarityColor(item.rarity)}">
                                    <span class="preview-emoji">${item.emoji}</span>
                                    <span>${item.name}</span>
                                    <span style="color:var(--accent-gold)">${item.value} ARC</span>
                                    <span class="preview-chance">${item.chance}%</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    },

    rarityColor(rarity) {
        const colors = { common: '#94a3b8', uncommon: '#22c55e', rare: '#3b82f6', epic: '#a855f7', legendary: '#fbbf24' };
        return colors[rarity] || '#94a3b8';
    },

    getRandomItem() {
        const rand = Math.random() * 100;
        let cumulative = 0;
        for (const item of this.items) {
            cumulative += item.chance;
            if (rand <= cumulative) return item;
        }
        return this.items[0];
    },

    async open() {
        if (this.opening) return;
        if (Auth.getBalance() < this.casePrice) { showToast('Yetersiz bakiye! Kutu açmak için ' + this.casePrice + ' ARC gerekli.', 'error'); return; }

        this.opening = true;
        Auth.updateBalance(-this.casePrice);

        // Hide won item, show roller
        document.getElementById('caseWonItem').className = 'case-won-item';
        const box = document.getElementById('caseBox');
        box.classList.add('opening');

        // Determine winner
        const winner = this.getRandomItem();

        // Build roller strip
        const roller = document.getElementById('caseRoller');
        const strip = document.getElementById('caseStrip');
        const totalItems = 50;
        const winIndex = 35 + Math.floor(Math.random() * 5);
        let stripHTML = '';

        for (let i = 0; i < totalItems; i++) {
            const item = i === winIndex ? winner : this.getRandomItem();
            stripHTML += `<div class="case-roller-item rarity-${item.rarity}">
                <span class="item-emoji">${item.emoji}</span>
                <span class="item-name">${item.name}</span>
            </div>`;
        }
        strip.innerHTML = stripHTML;

        // Show roller
        await new Promise(r => setTimeout(r, 500));
        box.classList.remove('opening');
        roller.classList.add('active');

        // Calculate scroll position
        const itemWidth = 110;
        const rollerWidth = roller.offsetWidth;
        const targetX = -(winIndex * itemWidth - rollerWidth / 2 + itemWidth / 2);
        strip.style.transition = 'none';
        strip.style.transform = 'translateX(0)';

        await new Promise(r => setTimeout(r, 50));
        strip.style.transition = 'transform 5s cubic-bezier(0.15, 0.85, 0.25, 1)';
        strip.style.transform = `translateX(${targetX}px)`;

        await new Promise(r => setTimeout(r, 5500));

        // Show won item
        roller.classList.remove('active');
        const wonEl = document.getElementById('caseWonItem');
        wonEl.className = `case-won-item show rarity-${winner.rarity}`;
        document.getElementById('wonEmoji').textContent = winner.emoji;
        document.getElementById('wonName').textContent = winner.name;
        document.getElementById('wonValue').textContent = `+${winner.value} ARC`;

        Auth.updateBalance(winner.value);
        if (winner.value >= this.casePrice) {
            Auth.addStats(winner.value, 0);
            showToast(`🎉 ${winner.name} kazandın! +${winner.value} ARC`, 'success');
        } else {
            Auth.addStats(0, this.casePrice - winner.value);
        }

        updateBalanceDisplay();
        this.opening = false;
    }
};
