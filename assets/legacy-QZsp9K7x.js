const n=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>SARPRAJ — Serpent of Suryagarh</title>
  <meta name="description" content="A 3D Indian superhero action game featuring Sarpraj, defender of Suryagarh, with motion-comic starting videos, serpent powers, and rooftop combat." />
  <meta name="theme-color" content="#0b181b" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <link rel="manifest" href="manifest.webmanifest" />
  <link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png" />
  <link rel="apple-touch-icon" href="icons/icon-192.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Noto+Sans+Devanagari:wght@600;800&family=Rajdhani:wght@500;600;700&display=swap" rel="stylesheet" />
</head>
<body>
  <canvas id="game-canvas" aria-label="Sarpraj 3D Game World"></canvas>

  <!-- SCREEN FX LAYERS -->
  <div id="fx-flash" aria-hidden="true"></div>
  <div id="fx-vignette" aria-hidden="true"></div>
  <div id="comic-popups" aria-hidden="true"></div>

  <!-- TITLE SCREEN -->
  <section id="title-screen" class="overlay-screen" aria-label="Title Screen">
    <div class="title-bg" style="background-image:url('intro/03_city.jpg')"></div>
    <div class="title-scrim"></div>
    <div class="title-content">
      <div class="title-kicker">सरपराज • सूर्यगढ़ रक्षक</div>
      <h1 class="title-logo">SARPRAJ</h1>
      <p class="title-sub">SERPENT OF SURYAGARH</p>
      <p class="title-lore">
        Forged in the stormy caverns of <strong>Takshila Peeth</strong> and inspired by classic Indian serpent-hero comics, Sarpraj must purify three corrupted <strong>Naag-Stambh</strong> shrines and halt <strong>Kal-Dant</strong> before midnight consumes the city.
      </p>
      <div class="title-actions">
        <button id="btn-start-intro" type="button" class="btn btn-primary">
          <span>▶</span> Watch Intro &amp; Play
        </button>
        <button id="btn-play-now" type="button" class="btn btn-secondary">
          ⚡ Jump Straight In
        </button>
        <button id="btn-title-full" type="button" class="btn btn-ghost btn-small" title="Toggle Fullscreen">
          ⛶ Fullscreen
        </button>
      </div>
      <div class="title-meta">
        <label class="quality-picker" for="title-form">
          <span>Form</span>
          <select id="title-form">
            <option value="human">Human Form</option>
            <option value="warrior">Warrior Form</option>
          </select>
        </label>
        <button id="btn-title-cape" type="button" class="btn btn-small btn-ghost" title="Toggle Cape Accessory">Cape: Off</button>
        <label class="quality-picker" for="title-quality">
          <span>Graphics</span>
          <select id="title-quality">
            <option value="auto">Auto</option>
            <option value="high">High (2048 Shadows)</option>
            <option value="medium">Medium</option>
            <option value="low">Low (Fast)</option>
          </select>
        </label>
        <span class="meta-sep">•</span>
        <span class="meta-hint">WASD Move · LMB/J Strike · K Whip · E Blast · Q Surge · F11 Fullscreen</span>
      </div>
    </div>
  </section>

  <!-- FULLSCREEN CINEMATIC INTRO (Real MP4 video or live 3D in-engine cutscene) -->
  <section id="intro-player" class="overlay-screen hidden" aria-label="Opening Cinematic">
    <video id="intro-video" class="hidden" playsinline preload="metadata"></video>
    <div class="intro-top">
      <div class="intro-chapter-badge" id="intro-chapter-label">ACT I • STORM OVER SURYAGARH</div>
      <div class="intro-top-actions">
        <button id="btn-intro-full" type="button" class="icon-btn" title="Toggle Fullscreen">⛶</button>
        <button id="btn-intro-mute" type="button" class="icon-btn" title="Toggle Audio">🔊</button>
        <button id="btn-intro-skip" type="button" class="btn btn-small btn-ghost">Skip Intro →</button>
      </div>
    </div>
    <div class="intro-caption-wrap">
      <div class="intro-caption-hi" id="intro-caption-hi"></div>
      <div class="intro-caption-en" id="intro-caption-en"></div>
    </div>
    <div class="intro-controls">
      <button id="btn-intro-play" type="button" class="icon-btn" title="Play/Pause">⏸</button>
      <div class="intro-timeline" id="intro-timeline" role="progressbar" aria-label="Intro progress">
        <div class="intro-progress" id="intro-progress"></div>
        <div class="intro-markers" id="intro-markers"></div>
      </div>
      <span id="intro-time" class="intro-time">0:00 / 0:42</span>
    </div>
  </section>

  <!-- IN-GAME HUD -->
  <header id="hud" class="hidden" aria-label="Game HUD">
    <div class="hud-left">
      <div class="hero-card">
        <div class="hero-emblem" aria-hidden="true">🐍</div>
        <div class="hero-bars">
          <div class="hero-name-row">
            <span class="hero-name">SARPRAJ</span>
            <span class="hero-score" id="hud-score">0000</span>
          </div>
          <div class="bar-track bar-hp" title="Health">
            <div id="hud-hp-fill" class="bar-fill"></div>
            <span id="hud-hp-text" class="bar-label">100 / 100</span>
          </div>
          <div class="bar-track bar-shakti" title="Venom Shakti">
            <div id="hud-shakti-fill" class="bar-fill"></div>
            <span id="hud-shakti-text" class="bar-label">SHAKTI 100%</span>
          </div>
          <div class="bar-track bar-rage" title="Naag-Raudra Wrath">
            <div id="hud-rage-fill" class="bar-fill"></div>
            <span id="hud-rage-text" class="bar-label">WRATH 0%</span>
          </div>
        </div>
      </div>
      <div class="objective-chip" id="hud-objective">
        <span class="obj-dot"></span>
        <span id="hud-objective-text">Purify Shrines: 0 / 3</span>
      </div>
      <div class="objective-chip vantage-chip" id="hud-vantage">
        <span>🦅</span>
        <span id="hud-vantage-text">Vantage Sync: 0 / 3</span>
      </div>
      <div class="combo-badge hidden" id="hud-combo">
        <span id="hud-combo-num">3×</span>
        <span class="combo-word">COMBO</span>
      </div>
    </div>

    <div class="hud-center">
      <div id="boss-hud" class="hidden">
        <div class="boss-title">KAL-DANT • LORD OF SHADOW FANGS</div>
        <div class="bar-track bar-boss">
          <div id="boss-hp-fill" class="bar-fill"></div>
        </div>
      </div>
    </div>

    <div class="hud-right">
      <div class="hud-btn-row">
        <button id="btn-form" type="button" class="hud-btn" title="Transform Form (T)">⚡ Human</button>
        <button id="btn-cape" type="button" class="hud-btn" title="Toggle Cape Accessory">🧥 Cape</button>
        <button id="btn-cam" type="button" class="hud-btn" title="Cycle Camera (C)">📷 Chase</button>
        <button id="btn-weather" type="button" class="hud-btn" title="Toggle Rain">🌧 Storm</button>
        <button id="btn-full" type="button" class="hud-btn" title="Toggle Fullscreen">⛶ Full</button>
        <button id="btn-mute" type="button" class="hud-btn" title="Mute Audio (M)">🔊</button>
        <button id="btn-help" type="button" class="hud-btn" title="Controls & Intro (Esc)">☰</button>
      </div>
      <div class="minimap-shell">
        <canvas id="minimap" width="128" height="128"></canvas>
        <span class="minimap-label">SURYAGARH</span>
      </div>
      <div class="skill-strip" id="desktop-skills">
        <div class="skill-slot" data-key="J"><span class="sk-k">LMB/J</span><span class="sk-n">Strike</span><div class="sk-cd" id="cd-strike"></div></div>
        <div class="skill-slot" data-key="K"><span class="sk-k">RMB/K</span><span class="sk-n">Whip</span><div class="sk-cd" id="cd-whip"></div></div>
        <div class="skill-slot" data-key="E"><span class="sk-k">E / L</span><span class="sk-n">Blast</span><div class="sk-cd" id="cd-blast"></div></div>
        <div class="skill-slot" data-key="R"><span class="sk-k">R</span><span class="sk-n">Swarm</span><div class="sk-cd" id="cd-swarm"></div></div>
        <div class="skill-slot" data-key="X"><span class="sk-k">X</span><span class="sk-n">Slam</span><div class="sk-cd" id="cd-slam"></div></div>
        <div class="skill-slot" data-key="Q"><span class="sk-k">Q</span><span class="sk-n">Surge</span><div class="sk-cd" id="cd-surge"></div></div>
        <div class="skill-slot" data-key="T"><span class="sk-k">T</span><span class="sk-n">Form</span><div class="sk-cd" id="cd-transform"></div></div>
        <div class="skill-slot" data-key="V"><span class="sk-k">V</span><span class="sk-n">Rage</span><div class="sk-cd" id="cd-rage"></div></div>
        <div class="skill-slot" data-key="F"><span class="sk-k">F</span><span class="sk-n">Heal</span><div class="sk-cd" id="cd-heal"></div></div>
      </div>
    </div>
  </header>

  <!-- ALLY COMMS BANNER -->
  <aside id="comms-banner" class="hidden" aria-live="polite">
    <img src="intro/tara.jpg" alt="Tara" class="comms-avatar" />
    <div class="comms-body">
      <div class="comms-sender">TARA • SURYAGARH WATCH</div>
      <div class="comms-text" id="comms-text"></div>
    </div>
  </aside>

  <!-- MOBILE TOUCH CONTROLS -->
  <div id="touch-controls" class="hidden" aria-label="Touch Controls">
    <div id="joy-base"><div id="joy-knob"></div></div>
    <div class="touch-actions">
      <div class="touch-row">
        <button id="t-form" type="button" class="t-btn t-sm t-em"><span>⚡</span><small>FORM</small></button>
        <button id="t-roll" type="button" class="t-btn t-sm"><span>↻</span><small>ROLL</small></button>
        <button id="t-swarm" type="button" class="t-btn t-sm t-em"><span>🐍</span><small>SWARM</small></button>
        <button id="t-slam" type="button" class="t-btn t-sm t-gold"><span>💥</span><small>SLAM</small></button>
        <button id="t-rage" type="button" class="t-btn t-sm"><span>🔥</span><small>RAGE</small></button>
      </div>
      <div class="touch-row">
        <button id="t-heal" type="button" class="t-btn t-sm"><span>✦</span><small>HEAL</small></button>
        <button id="t-surge" type="button" class="t-btn t-sm"><span>◈</span><small>SURGE</small></button>
        <button id="t-jump" type="button" class="t-btn t-md"><span>↑</span><small>JUMP</small></button>
      </div>
      <div class="touch-row">
        <button id="t-blast" type="button" class="t-btn t-md t-em"><span>◉</span><small>BLAST</small></button>
        <button id="t-whip" type="button" class="t-btn t-md t-gold"><span>〰</span><small>WHIP</small></button>
        <button id="t-strike" type="button" class="t-btn t-lg t-pri"><span>⚔</span><small>STRIKE</small></button>
      </div>
    </div>
  </div>

  <!-- PAUSE / CONTROLS MENU -->
  <div id="pause-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="pause-title">
    <div class="modal-card">
      <h2 id="pause-title">SURYAGARH WATCH • CONTROLS &amp; POWERS</h2>
      <div class="controls-grid">
        <div><kbd>WASD</kbd> / <kbd>Arrows</kbd><span>Move &amp; Parkour</span></div>
        <div><kbd>Shift</kbd><span>Sprint (Wall-Run on Walls)</span></div>
        <div><kbd>Space</kbd><span>Jump / Double-Jump / Hold Glide</span></div>
        <div><kbd>Z</kbd> / <kbd>Alt</kbd><span>Evade Dodge Roll (i-frames)</span></div>
        <div><kbd>LMB</kbd> / <kbd>J</kbd><span>3-Hit Combo / Air Dive Slam</span></div>
        <div><kbd>RMB</kbd> / <kbd>K</kbd><span>Naag-Paash (Whip &amp; Pull)</span></div>
        <div><kbd>E</kbd> / <kbd>L</kbd><span>Vish-Baan (Venom Blast)</span></div>
        <div><kbd>R</kbd><span>Sarpa-Swarm (5 Homing Cobras)</span></div>
        <div><kbd>X</kbd><span>Vasuki Ground Slam (Launch AoE)</span></div>
        <div><kbd>Q</kbd><span>Shakti Surge (Dash / Parry Shield)</span></div>
        <div><kbd>T</kbd><span>Transform (Human ↔ Warrior)</span></div>
        <div><kbd>V</kbd><span>Naag-Raudra Rage (100% Wrath)</span></div>
        <div><kbd>F</kbd><span>Coil Heal (40% Shakti)</span></div>
        <div><kbd>Mouse Drag</kbd><span>Orbit Camera</span></div>
        <div><kbd>C</kbd> / <kbd>M</kbd><span>Camera Mode / Mute</span></div>
      </div>
      <div class="modal-row">
        <label class="quality-picker" for="pause-form">
          <span>Hero Form</span>
          <select id="pause-form">
            <option value="human">Human Form</option>
            <option value="warrior">Warrior Form</option>
          </select>
        </label>
        <button id="btn-pause-cape" type="button" class="btn btn-small btn-ghost">Cape: Off</button>
        <label class="quality-picker" for="pause-quality">
          <span>Graphics Quality</span>
          <select id="pause-quality">
            <option value="auto">Auto</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>
        <button id="btn-toggle-touch" type="button" class="btn btn-small btn-ghost">Touch UI: Auto</button>
      </div>
      <div class="modal-actions">
        <button id="btn-resume" type="button" class="btn btn-primary">Resume Battle</button>
        <button id="btn-replay-intro" type="button" class="btn btn-secondary">Replay Intro Video</button>
        <button id="btn-restart" type="button" class="btn btn-ghost">Restart Mission</button>
      </div>
    </div>
  </div>

  <!-- VICTORY / DEFEAT END SCREEN -->
  <section id="end-screen" class="overlay-screen hidden" aria-label="Mission Result">
    <div id="end-bg" class="title-bg" style="background-image:url('intro/05_victory.jpg')"></div>
    <div class="title-scrim"></div>
    <div class="title-content end-content">
      <div id="end-kicker" class="title-kicker">विजय • SURYAGARH SAVED</div>
      <h2 id="end-title" class="title-logo">VICTORY</h2>
      <p id="end-sub" class="title-lore"></p>
      <div class="end-stats" id="end-stats"></div>
      <div class="title-actions">
        <button id="btn-end-replay" type="button" class="btn btn-primary">▶ Play Again</button>
        <button id="btn-end-intro" type="button" class="btn btn-secondary">🎬 Watch Intro</button>
      </div>
    </div>
  </section>

  <!-- STATUS TOAST -->
  <div id="toast" class="hidden" role="status" aria-live="polite"></div>

</body>
</html>
`;export{n as default};
