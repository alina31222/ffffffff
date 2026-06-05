// ============================================================
// КОНФИГУРАЦИЯ
// ============================================================
const CONFIG = {
  W: 800,
  H: 500,
  PLAYER_Y: 430,
  CAR_WIDTH: 110,
  CAR_HEIGHT: 36,
  WHEEL_RADIUS: 11,
  CAR_SPEED: 380,
  SLOW_CAR_SPEED: 180,
  ITEM_SIZE: 32,
  FALL_SPEED: 200,
  SLOW_FALL_SPEED: 100,
  SPAWN_INTERVAL: 0.7,
  MAX_ITEMS: 8,
  WIN_SCORE: 20,
  LOSE_SCORE: -5,
  SLOW_DURATION: 1.0,
};

// ============================================================
// ЗАГРУЗЧИК ИЗОБРАЖЕНИЙ С ЗАГЛУШКАМИ
// ============================================================
const images = {};

function drawFallback_carBody(ctx, w, h) {
  ctx.fillStyle = '#4488cc';
  roundRect(ctx, 4, 14, w - 8, h - 24, 8);
  ctx.fill();
  ctx.fillStyle = '#336699';
  roundRect(ctx, 8, 18, w - 16, h - 32, 6);
  ctx.fill();
  ctx.fillStyle = '#88bbee';
  roundRect(ctx, 20, 8, 24, 14, 4);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 1;
  ctx.strokeText('кузов', 12, 44);
}

function drawFallback_wheel(ctx, w, h) {
  const cx = w / 2, cy = h / 2, r = 18;
  ctx.fillStyle = '#333';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#555';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#888';
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#666';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.stroke();
  }
}

function drawFallback_apple(ctx, w, h, color, label) {
  const cx = w / 2, cy = h / 2 + 4;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(cx - 1.5, cy - 24, 3, 10);
  ctx.fillStyle = '#2a6a2a';
  ctx.beginPath();
  ctx.ellipse(cx + 8, cy - 18, 6, 3, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, cx, cy + 24);
}

function drawFallback_appleRed(ctx, w, h) { drawFallback_apple(ctx, w, h, '#dd3333', 'яблоко'); }
function drawFallback_appleGreen(ctx, w, h) { drawFallback_apple(ctx, w, h, '#33aa33', 'лайм'); }
function drawFallback_appleGold(ctx, w, h) { drawFallback_apple(ctx, w, h, '#ffcc00', 'золотое'); }

