document.addEventListener('DOMContentLoaded', () => {

    // ============================
    // MAGIC CURSOR DUST (NEW!)
    // ============================
    let lastDustTime = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastDustTime < 40) return; // Throttle to prevent lag
        lastDustTime = now;
        
        const dust = document.createElement('div');
        dust.className = 'magic-dust';
        dust.style.left = e.clientX + 'px';
        dust.style.top = e.clientY + 'px';
        document.body.appendChild(dust);
        
        // Remove after animation ends
        setTimeout(() => dust.remove(), 800);
    });

    // ============================
    // ELEMENTS & AUDIO
    // ============================
    const screens = {
        surprise: document.getElementById('screen-surprise'),
        dare: document.getElementById('screen-dare'),
        love: document.getElementById('screen-love'),
        thanks: document.getElementById('screen-thanks'),
        smile: document.getElementById('screen-smile'),
        birthday: document.getElementById('screen-birthday'),
    };

    const bgMusic = document.getElementById('bg-music');
    bgMusic.volume = 0.6; 
    const playBtn = document.getElementById('play-btn');
    const progressFill = document.getElementById('progress-fill');
    
    let isPlaying = false;
    let musicStarted = false;

    // Autoplay trigger on first touch/click
    document.body.addEventListener('click', () => {
        if (!musicStarted) {
            bgMusic.play().then(() => {
                isPlaying = true;
                playBtn.textContent = '⏸';
                musicStarted = true;
            }).catch(e => console.log('Audio needs explicit button click:', e));
        }
    }, { once: true });

    // ============================
    // FLOATING HEARTS BACKGROUND
    // ============================
    const heartsContainer = document.getElementById('floating-hearts-bg');
    const heartSymbols = ['💕', '💗', '💖', '🩷', '✨'];

    function spawnBgHeart() {
        if (!heartsContainer) return;
        const heart = document.createElement('span');
        heart.classList.add('float-heart');
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = (Math.random() * 100) + 'vw';
        heart.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
        heart.style.animationDuration = (Math.random() * 8 + 8) + 's';
        heartsContainer.appendChild(heart);
        setTimeout(() => heart.remove(), 16000);
    }
    setInterval(spawnBgHeart, 600);

    function goToScreen(fromKey, toKey, delay = 600) {
        screens[fromKey].classList.add('fade-out');
        screens[fromKey].classList.remove('active');
        setTimeout(() => {
            screens[fromKey].classList.remove('fade-out');
            screens[toKey].classList.add('active');
        }, delay);
    }

    function burstHearts(count = 15) {
        for (let i = 0; i < count; i++) {
            const h = document.createElement('div');
            h.classList.add('celebration-heart');
            h.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            h.style.left = (Math.random() * 80 + 10) + 'vw';
            h.style.top = (Math.random() * 50 + 30) + 'vh';
            h.style.fontSize = (Math.random() * 2 + 1) + 'rem';
            h.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 4000);
        }
    }

    // ============================
    // BUTTON LOGICS
    // ============================
    document.getElementById('btn-surprise-yes').addEventListener('click', () => { burstHearts(); goToScreen('surprise', 'love'); });
    document.getElementById('btn-surprise-no').addEventListener('click', () => { goToScreen('surprise', 'dare'); });
    document.getElementById('btn-fine').addEventListener('click', () => { burstHearts(8); goToScreen('dare', 'love'); });

    const btnLoveYes = document.getElementById('btn-love-yes');
    const btnLoveNo = document.getElementById('btn-love-no');
    
    btnLoveYes.addEventListener('click', () => {
        btnLoveNo.style.display = 'none';
        burstHearts(15); goToScreen('love', 'thanks');
    });

    // Escaping NO Button
    let noClickCount = 0;
    const noMessages = ["You sure? 🥺", "Try again...", "Nope!", "Uh uh uh!", "CLICK YES! 😤"];
    
    function escapeLoveNo() {
        noClickCount++;
        if (noClickCount >= 6) {
            btnLoveNo.style.opacity = '0';
            setTimeout(() => btnLoveNo.style.display = 'none', 300);
            return;
        }
        if (btnLoveNo.parentElement !== document.body) document.body.appendChild(btnLoveNo);
        btnLoveNo.style.position = 'fixed';
        btnLoveNo.style.zIndex = '999';
        
        const maxX = window.innerWidth - 150;
        const maxY = window.innerHeight - 60;
        btnLoveNo.style.left = Math.max(20, Math.floor(Math.random() * maxX)) + 'px';
        btnLoveNo.style.top = Math.max(20, Math.floor(Math.random() * maxY)) + 'px';
        btnLoveNo.style.transition = 'left 0.3s ease, top 0.3s ease';
        
        if (noClickCount <= noMessages.length) btnLoveNo.textContent = noMessages[noClickCount - 1];
        btnLoveYes.style.transform = `scale(${1 + (noClickCount * 0.2)})`;
    }

    btnLoveNo.addEventListener('mouseenter', escapeLoveNo);
    btnLoveNo.addEventListener('touchstart', (e) => { e.preventDefault(); escapeLoveNo(); }, { passive: false });

    document.getElementById('btn-click-here').addEventListener('click', () => { burstHearts(10); goToScreen('thanks', 'smile'); });

    // ============================
    // TYPEWRITER EFFECT (NEW!)
    // ============================
    function typeWriterEffect() {
        const titleElement = document.getElementById('typewriter-text');
        titleElement.classList.add('typing-cursor');
        const textToType = "HAPPY BIRTHDAY BBG";
        let index = 0;
        
        function type() {
            if (index < textToType.length) {
                titleElement.textContent += textToType.charAt(index);
                index++;
                setTimeout(type, 100); // Speed of typing
            } else {
                setTimeout(() => titleElement.classList.remove('typing-cursor'), 1500);
            }
        }
        setTimeout(type, 1000); // Start delay
    }

    // ============================
    // 3D TILT EFFECT ON CARDS (NEW!)
    // ============================
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15; // Max 15 deg tilt
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            card.style.zIndex = '50';
        });

        card.addEventListener('mouseleave', () => {
            // Reset to original CSS state
            card.style.transform = '';
            card.style.zIndex = '';
        });
    });

    // ============================
    // FINAL REVEAL (Massive Confetti)
    // ============================
    function goToBirthday() {
        burstHearts(30);
        document.body.style.transition = 'background 1.5s ease';
        document.body.style.background = '#FFF0F0';
        
        if (heartsContainer) {
            heartsContainer.style.opacity = '0';
            setTimeout(() => heartsContainer.style.display = 'none', 1000);
        }

        goToScreen('smile', 'birthday', 800);
        typeWriterEffect(); // Trigger typing

        if(bgMusic.paused) {
            bgMusic.play();
            isPlaying = true;
            playBtn.textContent = '⏸';
        }

        setTimeout(() => {
            if (typeof confetti !== 'undefined') {
                const duration = 8000; 
                const end = Date.now() + duration;

                (function frame() {
                    confetti({ particleCount: 5, angle: 60, spread: 80, origin: { x: 0, y: 0.6 }, colors: ['#FF4D6D', '#FFB6C8', '#FFFFFF', '#FFD700'] });
                    confetti({ particleCount: 5, angle: 120, spread: 80, origin: { x: 1, y: 0.6 }, colors: ['#FF4D6D', '#FFB6C8', '#FFFFFF', '#FFD700'] });
                    if (Date.now() < end) requestAnimationFrame(frame);
                }());
                
                confetti({ particleCount: 150, spread: 100, origin: { y: 0.3 }, zIndex: 9999 });
            }
        }, 1200);
    }

    document.getElementById('btn-smile-yes').addEventListener('click', goToBirthday);
    document.getElementById('btn-smile-ohyes').addEventListener('click', goToBirthday);

    // ============================
    // MUSIC PLAYER CONTROLS
    // ============================
    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            playBtn.textContent = '▶';
            isPlaying = false;
            document.querySelector('.vinyl-outer').style.animationPlayState = 'paused';
        } else {
            bgMusic.play();
            playBtn.textContent = '⏸';
            isPlaying = true;
            document.querySelector('.vinyl-outer').style.animationPlayState = 'running';
        }
    });

    bgMusic.addEventListener('timeupdate', () => {
        if (bgMusic.duration) {
            const progress = (bgMusic.currentTime / bgMusic.duration) * 100;
            progressFill.style.width = progress + '%';
        }
    });
});