const startBtn = document.getElementById('startBtn');
const tab1 = document.querySelector('.tab-1');
const tab2 = document.querySelector('.tab-2');
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
const heartAudio = document.getElementById('heartSound');

let wavesInterval;
let audioUnlocked = false;

// === Разблокировка звука на мобильных (обязательно!) ===
function unlockAudio() {
    if (audioUnlocked) return;
    const silent = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=');
    silent.play().catch(() => {});
    audioUnlocked = true;
    document.removeEventListener('click', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
}
document.addEventListener('click', unlockAudio);
document.addEventListener('touchstart', unlockAudio);

// === Волны на первой вкладке ===
function createPulseWave() {
    const button = document.querySelector('.butt');
    if (!button) return;
    const wave = document.createElement('div');
    wave.className = 'pulse-wave';
    const rect = button.getBoundingClientRect();
    wave.style.width = rect.width + 'px';
    wave.style.height = rect.height + 'px';
    wave.style.top = (rect.top + rect.height / 2) + 'px';
    wave.style.left = (rect.left + rect.width / 2) + 'px';
    document.querySelector('.tab-1').appendChild(wave);
    setTimeout(() => wave.remove(), 2000);
}

function startWaves() {
    createPulseWave();
    wavesInterval = setInterval(createPulseWave, 2000);
}

function stopWaves() {
    clearInterval(wavesInterval);
    document.querySelectorAll('.pulse-wave').forEach(w => w.remove());
}

// === Адаптация canvas под размер экрана ===
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// === ИДЕАЛЬНОЕ СЕРДЦЕ — ТОЧНО КАК В ТВОЁМ PYTHON-КОДЕ ===
function drawHeartExactlyLikePython() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2 + 20;
    const scale = Math.min(canvas.width, canvas.height) / 35;

    function heart1(M) {
        return 15 * Math.pow(Math.sin(M), 3);
    }

    function heart2(M) {
        return 12 * Math.cos(M) - 5 * Math.cos(2*M) - 2 * Math.cos(3*M) - Math.cos(4*M);
    }

    // Запускаем музыку синхронно с первым лучом
    heartAudio.currentTime = 0;
    heartAudio.volume = 0.7;
    heartAudio.play().catch(() => console.log("Звук заблокирован до взаимодействия"));

    let i = 0;
    const total = 500;
    const delay = 20; // ~3.1 секунды на всю анимацию

    function drawNextRay() {
        if (i >= total) return;

        const x = heart1(i) * scale;
        const y = heart2(i) * scale;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + x, centerY - y);
        ctx.strokeStyle = '#ff2222';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();

        i++;
        setTimeout(drawNextRay, delay);
    }

    drawNextRay();
}

// === Клик по кнопке ===
startBtn.addEventListener('click', () => {
    stopWaves();
    tab1.classList.remove('active');
    tab2.classList.add('active');
    setTimeout(drawHeartExactlyLikePython, 1000);
});

// === Старт волн при загрузке ===
window.addEventListener('load', startWaves);