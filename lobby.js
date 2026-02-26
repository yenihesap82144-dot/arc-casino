// =========================================
// ARC CASINO — Lobby Page
// =========================================

function renderLobby() {
    return `
    <div class="lobby-container">
        <div class="lobby-hero">
            <div class="lobby-hero-content">
                <h1>⚡ ARC CASINO</h1>
                <p>Sanal dünyada şansını dene. Slot, masa oyunları ve daha fazlası seni bekliyor.</p>
            </div>
        </div>

        <div class="section-title">🎰 Slot Oyunları</div>
        <div class="games-grid">
            <div class="game-card" data-game="sweet-bonanza" onclick="navigateTo('sweet-bonanza')">
                <div class="game-card-image">🍬</div>
                <div class="game-card-info">
                    <div class="game-card-title">Sweet Bonanza</div>
                    <div class="game-card-desc">Tatlı sembollerle büyük kazançlar! Cascade mekaniği.</div>
                    <span class="game-card-tag tag-slot">SLOT</span>
                </div>
            </div>
            <div class="game-card" data-game="olympus" onclick="navigateTo('olympus')">
                <div class="game-card-image">⚡</div>
                <div class="game-card-info">
                    <div class="game-card-title">Gates of Olympus</div>
                    <div class="game-card-desc">Zeus'un kapılarını aç, çarpanları topla!</div>
                    <span class="game-card-tag tag-slot">SLOT</span>
                </div>
            </div>
        </div>

        <div class="section-title">🃏 Masa Oyunları</div>
        <div class="games-grid">
            <div class="game-card" data-game="blackjack" onclick="navigateTo('blackjack')">
                <div class="game-card-image">🃏</div>
                <div class="game-card-info">
                    <div class="game-card-title">Blackjack</div>
                    <div class="game-card-desc">Klasik 21! Hit, Stand veya Double Down.</div>
                    <span class="game-card-tag tag-table">MASA</span>
                </div>
            </div>
            <div class="game-card" data-game="roulette" onclick="navigateTo('roulette')">
                <div class="game-card-image">🎡</div>
                <div class="game-card-info">
                    <div class="game-card-title">Rulet</div>
                    <div class="game-card-desc">Çarkı çevir, şansını dene! Renk, sayı, düzine.</div>
                    <span class="game-card-tag tag-table">MASA</span>
                </div>
            </div>
        </div>

        <div class="section-title">🎲 Diğer Oyunlar & ARC Originals</div>
        <div class="games-grid">
            <div class="game-card" data-game="coinflip" onclick="navigateTo('coinflip')">
                <div class="game-card-image">🪙</div>
                <div class="game-card-info">
                    <div class="game-card-title">Coinflip PvP</div>
                    <div class="game-card-desc">PvP & PvBot. Yazı mı tura mı? Paranı ikiye katla!</div>
                    <span class="game-card-tag tag-instant">ANLIK</span>
                </div>
            </div>
            <div class="game-card" data-game="case-opening" onclick="navigateTo('case-opening')">
                <div class="game-card-image">📦</div>
                <div class="game-card-info">
                    <div class="game-card-title">ARC Weapons Case</div>
                    <div class="game-card-desc">Loot sandıklarını aç, ARC Raiders silahlarını kazan!</div>
                    <span class="game-card-tag tag-case">CASE</span>
                </div>
            </div>
            <div class="game-card" data-game="jackpot" onclick="navigateTo('jackpot')">
                <div class="game-card-image">🎯</div>
                <div class="game-card-info">
                    <div class="game-card-title">Jackpot Wheel</div>
                    <div class="game-card-desc">Çarkı çevir, havuzu topla! PvP vs Bot.</div>
                    <span class="game-card-tag tag-instant">JACKPOT</span>
                </div>
            </div>
            <div class="game-card" data-game="mines" onclick="navigateTo('mines')">
                <div class="game-card-image">💣</div>
                <div class="game-card-info">
                    <div class="game-card-title">Mines</div>
                    <div class="game-card-desc">Mayınlara basmadan kristalleri topla ve çarpanı artır!</div>
                    <span class="game-card-tag tag-instant">MAYIN</span>
                </div>
            </div>
        </div>
    </div>`;
}
