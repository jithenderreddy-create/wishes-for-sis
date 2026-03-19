// ============================================================
// PAGE NAVIGATION
// ============================================================

function switchPage(fromId, toId) {
    const fromPage = document.getElementById(fromId);
    const toPage = document.getElementById(toId);
    if (!fromPage || !toPage) return;

    fromPage.classList.add('fade-out');

    setTimeout(() => {
        fromPage.classList.remove('active-page', 'fade-out');
        fromPage.style.display = 'none';

        toPage.style.display = 'flex';
        toPage.classList.add('active-page', 'fade-in');

        // Init animations for the target page
        if (toId === 'page-2') initGalleryAnimations();
        if (toId === 'page-3') initLetterPage();
        if (toId === 'page-4') initPuzzle();
        if (toId === 'page-5') initSparkleBg();
        if (toId === 'page-6') initFarewellPage();

        setTimeout(() => toPage.classList.remove('fade-in'), 350);
    }, 350); // matches CSS 0.35s
}


// ============================================================
// PAGE 1: BIRTHDAY CELEBRATION
// ============================================================

function initConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#ff6b9d', '#c44dff', '#ffcc00', '#00e5ff', '#ff3d71', '#8b5cf6', '#fbbf24', '#34d399', '#f472b6', '#818cf8', '#fb923c', '#22d3ee'];
    const particles = [];

    for (let i = 0; i < 70; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 8 + 4, h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 2 + 1, speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360, rotSpeed: Math.random() * 6 - 3,
            wobble: Math.random() * Math.PI * 2, wobbleSpeed: Math.random() * 0.05 + 0.02,
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.y += p.speedY; p.wobble += p.wobbleSpeed;
            p.x += p.speedX + Math.sin(p.wobble) * 0.5;
            p.rotation += p.rotSpeed;
            if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.85;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });
        requestAnimationFrame(draw);
    }
    draw();
}

function createBalloons() {
    const container = document.getElementById('balloons-container');
    if (!container) return;

    const colors = [
        'linear-gradient(135deg,#ff6b9d,#ff3d71)', 'linear-gradient(135deg,#a78bfa,#7c3aed)',
        'linear-gradient(135deg,#60a5fa,#3b82f6)', 'linear-gradient(135deg,#34d399,#059669)',
        'linear-gradient(135deg,#fbbf24,#f59e0b)', 'linear-gradient(135deg,#f472b6,#ec4899)',
        'linear-gradient(135deg,#818cf8,#6366f1)', 'linear-gradient(135deg,#22d3ee,#06b6d4)',
        'linear-gradient(135deg,#fb923c,#ea580c)',
    ];

    function spawn() {
        const b = document.createElement('div');
        b.classList.add('balloon');
        const c = colors[Math.floor(Math.random() * colors.length)];
        const s = Math.random() * 20 + 35;
        b.style.background = c; b.style.width = s + 'px'; b.style.height = (s * 1.2) + 'px';
        b.style.left = Math.random() * 90 + 5 + '%';
        b.style.animationDuration = (Math.random() * 8 + 10) + 's';
        b.style.animationDelay = (Math.random() * 2) + 's';
        const shine = document.createElement('div'); shine.classList.add('balloon-shine');
        b.appendChild(shine);
        container.appendChild(b);
        const dur = parseFloat(b.style.animationDuration) * 1000 + parseFloat(b.style.animationDelay) * 1000 + 500;
        setTimeout(() => b.remove(), dur);
    }

    for (let i = 0; i < 10; i++) setTimeout(() => spawn(), i * 400);
    setInterval(spawn, 1800);
}


// ============================================================
// PAGE 2: GALLERY
// ============================================================

function initGalleryAnimations() {
    // Gallery items already animate via CSS. Nothing extra needed
}


// ============================================================
// PAGE 3: LETTER / ENVELOPE
// ============================================================

let letterPageInitialized = false;