function drawFallback_can(ctx, w, h) {
  const cx = w / 2;
  ctx.fillStyle = '#cc6633';
  roundRect(ctx, cx - 14, 12, 28, 36, 4);
  ctx.fill();
  ctx.fillStyle = '#884422';
  roundRect(ctx, cx - 10, 8, 20, 8, 3);
  ctx.fill();
  ctx.fillStyle = '#666';
  roundRect(ctx, cx - 4, 6, 8, 4, 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('канистра', cx, 50);
}

function drawFallback_grass(ctx, w, h) {
  ctx.fillStyle = '#4a8a3a';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#5a9a4a';
  for (let i = 0; i < w; i += 8) {
    ctx.fillRect(i, 0, 3, h - Math.random() * 8);
  }
}

function drawFallback_tree(ctx, w, h) {
  ctx.fillStyle = '#5a3a1a';
  ctx.fillRect(w / 2 - 6, h / 2, 12, h / 2 - 10);
  ctx.fillStyle = '#2a6a2a';
  ctx.beginPath();
  ctx.moveTo(w / 2, -2);
  ctx.lineTo(w / 2 + 34, h / 2 + 6);
  ctx.lineTo(w / 2 - 34, h / 2 + 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a8a3a';
  ctx.beginPath();
  ctx.moveTo(w / 2, 8);
  ctx.lineTo(w / 2 + 28, h / 2 + 2);
  ctx.lineTo(w / 2 - 28, h / 2 + 2);
  ctx.closePath();
  ctx.fill();
}

function drawFallback_cloud(ctx, w, h) {
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath();
  ctx.arc(w * 0.35, h * 0.55, 16, 0, Math.PI * 2);
  ctx.arc(w * 0.55, h * 0.5, 20, 0, Math.PI * 2);
  ctx.arc(w * 0.75, h * 0.55, 16, 0, Math.PI * 2);
  ctx.arc(w * 0.5, h * 0.65, 14, 0, Math.PI * 2);
  ctx.arc(w * 0.6, h * 0.7, 12, 0, Math.PI * 2);
  ctx.fill();
}

function drawFallback_mud(ctx, w, h) {
  ctx.fillStyle = '#6a4a2a';
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2, 22, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a5a3a';
  ctx.beginPath();
  ctx.ellipse(w / 2 - 6, h / 2 - 4, 10, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3a1a';
  ctx.beginPath();
  ctx.ellipse(w / 2 + 8, h / 2 + 4, 8, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('грязь', w / 2, h - 6);
}

function drawFallback_sun(ctx, w, h) {
  const cx = w / 2, cy = h / 2, r = 18;
  ctx.fillStyle = '#ffee00';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffcc00';
  ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r + 4), cy + Math.sin(a) * (r + 4));
    ctx.lineTo(cx + Math.cos(a) * (r + 14), cy + Math.sin(a) * (r + 14));
    ctx.stroke();
  }
}

function drawFallback_shadow(ctx, w, h) {
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(w / 2, h / 2, w / 2 - 4, 10, 0, 0, Math.PI * 2);
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

const ASSET_DEFS = [
  { id: 'car_body',  src: 'assets/images/car_body.png',  draw: drawFallback_carBody },
  { id: 'car_wheel', src: 'assets/images/car_wheel.png',  draw: drawFallback_wheel },
  { id: 'apple_red', src: 'assets/images/apple_red.png',  draw: drawFallback_appleRed },
  { id: 'apple_green', src: 'assets/images/apple_green.png', draw: drawFallback_appleGreen },
  { id: 'apple_gold', src: 'assets/images/apple_gold.png', draw: drawFallback_appleGold },
  { id: 'can',       src: 'assets/images/can.png',        draw: drawFallback_can },
  { id: 'grass',     src: 'assets/images/grass.png',      draw: drawFallback_grass },
  { id: 'tree',      src: 'assets/images/tree.png',       draw: drawFallback_tree },
  { id: 'cloud',     src: 'assets/images/cloud.png',      draw: drawFallback_cloud },
  { id: 'mud',       src: 'assets/images/mud.png',        draw: drawFallback_mud },
  { id: 'sun',       src: 'assets/images/sun.png',        draw: drawFallback_sun },
  { id: 'shadow',    src: 'assets/images/shadow.png',     draw: drawFallback_shadow },
];

function loadImage(asset) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      const c = document.createElement('canvas');
      c.width = 64; c.height = 64;
      const cx = c.getContext('2d');
      cx.clearRect(0, 0, 64, 64);
      asset.draw(cx, 64, 64);
      const fallback = new Image();
      fallback.onload = () => resolve(fallback);
      fallback.onerror = () => {
        const dummy = new Image();
        dummy.width = 32; dummy.height = 32;
        resolve(dummy);
      };
      fallback.src = c.toDataURL();
    };
    img.src = asset.src;
  });
}

// ============================================================
// СОСТОЯНИЕ ИГРЫ
// ============================================================
const C = CONFIG;
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayScore = document.getElementById('overlayScore');
const restartBtn = document.getElementById('restartBtn');

const game = {
  state: 'loading',
  score: 0,
  win: false,
  carX: C.W / 2,
  wheelAngle: 0,
  moving: false,
  keys: { left: false, right: false },
  items: [],
  clouds: [],
  effects: [],
  flashAlpha: 0,
  slowTimer: 0,
  spawnTimer: 0,
  ladybug: { x: 200, y: 150, vx: 25, vy: 18, t: 0 },
  treePositions: [80, 700],
  lastTime: 0,
};

// ============================================================
// УТИЛИТЫ
// ============================================================
function rand(min, max) { return Math.random() * (max - min) + min; }
function randInt(min, max) { return Math.floor(rand(min, max + 1)); }

