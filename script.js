// ============ UMUMIY FUNKSIYALAR ============

// MAGIC EFFECT TOGGLE - Portfolio matnlari rangini o'zgartirish
let isMagicMode = false;

function toggleMagicEffect() {
    isMagicMode = !isMagicMode;
    
    if (isMagicMode) {
        document.body.classList.add('magic-mode');
        showNotification('✨  Matnlar ranggi o\'zgartirildi!', 'success');
        playSound('win');
    } else {
        document.body.classList.remove('magic-mode');
        showNotification('Oddiy rejimga qaytildi', 'info');
        playSound('click');
    }
}

// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
    }, 1000);
});

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const themeIcon = document.querySelector('.btn-theme i');
    if (document.body.classList.contains('light-mode')) {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
    playSound('click');
}

// Sound Effects
function playSound(type) {
    const audio = document.getElementById(type + 'Sound');
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log("Audio play failed:", e));
    }
}

// Card Animation
function animateCard(element) {
    element.style.transform = 'scale(0.95)';
    element.style.boxShadow = '0 0 30px var(--primary-color)';
    setTimeout(() => {
        element.style.transform = '';
        element.style.boxShadow = '';
    }, 300);
    playSound('click');
}

// Tab System
function openTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show current tab
    document.getElementById(tabName).classList.add('active');
    
    // Activate current button
    event.currentTarget.classList.add('active');
    playSound('click');
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(45deg, #00b894, #00cec9)' : 
                      type === 'error' ? 'linear-gradient(45deg, #d63031, #e17055)' : 
                      'linear-gradient(45deg, var(--primary-color), var(--secondary-color))'};
        color: black;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: bold;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        min-width: 300px;
        text-align: center;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation styles
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// Fireworks Effect
function showFireworks() {
    const container = document.getElementById('fireworks');
    container.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        createFirework(container);
    }
    
    playSound('win');
    showNotification(' effekt! 🎆✨', 'success');
    
    setTimeout(() => {
        container.innerHTML = '';
    }, 3000);
}

function createFirework(container) {
    const firework = document.createElement('div');
    firework.className = 'firework';
    
    const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff9900', '#00ff00'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const size = Math.random() * 8 + 4;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    
    firework.style.cssText = `
        position: absolute;
        left: ${x}%;
        top: ${y}%;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        box-shadow: 0 0 ${size * 2}px ${color};
        animation: explode 5s ease-out forwards;
    `;
    
    container.appendChild(firework);
    
    setTimeout(() => {
        firework.remove();
    }, 1000);
}

// Add fireworks animation
const fireworkStyles = document.createElement('style');
fireworkStyles.textContent = `
    @keyframes explode {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(0);
            opacity: 0;
            filter: blur(10px);
        }
    }
`;
document.head.appendChild(fireworkStyles);

// ============ KALKULYATOR O'YINI ============
let currentCalc = '0';
let previousCalc = '';
let operatorCalc = null;
let resetCalcDisplay = false;

function appendToCalc(value) {
    const display = document.getElementById('calcDisplay');
    
    if (resetCalcDisplay) {
        display.textContent = '';
        resetCalcDisplay = false;
    }
    
    if (value === '.' && display.textContent.includes('.')) return;
    
    if (display.textContent === '0' && value !== '.') {
        display.textContent = value;
    } else {
        display.textContent += value;
    }
    
    // Animation
    display.style.transform = 'scale(1.1)';
    setTimeout(() => display.style.transform = 'scale(1)', 100);
    
    playSound('click');
}

function clearCalc() {
    const display = document.getElementById('calcDisplay');
    display.textContent = '0';
    currentCalc = '0';
    previousCalc = '';
    operatorCalc = null;
    playSound('click');
}

function backspace() {
    const display = document.getElementById('calcDisplay');
    if (display.textContent.length > 1) {
        display.textContent = display.textContent.slice(0, -1);
    } else {
        display.textContent = '0';
    }
    playSound('click');
}

function calculate() {
    const display = document.getElementById('calcDisplay');
    if (!operatorCalc || previousCalc === '') return;
    
    const prev = parseFloat(previousCalc);
    const current = parseFloat(display.textContent);
    let result;
    
    switch(operatorCalc) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                display.textContent = 'Error';
                return;
            }
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }
    
    // Format result
    if (Number.isInteger(result)) {
        display.textContent = result.toString();
    } else {
        display.textContent = parseFloat(result.toFixed(6)).toString();
    }
    
    currentCalc = display.textContent;
    operatorCalc = null;
    previousCalc = '';
    resetCalcDisplay = true;
    
    // Special celebration for 42
    if (result === 42) {
        showFireworks();
        showNotification('Javob 42! Bu hamma narsaning javobi! 🤯', 'success');
    }
}