function initLetterPage() {
    if (letterPageInitialized) return;
    letterPageInitialized = true;

    initFloatingHearts();

    const envelope = document.getElementById('envelope');
    const envelopeContainer = document.getElementById('envelope-container');
    const letterContainer = document.getElementById('letter-container');

    envelopeContainer.addEventListener('click', () => {
        if (envelope.classList.contains('opened')) return;

        // Open envelope animation
        envelope.classList.add('opened');

        // After flap opens, slide envelope up and show letter
        setTimeout(() => {
            envelopeContainer.style.transition = 'all 0.8s cubic-bezier(0.34,1.56,0.64,1)';
            envelopeContainer.style.transform = 'translateY(-30px) scale(0.6)';
            envelopeContainer.style.opacity = '0';

            setTimeout(() => {
                envelopeContainer.style.display = 'none';
                letterContainer.style.display = 'flex';
                letterContainer.style.flexDirection = 'column';
                letterContainer.style.alignItems = 'center';
            }, 600);
        }, 800);
    });
}

function initFloatingHearts() {
    const canvas = document.getElementById('hearts-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const hearts = [];
    for (let i = 0; i < 25; i++) {
        hearts.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 12 + 6,
            speedY: -(Math.random() * 0.5 + 0.2),
            speedX: Math.random() * 0.4 - 0.2,
            alpha: Math.random() * 0.4 + 0.1,
            color: ['#ff6ec7', '#f472b6', '#a855f7', '#ec4899'][Math.floor(Math.random() * 4)],
        });
    }

    function drawHeart(ctx, x, y, size, color, alpha) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y + size / 4);
        ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
        ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.7, x, y + size);
        ctx.bezierCurveTo(x, y + size * 0.7, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
        ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
        ctx.fill();
        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        hearts.forEach(h => {
            h.y += h.speedY;
            h.x += h.speedX;
            if (h.y < -20) { h.y = canvas.height + 20; h.x = Math.random() * canvas.width; }
            drawHeart(ctx, h.x, h.y, h.size, h.color, h.alpha);
        });
        requestAnimationFrame(animate);
    }
    animate();
}


// ============================================================
// PAGE 4: PUZZLE
// ============================================================

let puzzleInitialized = false;
let moveCount = 0;
const GRID = 3;
let tiles = [];
let emptyIndex = GRID * GRID - 1;