// ============================================================
// ПРЕДМЕТЫ
// ============================================================
const ITEM_POOL = [
  { type: 'apple_red',   points: 1,  weight: 70, imgKey: 'apple_red',   color: '#dd3333', label: 'Яблоко' },
  { type: 'apple_green', points: 3,  weight: 20, imgKey: 'apple_green', color: '#33aa33', label: 'Лайм' },
  { type: 'apple_gold',  points: 5,  weight: 5,  imgKey: 'apple_gold',  color: '#ffcc00', label: 'Золотое' },
  { type: 'can',         points: 1,  weight: 5,  imgKey: 'can',         color: '#cc6633', label: 'Канистра', isCanister: true },
];

const MUD_WEIGHT = 7; // chance out of 100+7 to spawn mud instead

function pickItemType() {
  const roll = Math.random() * 100;
  let cum = 0;
  for (const p of ITEM_POOL) {
    cum += p.weight;
    if (roll < cum) return p;
  }
  return ITEM_POOL[0];
}

function spawnItem(forceMud) {
  if (game.items.length >= C.MAX_ITEMS) return;

  let template;
  if (forceMud) {
    template = {
      type: 'mud', points: 0, imgKey: 'mud', color: '#6a4a2a', label: 'Грязь', isMud: true
    };
  } else {
    template = pickItemType();
  }

  const size = template.type === 'mud' ? 38 : C.ITEM_SIZE;
  const item = {
    ...template,
    x: rand(40, C.W - 40),
    y: -size,
    size: size,
    speed: C.FALL_SPEED,
    alive: true,
    collecting: false,
    collectTimer: 0,
    scale: 1,
    sparkles: null,
  };
  game.items.push(item);
}

// ============================================================
// ЭФФЕКТЫ
// ============================================================
function addSparkles(x, y, color) {
  const sparks = [];
  for (let i = 0; i < 3; i++) {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(60, 120);
    sparks.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.35,
      maxLife: 0.35,
      size: rand(4, 8),
      color: color || '#ffdd44',
    });
  }
  return sparks;
}

// ============================================================
// ЗАПУСК / СБРОС
// ============================================================
function resetGame() {
  game.score = 0;
  game.win = false;
  game.state = 'playing';
  game.carX = C.W / 2;
  game.wheelAngle = 0;
  game.moving = false;
  game.items = [];
  game.effects = [];
  game.flashAlpha = 0;
  game.slowTimer = 0;
  game.spawnTimer = 0;
  game.lastTime = performance.now();
  overlay.classList.remove('open');

  // Initial clouds
  game.clouds = [
    { x: 100, y: 60, w: 80, speed: 12 },
    { x: 350, y: 100, w: 100, speed: 10 },
    { x: 600, y: 70, w: 70, speed: 14 },
  ];

  // Spawn a few items immediately
  for (let i = 0; i < 3; i++) {
    const item = createStartItem(i);
    game.items.push(item);
  }
}

function createStartItem(index) {
  const template = pickItemType();
  const item = {
    ...template,
    x: rand(40, C.W - 40),
    y: -C.ITEM_SIZE - index * 80,
    size: C.ITEM_SIZE,
    speed: C.FALL_SPEED,
    alive: true,
    collecting: false,
    collectTimer: 0,
    scale: 1,
    sparkles: null,
  };
  return item;
}

