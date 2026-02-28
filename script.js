document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const greetBtn = document.getElementById('greetBtn');
    const greetingDisplay = document.getElementById('greetingDisplay');
    const animationContainer = document.getElementById('animationContainer');

    let currentAnimation = null;

    // Function to clear existing animations
    function clearAnimations() {
        if (currentAnimation) {
            // Clear all animation elements
            const animationElements = document.querySelectorAll('.confetti, .particle, .burst-circle, .paper-piece, .bubble');
            animationElements.forEach(el => el.remove());
        }
    }

    // Confetti animation
    function createConfetti() {
        clearAnimations();
        
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff7700'];
        
        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti', 'confetti-active');
            
            // Random properties
            const size = Math.random() * 10 + 5;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.backgroundColor = color;
            confetti.style.left = `${left}vw`;
            confetti.style.top = `${-size}px`;
            
            // Random rotation and animation duration
            const rotation = Math.random() * 720;
            const duration = Math.random() * 3 + 2;
            confetti.style.setProperty('--rotation', `${rotation}deg`);
            confetti.style.animationDuration = `${duration}s`;
            
            animationContainer.appendChild(confetti);
            
            // Remove element after animation completes
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, duration * 1000);
        }
    }

    // Party popper animation
    function createPartyPopper() {
        clearAnimations();
        
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ff7700', '#ff99cc', '#66ff66'];
        
        for (let i = 0; i < 80; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle', 'particle-active');
            
            // Position at center initially
            particle.style.left = `50%`;
            particle.style.top = `50%`;
            
            // Random properties
            const size = Math.random() * 10 + 5;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 200 + 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.backgroundColor = color;
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            // Random animation duration
            const duration = Math.random() * 1 + 1;
            particle.style.animationDuration = `${duration}s`;
            
            animationContainer.appendChild(particle);
            
            // Remove element after animation completes
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, duration * 1000);
        }
    }

    // Glowing burst animation
    function createGlowingBurst() {
        clearAnimations();
        
        const burstCircle = document.createElement('div');
        burstCircle.classList.add('burst-circle', 'burst-active');
        
        // Position at center
        burstCircle.style.left = `50%`;
        burstCircle.style.top = `50%`;
        
        // Random properties
        const size = Math.random() * 100 + 50;
        const hue = Math.floor(Math.random() * 360);
        
        burstCircle.style.width = `${size}px`;
        burstCircle.style.height = `${size}px`;
        burstCircle.style.background = `radial-gradient(circle, hsla(${hue}, 100%, 70%, 0.8), transparent)`;
        burstCircle.style.transform = 'translate(-50%, -50%) scale(0)';
        
        // Animation duration
        burstCircle.style.animationDuration = `1.5s`;
        
        animationContainer.appendChild(burstCircle);
        
        // Remove element after animation completes
        setTimeout(() => {
            if (burstCircle.parentNode) {
                burstCircle.parentNode.removeChild(burstCircle);
            }
        }, 1500);
    }

    // Papers bursting animation
    function createPapersBurst() {
        clearAnimations();
        
        for (let i = 0; i < 60; i++) {
            const paperPiece = document.createElement('div');
            paperPiece.classList.add('paper-piece', 'paper-active');
            
            // Position at center initially
            paperPiece.style.left = `50%`;
            paperPiece.style.top = `50%`;
            
            // Random properties
            const size = Math.random() * 15 + 5;
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 300 + 150;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            paperPiece.style.width = `${size}px`;
            paperPiece.style.height = `${size}px`;
            paperPiece.style.backgroundColor = i % 2 === 0 ? '#ffffff' : '#f0f0f0';
            paperPiece.style.border = '1px solid #ccc';
            paperPiece.style.setProperty('--tx', `${tx}px`);
            paperPiece.style.setProperty('--ty', `${ty}px`);
            
            // Random animation duration
            const duration = Math.random() * 2 + 1;
            paperPiece.style.animationDuration = `${duration}s`;
            
            animationContainer.appendChild(paperPiece);
            
            // Remove element after animation completes
            setTimeout(() => {
                if (paperPiece.parentNode) {
                    paperPiece.parentNode.removeChild(paperPiece);
                }
            }, duration * 1000);
        }
    }

    // Bubbles animation
    function createBubbles() {
        clearAnimations();
        
        for (let i = 0; i < 40; i++) {
            const bubble = document.createElement('div');
            bubble.classList.add('bubble', 'bubble-active');
            
            // Random properties
            const size = Math.random() * 30 + 10;
            const left = Math.random() * 100;
            const delay = Math.random() * 2;
            
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${left}vw`;
            bubble.style.bottom = `-30px`;
            
            // Random animation properties
            const duration = Math.random() * 4 + 3;
            bubble.style.animationDuration = `${duration}s`;
            bubble.style.animationDelay = `${delay}s`;
            
            animationContainer.appendChild(bubble);
            
            // Remove element after animation completes
            setTimeout(() => {
                if (bubble.parentNode) {
                    bubble.parentNode.removeChild(bubble);
                }
            }, (duration + delay) * 1000);
        }
    }

    // Array of animation functions
    const animations = [
        createConfetti,
        createPartyPopper,
        createGlowingBurst,
        createPapersBurst,
        createBubbles
    ];

    // Function to trigger a random animation
    function triggerRandomAnimation() {
        const randomIndex = Math.floor(Math.random() * animations.length);
        animations[randomIndex]();
    }

    // Event listener for the greet button
    greetBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        
        if (name) {
            // Display the greeting
            greetingDisplay.textContent = `Hello ${name}!`;
            greetingDisplay.classList.add('show');
            
            // Trigger random animation
            triggerRandomAnimation();
        } else {
            // Show error if no name entered
            greetingDisplay.textContent = 'Please enter your name!';
            greetingDisplay.style.color = '#e74c3c';
            greetingDisplay.classList.add('show');
            
            // Remove error message after 2 seconds
            setTimeout(() => {
                if (greetingDisplay.textContent === 'Please enter your name!') {
                    greetingDisplay.classList.remove('show');
                }
            }, 2000);
        }
    });

    // Also allow Enter key to trigger the greeting
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            greetBtn.click();
        }
    });
});