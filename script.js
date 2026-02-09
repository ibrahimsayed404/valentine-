const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const subtitle = document.getElementById('subtitle');
const content = document.getElementById('content');
const successMessage = document.getElementById('successMessage');
const loveMeter = document.getElementById('loveMeter');
const replayBtn = document.getElementById('replayBtn');

let noClickCount = 0;

const questions = [
    "Will You Be My Valentine? 💕",
    "Are you absolutely sure? 🥺",
    "But... but... pretty please? 💝",
    "Think about all the fun we'll have! 🎉",
    "Come on, you know you want to! 😊",
    "I'll be really sad... 😢💔",
    "What if I throw in unlimited hugs? 🤗",
    "The teddy bear is crying now... 🧸😭",
    "My heart is literally breaking... 💔",
    "I'll do anything! Please? 🙏✨",
    "Okay, I'll buy you all the chocolate! 🍫",
    "You're killing me here! 😅",
    "Just one tiny 'yes'? 💖",
    "I'm never giving up! NEVER! 💪",
    "We're destined to be together! ⭐",
    "The universe wants you to say yes! 🌟",
    "Even the stars are waiting... ✨",
    "This is your final final chance... 😏"
];

const subtitles = [
    "You make my heart skip a beat! 💓",
    "Please don't break my heart! 💔",
    "You're my everything! ✨",
    "I promise eternal love! 💕",
    "Let's make this Valentine's special! 🎊",
    "You won't regret it! 😊",
    "Think of all the memories! 📸",
    "I'm begging you! 🙏",
    "You're my soulmate! 💫",
    "Say yes, say yes, say yes! 💝"
];

const typewriterMessages = [
    "You've just made the best decision ever! 💕",
    "Together, we'll create magical moments! ✨",
    "Get ready for the most romantic Valentine's Day! 🌹",
    "Forever starts now! 💖"
];

// Make the Yes button grow and No button shrink with each click
noBtn.addEventListener('click', function(e) {
    e.preventDefault();
    noClickCount++;
    
    // Update love meter
    const meterWidth = Math.min(10 + (noClickCount * 5), 100);
    loveMeter.style.width = `${meterWidth}%`;
    
    // Shake the content
    content.classList.add('shake');
    setTimeout(() => {
        content.classList.remove('shake');
    }, 300);
    
    // Change the question and subtitle
    if (noClickCount < questions.length) {
        question.textContent = questions[noClickCount];
        if (noClickCount < subtitles.length) {
            subtitle.textContent = subtitles[noClickCount];
        }
    } else {
        question.textContent = "Okay fine, you have NO choice! Say yes! 💕";
        subtitle.textContent = "Resistance is futile! 😘";
    }
    
    // Make Yes button bigger and No button smaller
    const yesScale = 1 + (noClickCount * 0.2);
    const noScale = Math.max(0.3, 1 - (noClickCount * 0.12));
    
    yesBtn.style.transform = `scale(${yesScale})`;
    noBtn.style.transform = `scale(${noScale})`;
    
    // Add rotation to No button
    const rotation = Math.random() * 360;
    noBtn.style.transform += ` rotate(${rotation}deg)`;
    
    // Create sad hearts when clicking no
    createSadHeart(e.clientX, e.clientY);
    
    // Move No button to random position after a few clicks
    if (noClickCount > 2) {
        const x = Math.random() * 300 - 150;
        const y = Math.random() * 150 - 75;
        noBtn.style.position = 'relative';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
        noBtn.style.transition = 'all 0.3s ease';
    }
    
    // Make No button run away from mouse
    if (noClickCount > 4) {
        noBtn.addEventListener('mouseenter', moveNoButton);
    }
    
    // Change No button text
    if (noClickCount > 6) {
        noBtn.textContent = "No! (Don't click me!)";
    }
    if (noClickCount > 10) {
        noBtn.textContent = "STOP! 😭";
    }
});

function createSadHeart(x, y) {
    const sadHeart = document.createElement('div');
    sadHeart.textContent = '💔';
    sadHeart.style.position = 'fixed';
    sadHeart.style.left = x + 'px';
    sadHeart.style.top = y + 'px';
    sadHeart.style.fontSize = '30px';
    sadHeart.style.pointerEvents = 'none';
    sadHeart.style.zIndex = '9999';
    sadHeart.style.animation = 'sadHeartFloat 1.5s ease-out forwards';
    
    document.body.appendChild(sadHeart);
    
    setTimeout(() => sadHeart.remove(), 1500);
}