function initPuzzle() {
    if (puzzleInitialized) return;
    puzzleInitialized = true;

    const board = document.getElementById('puzzle-board');
    if (!board) return;

    // Create tiles array [0..8], 8 = empty
    tiles = [];
    for (let i = 0; i < GRID * GRID; i++) tiles.push(i);

    // Shuffle (ensure solvable)
    do { shuffleArray(tiles); } while (!isSolvable(tiles) || isSolved(tiles));

    emptyIndex = tiles.indexOf(GRID * GRID - 1);
    moveCount = 0;
    updateMoveCount();

    // Small delay so CSS layout is fully computed before measuring
    requestAnimationFrame(() => {
        const boardSize = board.offsetWidth || 270;
        renderBoard(board, boardSize);
    });

    // Re-render on resize so tiles stay aligned
    window.addEventListener('resize', () => {
        const boardSize = board.offsetWidth || 270;
        renderBoard(board, boardSize);
    });

    // Wire up Hint button
    const hintBtn = document.getElementById('hint-btn');
    if (hintBtn) {
        hintBtn.addEventListener('click', handleHint);
    }
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function isSolvable(arr) {
    let inversions = 0;
    const flat = arr.filter(v => v !== GRID * GRID - 1);
    for (let i = 0; i < flat.length; i++) {
        for (let j = i + 1; j < flat.length; j++) {
            if (flat[i] > flat[j]) inversions++;
        }
    }
    if (GRID % 2 === 1) return inversions % 2 === 0;
    const emptyRow = Math.floor(arr.indexOf(GRID * GRID - 1) / GRID);
    return (inversions + emptyRow) % 2 === 1;
}

function isSolved(arr) {
    for (let i = 0; i < arr.length; i++) { if (arr[i] !== i) return false; }
    return true;
}

function renderBoard(board, boardSize) {
    board.innerHTML = '';
    const tileSize = (boardSize - (GRID + 1) * 4) / GRID;

    tiles.forEach((val, idx) => {
        const tile = document.createElement('div');
        tile.classList.add('puzzle-tile');
        if (val === GRID * GRID - 1) {
            tile.classList.add('empty');
        } else {
            const row = Math.floor(val / GRID);
            const col = val % GRID;
            tile.style.backgroundImage = 'url(puzzle1.jpeg)';
            tile.style.backgroundPosition = `-${col * tileSize}px -${row * tileSize}px`;
            tile.style.backgroundSize = `${boardSize - 8}px ${boardSize - 8}px`;
        }

        tile.addEventListener('click', () => handleTileClick(idx, board, boardSize));
        board.appendChild(tile);
    });
}

function handleTileClick(idx, board, boardSize) {
    const row = Math.floor(idx / GRID), col = idx % GRID;
    const eRow = Math.floor(emptyIndex / GRID), eCol = emptyIndex % GRID;

    const isAdjacent = (Math.abs(row - eRow) + Math.abs(col - eCol)) === 1;
    if (!isAdjacent) return;

    // Swap
    [tiles[idx], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[idx]];
    emptyIndex = idx;
    moveCount++;
    updateMoveCount();

    renderBoard(board, boardSize);

    // Check win
    if (isSolved(tiles)) {
        setTimeout(() => onPuzzleSolved(), 400);
    }
}

function updateMoveCount() {
    const el = document.getElementById('move-count');
    if (el) el.textContent = moveCount;
}

// ===== BFS PUZZLE SOLVER FOR HINT =====
let cachedSolution = null;   // cached array of tile indices to click
let cachedStateKey = null;   // state when solution was computed

function getStateKey() {
    return tiles.join(',');
}

function solvePuzzleBFS() {
    const target = [];
    for (let i = 0; i < GRID * GRID; i++) target.push(i);
    const targetStr = target.join(',');

    const startStr = tiles.join(',');
    if (startStr === targetStr) return []; // already solved

    // BFS
    const queue = [{ tiles: [...tiles], empty: emptyIndex, moves: [] }];
    const visited = new Set();
    visited.add(startStr);

    while (queue.length > 0) {
        const current = queue.shift();
        const row = Math.floor(current.empty / GRID);
        const col = current.empty % GRID;

        // Possible neighbors: up, down, left, right
        const neighbors = [];
        if (row > 0) neighbors.push(current.empty - GRID);
        if (row < GRID - 1) neighbors.push(current.empty + GRID);
        if (col > 0) neighbors.push(current.empty - 1);
        if (col < GRID - 1) neighbors.push(current.empty + 1);

        for (const n of neighbors) {
            const newTiles = [...current.tiles];
            // Swap empty with neighbor
            [newTiles[current.empty], newTiles[n]] = [newTiles[n], newTiles[current.empty]];
            const key = newTiles.join(',');

            if (key === targetStr) {
                return [...current.moves, n]; // solution found
            }

            if (!visited.has(key)) {
                visited.add(key);
                queue.push({ tiles: newTiles, empty: n, moves: [...current.moves, n] });
            }
        }
    }
    return []; // shouldn't happen for solvable puzzles
}

function handleHint() {
    if (isSolved(tiles)) return;

    const board = document.getElementById('puzzle-board');
    if (!board) return;
    const boardSize = board.offsetWidth || 270;

    const currentKey = getStateKey();

    // Recalculate if no cached solution or state changed since last cache
    if (!cachedSolution || cachedSolution.length === 0 || cachedStateKey !== currentKey) {
        const hintBtn = document.getElementById('hint-btn');
        if (hintBtn) {
            hintBtn.disabled = true;
            hintBtn.textContent = '⏳ Solving...';
        }

        // Use setTimeout to let UI update before heavy BFS
        setTimeout(() => {
            cachedSolution = solvePuzzleBFS();
            cachedStateKey = currentKey;

            if (hintBtn) {
                hintBtn.disabled = false;
                hintBtn.textContent = '💡 Hint';
            }

            // Execute first move
            executeHintMove(board, boardSize);
        }, 50);
    } else {
        executeHintMove(board, boardSize);
    }
}

function executeHintMove(board, boardSize) {
    if (!cachedSolution || cachedSolution.length === 0) return;

    const nextMove = cachedSolution.shift(); // index to click
    cachedStateKey = null; // invalidate cache after move

    // Perform the swap
    [tiles[nextMove], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[nextMove]];
    emptyIndex = nextMove;
    moveCount++;
    updateMoveCount();
    renderBoard(board, boardSize);

    // Update cached state key to match new state
    cachedStateKey = getStateKey();

    // Check win
    if (isSolved(tiles)) {
        setTimeout(() => onPuzzleSolved(), 400);
    }
}

function onPuzzleSolved() {
    const puzzleSection = document.getElementById('puzzle-section');
    const celebSection = document.getElementById('celebration-section');
    if (!puzzleSection || !celebSection) return;

    puzzleSection.style.transition = 'all 0.6s ease';
    puzzleSection.style.opacity = '0';
    puzzleSection.style.transform = 'scale(0.9)';

    setTimeout(() => {
        puzzleSection.style.display = 'none';
        celebSection.style.display = 'block';
        initFireworks();
        initCelebrationBalloons();
    }, 600);
}// ===== FIREWORKS — SPECTACULAR =====
function initFireworks() {
    const canvas = document.getElementById('fireworks-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Rich neon palette
    const palette = [
        '#ff006e', '#ff6ec7', '#ff3dac',
        '#ffd60a', '#fbbf24', '#fb923c',
        '#00f5ff', '#22d3ee', '#06b6d4',
        '#bd00ff', '#a855f7', '#c084fc',
        '#00ff94', '#34d399', '#10b981',
        '#ff4500', '#ef4444', '#f97316',
        '#ffffff', '#e0e7ff',
    ];

    const rockets = [];
    const particles = [];
    let frameCount = 0;

    function randColor() { return palette[Math.floor(Math.random() * palette.length)]; }

    // ---- ROCKET ----
    function Rocket() {
        this.x = canvas.width * 0.1 + Math.random() * canvas.width * 0.8;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height * 0.42 + 60;
        this.speed = Math.random() * 5 + 7;
        this.color = randColor();
        this.trail = [];
        this.size = Math.random() * 2 + 2.5;
    }

    // ---- PARTICLE: type = 'circle' | 'star' | 'ring' ----
    function Particle(x, y, color, type) {
        this.x = x; this.y = y;
        this.type = type || 'circle';
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const spd = this.type === 'ring' ? Math.random() * 2 + 4 : Math.random() * 9 + 2;
        this.vx = Math.cos(angle) * spd;
        this.vy = Math.sin(angle) * spd - Math.random() * 2;
        this.alpha = 1;
        this.decay = Math.random() * 0.018 + 0.012;  // faster decay = fewer alive at once
        this.size = this.type === 'ring' ? Math.random() * 4 + 4 : Math.random() * 6 + 2;
        this.gravity = this.type === 'ring' ? 0.02 : 0.09;
    }

    function drawStar(x, y, r, color, alpha) {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const oa = (i * 4 * Math.PI) / 5 - Math.PI / 2;
            const ia = oa + Math.PI / 5;
            if (i === 0) ctx.moveTo(x + r * Math.cos(oa), y + r * Math.sin(oa));
            else ctx.lineTo(x + r * Math.cos(oa), y + r * Math.sin(oa));
            ctx.lineTo(x + r * 0.42 * Math.cos(ia), y + r * 0.42 * Math.sin(ia));
        }
        ctx.closePath(); ctx.fill();
    }

    function spawnExplosion(x, y, baseColor) {
        // Cap total pool so we never exceed ~240
        if (particles.length > 200) return;
        const burst = [baseColor, randColor(), randColor()];
        const total = 60 + Math.floor(Math.random() * 25);  // 60-85 (was 110-150)
        for (let j = 0; j < total; j++) {
            const c = burst[j % burst.length];
            const t = j < 8 ? 'star' : j < 15 ? 'ring' : 'circle';
            particles.push(new Particle(x, y, c, t));
        }
    }

    function update() {
        frameCount++;
        ctx.fillStyle = 'rgba(0,0,0,0.13)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Spawn rockets every 20 frames (less frequent = smoother)
        if (frameCount % 20 === 0) {
            const n = 1 + Math.floor(Math.random() * 2);  // 1-2 rockets (was 2-3)
            for (let b = 0; b < n; b++) rockets.push(new Rocket());
        }

        // Rockets
        for (let i = rockets.length - 1; i >= 0; i--) {
            const f = rockets[i];
            f.trail.push({ x: f.x, y: f.y });
            if (f.trail.length > 10) f.trail.shift();
            f.y -= f.speed;

            // Draw trail without shadowBlur (huge perf win)
            f.trail.forEach((t, idx) => {
                const ratio = idx / f.trail.length;
                ctx.beginPath();
                ctx.arc(t.x, t.y, f.size * ratio, 0, Math.PI * 2);
                ctx.fillStyle = f.color;
                ctx.globalAlpha = ratio * 0.75;
                ctx.fill();
            });
            ctx.globalAlpha = 1;

            if (f.y <= f.targetY) {
                spawnExplosion(f.x, f.y, f.color);
                rockets.splice(i, 1);
            }
        }

        // Particles
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx; p.y += p.vy;
            p.vy += p.gravity;
            p.vx *= 0.98;
            p.alpha -= p.decay;
            if (p.alpha <= 0) { particles.splice(i, 1); continue; }

            const a = Math.max(0, p.alpha);

            if (p.type === 'star') {
                drawStar(p.x, p.y, p.size, p.color, a);
            } else if (p.type === 'ring') {
                ctx.globalAlpha = a * 0.7;
                ctx.strokeStyle = p.color;
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * (1.5 + (1 - a) * 3), 0, Math.PI * 2);
                ctx.stroke();
                ctx.globalAlpha = 1;
            } else {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = a;
                ctx.fill();
            }
        }
        ctx.globalAlpha = 1;

        requestAnimationFrame(update);
    }

    // Fire 3 rockets immediately
    for (let k = 0; k < 3; k++) setTimeout(() => rockets.push(new Rocket()), k * 200);
    update();
}