// Operator buttons
document.querySelectorAll('.calc-btn.operator').forEach(button => {
    if (!button.classList.contains('equals')) {
        button.addEventListener('click', function() {
            const display = document.getElementById('calcDisplay');
            if (operatorCalc !== null) {
                calculate();
            }
            previousCalc = display.textContent;
            operatorCalc = this.textContent === '×' ? '*' : 
                          this.textContent === '÷' ? '/' : 
                          this.textContent === '−' ? '-' : 
                          this.textContent;
            resetCalcDisplay = true;
        });
    }
});

// ============ X VA 0 O'YINI ============
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scores = { X: 0, O: 0, draws: 0 };

function makeMove(index) {
    if (!gameActive || gameBoard[index] !== '') return;
    
    gameBoard[index] = currentPlayer;
    document.getElementsByClassName('cell')[index].textContent = currentPlayer;
    document.getElementsByClassName('cell')[index].classList.add(currentPlayer.toLowerCase());
    
    if (checkWin()) {
        gameActive = false;
        scores[currentPlayer]++;
        updateStats();
        document.getElementById('gameStatus').textContent = `${currentPlayer} g'alaba qozondi! 🎉`;
        showFireworks();
        playSound('win');
        showNotification(`${currentPlayer} g'alaba qozondi!`, 'success');
        return;
    }
    
    if (checkDraw()) {
        gameActive = false;
        scores.draws++;
        updateStats();
        document.getElementById('gameStatus').textContent = "Durrang! 🤝";
        showNotification("O'yin durrang bilan yakunlandi!", 'info');
        return;
    }
    
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    document.getElementById('gameStatus').textContent = `${currentPlayer} ning navbati`;
    playSound('click');
}

function checkWin() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
    ];
    
    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c];
    });
}

function checkDraw() {
    return gameBoard.every(cell => cell !== '');
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    
    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o');
    });
    
    document.getElementById('gameStatus').textContent = `${currentPlayer} ning navbati`;
    playSound('click');
}

function showStats() {
    const statsDiv = document.getElementById('stats');
    statsDiv.style.display = statsDiv.style.display === 'block' ? 'none' : 'block';
    playSound('click');
}

function updateStats() {
    document.getElementById('xWins').textContent = scores.X;
    document.getElementById('oWins').textContent = scores.O;
    document.getElementById('draws').textContent = scores.draws;
}

// ============ SONNI TOP O'YINI ============
let secretNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;
let maxAttempts = 10;
let previousGuesses = [];

function checkGuess() {
    const guessInput = document.getElementById('guessInput');
    const resultDiv = document.getElementById('guessResult');
    const attemptsSpan = document.getElementById('guessAttempts');
    const remainingSpan = document.getElementById('remainingAttempts');
    const previousSpan = document.getElementById('previousGuess');
    
    const guess = parseInt(guessInput.value);
    
    if (isNaN(guess) || guess < 1 || guess > 10) {
        resultDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> 1 dan 10 gacha son kiriting!';
        resultDiv.style.color = '#ff9900';
        return;
    }
    
    attempts++;
    previousGuesses.push(guess);
    
    attemptsSpan.textContent = attempts;
    remainingSpan.textContent = maxAttempts - attempts;
    previousSpan.textContent = previousGuesses.join(', ');
    
    if (guess === secretNumber) {
        resultDiv.innerHTML = `<i class="fas fa-trophy"></i> Tabriklayman! ${secretNumber} sonini ${attempts} urinishda topdingiz! 🎉`;
        resultDiv.style.color = '#00ff00';
        guessInput.disabled = true;
        showFireworks();
        playSound('win');
        showNotification(`Siz ${secretNumber} sonini ${attempts} urinishda topdingiz!`, 'success');
        return;
    }
    
    if (attempts >= maxAttempts) {
        resultDiv.innerHTML = `<i class="fas fa-sad-tear"></i> Afsus! Urinishlar tugadi. Javob: ${secretNumber}`;
        resultDiv.style.color = '#ff3333';
        guessInput.disabled = true;
        showNotification(`O'yin tugadi! Javob: ${secretNumber}`, 'error');
        return;
    }
    
    if (guess < secretNumber) {
        resultDiv.innerHTML = `<i class="fas fa-arrow-up"></i> Kattaroq son kiriting!`;
        resultDiv.style.color = '#ff9900';
    } else {
        resultDiv.innerHTML = `<i class="fas fa-arrow-down"></i> Kichikroq son kiriting!`;
        resultDiv.style.color = '#ff9900';
    }
    
    // Animation
    resultDiv.style.animation = 'none';
    setTimeout(() => {
        resultDiv.style.animation = 'shake 0.5s';
    }, 10);
    
    guessInput.value = '';
    guessInput.focus();
    playSound('click');
}