// ============================================================
// ОБНОВЛЕНИЕ
// ============================================================
function update(dt) {
  if (game.state !== 'playing') return;

  // --- Замедление от грязи ---
  if (game.slowTimer > 0) {
    game.slowTimer -= dt;
  }

  const carSpeed = (game.slowTimer > 0) ? C.SLOW_CAR_SPEED : C.CAR_SPEED;

  // --- Машинка ---
  let moveDir = 0;
  if (game.keys.left) moveDir -= 1;
  if (game.keys.right) moveDir += 1;

  game.moving = moveDir !== 0;
  if (game.moving) {
    game.carX += moveDir * carSpeed * dt;
    game.carX = Math.max(C.CAR_WIDTH / 2, Math.min(C.W - C.CAR_WIDTH / 2, game.carX));
    game.wheelAngle += moveDir * carSpeed * dt * 0.08;
  }

  // --- Спавн предметов ---
  game.spawnTimer += dt;
  if (game.spawnTimer >= C.SPAWN_INTERVAL) {
    game.spawnTimer -= C.SPAWN_INTERVAL;
    const mudRoll = Math.random() * (100 + MUD_WEIGHT);
    if (mudRoll < MUD_WEIGHT) {
      spawnItem(true);
    } else {
      spawnItem(false);
    }
  }

  // --- Предметы ---
  for (let i = game.items.length - 1; i >= 0; i--) {
    const item = game.items[i];
    if (!item.alive) {
      game.items.splice(i, 1);
      continue;
    }

    if (item.collecting) {
      item.collectTimer -= dt;
      item.scale = Math.max(0, item.collectTimer / 0.3);
      if (item.sparkles) {
        for (const s of item.sparkles) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= dt;
        }
      }
      if (item.collectTimer <= 0) {
        game.items.splice(i, 1);
      }
      continue;
    }

    // Падение
    item.y += item.speed * dt;

    // Коллизия с машинкой
    if (checkCollision(item)) {
      collectItem(item, i);
      continue;
    }

    // Пролёт мимо (штраф)
    if (item.y > C.H + item.size) {
      if (!item.isMud) {
        game.score -= 1;
        game.flashAlpha = 0.6;
        showFloatingText(item.x, C.H - 40, '-1', '#ff4444');
      }
      game.items.splice(i, 1);
      checkGameOver();
    }
  }

  // --- Облака ---
  for (const cloud of game.clouds) {
    cloud.x += cloud.speed * dt;
    if (cloud.x > C.W + cloud.w) {
      cloud.x = -cloud.w * 2;
      cloud.y = rand(30, 160);
    }
  }

  // --- Божья коровка ---
  game.ladybug.x += game.ladybug.vx * dt;
  game.ladybug.y += game.ladybug.vy * dt;
  game.ladybug.t += dt;
  if (game.ladybug.x < 20 || game.ladybug.x > C.W - 20) game.ladybug.vx *= -1;
  if (game.ladybug.y < 30 || game.ladybug.y > C.H - 100) game.ladybug.vy *= -1;
  game.ladybug.vy += Math.sin(game.ladybug.t * 3) * 15 * dt;

  // --- Эффекты ---
  for (let i = game.effects.length - 1; i >= 0; i--) {
    const e = game.effects[i];
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    e.life -= dt;
    if (e.life <= 0) {
      game.effects.splice(i, 1);
    }
  }

  // --- Вспышка ---
  if (game.flashAlpha > 0) {
    game.flashAlpha -= dt / 0.2;
    if (game.flashAlpha < 0) game.flashAlpha = 0;
  }

  // Проверка победы/поражения
  checkGameOver();
}

function checkCollision(item) {
  const carLeft = game.carX - C.CAR_WIDTH / 2 + 10;
  const carRight = game.carX + C.CAR_WIDTH / 2 - 10;
  const carTop = C.PLAYER_Y + 5;
  const carBottom = C.PLAYER_Y + C.CAR_HEIGHT - 5;

  const itemLeft = item.x - item.size / 2 + 4;
  const itemRight = item.x + item.size / 2 - 4;
  const itemTop = item.y - item.size / 2 + 4;
  const itemBottom = item.y + item.size / 2 - 4;

  return carLeft < itemRight && carRight > itemLeft &&
         carTop < itemBottom && carBottom > itemTop;
}

function collectItem(item, index) {
  if (item.isMud) {
    game.slowTimer = C.SLOW_DURATION;
    const sparks = addSparkles(item.x, item.y, '#8B4513');
    game.effects.push(...sparks);
    game.items.splice(index, 1);
    showFloatingText(item.x, item.y - 20, 'Медленно!', '#8B4513');
    return;
  }

  // Обычный предмет
  game.score += item.points;

  // Анимация сбора: уменьшение + искры
  item.collecting = true;
  item.collectTimer = 0.3;
  item.scale = 1;
  item.sparkles = addSparkles(item.x, item.y, '#ffdd44');
  game.effects.push(...item.sparkles);

  showFloatingText(item.x, item.y - 20, `+${item.points}`, '#44ff44');

  checkGameOver();
}