function initCelebrationBalloons() {
    const page = document.getElementById('page-4');
    if (!page) return;

    const colors = [
        'linear-gradient(135deg,#ff6b9d,#ff3d71)', 'linear-gradient(135deg,#a78bfa,#7c3aed)',
        'linear-gradient(135deg,#fbbf24,#f59e0b)', 'linear-gradient(135deg,#34d399,#059669)',
        'linear-gradient(135deg,#f472b6,#ec4899)', 'linear-gradient(135deg,#22d3ee,#06b6d4)',
    ];

    let container = page.querySelector('.balloons-container');
    if (!container) {
        container = document.createElement('div');
        container.classList.add('balloons-container');
        container.style.zIndex = '3';
        page.appendChild(container);
    }

    function spawn() {
        const b = document.createElement('div');
        b.classList.add('balloon');
        const c = colors[Math.floor(Math.random() * colors.length)];
        const s = Math.random() * 20 + 35;
        b.style.background = c; b.style.width = s + 'px'; b.style.height = (s * 1.2) + 'px';
        b.style.left = Math.random() * 90 + 5 + '%';
        b.style.animationDuration = (Math.random() * 8 + 10) + 's';
        b.style.animationDelay = (Math.random() * 1) + 's';
        const shine = document.createElement('div'); shine.classList.add('balloon-shine');
        b.appendChild(shine);
        container.appendChild(b);
        const dur = parseFloat(b.style.animationDuration) * 1000 + parseFloat(b.style.animationDelay) * 1000 + 500;
        setTimeout(() => b.remove(), dur);
    }

    for (let i = 0; i < 8; i++) setTimeout(() => spawn(), i * 300);
    setInterval(spawn, 2000);
}