// Add CSS for sad heart animation
const sadHeartStyle = document.createElement('style');
sadHeartStyle.textContent += `
    @keyframes sadHeartFloat {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
`;
document.head.appendChild(sadHeartStyle);

function moveNoButton() {
    const x = Math.random() * 100 - 50;
    const y = Math.random() * 50 - 25;
    noBtn.style.left = `${parseFloat(noBtn.style.left || 0) + x}px`;
    noBtn.style.top = `${parseFloat(noBtn.style.top || 0) + y}px`;
}

yesBtn.addEventListener('click', function() {
    // Hide the question content with fade out
    content.style.transition = 'all 0.5s ease';
    content.style.opacity = '0';
    content.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        content.style.display = 'none';
        
        // Show success message
        successMessage.classList.add('show');
        
        // Typewriter effect
        const randomMessage = typewriterMessages[Math.floor(Math.random() * typewriterMessages.length)];
        typewriterEffect(randomMessage);
        
        // Create falling hearts
        createHeartsRain();
        
        // Add confetti effect
        createConfetti();
        
        // Create love explosion
        createLoveExplosion();
        
        // Add fireworks
        setTimeout(() => createFireworks(), 500);
    }, 500);
});

function typewriterEffect(text) {
    const typewriterElement = document.getElementById('typewriter');
    let index = 0;
    
    const interval = setInterval(() => {
        if (index < text.length) {
            typewriterElement.textContent += text[index];
            index++;
        } else {
            clearInterval(interval);
        }
    }, 50);
}

replayBtn.addEventListener('click', function() {
    location.reload();
});

function createHeartsRain() {
    const heartsRain = document.querySelector('.hearts-rain');
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '-50px';
            heart.style.fontSize = Math.random() * 30 + 20 + 'px';
            heart.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            heart.style.opacity = Math.random() * 0.5 + 0.5;
            
            heartsRain.appendChild(heart);
            
            setTimeout(() => heart.remove(), 5000);
        }, i * 100);
    }
}

function createConfetti() {
    const colors = ['#ff1493', '#ff69b4', '#ff85c1', '#ffc0cb', '#ff6b9d'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            confetti.style.zIndex = '1000';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 50);
    }
}

function createLoveExplosion() {
    const loveExplosion = document.querySelector('.love-explosion');
    const emojis = ['💕', '💖', '💗', '💓', '💝', '💘'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.position = 'absolute';
            emoji.style.fontSize = '30px';
            emoji.style.left = '50%';
            emoji.style.top = '50%';
            
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 200;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            emoji.style.animation = `explode 1.5s ease-out forwards`;
            emoji.style.setProperty('--tx', tx + 'px');
            emoji.style.setProperty('--ty', ty + 'px');
            
            loveExplosion.appendChild(emoji);
            
            setTimeout(() => emoji.remove(), 1500);
        }, i * 30);
    }
}

function createFireworks() {
    const fireworksStyle = document.createElement('style');
    fireworksStyle.textContent = `
        @keyframes firework {
            0% {
                opacity: 1;
                transform: translate(0, 0) scale(0);
            }
            50% {
                opacity: 1;
            }
            100% {
                opacity: 0;
                transform: translate(var(--tx), var(--ty)) scale(1);
            }
        }
    `;
    document.head.appendChild(fireworksStyle);
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.textContent = '✨';
            firework.style.position = 'fixed';
            firework.style.left = Math.random() * window.innerWidth + 'px';
            firework.style.top = Math.random() * window.innerHeight + 'px';
            firework.style.fontSize = '40px';
            firework.style.pointerEvents = 'none';
            firework.style.zIndex = '10000';
            firework.style.animation = 'firework 2s ease-out forwards';
            firework.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
            firework.style.setProperty('--ty', (Math.random() - 0.5) * 200 + 'px');
            
            document.body.appendChild(firework);
            
            setTimeout(() => firework.remove(), 2000);
        }, i * 300);
    }
}

// Add CSS animation for falling and explosion
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            top: 100vh;
            transform: translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 360}deg);
        }
    }
    
    @keyframes explode {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0);
        }
        50% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.5);
        }
    }
`;
document.head.appendChild(style);
