// =========================================
// ARC CASINO — Gates of Olympus (Premium)
// =========================================

const Olympus = {
    rows: 5,
    cols: 6,
    grid: [],
    spinning: false,
    autoSpinsLeft: 0,
    isAutoSpinning: false,

    // Symbols styled exactly like the real game's 3D faceted gems and items
    symbols: [
        {
            id: 'crown', tier: 1, color: '#FFD700',
            html: `<div class="ol-sym ol-sym-crown"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="cG1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF176"/><stop offset="40%" stop-color="#FFD700"/><stop offset="100%" stop-color="#B8860B"/></linearGradient>
  <linearGradient id="cG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE87C"/><stop offset="100%" stop-color="#CC8800"/></linearGradient>
  <filter id="cGlow"><feGaussianBlur stdDeviation="1.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <radialGradient id="rubyG"><stop offset="0%" stop-color="#FF8A80"/><stop offset="100%" stop-color="#B71C1C"/></radialGradient>
  <radialGradient id="emerG"><stop offset="0%" stop-color="#A5D6A7"/><stop offset="100%" stop-color="#1B5E20"/></radialGradient>
</defs>
<!-- crown shadow -->
<ellipse cx="30" cy="54" rx="20" ry="4" fill="rgba(0,0,0,0.4)"/>
<!-- crown base band -->
<rect x="7" y="40" width="46" height="10" rx="3" fill="url(#cG2)" stroke="#8B6914" stroke-width="1"/>
<!-- jewels on band -->
<circle cx="16" cy="45" r="4" fill="url(#rubyG)" stroke="#FF5252" stroke-width="0.5"/>
<circle cx="30" cy="45" r="4" fill="url(#emerG)" stroke="#69F0AE" stroke-width="0.5"/>
<circle cx="44" cy="45" r="4" fill="url(#rubyG)" stroke="#FF5252" stroke-width="0.5"/>
<!-- gem highlights -->
<circle cx="14.5" cy="43.5" r="1.5" fill="rgba(255,255,255,0.7)"/>
<circle cx="28.5" cy="43.5" r="1.5" fill="rgba(255,255,255,0.7)"/>
<!-- crown spikes -->
<path d="M7 40 L12 18 L22 30 L30 8 L38 30 L48 18 L53 40 Z" fill="url(#cG1)" stroke="#8B5E04" stroke-width="1.2"/>
<!-- spike shading -->
<path d="M30 8 L38 30 L30 26 Z" fill="rgba(255,255,150,0.35)"/>
<path d="M7 40 L12 18 L16 32 Z" fill="rgba(255,255,150,0.25)"/>
<!-- top star jewel -->
<polygon points="30,10 32,16 38,16 33,20 35,26 30,22 25,26 27,20 22,16 28,16" fill="#00E5FF" stroke="rgba(0,229,255,0.5)" stroke-width="0.5" filter="url(#cGlow)"/>
<!-- highlight shine -->
<path d="M10 38 Q20 22 30 16" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-linecap="round"/>
</svg></div>`
        },
        {
            id: 'hourglass', tier: 1, color: '#00E5FF',
            html: `<div class="ol-sym ol-sym-hourglass"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="hgGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF176"/><stop offset="50%" stop-color="#FFD700"/><stop offset="100%" stop-color="#B8860B"/></linearGradient>
  <linearGradient id="hgBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#80DEEA"/><stop offset="50%" stop-color="#0097A7"/><stop offset="100%" stop-color="#006064"/></linearGradient>
  <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="rgba(200,240,255,0.9)"/><stop offset="100%" stop-color="rgba(100,200,255,0.6)"/></linearGradient>
  <filter id="hglow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse cx="30" cy="56" rx="18" ry="3.5" fill="rgba(0,0,0,0.35)"/>
<!-- top frame -->
<rect x="13" y="6" width="34" height="5" rx="2.5" fill="url(#hgGold)" stroke="#8B6914" stroke-width="0.8"/>
<!-- bottom frame -->
<rect x="13" y="49" width="34" height="5" rx="2.5" fill="url(#hgGold)" stroke="#8B6914" stroke-width="0.8"/>
<!-- glass body -->
<path d="M15 11 Q15 28 30 30 Q45 32 45 49 L15 49 Q15 32 30 30 Q45 28 45 11 Z" fill="url(#glassG)" stroke="rgba(0,229,255,0.5)" stroke-width="1"/>
<!-- top sand (blue crystals) -->
<path d="M16 12 Q16 26 30 29 Q44 26 44 12 Z" fill="url(#hgBlue)" opacity="0.85"/>
<!-- bottom sand settling -->
<path d="M20 48 Q25 42 30 41 Q35 42 40 48 Z" fill="url(#hgBlue)" opacity="0.7"/>
<!-- sand stream -->
<path d="M28 29 L30 35 L32 29" fill="rgba(0,200,230,0.6)"/>
<!-- glass highlight -->
<path d="M18 13 Q20 22 28 27" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="2" stroke-linecap="round"/>
<!-- glow dot top -->
<circle cx="30" cy="15" r="3" fill="rgba(0,229,255,0.8)" filter="url(#hglow)"/>
</svg></div>`
        },
        {
            id: 'ring', tier: 2, color: '#FF4EAE',
            html: `<div class="ol-sym ol-sym-ring"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="rnGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF176"/><stop offset="35%" stop-color="#FFD700"/><stop offset="70%" stop-color="#B8860B"/><stop offset="100%" stop-color="#FFD700"/></linearGradient>
  <radialGradient id="pinkG" cx="40%" cy="30%"><stop offset="0%" stop-color="#FF80AB"/><stop offset="60%" stop-color="#FF1493"/><stop offset="100%" stop-color="#880E4F"/></radialGradient>
  <filter id="rGlow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse cx="30" cy="56" rx="18" ry="3" fill="rgba(0,0,0,0.35)"/>
<!-- ring band outer sheen -->
<ellipse cx="30" cy="36" rx="18" ry="20" fill="none" stroke="url(#rnGold)" stroke-width="8"/>
<!-- ring band inner -->
<ellipse cx="30" cy="36" rx="11" ry="13" fill="none" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>
<!-- band highlight -->
<path d="M13 30 Q14 22 20 18" fill="none" stroke="rgba(255,255,200,0.7)" stroke-width="2.5" stroke-linecap="round"/>
<!-- jewel setting -->
<polygon points="30,6 39,13 36,24 24,24 21,13" fill="#4A0010" stroke="#FFD700" stroke-width="1.5"/>
<!-- jewel gem -->
<polygon points="30,8 37,14 34,22 26,22 23,14" fill="url(#pinkG)"/>
<!-- gem facets -->
<polygon points="30,8 37,14 30,15" fill="rgba(255,180,210,0.5)"/>
<polygon points="30,8 23,14 30,15" fill="rgba(255,100,160,0.3)"/>
<!-- gem sparkle -->
<circle cx="27" cy="12" r="2" fill="rgba(255,255,255,0.8)" filter="url(#rGlow)"/>
<path d="M30 9 L31 12 L34 11 L31 13 L32 16 L30 14 L28 16 L29 13 L26 11 L29 12Z" fill="rgba(255,255,255,0.9)" filter="url(#rGlow)"/>
</svg></div>`
        },
        {
            id: 'chalice', tier: 2, color: '#FF9800',
            html: `<div class="ol-sym ol-sym-chalice"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="chGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF176"/><stop offset="40%" stop-color="#FFD700"/><stop offset="100%" stop-color="#8B6300"/></linearGradient>
  <radialGradient id="wineG" cx="50%" cy="20%"><stop offset="0%" stop-color="#EF9A9A"/><stop offset="100%" stop-color="#7B1A1A"/></radialGradient>
  <linearGradient id="chShine" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(255,255,200,0.9)"/><stop offset="100%" stop-color="rgba(200,150,0,0.3)"/></linearGradient>
</defs>
<ellipse cx="30" cy="57" rx="18" ry="3" fill="rgba(0,0,0,0.35)"/>
<!-- base plate -->
<ellipse cx="30" cy="52" rx="16" ry="4" fill="url(#chGold)" stroke="#8B6300" stroke-width="1"/>
<!-- stem -->
<rect x="27" y="38" width="6" height="14" rx="3" fill="url(#chGold)" stroke="#8B6300" stroke-width="0.8"/>
<!-- cup outer -->
<path d="M12 10 Q10 26 18 34 Q24 38 30 38 Q36 38 42 34 Q50 26 48 10 Z" fill="url(#chGold)" stroke="#8B6300" stroke-width="1.2"/>
<!-- cup wine inside -->
<path d="M16 12 Q15 24 21 31 Q25 35 30 35 Q35 35 39 31 Q45 24 44 12 Z" fill="url(#wineG)"/>
<!-- wine surface shimmer -->
<ellipse cx="30" cy="14" rx="12" ry="3" fill="rgba(255,120,120,0.5)"/>
<!-- cup side handles -->
<path d="M12 14 Q5 18 7 26 Q9 30 12 28" fill="none" stroke="url(#chGold)" stroke-width="4" stroke-linecap="round"/>
<path d="M48 14 Q55 18 53 26 Q51 30 48 28" fill="none" stroke="url(#chGold)" stroke-width="4" stroke-linecap="round"/>
<!-- cup highlight shine -->
<path d="M16 13 Q18 22 20 30" fill="none" stroke="rgba(255,255,200,0.6)" stroke-width="2.5" stroke-linecap="round"/>
<!-- jewel orb on cup -->
<circle cx="30" cy="22" r="5" fill="#B71C1C" stroke="#FFD700" stroke-width="1"/>
<circle cx="28" cy="20" r="2" fill="rgba(255,180,180,0.8)"/>
</svg></div>`
        },
        {
            id: 'red', tier: 3, color: '#F44336',
            html: `<div class="ol-sym ol-sym-gem ol-gem-red"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="rG" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#FFCDD2"/><stop offset="30%" stop-color="#EF5350"/><stop offset="70%" stop-color="#C62828"/><stop offset="100%" stop-color="#8B0000"/></linearGradient>
  <filter id="rGem"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse cx="30" cy="56" rx="16" ry="3" fill="rgba(0,0,0,0.4)"/>
<!-- main gem body -->
<polygon points="30,3 54,20 45,52 15,52 6,20" fill="url(#rG)" stroke="#C62828" stroke-width="1.5"/>
<!-- top facets -->
<polygon points="30,3 54,20 30,14" fill="rgba(255,200,200,0.4)"/>
<polygon points="30,3 6,20 30,14" fill="rgba(200,50,50,0.3)"/>
<!-- middle facets -->
<polygon points="30,14 54,20 45,52 30,38" fill="rgba(255,100,100,0.2)"/>
<polygon points="30,14 6,20 15,52 30,38" fill="rgba(150,0,0,0.2)"/>
<!-- center shine -->
<polygon points="30,14 42,22 38,42 22,42 18,22" fill="rgba(255,255,255,0.12)"/>
<!-- top highlight -->
<polygon points="30,5 40,14 30,16 20,14" fill="rgba(255,255,255,0.5)"/>
<!-- sparkle -->
<circle cx="22" cy="14" r="3" fill="rgba(255,255,255,0.9)" filter="url(#rGem)"/>
<line x1="22" y1="10" x2="22" y2="18" stroke="white" stroke-width="1" opacity="0.8"/>
<line x1="18" y1="14" x2="26" y2="14" stroke="white" stroke-width="1" opacity="0.8"/>
</svg></div>`
        },
        {
            id: 'purple', tier: 3, color: '#AB47BC',
            html: `<div class="ol-sym ol-sym-gem ol-gem-purple"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="pG" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#F3E5F5"/><stop offset="30%" stop-color="#CE93D8"/><stop offset="70%" stop-color="#7B1FA2"/><stop offset="100%" stop-color="#4A0072"/></linearGradient>
  <filter id="pGem"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse cx="30" cy="56" rx="16" ry="3" fill="rgba(0,0,0,0.4)"/>
<!-- main gem: inverted triangle (amethyst cut) -->
<polygon points="30,52 56,10 4,10" fill="url(#pG)" stroke="#6A0080" stroke-width="1.5"/>
<!-- top bar -->
<rect x="4" y="6" width="52" height="6" rx="2" fill="#CE93D8" stroke="#6A0080" stroke-width="1"/>
<!-- facets -->
<polygon points="4,10 56,10 30,16" fill="rgba(220,180,255,0.4)"/>
<polygon points="4,10 30,16 30,52" fill="rgba(100,0,130,0.2)"/>
<polygon points="56,10 30,16 30,52" fill="rgba(200,150,255,0.15)"/>
<!-- inner facet -->
<polygon points="30,16 44,22 30,42 16,22" fill="rgba(255,255,255,0.1)"/>
<!-- top highlight -->
<rect x="8" y="7" width="28" height="3" rx="1" fill="rgba(255,255,255,0.5)"/>
<!-- sparkle -->
<circle cx="42" cy="13" r="3" fill="rgba(255,255,255,0.9)" filter="url(#pGem)"/>
<line x1="42" y1="9" x2="42" y2="17" stroke="white" stroke-width="1" opacity="0.8"/>
<line x1="38" y1="13" x2="46" y2="13" stroke="white" stroke-width="1" opacity="0.8"/>
</svg></div>`
        },
        {
            id: 'yellow', tier: 3, color: '#FBC02D',
            html: `<div class="ol-sym ol-sym-gem ol-gem-yellow"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="yG" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#FFFDE7"/><stop offset="30%" stop-color="#FFF176"/><stop offset="70%" stop-color="#F9A825"/><stop offset="100%" stop-color="#E65100"/></linearGradient>
  <filter id="yGem"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse cx="30" cy="56" rx="16" ry="3" fill="rgba(0,0,0,0.4)"/>
<!-- hexagon gem -->
<polygon points="30,3 52,16 52,44 30,57 8,44 8,16" fill="url(#yG)" stroke="#E65100" stroke-width="1.5"/>
<!-- facets -->
<polygon points="30,3 52,16 30,14" fill="rgba(255,255,200,0.5)"/>
<polygon points="30,3 8,16 30,14" fill="rgba(255,220,100,0.3)"/>
<polygon points="8,16 30,14 30,40 8,44" fill="rgba(230,150,0,0.2)"/>
<polygon points="52,16 30,14 30,40 52,44" fill="rgba(255,240,100,0.15)"/>
<!-- center hexagon highlight -->
<polygon points="30,14 42,21 42,39 30,46 18,39 18,21" fill="rgba(255,255,255,0.1)"/>
<!-- top highlight -->
<polygon points="30,5 40,12 30,15 20,12" fill="rgba(255,255,255,0.55)"/>
<!-- sparkle -->
<circle cx="20" cy="13" r="3" fill="rgba(255,255,255,0.9)" filter="url(#yGem)"/>
<line x1="20" y1="9" x2="20" y2="17" stroke="white" stroke-width="1" opacity="0.8"/>
<line x1="16" y1="13" x2="24" y2="13" stroke="white" stroke-width="1" opacity="0.8"/>
</svg></div>`
        },
        {
            id: 'green', tier: 3, color: '#4CAF50',
            html: `<div class="ol-sym ol-sym-gem ol-gem-green"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="gG" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#E8F5E9"/><stop offset="30%" stop-color="#66BB6A"/><stop offset="70%" stop-color="#2E7D32"/><stop offset="100%" stop-color="#1B5E20"/></linearGradient>
  <filter id="gGem"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse cx="30" cy="56" rx="16" ry="3" fill="rgba(0,0,0,0.4)"/>
<!-- triangle gem (emerald) -->
<polygon points="30,4 55,52 5,52" fill="url(#gG)" stroke="#1B5E20" stroke-width="1.5"/>
<!-- facets -->
<polygon points="30,4 55,52 30,32" fill="rgba(200,255,200,0.2)"/>
<polygon points="30,4 5,52 30,32" fill="rgba(0,80,0,0.25)"/>
<!-- top cut -->
<polygon points="22,10 38,10 46,22 14,22" fill="rgba(150,255,150,0.35)"/>
<!-- inner bright facet -->
<polygon points="30,14 42,32 30,42 18,32" fill="rgba(255,255,255,0.1)"/>
<!-- top highlight -->
<polygon points="30,6 38,16 30,18 22,16" fill="rgba(255,255,255,0.55)"/>
<!-- table top -->
<polygon points="22,10 38,10 34,18 26,18" fill="rgba(200,255,200,0.5)"/>
<!-- sparkle -->
<circle cx="40" cy="14" r="3" fill="rgba(255,255,255,0.9)" filter="url(#gGem)"/>
<line x1="40" y1="10" x2="40" y2="18" stroke="white" stroke-width="1" opacity="0.8"/>
<line x1="36" y1="14" x2="44" y2="14" stroke="white" stroke-width="1" opacity="0.8"/>
</svg></div>`
        },
        {
            id: 'blue', tier: 3, color: '#29B6F6',
            html: `<div class="ol-sym ol-sym-gem ol-gem-blue"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="bG" x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0%" stop-color="#E1F5FE"/><stop offset="30%" stop-color="#4FC3F7"/><stop offset="70%" stop-color="#0277BD"/><stop offset="100%" stop-color="#01579B"/></linearGradient>
  <filter id="bGem"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse cx="30" cy="56" rx="16" ry="3" fill="rgba(0,0,0,0.4)"/>
<!-- diamond gem -->
<polygon points="30,3 57,30 30,57 3,30" fill="url(#bG)" stroke="#01579B" stroke-width="1.5"/>
<!-- facets -->
<polygon points="30,3 57,30 30,22" fill="rgba(180,230,255,0.4)"/>
<polygon points="30,3 3,30 30,22" fill="rgba(0,100,200,0.25)"/>
<polygon points="57,30 30,22 30,57" fill="rgba(0,80,180,0.2)"/>
<polygon points="3,30 30,22 30,57" fill="rgba(100,200,255,0.15)"/>
<!-- inner diamond highlight -->
<polygon points="30,12 44,30 30,48 16,30" fill="rgba(255,255,255,0.1)"/>
<!-- top highlight -->
<polygon points="30,5 40,20 30,22 20,20" fill="rgba(255,255,255,0.55)"/>
<!-- sparkle -->
<circle cx="22" cy="16" r="3" fill="rgba(255,255,255,0.9)" filter="url(#bGem)"/>
<line x1="22" y1="12" x2="22" y2="20" stroke="white" stroke-width="1" opacity="0.8"/>
<line x1="18" y1="16" x2="26" y2="16" stroke="white" stroke-width="1" opacity="0.8"/>
</svg></div>`
        }
    ],

    scatter: {
        id: 'scatter', tier: 0, color: '#00E5FF',
        html: `<div class="ol-sym ol-sym-scatter"><svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
<defs>
  <radialGradient id="sFaceG" cx="45%" cy="35%"><stop offset="0%" stop-color="#78909C"/><stop offset="50%" stop-color="#37474F"/><stop offset="100%" stop-color="#1A2526"/></radialGradient>
  <radialGradient id="sAuraG" cx="50%" cy="50%"><stop offset="0%" stop-color="rgba(255,200,50,0.8)"/><stop offset="100%" stop-color="rgba(255,140,0,0)"/></radialGradient>
  <filter id="sGlow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<!-- outer glow ring -->
<circle cx="30" cy="30" r="28" fill="url(#sAuraG)"/>
<!-- gold border ring -->
<circle cx="30" cy="30" r="24" fill="none" stroke="#FFD700" stroke-width="3"/>
<circle cx="30" cy="30" r="21" fill="none" stroke="rgba(255,215,0,0.3)" stroke-width="1"/>
<!-- face base -->
<circle cx="30" cy="30" r="20" fill="url(#sFaceG)"/>
<!-- beard -->
<path d="M18 34 Q18 46 30 48 Q42 46 42 34 Q36 38 30 36 Q24 38 18 34 Z" fill="rgba(220,220,220,0.9)"/>
<!-- mustache -->
<path d="M22 32 Q26 30 30 32 Q34 30 38 32" fill="none" stroke="rgba(200,200,200,0.8)" stroke-width="2.5" stroke-linecap="round"/>
<!-- eyes glowing blue -->
<ellipse cx="23" cy="26" rx="4" ry="3.5" fill="#0D47A1"/>
<ellipse cx="37" cy="26" rx="4" ry="3.5" fill="#0D47A1"/>
<ellipse cx="23" cy="26" rx="2.5" ry="2" fill="#00E5FF" filter="url(#sGlow)"/>
<ellipse cx="37" cy="26" rx="2.5" ry="2" fill="#00E5FF" filter="url(#sGlow)"/>
<!-- eye highlights -->
<circle cx="22" cy="25" r="1" fill="rgba(255,255,255,0.9)"/>
<circle cx="36" cy="25" r="1" fill="rgba(255,255,255,0.9)"/>
<!-- eyebrows -->
<path d="M19 22 Q23 20 27 22" fill="none" stroke="rgba(180,180,180,0.9)" stroke-width="2" stroke-linecap="round"/>
<path d="M33 22 Q37 20 41 22" fill="none" stroke="rgba(180,180,180,0.9)" stroke-width="2" stroke-linecap="round"/>
<!-- crown/headband -->
<path d="M14 22 Q20 16 30 14 Q40 16 46 22" fill="none" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
<!-- crown gems -->
<circle cx="30" cy="13" r="3" fill="#00E5FF" stroke="#FFD700" stroke-width="1" filter="url(#sGlow)"/>
<!-- lightning bolt symbol -->
<path d="M30 18 L26 27 L30 27 L26 36 L34 25 L30 25 Z" fill="#FFD700" filter="url(#sGlow)"/>
</svg><span class="scatter-label">SCATTER</span></div>`
    },

    symbolWeights: [
        { id: 'crown', weight: 40 },
        { id: 'hourglass', weight: 50 },
        { id: 'ring', weight: 60 },
        { id: 'chalice', weight: 70 },
        { id: 'red', weight: 100 },
        { id: 'purple', weight: 140 },
        { id: 'yellow', weight: 160 },
        { id: 'green', weight: 180 },
        { id: 'blue', weight: 200 },
        { id: 'scatter', weight: 22 } /* 22 / 1022 gives ~1/180 chance for 4+ scatters */
    ],

    payTable: {
        'crown': { 8: 10, 9: 15, 10: 25, 11: 25, 12: 50 },
        'hourglass': { 8: 5, 9: 10, 10: 15, 11: 15, 12: 25 },
        'ring': { 8: 4, 9: 5, 10: 10, 11: 10, 12: 15 },
        'chalice': { 8: 3, 9: 4, 10: 5, 11: 5, 12: 10 },
        'red': { 8: 2, 9: 3, 10: 4, 11: 4, 12: 5 },
        'purple': { 8: 1.5, 9: 2, 10: 3, 11: 3, 12: 4 },
        'yellow': { 8: 1.2, 9: 1.5, 10: 2, 11: 2, 12: 3.5 },
        'green': { 8: 1, 9: 1.2, 10: 1.5, 11: 1.5, 12: 3 },
        'blue': { 8: 0.8, 9: 1, 10: 1.2, 11: 1.2, 12: 2 }
    },

    freeSpins: 0,
    inFreeSpins: false,
    freeSpinTotalWin: 0,
    totalMultiplierSum: 0,
    playSpeed: 1,

    toggleSpeed() {
        if (this.playSpeed === 1) {
            this.playSpeed = 2;
            document.getElementById('olSpeedBtn').textContent = '⚡ 2x';
        } else if (this.playSpeed === 2) {
            this.playSpeed = 3;
            document.getElementById('olSpeedBtn').textContent = '⚡ 3x';
        } else {
            this.playSpeed = 1;
            document.getElementById('olSpeedBtn').textContent = '⚡ 1x';
        }
    },

    getSymbolById(id) {
        if (id === 'scatter') return this.scatter;
        if (id && id.startsWith('multi_')) {
            const val = parseInt(id.split('_')[1]);
            let color = '#4CAF50'; // Green for 2-5x
            if (val >= 8) color = '#2196F3'; // Blue for 8-20x
            if (val >= 50) color = '#9C27B0'; // Purple for 50-100x
            if (val >= 250) color = '#F44336'; // Red for 250-500x
            return {
                id: id,
                html: `<div class="ol-sym ol-sym-multi" style="background:rgba(0,0,0,0.5);border:2px solid ${color};box-shadow: 0 0 10px ${color};border-radius:50%;width:80%;height:80%;display:flex;align-items:center;justify-content:center;margin:10%;">
                           <span style="color:#FFF;font-weight:900;text-shadow: 0 0 5px ${color}">x${val}</span>
                       </div>`
            };
        }
        return this.symbols.find(s => s.id === id);
    },

    getRandomSymbolId() {
        // ~0.5% chance per generated symbol
        if (Math.random() < 0.005) {
            return 'multi_' + this.getWeightedMultiplier() + '_' + Math.floor(Math.random() * 10000);
        }

        const totalWeight = this.symbolWeights.reduce((s, w) => s + w.weight, 0);
        let rand = Math.random() * totalWeight;
        for (const sw of this.symbolWeights) {
            rand -= sw.weight;
            if (rand <= 0) return sw.id;
        }
        return 'purple';
    },

    getWeightedMultiplier() {
        const multiWeights = [
            { val: 2, w: 350 }, { val: 3, w: 200 }, { val: 4, w: 150 },
            { val: 5, w: 100 }, { val: 8, w: 120 }, { val: 20, w: 50 },
            { val: 50, w: 20 }, { val: 100, w: 8 }, { val: 250, w: 4 }, { val: 500, w: 1 } // 0.1% for 500x
        ];
        let rand = Math.random() * 1003;
        for (const mw of multiWeights) {
            rand -= mw.w;
            if (rand <= 0) return mw.val;
        }
        return 2;
    },

    render() {
        // Reset grid variables so it regenerates properly on F5/navigation
        this.grid = [];
        this.spinning = false;

        return `
        <div class="ol-game-wrapper">
            <div class="ol-bg-scene">
                <div class="ol-clouds"></div>
                <div class="ol-lightning" id="olLightning"></div>
                <div class="ol-pillars-left"></div>
                <div class="ol-pillars-right"></div>
            </div>
            <div class="ol-game-content">
                <div class="ol-game-top">
                    <span class="ol-back" onclick="navigateTo('lobby')">← Lobiye Dön</span>
                    <div class="ol-logo">
                        <div class="ol-logo-text">GATES OF</div>
                        <div class="ol-logo-main">OLYMPUS</div>
                    </div>
                    <div></div>
                </div>

                <div id="olFSBanner" class="ol-fs-banner" style="display:none">
                    <span class="ol-fs-text">⚡ FREE SPIN ⚡</span>
                    <span class="ol-fs-count" id="olFSCount">0</span>
                    <span class="ol-fs-label">Kalan</span>
                    <span class="ol-fs-multi" id="olFSMulti">Toplam: x0</span>
                </div>

                <div class="ol-main-area">
                    <div class="ol-grid-frame">
                        <div class="ol-buy-fs" onclick="Olympus.buyFreeSpins()">
                            <div class="ol-buy-fs-title">BUY<br>FREE SPINS</div>
                            <div class="ol-buy-fs-val" id="olBuyFsPrice">2000</div>
                        </div>
                        <div class="ol-grid-inner" id="olGrid">
                            ${this.renderGrid()}
                        </div>
                        <div class="ol-multi-popup" id="olMultiPopup" style="display:none">
                            <span id="olMultiPopupText">x5</span>
                        </div>
                    </div>
                    <img src="zeus.png" alt="Zeus" class="ol-zeus" id="olZeus">
                </div>

                <div class="ol-bottom-bar">
                    <div class="ol-info-box">
                        <span class="ol-info-label">BAKİYE</span>
                        <span class="ol-info-value" id="olBalance">${Auth.getBalance().toLocaleString('tr-TR')}</span>
                    </div>
                    <div class="ol-bet-area">
                        <button class="ol-bet-btn" onclick="Olympus.changeBet(-10)">−</button>
                        <div class="ol-bet-display">
                            <span class="ol-info-label">BAHİS</span>
                            <input type="number" class="ol-bet-input" id="olBet" value="20" min="5" max="10000">
                        </div>
                        <button class="ol-bet-btn" onclick="Olympus.changeBet(10)">+</button>
                    </div>
                    <button class="ol-spin-btn" id="olSpinBtn" onclick="Olympus.spin()">
                        <span class="ol-spin-icon">▶</span>
                    </button>
                    <div style="display:flex; flex-direction:column; gap:5px;">
                        <button class="ol-autospin-btn" id="olAutoBtn" onclick="Olympus.toggleAutoSpin()">AUTO: OFF</button>
                        <button class="ol-autospin-btn" id="olSpeedBtn" onclick="Olympus.toggleSpeed()" style="background:var(--accent-purple)">⚡ 1x</button>
                    </div>
                    <div class="ol-info-box">
                        <span class="ol-info-label">KAZANÇ</span>
                        <span class="ol-info-value ol-win-value" id="olLastWin">0</span>
                    </div>
                </div>
                <div class="win-display" id="olWinDisplay"></div>
            </div>
        </div>`;
    },

    renderGrid() {
        if (this.grid.length === 0) this.fillGrid();
        let html = '';
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const sym = this.getSymbolById(this.grid[r][c]);
                html += `<div class="ol-cell" id="ol-${r}-${c}" data-sym="${sym.id}">${sym.html}</div>`;
            }
        }
        return html;
    },

    fillGrid() {
        this.grid = [];
        for (let r = 0; r < this.rows; r++) {
            this.grid[r] = [];
            for (let c = 0; c < this.cols; c++) {
                this.grid[r][c] = this.getRandomSymbolId();
            }
        }
    },

    changeBet(delta) {
        if (this.inFreeSpins || this.spinning || this.isAutoSpinning) return;
        const input = document.getElementById('olBet');
        const newVal = Math.max(5, Math.min(10000, parseInt(input.value) + delta));
        input.value = newVal;
        document.getElementById('olBuyFsPrice').textContent = (newVal * 100).toLocaleString('tr-TR');
    },

    buyFreeSpins() {
        if (this.spinning || this.inFreeSpins || this.isAutoSpinning) return;
        const bet = parseInt(document.getElementById('olBet').value);
        const cost = bet * 100;
        if (Auth.getBalance() < cost) { showToast('Yetersiz bakiye!', 'error'); return; }

        Auth.updateBalance(-cost);
        document.getElementById('olBalance').textContent = Auth.getBalance().toLocaleString('tr-TR');
        updateBalanceDisplay();

        // Force scatter placements
        this.fillGrid();
        let placed = 0;
        while (placed < 4) {
            let r = Math.floor(Math.random() * this.rows);
            let c = Math.floor(Math.random() * this.cols);
            if (this.grid[r][c] !== 'scatter') {
                this.grid[r][c] = 'scatter';
                placed++;
            }
        }

        // Render and let the spin logic handle the free spin trigger
        this.spin(true);
    },

    toggleAutoSpin() {
        if (this.inFreeSpins) return;
        const btn = document.getElementById('olAutoBtn');
        if (this.isAutoSpinning) {
            this.isAutoSpinning = false;
            this.autoSpinsLeft = 0;
            btn.textContent = "AUTO: OFF";
            btn.classList.remove('active');
        } else {
            this.isAutoSpinning = true;
            this.autoSpinsLeft = 50; // Spin 50 times
            btn.textContent = `AUTO: ${this.autoSpinsLeft}`;
            btn.classList.add('active');
            if (!this.spinning) this.spin();
        }
    },

    async spin(isBuyFs = false) {
        if (this.spinning) return;
        const bet = parseInt(document.getElementById('olBet').value);
        if (!this.inFreeSpins && !isBuyFs) {
            if (bet <= 0) { showToast('Geçerli bahis girin!', 'error'); this.isAutoSpinning = false; return; }
            if (Auth.getBalance() < bet) { showToast('Yetersiz bakiye!', 'error'); this.isAutoSpinning = false; return; }
            Auth.updateBalance(-bet);
        }

        this.spinning = true;
        document.getElementById('olSpinBtn').disabled = true;
        document.getElementById('olWinDisplay').className = 'win-display';

        document.querySelectorAll('#olGrid .ol-cell').forEach(c => {
            c.classList.remove('winning', 'scatter-win');
        });

        // Lightning flash
        this.flashLightning();

        // Spin animation — cascade columns
        for (let c = 0; c < this.cols; c++) {
            setTimeout(() => {
                for (let r = 0; r < this.rows; r++) {
                    const cell = document.getElementById(`ol-${r}-${c}`);
                    if (cell) cell.classList.add('spinning');
                }
            }, (c * 60) / this.playSpeed);
        }

        await this.delay(400);
        if (!isBuyFs) this.fillGrid();

        // Reveal columns one by one
        for (let c = 0; c < this.cols; c++) {
            await this.delay(100);
            for (let r = 0; r < this.rows; r++) {
                const cell = document.getElementById(`ol-${r}-${c}`);
                const sym = this.getSymbolById(this.grid[r][c]);
                if (cell) {
                    cell.innerHTML = sym.html;
                    cell.dataset.sym = sym.id;
                    cell.classList.remove('spinning');
                    cell.classList.add('reveal');
                    setTimeout(() => cell.classList.remove('reveal'), 200 / this.playSpeed);
                }
            }
        }

        await this.delay(200);

        let roundWinSum = 0; // The actual base cascades sum
        let roundMultiplier = this.inFreeSpins ? this.totalMultiplierSum : 0;
        let fsTriggeredThisSpin = false;
        let fsRetriggeredThisSpin = false;
        let collectedMultipliers = new Set(); // Track orb positions that have triggered
        let sumPulledMultipliers = 0;

        while (true) {
            const result = this.checkWins(bet);
            if (result.totalWin === 0 && result.scatterCount < 4) break;

            roundWinSum += result.totalWin;

            // Mark multiplier symbols visually as active if there is a win
            if (result.totalWin > 0) {
                for (let r = 0; r < this.rows; r++) {
                    for (let c = 0; c < this.cols; c++) {
                        const sId = this.grid[r][c];
                        if (sId && sId.startsWith('multi_') && !result.winCells.has(`${r}-${c}`)) {
                            // Track by actual unique symbol ID, not position
                            if (!collectedMultipliers.has(sId)) {
                                collectedMultipliers.add(sId);
                                const v = parseInt(sId.split('_')[1]);
                                sumPulledMultipliers += v;

                                const el = document.getElementById(`ol-${r}-${c}`);
                                if (el) {
                                    el.style.transform = 'scale(1.2)';
                                    el.style.zIndex = '10';
                                }
                            }
                        }
                    }
                }
            }

            result.winCells.forEach(key => {
                const el = document.getElementById('ol-' + key);
                if (el) el.classList.add('winning');
            });

            // Scatter free spins logic
            if (result.scatterCount >= 4 && !this.inFreeSpins && !fsTriggeredThisSpin) {
                const fsCount = result.scatterCount === 4 ? 15 : (result.scatterCount === 5 ? 20 : 25);
                this.freeSpins = fsCount;
                fsTriggeredThisSpin = true;

                // Pay out scatter win immediately (often Scatter pays 3x for 4, 5x for 5, 100x for 6)
                if (result.scatterCount === 4) roundWinSum += bet * 3;
                if (result.scatterCount === 5) roundWinSum += bet * 5;
                if (result.scatterCount >= 6) roundWinSum += bet * 100;

                this.freeSpinTotalWin = 0;
                this.totalMultiplierSum = 0;
                document.querySelectorAll('#olGrid .ol-cell[data-sym="scatter"]').forEach(c => c.classList.add('scatter-win'));
                showToast(`⚡ ${fsCount} FREE SPIN!`, 'success');
                await this.delay(1500);
                this.showFSBanner();
            } else if (result.scatterCount >= 3 && this.inFreeSpins && !fsRetriggeredThisSpin) {
                const extra = 5;
                this.freeSpins += extra;
                fsRetriggeredThisSpin = true;
                showToast(`⚡ +${extra} Free Spin!`, 'success');
            }

            await this.delay(500);

            if (result.winCells.size > 0) {
                // Show pragmatic style floating win over the grid
                const gridEl = document.getElementById('olGrid');
                if (gridEl && result.totalWin > 0) {
                    const floatEl = document.createElement('div');
                    floatEl.className = 'ol-floating-win';
                    floatEl.textContent = `+${result.totalWin.toLocaleString('tr-TR')}`;
                    floatEl.style.left = '50%';
                    floatEl.style.top = '50%';
                    gridEl.appendChild(floatEl);
                    setTimeout(() => floatEl.remove(), 1200);
                }

                // Explode winning cells
                result.winCells.forEach(key => {
                    const [r, c] = key.split('-').map(Number);
                    this.grid[r][c] = null;
                    const el = document.getElementById('ol-' + key);
                    if (el) { el.classList.add('explode'); }
                });
                await this.delay(400);

                // Silinme işleminden sonra DOM'u temizle ki düşen elementlerin varış noktası boş görünsün
                result.winCells.forEach(key => {
                    const el = document.getElementById('ol-' + key);
                    if (el) {
                        el.innerHTML = '';
                        el.classList.remove('winning', 'scatter-win', 'explode');
                    }
                });

                this.tumbleGrid();
                this.updateGridDisplay();
                await this.delay(300);
            } else { break; }
        }

        // --- END OF TUMBLE SEQUENCE ---
        // If we had a win sequence, collect all the multipliers that we found
        if (roundWinSum > 0 && sumPulledMultipliers > 0) {
            // Zeus strikes, aggregate multipliers
            await this.showMultiplierPopup(sumPulledMultipliers); // Collect animation visually

            if (this.inFreeSpins) {
                this.totalMultiplierSum += sumPulledMultipliers;
                roundMultiplier = this.totalMultiplierSum; // The new global multiplier
                document.getElementById('olFSMulti').textContent = `Toplam: x${roundMultiplier}`;
            } else {
                roundMultiplier += sumPulledMultipliers; // Base game just current spin combo
            }
        }

        let totalWin = roundWinSum;
        if (roundWinSum > 0 && roundMultiplier > 0) {
            totalWin = Math.floor(roundWinSum * roundMultiplier);
        }

        // Max Win Cap check (5000x of base bet)
        const maxWinCap = bet * 5000;

        // Results
        if (this.inFreeSpins) {
            this.freeSpinTotalWin += totalWin;

            if (this.freeSpinTotalWin >= maxWinCap) {
                this.freeSpinTotalWin = maxWinCap;
                this.freeSpins = 0;
                totalWin = 0; // stop adding current tumble visual win
                showToast('👑 5000x MAX WIN! 👑', 'success');
            }

            this.freeSpins--;
            document.getElementById('olFSCount').textContent = this.freeSpins;
            if (totalWin > 0) {
                Auth.updateBalance(totalWin);
                document.getElementById('olLastWin').textContent = totalWin.toLocaleString('tr-TR');
            }
            if (this.freeSpins <= 0) {
                await this.delay(1000);
                this.inFreeSpins = false;
                this.hideFSBanner();
                const winEl = document.getElementById('olWinDisplay');
                winEl.className = 'win-display show win';
                winEl.textContent = `🏆 FREE SPIN TOPLAM: +${this.freeSpinTotalWin.toLocaleString('tr-TR')} ARC!`;
                Auth.addStats(this.freeSpinTotalWin, 0);
            }
        } else {
            // Applies freespin trigger flag for exactly that transition phase
            if (fsTriggeredThisSpin) {
                this.inFreeSpins = true;
                // Don't log final standalone string on trigger yet
            }

            if (totalWin >= maxWinCap) {
                totalWin = maxWinCap;
                showToast('👑 5000x MAX WIN! 👑', 'success');
            }

            if (totalWin > 0) {
                Auth.updateBalance(totalWin);
                Auth.addStats(totalWin, (fsTriggeredThisSpin ? 0 : 0)); // Not a loss if won
                document.getElementById('olLastWin').textContent = totalWin.toLocaleString('tr-TR');
                const winEl = document.getElementById('olWinDisplay');
                winEl.className = 'win-display show win';
                winEl.textContent = `⚡ +${totalWin.toLocaleString('tr-TR')} ARC!`;
            } else if (!fsTriggeredThisSpin) {
                Auth.addStats(0, bet);
            }
        }

        document.getElementById('olBalance').textContent = Auth.getBalance().toLocaleString('tr-TR');
        updateBalanceDisplay();
        document.getElementById('olSpinBtn').disabled = false;
        this.spinning = false;

        if (this.inFreeSpins && this.freeSpins > 0) {
            await this.delay(800);
            this.spin();
        } else if (this.isAutoSpinning && !this.inFreeSpins) {
            this.autoSpinsLeft--;
            const btn = document.getElementById('olAutoBtn');
            if (this.autoSpinsLeft <= 0) {
                this.isAutoSpinning = false;
                btn.textContent = "AUTO: OFF";
                btn.classList.remove('active');
            } else {
                btn.textContent = `AUTO: ${this.autoSpinsLeft}`;
                await this.delay(800);
                this.spin();
            }
        }
    },

    checkWins(bet) {
        let totalWin = 0;
        const winCells = new Set();
        const counts = {};
        let scatterCount = 0;
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const sym = this.grid[r][c];
                if (!sym) continue;
                if (sym === 'scatter') { scatterCount++; continue; }
                if (!counts[sym]) counts[sym] = [];
                counts[sym].push(`${r}-${c}`);
            }
        }
        for (const sym in counts) {
            const ct = counts[sym].length;
            if (ct >= 8 && this.payTable[sym]) {
                let multi = 0;
                for (const t of [12, 11, 10, 9, 8]) {
                    if (ct >= t && this.payTable[sym][t]) { multi = this.payTable[sym][t]; break; }
                }
                if (multi > 0) {
                    totalWin += Math.floor(bet * multi);
                    counts[sym].forEach(k => winCells.add(k));
                }
            }
        }
        return { totalWin, winCells, scatterCount };
    },

    tumbleGrid() {
        this.dropCells = new Set(); // Hangi hücrelerin yukarıdan düşeceğini tespit et
        for (let c = 0; c < this.cols; c++) {
            let lowestExplosion = -1;
            for (let r = this.rows - 1; r >= 0; r--) {
                if (this.grid[r][c] === null) {
                    lowestExplosion = Math.max(lowestExplosion, r);
                }
            }
            if (lowestExplosion !== -1) {
                // Eğer bu sütunda bir patlama olduysa, o patlamanın üstündeki tüm hücreler aşağı düşecek demektir.
                for (let r = 0; r <= lowestExplosion; r++) {
                    this.dropCells.add(`${r}-${c}`);
                }
            }

            const col = [];
            for (let r = this.rows - 1; r >= 0; r--) {
                if (this.grid[r][c] !== null) col.push(this.grid[r][c]);
            }
            while (col.length < this.rows) col.push(this.getRandomSymbolId());
            for (let r = 0; r < this.rows; r++) this.grid[r][c] = col[this.rows - 1 - r];
        }
    },

    updateGridDisplay() {
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const el = document.getElementById(`ol-${r}-${c}`);
                if (!el) continue;
                const sym = this.getSymbolById(this.grid[r][c]);
                el.innerHTML = sym.html;
                el.dataset.sym = sym.id;

                el.classList.remove('drop-in');
                // Sadece patlama olan dikey hattın üstünde kalan taşlara süzülme animasyonu ekle.
                if (this.dropCells && this.dropCells.has(`${r}-${c}`)) {
                    void el.offsetWidth; // Force Reflow Anim Restart
                    el.classList.add('drop-in');
                    setTimeout(() => el.classList.remove('drop-in'), 300);
                }
            }
        }
    },

    flashLightning() {
        const el = document.getElementById('olLightning');
        if (el) {
            el.classList.add('flash');
            setTimeout(() => el.classList.remove('flash'), 300);
        }
    },

    async showMultiplierPopup(value) {
        const popup = document.getElementById('olMultiPopup');
        const text = document.getElementById('olMultiPopupText');
        text.textContent = `x${value}`;
        popup.style.display = 'flex';
        popup.classList.add('active');
        // Zeus strikes his staff!
        this.zeusStrike();
        this.flashLightning();
        await this.delay(900);
        popup.classList.remove('active');
        popup.style.display = 'none';
    },

    zeusStrike() {
        const zeus = document.getElementById('olZeus');
        if (zeus) {
            zeus.classList.remove('strike');
            void zeus.offsetWidth; // force reflow
            zeus.classList.add('strike');
            setTimeout(() => zeus.classList.remove('strike'), 600 / this.playSpeed);
        }
    },

    showFSBanner() {
        document.getElementById('olFSBanner').style.display = 'flex';
        document.getElementById('olFSCount').textContent = this.freeSpins;
        document.getElementById('olFSMulti').textContent = 'Toplam: x0';
        document.getElementById('olBet').disabled = true;
    },

    hideFSBanner() {
        document.getElementById('olFSBanner').style.display = 'none';
        document.getElementById('olBet').disabled = false;
    },

    delay(ms) { return new Promise(r => setTimeout(r, ms / this.playSpeed)); }
};