// ============================================================
// PAGE 5: SPARKLE BACKGROUND
// ============================================================

function initSparkleBg() {
    const canvas = document.getElementById('sparkle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const sparkles = [];
    for (let i = 0; i < 60; i++) {
        sparkles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            alpha: Math.random(),
            alphaSpeed: Math.random() * 0.02 + 0.005,
            alphaDir: 1,
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        sparkles.forEach(s => {
            s.alpha += s.alphaSpeed * s.alphaDir;
            if (s.alpha >= 1) { s.alpha = 1; s.alphaDir = -1; }
            if (s.alpha <= 0.1) { s.alpha = 0.1; s.alphaDir = 1; }

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(244, 114, 182, ${s.alpha * 0.6})`;
            ctx.fill();

            if (s.size > 2) {
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.size * 3, 0, Math.PI * 2);
                const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 3);
                g.addColorStop(0, `rgba(244, 114, 182, ${s.alpha * 0.2})`);
                g.addColorStop(1, 'transparent');
                ctx.fillStyle = g;
                ctx.fill();
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
}


// ============================================================
// PAGE 6: FAREWELL
// ============================================================

function initFarewellPage() {
    initStars();
    createFloatingElements();
}

function initStars() {
    const canvas = document.getElementById('stars-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = [];
    for (let i = 0; i < 180; i++) {
        stars.push({
            x: Math.random() * canvas.width, y: Math.random() * canvas.height,
            radius: Math.random() * 1.8 + 0.3, alpha: Math.random(),
            alphaSpeed: Math.random() * 0.008 + 0.002, alphaDir: 1,
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach(s => {
            s.alpha += s.alphaSpeed * s.alphaDir;
            if (s.alpha >= 1) { s.alpha = 1; s.alphaDir = -1; }
            if (s.alpha <= 0.1) { s.alpha = 0.1; s.alphaDir = 1; }

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
            ctx.fill();

            if (s.radius > 1.2) {
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.radius * 3, 0, Math.PI * 2);
                const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius * 3);
                g.addColorStop(0, `rgba(200,180,255,${s.alpha * 0.3})`);
                g.addColorStop(1, 'transparent');
                ctx.fillStyle = g;
                ctx.fill();
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
}

function createFloatingElements() {
    const container = document.getElementById('floating-elements');
    if (!container) return;

    const bColors = ['rgba(100,80,180,.5)', 'rgba(140,80,200,.4)', 'rgba(80,60,160,.45)', 'rgba(160,100,220,.35)'];

    function spawnHeart() {
        const h = document.createElement('div');
        h.classList.add('floating-heart');
        h.style.fontSize = (Math.random() * 18 + 14) + 'px';
        h.style.left = Math.random() * 100 + '%';
        h.style.animationDuration = (Math.random() * 8 + 10) + 's';
        h.style.animationDelay = (Math.random() * 2) + 's';
        h.innerHTML = ['💜', '💗', '💕', '💖'][Math.floor(Math.random() * 4)];
        container.appendChild(h);
        setTimeout(() => h.remove(), 20000);
    }

    function spawnBalloon() {
        const b = document.createElement('div');
        b.classList.add('floating-balloon-p6');
        b.style.background = bColors[Math.floor(Math.random() * bColors.length)];
        b.style.left = Math.random() * 100 + '%';
        const sc = Math.random() * 0.6 + 0.7;
        b.style.width = (30 * sc) + 'px'; b.style.height = (38 * sc) + 'px';
        b.style.animationDuration = (Math.random() * 10 + 12) + 's';
        b.style.animationDelay = (Math.random() * 3) + 's';
        container.appendChild(b);
        setTimeout(() => b.remove(), 25000);
    }

    function spawnSparkle() {
        const isCross = Math.random() > 0.5;
        const s = document.createElement('div');
        s.classList.add(isCross ? 'sparkle-cross' : 'sparkle');
        s.style.left = Math.random() * 100 + '%';
        s.style.top = Math.random() * 100 + '%';
        s.style.animationDuration = (Math.random() * 3 + 2) + 's';
        s.style.animationDelay = (Math.random() * 2) + 's';
        if (isCross) { const sz = Math.random() * 8 + 8; s.style.width = sz + 'px'; s.style.height = sz + 'px'; }
        container.appendChild(s);
        setTimeout(() => s.remove(), 8000);
    }

    for (let i = 0; i < 8; i++) spawnHeart();
    for (let i = 0; i < 5; i++) spawnBalloon();
    for (let i = 0; i < 15; i++) spawnSparkle();
    setInterval(spawnHeart, 2000);
    setInterval(spawnBalloon, 3500);
    setInterval(spawnSparkle, 1200);
}


// ============================================================
// INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // Page 1 animations
    initConfetti();
    createBalloons();

    // Global resize handler for all canvases
    window.addEventListener('resize', () => {
        document.querySelectorAll('canvas').forEach(c => {
            if (c.id) {
                c.width = window.innerWidth;
                c.height = window.innerHeight;
            }
        });
    });

    // ===== GLOBAL RIPPLE + GLOW on all nav buttons =====
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn, .cta-button');
        if (!btn) return;

        // Create ripple
        const ripple = document.createElement('span');
        ripple.classList.add('btn-ripple');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });

    // Final page: Open note button
    const openNoteBtn = document.getElementById('open-note-btn');
    if (openNoteBtn) {
        openNoteBtn.addEventListener('click', () => {
            openNoteBtn.style.transform = 'scale(0.95)';
            setTimeout(() => { openNoteBtn.style.transform = ''; }, 150);
            setTimeout(() => {
                alert('💖 You are the most amazing person, Teju akka🥺🫶🏻! Never forget how special you are. I\'m always here for you! Happy Birthday once again! 🎂🥳💕');
            }, 300);
        });
    }
});