function showFloatingText(x, y, text, color) {
  game.effects.push({
    x, y, vx: 0, vy: -60, life: 0.8, maxLife: 0.8,
    text, color, size: 18, isText: true,
  });
}

function checkGameOver() {
  if (game.state !== 'playing') return;

  if (game.score >= C.WIN_SCORE) {
    game.win = true;
    game.state = 'gameover';
    showOverlay('ПОБЕДА!', `Собрано ${game.score} очков!`, false);
  } else if (game.score <= C.LOSE_SCORE) {
    game.win = false;
    game.state = 'gameover';
    showOverlay('ПОРАЖЕНИЕ', `Очки: ${game.score}`, true);
  }
}

function showOverlay(title, scoreText, isLose) {
  overlayTitle.textContent = title;
  overlayTitle.className = isLose ? 'lose' : '';
  overlayScore.textContent = scoreText;
  overlay.classList.add('open');
}

// ============================================================
// ОТРИСОВКА
// ============================================================
function render() {
  ctx.clearRect(0, 0, C.W, C.H);

  // --- Небо ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, C.H);
  skyGrad.addColorStop(0, '#4a90d9');
  skyGrad.addColorStop(0.6, '#87CEEB');
  skyGrad.addColorStop(1, '#b8d4e8');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, C.W, C.H);

  // --- Солнце ---
  drawSun();

  // --- Облака ---
  drawClouds();

  // --- Деревья ---
  drawTrees();

  // --- Трава ---
  drawGrass();

  // --- Тень ---
  drawShadow();

  // --- Машинка ---
  drawCar();

  // --- Предметы ---
  drawItems();

  // --- Божья коровка ---
  drawLadybug();

  // --- Эффекты (текст, искры) ---
  drawEffects();

  // --- UI (счёт) ---
  drawUI();

  // --- Вспышка штрафа ---
  if (game.flashAlpha > 0) {
    ctx.fillStyle = `rgba(255, 0, 0, ${game.flashAlpha})`;
    ctx.fillRect(0, 0, C.W, C.H);
  }
}