function startNewGame() {
    secretNumber = Math.floor(Math.random() * 10) + 1;
    attempts = 0;
    previousGuesses = [];
    
    document.getElementById('guessAttempts').textContent = '0';
    document.getElementById('remainingAttempts').textContent = '10';
    document.getElementById('previousGuess').textContent = '-';
    document.getElementById('guessResult').textContent = '';
    document.getElementById('guessResult').style.color = '';
    
    const guessInput = document.getElementById('guessInput');
    guessInput.disabled = false;
    guessInput.value = '';
    guessInput.focus();
    
    playSound('click');
    showNotification('Salom🙋‍♀️Partfoliomga🤩hush kelibsiz😁  ', 'info');
}

// ============ ALOQA FUNKSIYALARI ============
function copyEmail() {
    const emailText = document.getElementById('email').textContent;
    navigator.clipboard.writeText(emailText)
        .then(() => {
            showNotification('Email manzili nusxalandi! 📋', 'success');
            playSound('click');
        })
        .catch(err => {
            showNotification('Nusxalashda xatolik!', 'error');
        });
}

// Form Submission
document.getElementById('messageForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const inputs = this.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#ff3333';
            isValid = false;
        } else {
            input.style.borderColor = '';
        }
    });
    
    if (!isValid) {
        showNotification('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
        return;
    }
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
    submitBtn.disabled = true;
    
    // Simulate sending
    setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Yuborildi!';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            this.reset();
            showNotification('Xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beraman. 🚀', 'success');
            showFireworks();
        }, 2000);
    }, 1500);
    
    playSound('click');
});

// ============ KEYBOARD SHORTCUTS ============
document.addEventListener('keydown', function(e) {
    // Calculator shortcuts
    if (document.getElementById('calculator')?.classList.contains('active')) {
        if (e.key >= '0' && e.key <= '9') {
            appendToCalc(e.key);
        } else if (['+', '-', '*', '/', '%'].includes(e.key)) {
            const display = document.getElementById('calcDisplay');
            if (operatorCalc !== null) {
                calculate();
            }
            previousCalc = display.textContent;
            operatorCalc = e.key;
            resetCalcDisplay = true;
        } else if (e.key === 'Enter') {
            calculate();
        } else if (e.key === 'Escape') {
            clearCalc();
        } else if (e.key === 'Backspace') {
            backspace();
        }
    }
    
    // Number game shortcuts
    if (document.getElementById('guess-number')?.classList.contains('active')) {
        if (e.key === 'Enter') {
            checkGuess();
        } else if (e.key === 'n' && e.ctrlKey) {
            e.preventDefault();
            startNewGame();
        }
    }
    
    // Tic Tac Toe shortcuts (1-9 for positions)
    if (document.getElementById('tic-tac-toe')?.classList.contains('active')) {
        if (e.key >= '1' && e.key <= '9') {
            const index = parseInt(e.key) - 1;
            if (index < 9) {
                makeMove(index);
            }
        } else if (e.key === 'r') {
            resetGame();
        }
    }
    
    // Global shortcuts
    if (e.key === 't' && e.ctrlKey) {
        e.preventDefault();
        toggleTheme();
    } else if (e.key === 'f' && e.ctrlKey) {
        e.preventDefault();
        showFireworks();
    } else if (e.key === 'm' && e.ctrlKey) {
        e.preventDefault();
        toggleMagicEffect();
    }
});

// ============ INITIALIZE ============
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    const year = new Date().getFullYear();
    const footerText = document.querySelector('.footer-text');
    if (footerText) {
        footerText.innerHTML = `&copy; ${year} 8-sinf dasturchisi. Barcha huquqlar himoyalangan.`;
    }
    
    // Start all games
    startNewGame();
    resetGame();
    clearCalc();
    
    // Initialize particles
    createParticles();
    
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Particle background
function createParticles() {
    const container = document.getElementById('particles-js');
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle-bg';
        
        const size = Math.random() * 5 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            background: ${i % 3 === 0 ? 'var(--primary-color)' : i % 3 === 1 ? 'var(--secondary-color)' : 'var(--accent-color)'};
            border-radius: 50%;
            opacity: 0.3;
            animation: floatParticle ${duration}s linear ${delay}s infinite;
        `;
        
        container.appendChild(particle);
    }
}

// Add particle animation
const particleStyles = document.createElement('style');
particleStyles.textContent = `
    @keyframes floatParticle {
        0% { transform: translate(0, 0); }
        25% { transform: translate(20px, -20px); }
        50% { transform: translate(40px, 0); }
        75% { transform: translate(20px, 20px); }
        100% { transform: translate(0, 0); }
    }
`;

document.head.appendChild(particleStyles);

// Add shake animation for games
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;

let token = "8765493303:AAE7sfiXGvaB5-cj_ULmL2KlL5k_lzHAzRk";
let chat_id = "5448961183";

document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let text = "📩 Yangi xabar!\n\n" +
               "👤 Ism: " + name + "\n" +
               "📧 Email: " + email + "\n" +
               "💬 Xabar: " + message;

    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: chat_id,
            text: text
        })
    })
    .then(response => {
        alert("Xabar yuborildi!");
        document.getElementById("messageForm").reset();
    });
});