function drawSun() {
  const img = images.sun;
  const sx = C.W - 80, sy = 20, sw = 50, sh = 50;
  if (img && img.width > 1) {
    ctx.drawImage(img, sx, sy, sw, sh);
  } else {
    ctx.save();
    ctx.translate(sx + sw / 2, sy + sh / 2);
    ctx.fillStyle = '#ffee00';
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffcc00';
    ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
      ctx.lineTo(Math.cos(a) * 34, Math.sin(a) * 34);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawClouds() {
  const img = images.cloud;
  for (const cloud of game.clouds) {
    const cw = cloud.w, ch = cloud.w * 0.45;
    if (img && img.width > 1) {
      ctx.drawImage(img, cloud.x, cloud.y, cw, ch);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      const cx = cloud.x, cy = cloud.y;
      ctx.beginPath();
      ctx.arc(cx + cw * 0.3, cy + ch * 0.5, cw * 0.18, 0, Math.PI * 2);
      ctx.arc(cx + cw * 0.5, cy + ch * 0.4, cw * 0.22, 0, Math.PI * 2);
      ctx.arc(cx + cw * 0.75, cy + ch * 0.5, cw * 0.18, 0, Math.PI * 2);
      ctx.arc(cx + cw * 0.45, cy + ch * 0.65, cw * 0.16, 0, Math.PI * 2);
      ctx.arc(cx + cw * 0.58, cy + ch * 0.7, cw * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawTrees() {
  const img = images.tree;
  for (const tx of game.treePositions) {
    const tw = 60, th = 80;
    if (img && img.width > 1) {
      ctx.drawImage(img, tx - tw / 2, C.H - 140 - th / 2, tw, th);
    } else {
      const bx = tx, by = C.H - 100;
      ctx.fillStyle = '#5a3a1a';
      ctx.fillRect(bx - 6, by - 50, 12, 55);
      ctx.fillStyle = '#2a7a2a';
      ctx.beginPath();
      ctx.moveTo(bx, by - 80);
      ctx.lineTo(bx + 35, by - 18);
      ctx.lineTo(bx - 35, by - 18);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#3a9a3a';
      ctx.beginPath();
      ctx.moveTo(bx, by - 95);
      ctx.lineTo(bx + 28, by - 40);
      ctx.lineTo(bx - 28, by - 40);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawGrass() {
  const img = images.grass;
  const gy = C.H - 60;
  if (img && img.width > 1) {
    // Tile grass along the bottom
    const pat = ctx.createPattern(img, 'repeat-x');
    ctx.fillStyle = pat;
    ctx.fillRect(0, gy, C.W, 60);
  } else {
    ctx.fillStyle = '#4a9a3a';
    ctx.fillRect(0, gy, C.W, 60);
    ctx.fillStyle = '#5aaa4a';
    for (let i = 0; i < C.W; i += 6) {
      const h = 8 + Math.sin(i * 0.5) * 5 + Math.random() * 3;
      ctx.fillRect(i, gy + 60 - h, 3, h);
    }
  }
}

function drawShadow() {
  const img = images.shadow;
  const sx = game.carX, sy = C.PLAYER_Y + C.CAR_HEIGHT + 6;
  if (img && img.width > 1) {
    ctx.drawImage(img, sx - 45, sy - 8, 90, 16);
  } else {
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(sx, sy, 48, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCar() {
  const cx = game.carX;
  const cy = C.PLAYER_Y;
  const cw = C.CAR_WIDTH;
  const ch = C.CAR_HEIGHT;

  // Кузов
  const bodyImg = images.car_body;
  if (bodyImg && bodyImg.width > 1) {
    ctx.drawImage(bodyImg, cx - cw / 2, cy, cw, ch);
  } else {
    ctx.fillStyle = '#4488cc';
    roundRect(ctx, cx - cw / 2, cy, cw, ch, 6);
    ctx.fill();
    ctx.fillStyle = '#336699';
    roundRect(ctx, cx - cw / 2 + 6, cy + 6, cw - 12, ch - 12, 4);
    ctx.fill();
    // Windshield
    ctx.fillStyle = '#88bbee';
    roundRect(ctx, cx - cw / 2 + 10, cy - 2, 28, 16, 3);
    ctx.fill();
  }

  // Колёса
  const wheelImg = images.car_wheel;
  const wr = C.WHEEL_RADIUS;
  const wheelPositions = [
    { x: cx - cw / 3, y: cy + ch },
    { x: cx + cw / 3, y: cy + ch },
  ];

  ctx.save();
  for (const wp of wheelPositions) {
    ctx.save();
    ctx.translate(wp.x, wp.y);
    ctx.rotate(game.wheelAngle);
    if (wheelImg && wheelImg.width > 1) {
      ctx.drawImage(wheelImg, -wr, -wr, wr * 2, wr * 2);
    } else {
      ctx.fillStyle = '#333';
      ctx.beginPath();
      ctx.arc(0, 0, wr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#555';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, wr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#888';
      ctx.beginPath();
      ctx.arc(0, 0, wr * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#666';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * wr, Math.sin(a) * wr);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawItems() {
  for (const item of game.items) {
    if (!item.alive) continue;

    ctx.save();
    ctx.translate(item.x, item.y);

    if (item.collecting) {
      const s = item.scale;
      ctx.scale(s, s);
    }

    const hs = item.size / 2;
    let imgKey = item.imgKey;
    const img = images[imgKey];

    if (img && img.width > 1) {
      ctx.drawImage(img, -hs, -hs, item.size, item.size);
    } else {
      // Fallback drawing
      if (item.isMud) {
        ctx.fillStyle = '#6a4a2a';
        ctx.beginPath();
        ctx.ellipse(0, 0, hs * 0.7, hs * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#7a5a3a';
        ctx.beginPath();
        ctx.ellipse(-4, -3, hs * 0.35, hs * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5a3a1a';
        ctx.beginPath();
        ctx.ellipse(5, 3, hs * 0.25, hs * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Apple
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(0, 2, hs * 0.75, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5a3a1a';
        ctx.fillRect(-1.5, -hs * 0.85, 3, hs * 0.5);
        if (item.type !== 'can') {
          ctx.fillStyle = '#2a6a2a';
          ctx.save();
          ctx.translate(6, -hs * 0.55);
          ctx.rotate(-0.3);
          ctx.beginPath();
          ctx.ellipse(0, 0, hs * 0.25, hs * 0.1, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // Искры при сборе
    if (item.collecting && item.sparkles) {
      for (const s of item.sparkles) {
        const alpha = s.life / s.maxLife;
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(s.x - item.x, s.y - item.y, s.size * alpha, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }
}

function drawLadybug() {
  const lb = game.ladybug;
  const r = 6;
  ctx.save();
  ctx.translate(lb.x, lb.y);

  // Body
  ctx.fillStyle = '#cc2222';
  ctx.beginPath();
  ctx.arc(0, 0, r, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(0, -r * 0.6, r * 0.35, 0, Math.PI * 2);
  ctx.fill();

  // Spots
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(-r * 0.35, -r * 0.15, r * 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(r * 0.35, -r * 0.15, r * 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-r * 0.25, r * 0.25, r * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(r * 0.25, r * 0.25, r * 0.12, 0, Math.PI * 2);
  ctx.fill();

  // Wings line
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.5);
  ctx.lineTo(0, r * 0.5);
  ctx.stroke();

  ctx.restore();
}

function drawEffects() {
  for (const e of game.effects) {
    if (!e.isText) {
      const alpha = e.life / e.maxLife;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = e.color || '#ffdd44';
      ctx.beginPath();
      ctx.arc(e.x, e.y, (e.size || 6) * alpha, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  // Text effects on top
  for (const e of game.effects) {
    if (e.isText) {
      const alpha = Math.min(1, e.life / e.maxLife * 2);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = e.color || '#fff';
      ctx.font = `bold ${e.size || 18}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.lineWidth = 3;
      ctx.strokeText(e.text, e.x, e.y);
      ctx.fillText(e.text, e.x, e.y);
      ctx.globalAlpha = 1;
    }
  }
}

function drawUI() {
  // Счёт
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  roundRect(ctx, 8, 8, 160, 40, 8);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`🍎 ${game.score}`, 20, 28);
  ctx.restore();

  // Индикатор замедления
  if (game.slowTimer > 0) {
    ctx.save();
    ctx.fillStyle = 'rgba(139, 69, 19, 0.7)';
    roundRect(ctx, C.W / 2 - 60, 10, 120, 24, 6);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚠ ГРЯЗЬ', C.W / 2, 22);
    ctx.restore();
  }
}

// ============================================================
// ГЛАВНЫЙ ЦИКЛ
// ============================================================
function gameLoop(timestamp) {
  const dt = Math.min(0.05, (timestamp - game.lastTime) / 1000);
  game.lastTime = timestamp;

  update(dt);
  render();
  requestAnimationFrame(gameLoop);
}

// ============================================================
// УПРАВЛЕНИЕ
// ============================================================
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'Left') {
    game.keys.left = true;
    e.preventDefault();
  } else if (e.key === 'ArrowRight' || e.key === 'Right') {
    game.keys.right = true;
    e.preventDefault();
  }
});

document.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'Left') {
    game.keys.left = false;
    e.preventDefault();
  } else if (e.key === 'ArrowRight' || e.key === 'Right') {
    game.keys.right = false;
    e.preventDefault();
  }
});

restartBtn.addEventListener('click', resetGame);

// ============================================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================================
async function init() {
  game.state = 'loading';

  // Load all assets
  const promises = ASSET_DEFS.map((asset) =>
    loadImage(asset).then((img) => { images[asset.id] = img; })
  );
  await Promise.all(promises);

  console.log('Все ассеты загружены');
  resetGame();
  game.lastTime = performance.now();
  requestAnimationFrame(gameLoop);
}

init();
