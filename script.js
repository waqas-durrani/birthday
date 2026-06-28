/* ==========================================================================
   A Birthday Love Story for Sundas - JavaScript Core
   Features: Procedural Piano Synthesis, Custom Particle Engine, Page Snapping,
             Drag & Drop Puzzle, Sky Lanterns, Interactive Garden, Countdown
   ========================================================================== */

// --- CONFIGURATION ---
// You can change your wedding date here (YYYY, MM-1, DD, HH, MM, SS)
// Month is 0-indexed: 10 represents November
// March 14, 2026 (shows 3 months, 14 days from June 28, 2026)
const WEDDING_DATE = new Date(2026, 2, 14, 0, 0, 0); 
const LOCKER_CODE = "29"; // Unlocking keypad code

// --- GLOBAL AUDIO STATE ---
let audioCtx = null;
let synthEngine = null;
let isAudioPlaying = false;
let isAudioMuted = false;
let localAudioPlayer = null; // Will attempt to load music.mp3
let audioType = 'synth'; // 'synth' or 'local'

// --- PRELOADER ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const progressBar = document.querySelector('.preloader-bar');
    const percentageText = document.querySelector('.preloader-percentage');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('hidden');
                initLockerScreen();
            }, 500);
        }
        progressBar.style.width = `${progress}%`;
        percentageText.textContent = `${progress}%`;
    }, 100);
});

// --- KEYPAD / LOCKER SCREEN ---
let keypadInput = "";

function initLockerScreen() {
    const lockerScreen = document.getElementById('locker-screen');
    lockerScreen.classList.add('active');

    const keyBtns = document.querySelectorAll('.key-btn');
    const displayDigits = document.querySelector('.display-digits');

    keyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Mobile vibration feedback if available
            if (navigator.vibrate) navigator.vibrate(20);

            const val = btn.getAttribute('data-val');
            btn.classList.add('pressed');
            setTimeout(() => btn.classList.remove('pressed'), 150);

            if (val === "C") {
                keypadInput = "";
                displayDigits.textContent = "--";
                playSynthBeep(220, 0.1);
            } else if (val === "E") {
                verifyLockerCode();
            } else {
                if (keypadInput.length < 2) {
                    keypadInput += val;
                    displayDigits.textContent = keypadInput;
                    playSynthBeep(440, 0.08);
                }
            }
        });
    });
}

function verifyLockerCode() {
    const displayDigits = document.querySelector('.display-digits');
    const locker = document.querySelector('.antique-locker');

    if (keypadInput === LOCKER_CODE) {
        displayDigits.textContent = "✔✔";
        displayDigits.style.color = "#4cd964";
        displayDigits.style.textShadow = "0 0 10px #4cd964";
        
        // Correct Sound Sweep
        playUnlockChime();

        // Trigger unlock visual
        setTimeout(() => {
            locker.classList.add('unlocked');
            // Trigger massive rose petal fountain inside canvas
            triggerPetalFountain();
            
            // Start background music
            startGlobalMusic();

            // Transition to main website
            setTimeout(() => {
                const lockerScreen = document.getElementById('locker-screen');
                const mainContent = document.getElementById('main-content');
                
                lockerScreen.classList.remove('active');
                mainContent.classList.add('visible');
                
                // Initialize core systems
                initCanvasEngine();
                initSlideController();
                initTimelineEvents();
                initGalleryEvents();
                initBookFlipping();
                initEnvelopeEvents();
                initHeartsExploder();
                initWishTreeEvents();
                initGiftBoxEvents();
                initPuzzleGame();
                initLanternsCanvas();
                startCountdownTicker();
                initGardenCanvas();
                initQuestionPage();
            }, 2500);
        }, 500);
    } else {
        displayDigits.textContent = "XX";
        displayDigits.style.color = "#ff3b30";
        displayDigits.style.textShadow = "0 0 10px #ff3b30";
        playSynthBeep(150, 0.3); // Error buzz
        
        setTimeout(() => {
            keypadInput = "";
            displayDigits.textContent = "--";
            displayDigits.style.color = "#ffd700";
            displayDigits.style.textShadow = "0 0 5px #ffd700";
        }, 1200);
    }
}

// --- SYNTHESIZER BEERS & SOUNDS ---
function initAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playSynthBeep(freq, duration) {
    try {
        initAudioContext();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch(e) {
        console.log("Audio not allowed yet");
    }
}

function playUnlockChime() {
    try {
        initAudioContext();
        const now = audioCtx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25]; // C E G C
        notes.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.frequency.setValueAtTime(freq, now + idx * 0.12);
            gain.gain.setValueAtTime(0.15, now + idx * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.5);
            osc.start(now + idx * 0.12);
            osc.stop(now + idx * 0.12 + 0.6);
        });
    } catch(e) {}
}

function playPuzzleCompleteChime() {
    try {
        initAudioContext();
        const now = audioCtx.currentTime;
        const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]; // Pentatonic sweep
        scale.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, now + idx * 0.08);
            gain.gain.setValueAtTime(0.12, now + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.4);
            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.5);
        });
    } catch(e) {}
}

// --- PROCEDURAL ROMANTIC MUSIC PIANO GENERATOR ---
class RomanticPianoSynth {
    constructor() {
        this.isPlaying = false;
        this.chords = [
            [57, 60, 64, 67, 71], // Am9 (A, C, E, G, B)
            [53, 57, 60, 64, 67], // Fmaj9 (F, A, C, E, G)
            [48, 52, 55, 59, 62], // Cmaj9 (C, E, G, B, D)
            [55, 59, 62, 66, 69]  // G9 (G, B, D, F#, A)
        ];
        this.chordIndex = 0;
        this.timer = null;
        this.nextNoteTime = 0.0;
        this.step = 0;
    }

    start() {
        this.isPlaying = true;
        this.nextNoteTime = audioCtx.currentTime;
        this.step = 0;
        this.playChordArpeggio();
    }

    stop() {
        this.isPlaying = false;
        if (this.timer) clearTimeout(this.timer);
    }

    midiToFreq(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
    }

    triggerPianoNote(freq, time, volumeMultiplier = 1.0) {
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        const filterNode = audioCtx.createBiquadFilter();

        osc1.type = 'triangle';
        osc2.type = 'sine';

        osc1.frequency.setValueAtTime(freq, time);
        // Add tiny detune for chorus warmth
        osc2.frequency.setValueAtTime(freq + 1.2, time);

        // Low pass filter to make synth feel warm like a felt piano
        filterNode.type = 'lowpass';
        filterNode.frequency.setValueAtTime(1200, time);
        filterNode.frequency.exponentialRampToValueAtTime(300, time + 2.0);

        // Gain Envelope
        const vol = 0.12 * volumeMultiplier;
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(vol, time + 0.05); // attack
        gainNode.gain.exponentialRampToValueAtTime(vol * 0.7, time + 0.4); // decay
        gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 4.0); // long release

        osc1.connect(filterNode);
        osc2.connect(filterNode);
        filterNode.connect(gainNode);
        
        // Output routing
        if (isAudioMuted) {
            gainNode.connect(audioCtx.destination); // Connect anyway, gain envelope is muted below
            gainNode.gain.setValueAtTime(0, time);
        } else {
            gainNode.connect(audioCtx.destination);
        }

        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + 4.5);
        osc2.stop(time + 4.5);
    }

    playChordArpeggio() {
        if (!this.isPlaying) return;

        const now = audioCtx.currentTime;
        while (this.nextNoteTime < now + 0.2) {
            const currentChord = this.chords[this.chordIndex];
            
            // Generate romantic arpeggio notes
            if (this.step === 0) {
                // Root base note (low range)
                this.triggerPianoNote(this.midiToFreq(currentChord[0] - 12), this.nextNoteTime, 1.3);
            } else if (this.step === 1) {
                // Fifth note
                this.triggerPianoNote(this.midiToFreq(currentChord[2]), this.nextNoteTime, 0.85);
            } else if (this.step === 2) {
                // Third note
                this.triggerPianoNote(this.midiToFreq(currentChord[1]), this.nextNoteTime, 0.85);
            } else if (this.step === 3) {
                // Ninth note (melodic ornament)
                this.triggerPianoNote(this.midiToFreq(currentChord[4]), this.nextNoteTime, 0.75);
            } else if (this.step === 4) {
                // Seventh note
                this.triggerPianoNote(this.midiToFreq(currentChord[3]), this.nextNoteTime, 0.75);
            } else if (this.step === 5) {
                // Octave root melody ornament
                this.triggerPianoNote(this.midiToFreq(currentChord[0] + 12), this.nextNoteTime, 0.9);
            } else if (this.step === 6) {
                // Melodic suspension transition note
                const melodyNote = currentChord[4] + (Math.random() > 0.5 ? 2 : 0);
                this.triggerPianoNote(this.midiToFreq(melodyNote), this.nextNoteTime, 0.7);
            } else if (this.step === 7) {
                // Rest beat
            }

            // Note spacing schedule
            const beatDuration = 0.45; // Slow romantic tempo
            this.nextNoteTime += beatDuration;
            
            this.step = (this.step + 1) % 8;
            if (this.step === 0) {
                // Cycle chords
                this.chordIndex = (this.chordIndex + 1) % this.chords.length;
            }
        }

        // Schedule next look ahead callback
        this.timer = setTimeout(() => this.playChordArpeggio(), 50);
    }
}

// --- DUAL MUSIC PLAYER SYSTEM ---
function startGlobalMusic() {
    initAudioContext();
    isAudioPlaying = true;
    
    // Attempt local mp3 playback
    localAudioPlayer = new Audio();
    localAudioPlayer.src = "music.mp3";
    localAudioPlayer.loop = true;
    localAudioPlayer.volume = 0.25;

    // Check if browser blocks autoplay or offline file doesn't exist
    const playPromise = localAudioPlayer.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            // Local MP3 loaded successfully
            audioType = 'local';
            document.querySelector('.music-track-name').textContent = "Sweet Melody";
            updateMusicHUDButtons();
        }).catch(error => {
            // Local MP3 failed to load or play (e.g. file missing), fallback to Synth
            console.log("Local mp3 failed or not found, falling back to Web Audio Synthesizer");
            audioType = 'synth';
            synthEngine = new RomanticPianoSynth();
            synthEngine.start();
            updateMusicHUDButtons();
        });
    }
}

function toggleGlobalMusic() {
    if (!isAudioPlaying) {
        isAudioPlaying = true;
        if (audioType === 'local' && localAudioPlayer) {
            localAudioPlayer.play().catch(e => {
                audioType = 'synth';
                synthEngine = new RomanticPianoSynth();
                synthEngine.start();
            });
        } else {
            if (!synthEngine) synthEngine = new RomanticPianoSynth();
            synthEngine.start();
        }
    } else {
        isAudioPlaying = false;
        if (audioType === 'local' && localAudioPlayer) {
            localAudioPlayer.pause();
        } else if (synthEngine) {
            synthEngine.stop();
        }
    }
    updateMusicHUDButtons();
}

function toggleGlobalMute() {
    if (!isAudioMuted) {
        isAudioMuted = true;
        if (localAudioPlayer) localAudioPlayer.muted = true;
    } else {
        isAudioMuted = false;
        if (localAudioPlayer) localAudioPlayer.muted = false;
    }
    updateMusicHUDButtons();
}

function updateMusicHUDButtons() {
    const playBtn = document.getElementById('music-toggle');
    const muteBtn = document.getElementById('music-volume');
    
    const iconPlay = playBtn.querySelector('.icon-play');
    const iconPause = playBtn.querySelector('.icon-pause');
    const iconUnmuted = muteBtn.querySelector('.icon-unmuted');
    const iconMuted = muteBtn.querySelector('.icon-muted');

    if (isAudioPlaying) {
        iconPlay.classList.add('hidden');
        iconPause.classList.remove('hidden');
    } else {
        iconPlay.classList.remove('hidden');
        iconPause.classList.add('hidden');
    }

    if (isAudioMuted) {
        iconUnmuted.classList.add('hidden');
        iconMuted.classList.remove('hidden');
    } else {
        iconUnmuted.classList.remove('hidden');
        iconMuted.classList.add('hidden');
    }
}

// Hook music controllers
document.getElementById('music-toggle').addEventListener('click', toggleGlobalMusic);
document.getElementById('music-volume').addEventListener('click', toggleGlobalMute);


// --- GLOBAL PARTICLE CANVAS ENGINE (Dreamy Night Sky) ---
let canvas, ctx;
let particles = [];
let stars = [];
let petalsFountainActive = false;
let petalFountainTimer = 0;

class MagicalStar {
    constructor(w, h) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.8 + 0.2;
        this.speed = Math.random() * 0.02 + 0.005;
        this.direction = Math.random() > 0.5 ? 1 : -1;
    }
    update() {
        this.alpha += this.speed * this.direction;
        if (this.alpha > 1) {
            this.alpha = 1;
            this.direction = -1;
        } else if (this.alpha < 0.2) {
            this.alpha = 0.2;
            this.direction = 1;
        }
    }
    draw() {
        ctx.fillStyle = `rgba(255, 224, 125, ${this.alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

class RosePetal {
    constructor(w, h, fromBottom = false) {
        this.w = w;
        this.h = h;
        this.reset(fromBottom);
    }
    reset(fromBottom = false) {
        this.x = Math.random() * this.w;
        this.y = fromBottom ? this.h + Math.random() * 100 : -50 - Math.random() * 100;
        this.size = Math.random() * 8 + 6;
        this.speedY = fromBottom ? -(Math.random() * 2 + 1.5) : Math.random() * 1.2 + 0.8;
        this.speedX = Math.sin(Math.random() * Math.PI) * 0.5;
        this.rotation = Math.random() * 360;
        this.rotSpeed = Math.random() * 1.5 - 0.75;
        this.waveAngle = Math.random() * 360;
        this.waveSpeed = Math.random() * 0.02 + 0.01;
        this.alpha = Math.random() * 0.4 + 0.6;
        this.color = Math.random() > 0.5 ? '#8B0000' : '#B22222'; // Dark Crimson or Firebrick
    }
    update() {
        this.y += this.speedY;
        this.waveAngle += this.waveSpeed;
        this.x += Math.sin(this.waveAngle) * 0.4 + this.speedX;
        this.rotation += this.rotSpeed;
        
        // Out of bounds check
        if (this.speedY > 0 && this.y > this.h + 50) {
            this.reset();
        } else if (this.speedY < 0 && this.y < -50) {
            this.reset(true);
        }
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        
        // Drawing realistic petal shape using curves
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size, -this.size, -this.size * 1.5, this.size / 2, 0, this.size * 1.3);
        ctx.bezierCurveTo(this.size * 1.5, this.size / 2, this.size, -this.size, 0, 0);
        ctx.fill();
        
        ctx.restore();
    }
}

class MagicalGlitter {
    constructor(w, h) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = Math.random() * 0.2 + 0.1;
        this.alpha = Math.random() * 0.5 + 0.2;
        this.rot = Math.random() * Math.PI;
    }
    update() {
        this.y += this.speedY;
        this.rot += 0.01;
        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rot);
        ctx.fillStyle = `rgba(212, 175, 55, ${this.alpha})`; // Gold dust
        ctx.beginPath();
        ctx.rect(-this.size, -this.size, this.size*2, this.size*2);
        ctx.fill();
        ctx.restore();
    }
}

function initCanvasEngine() {
    canvas = document.getElementById('bg-canvas');
    ctx = canvas.getContext('2d');
    resizeCanvas();
    
    // Instantiate stars
    for(let i=0; i<80; i++) {
        stars.push(new MagicalStar(canvas.width, canvas.height));
    }
    // Instantiate falling petals
    for(let i=0; i<35; i++) {
        particles.push(new RosePetal(canvas.width, canvas.height));
    }
    // Instantiate golden sparkles
    for(let i=0; i<40; i++) {
        particles.push(new MagicalGlitter(canvas.width, canvas.height));
    }

    window.addEventListener('resize', resizeCanvas);
    requestAnimationFrame(animateCanvas);
}

function resizeCanvas() {
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

function triggerPetalFountain() {
    petalsFountainActive = true;
    petalFountainTimer = 180; // duration in frames (approx 3 seconds)
}

function animateCanvas() {
    // Clear canvas with soft, luxury night sky color gradient
    const grad = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 10, canvas.width/2, canvas.height/2, canvas.width);
    grad.addColorStop(0, '#1c0303');
    grad.addColorStop(1, '#050000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw stars
    stars.forEach(star => {
        star.update();
        star.draw();
    });

    // Draw background elements like moon glow outline
    ctx.shadowBlur = 30;
    ctx.shadowColor = "rgba(212, 175, 55, 0.4)";
    ctx.fillStyle = "rgba(212, 175, 55, 0.05)";
    ctx.beginPath();
    ctx.arc(canvas.width - 100, 100, 60, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0; // reset shadow

    // If locker unlock event triggers, shoot massive fountain of upward petals
    if (petalsFountainActive) {
        for(let i=0; i<5; i++) {
            const p = new RosePetal(canvas.width, canvas.height, true);
            particles.push(p);
        }
        petalFountainTimer--;
        if (petalFountainTimer <= 0) {
            petalsFountainActive = false;
        }
    }

    // Limit particles counts to prevent lag
    if (particles.length > 250) {
        particles.splice(0, particles.length - 250);
    }

    // Draw moving components (petals, glitter)
    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animateCanvas);
}

// --- SLIDE CONTROLLER (Snapping Layout) ---
let currentSlide = 0;
const slides = document.querySelectorAll('.page-slide');
const navDots = document.querySelectorAll('.nav-dot');
let isScrolling = false;

function initSlideController() {
    updateSlideDisplay();

    // Side nav dots
    navDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
    });

    // Chevron Arrow controls
    document.getElementById('arrow-prev').addEventListener('click', () => {
        if (currentSlide > 0) goToSlide(currentSlide - 1);
    });

    document.getElementById('arrow-next').addEventListener('click', () => {
        if (currentSlide < slides.length - 1) goToSlide(currentSlide + 1);
    });

    // Keyboard controls
    window.addEventListener('keydown', (e) => {
        if (e.key === "ArrowDown" || e.key === "PageDown") {
            if (currentSlide < slides.length - 1) goToSlide(currentSlide + 1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
            if (currentSlide > 0) goToSlide(currentSlide - 1);
        }
    });

}

function lockScrollTrigger() {
    isScrolling = true;
    setTimeout(() => isScrolling = false, 1000); // Throttling time matches transition
}

function goToSlide(idx) {
    currentSlide = idx;
    updateSlideDisplay();
}

function updateSlideDisplay() {
    slides.forEach((slide, i) => {
        if (i === currentSlide) {
            slide.classList.add('active-slide');
            // Trigger specific page-load hooks if available
            triggerPageEntranceHooks(i);
        } else {
            slide.classList.remove('active-slide');
        }
    });

    navDots.forEach((dot, i) => {
        if (i === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    // Toggle Arrow displays at boundaries
    document.getElementById('arrow-prev').style.opacity = currentSlide === 0 ? "0" : "1";
    document.getElementById('arrow-next').style.opacity = currentSlide === slides.length - 1 ? "0" : "1";
}

function triggerPageEntranceHooks(index) {
    // Page 15: final slide letter typography effect
    if (index === 14) {
        revealLoveLetterSegments();
    }
}

// --- PAGE 2: TIMELINE POPUP EVENTS ---
function initTimelineEvents() {
    const items = document.querySelectorAll('.timeline-item');
    const modal = document.getElementById('timeline-modal');
    const mImg = document.getElementById('modal-image');
    const mTitle = document.getElementById('modal-title');
    const mDesc = document.getElementById('modal-desc');
    const closeBtn = modal.querySelector('.close-modal-btn');

    items.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.getAttribute('data-img');
            const title = item.getAttribute('data-title');
            const desc = item.getAttribute('data-desc');

            mImg.src = img;
            mTitle.textContent = title;
            mDesc.textContent = desc;

            modal.classList.add('active');
            playSynthBeep(494, 0.08); // B note
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
}

// --- PAGE 3: GALLERY FULLSIZE VIEW ---
function initGalleryEvents() {
    const cards = document.querySelectorAll('.gallery-item-card');
    const modal = document.getElementById('gallery-modal');
    const mImg = document.getElementById('gallery-modal-image');
    const closeBtn = modal.querySelector('.close-modal-btn');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const img = card.getAttribute('data-img');
            mImg.src = img;
            modal.classList.add('active');
            playSynthBeep(523.25, 0.08); // C note
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
}

// --- PAGE 4: FLIP CARDS CLICK (for non-hover screens) ---
// CSS handles hover. Clicking cards will also toggle class for mobile.
document.querySelectorAll('.reason-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
        if (card.classList.contains('flipped')) {
            playSynthBeep(329.63, 0.05); // E note
        }
    });
});

// --- PAGE 5: MEMORY BOOK FLIPPING ---
function initBookFlipping() {
    const pages = document.querySelectorAll('.luxury-book .book-page');
    
    // Set initial z-indices dynamically
    pages.forEach((page, index) => {
        if (page.classList.contains('page-right')) {
            const sheetNumber = Math.floor(index / 2);
            page.style.zIndex = pages.length - sheetNumber;
        } else {
            page.style.zIndex = 1;
        }
    });

    pages.forEach((page, index) => {
        page.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                // Mobile simple single page transition logic
                page.classList.toggle('flipped-page');
                playSynthBeep(261.63, 0.1);
                return;
            }

            // Desktop realistic double spread turning
            if (page.classList.contains('page-right')) {
                // Clicked right page -> flip forward (swing left)
                page.classList.add('flipped-page');
                // Set z-index to 1 after rotation starts so the next sheet is drawn on top
                setTimeout(() => {
                    if (page.classList.contains('flipped-page')) {
                        page.style.zIndex = 1;
                    }
                }, 300);
                
                // If there's a preceding page-left in the DOM, it belongs to the same sheet and should swing to the right
                if (index > 0) {
                    const prevLeftPage = pages[index - 1];
                    if (prevLeftPage && prevLeftPage.classList.contains('page-left')) {
                        prevLeftPage.classList.add('flipped-page');
                    }
                }
                
                playSynthBeep(293.66 + index * 10, 0.1);
            } 
            else if (page.classList.contains('page-left')) {
                // Clicked left page -> flip backward (swing right)
                // The page clicked is visible on the left side of the current spread.
                // To turn back, we want to reset the current spread's right page (index - 1) and the previous left page (index - 2).
                if (index - 1 >= 0) {
                    const prevRightPage = pages[index - 1];
                    prevRightPage.classList.remove('flipped-page');
                    // Restore its z-index
                    const sheetNumber = Math.floor((index - 1) / 2);
                    prevRightPage.style.zIndex = pages.length - sheetNumber;
                }
                
                if (index - 2 >= 0) {
                    const prevLeftPage = pages[index - 2];
                    prevLeftPage.classList.remove('flipped-page');
                }
                
                playSynthBeep(261.63 + index * 10, 0.1);
            }
        });
    });
}

// --- PAGE 6: LOVE NOTES ENVELOPES ---
function initEnvelopeEvents() {
    const wrappers = document.querySelectorAll('.envelope-wrapper');
    wrappers.forEach(wrap => {
        wrap.addEventListener('click', () => {
            // Close other letters first
            wrappers.forEach(w => {
                if (w !== wrap) w.classList.remove('opened');
            });
            
            wrap.classList.toggle('opened');
            
            if (wrap.classList.contains('opened')) {
                playSynthBeep(440.00, 0.08); // A note
                // Scatter tiny rose petals locally on the page
                triggerLocalPetalShower();
            } else {
                playSynthBeep(349.23, 0.05); // F note
            }
        });
    });
}

function triggerLocalPetalShower() {
    for (let i = 0; i < 8; i++) {
        const p = new RosePetal(canvas.width, canvas.height);
        // Force them to start mid-screen
        p.y = canvas.height * 0.4 + (Math.random() * 100 - 50);
        p.speedY = Math.random() * 2 + 1;
        particles.push(p);
    }
}

// --- PAGE 7: INTERACTIVE HEARTS EXPLODER ---
let hearts = [];
let heartExplosions = [];
const heartPhrases = [
    "You are my absolute queen. 👑",
    "Your voice is my favorite song. 🎵",
    "Without you, I am incomplete. 💍",
    "I promise to keep you smiling. 😊",
    "You make my world so colorful. 🌈",
    "Every heartbeat is yours. ❤️",
    "You are my peace and home. 🏡",
    "I love you more than words. 🌹"
];

class InteractiveHeart {
    constructor(cWidth, cHeight) {
        this.w = cWidth;
        this.h = cHeight;
        this.x = Math.random() * (cWidth - 100) + 50;
        this.y = cHeight + 50 + Math.random() * 100;
        this.size = Math.random() * 20 + 20; // Size radius
        this.speedY = -(Math.random() * 1.5 + 1.0);
        this.angle = Math.random() * Math.PI;
        this.text = heartPhrases[Math.floor(Math.random() * heartPhrases.length)];
    }
    update() {
        this.y += this.speedY;
        this.x += Math.sin(this.angle) * 0.3;
        this.angle += 0.02;
        if (this.y < -50) {
            this.y = this.h + 50;
            this.x = Math.random() * (this.w - 100) + 50;
        }
    }
    draw(hCtx) {
        hCtx.save();
        hCtx.translate(this.x, this.y);
        hCtx.fillStyle = "rgba(186, 12, 12, 0.75)";
        hCtx.shadowBlur = 10;
        hCtx.shadowColor = "#ff3b30";
        
        // Draw path heart
        hCtx.beginPath();
        hCtx.moveTo(0, 0);
        hCtx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, -this.size/4, -this.size/2, this.size/2);
        hCtx.bezierCurveTo(-this.size/4, this.size, 0, this.size*1.3, 0, this.size*1.4);
        hCtx.bezierCurveTo(0, this.size*1.3, this.size/4, this.size, this.size/2, this.size/2);
        hCtx.bezierCurveTo(this.size, -this.size/4, this.size/2, -this.size/2, 0, 0);
        hCtx.fill();
        
        hCtx.restore();
    }
}

class ExpPart {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 5 + 3;
        const speed = Math.random() * 4 + 2;
        const angle = Math.random() * Math.PI * 2;
        this.speedX = Math.cos(angle) * speed;
        this.speedY = Math.sin(angle) * speed;
        this.alpha = 1.0;
        this.decay = Math.random() * 0.02 + 0.015;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.decay;
    }
    draw(hCtx) {
        hCtx.globalAlpha = this.alpha;
        hCtx.fillStyle = this.color;
        hCtx.beginPath();
        hCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        hCtx.fill();
    }
}

function initHeartsExploder() {
    const hCanvas = document.getElementById('hearts-canvas');
    const hCtx = hCanvas.getContext('2d');
    const msgPanel = document.getElementById('heart-messages-display');

    const handleResize = () => {
        hCanvas.width = hCanvas.clientWidth;
        hCanvas.height = hCanvas.clientHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Instantiate hearts
    for (let i = 0; i < 7; i++) {
        hearts.push(new InteractiveHeart(hCanvas.width, hCanvas.height));
    }

    // Canvas click detection
    hCanvas.addEventListener('click', (e) => {
        const rect = hCanvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        hearts.forEach(heart => {
            // Distance check to heart center
            const d = Math.hypot(heart.x - clickX, heart.y - clickY);
            if (d < heart.size * 1.5) {
                // Heart Explodes!
                playSynthBeep(659.25, 0.06); // E note
                
                // Add particles explosion
                const colors = ['#FFC0CB', '#ff3b30', '#ffd700', '#FFFDD0'];
                for(let i=0; i<25; i++) {
                    const c = colors[Math.floor(Math.random() * colors.length)];
                    heartExplosions.push(new ExpPart(heart.x, heart.y, c));
                }

                // Show bubble message
                msgPanel.innerHTML = `<span class="heart-bubble-msg">${heart.text}</span>`;
                
                // Reset heart position
                heart.y = hCanvas.height + 50;
                heart.x = Math.random() * (hCanvas.width - 100) + 50;
            }
        });
    });

    const animateHeartsCanvas = () => {
        hCtx.clearRect(0, 0, hCanvas.width, hCanvas.height);

        // Update & Draw floating hearts
        hearts.forEach(heart => {
            heart.update();
            heart.draw(hCtx);
        });

        // Update & Draw particles
        for(let i = heartExplosions.length - 1; i >= 0; i--) {
            const p = heartExplosions[i];
            p.update();
            if (p.alpha <= 0) {
                heartExplosions.splice(i, 1);
            } else {
                p.draw(hCtx);
            }
        }
        hCtx.globalAlpha = 1.0; // Reset alpha
        requestAnimationFrame(animateHeartsCanvas);
    };

    requestAnimationFrame(animateHeartsCanvas);
}

// --- PAGE 8: WISH TREE WISHES ---
function initWishTreeEvents() {
    const leaves = document.querySelectorAll('.tree-leaf');
    const wishBox = document.getElementById('tree-wish-box');
    const wishPlaceholder = wishBox.querySelector('.wish-placeholder');
    const wishText = wishBox.querySelector('.wish-text');

    leaves.forEach(leaf => {
        leaf.addEventListener('click', () => {
            const wish = leaf.getAttribute('data-wish');
            
            // Play glowing chime note
            playSynthBeep(783.99, 0.1); // G note

            wishPlaceholder.classList.add('hidden');
            wishText.classList.remove('hidden');
            wishText.textContent = wish;
            
            // Visual pulse on leaf clicked
            leaf.style.transform = "scale(1.4)";
            setTimeout(() => leaf.style.transform = "", 300);
        });
    });
}

// --- PAGE 9: SURPRISE GIFT BOX ---
function initGiftBoxEvents() {
    const giftBox = document.querySelector('.antique-gift-box');
    const giftMessage = document.getElementById('gift-message');

    giftBox.addEventListener('click', () => {
        if (!giftBox.classList.contains('opened')) {
            giftBox.classList.add('opened');
            playUnlockChime();

            // Spawn massive sparkle bursts in canvas backgrounds
            for (let i=0; i<30; i++) {
                const glitter = new MagicalGlitter(canvas.width, canvas.height);
                glitter.y = canvas.height * 0.5 + (Math.random() * 100 - 50);
                glitter.speedY = -Math.random() * 3 - 2;
                particles.push(glitter);
            }

            // Show hidden promise letter panel
            setTimeout(() => {
                giftMessage.classList.remove('hidden-opacity');
                giftMessage.classList.add('visible-opacity');
            }, 1000);
        }
    });
}

// --- PAGE 10: HEART PUZZLE SYSTEM ---
let placedPiecesCount = 0;

function initPuzzleGame() {
    const pieces = document.querySelectorAll('.puzzle-piece');
    const slots = document.querySelectorAll('.puzzle-slot');
    const healedCard = document.querySelector('.beating-heart-healed');

    pieces.forEach(piece => {
        piece.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', piece.id);
            setTimeout(() => piece.style.opacity = "0.5", 0);
        });

        piece.addEventListener('dragend', () => {
            piece.style.opacity = "1";
        });
        
        // Touch Drag Fallback for mobile devices
        piece.addEventListener('touchstart', handleTouchStart, false);
        piece.addEventListener('touchmove', handleTouchMove, false);
        piece.addEventListener('touchend', handleTouchEnd, false);
    });

    slots.forEach(slot => {
        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        slot.addEventListener('drop', (e) => {
            e.preventDefault();
            const pieceId = e.dataTransfer.getData('text/plain');
            const piece = document.getElementById(pieceId);
            const pieceType = piece.getAttribute('data-type');
            const slotType = slot.getAttribute('data-piece');

            if (pieceType === slotType) {
                // Success slot place
                slot.appendChild(piece);
                piece.classList.add('placed');
                piece.setAttribute('draggable', 'false');
                playSynthBeep(523.25, 0.08); // C note
                placedPiecesCount++;
                checkPuzzleSuccess();
            } else {
                playSynthBeep(180, 0.15); // Buzz error
            }
        });
    });

    // Mobile touch drag states helper
    let activeTouchPiece = null;
    
    function handleTouchStart(e) {
        activeTouchPiece = e.target.closest('.puzzle-piece');
        if (activeTouchPiece.classList.contains('placed')) return;
        activeTouchPiece.style.position = 'fixed';
        activeTouchPiece.style.zIndex = '999';
    }

    function handleTouchMove(e) {
        if (!activeTouchPiece || activeTouchPiece.classList.contains('placed')) return;
        e.preventDefault();
        const touchLocation = e.targetTouches[0];
        
        // Offset centering
        activeTouchPiece.style.left = `${touchLocation.clientX - 40}px`;
        activeTouchPiece.style.top = `${touchLocation.clientY - 40}px`;
    }

    function handleTouchEnd(e) {
        if (!activeTouchPiece || activeTouchPiece.classList.contains('placed')) return;
        
        const pieceType = activeTouchPiece.getAttribute('data-type');
        const endTouchX = e.changedTouches[0].clientX;
        const endTouchY = e.changedTouches[0].clientY;
        
        let successfullyPlaced = false;

        slots.forEach(slot => {
            const rect = slot.getBoundingClientRect();
            const slotType = slot.getAttribute('data-piece');
            
            // Check if touch released over the boundary coordinates
            if (endTouchX >= rect.left && endTouchX <= rect.right &&
                endTouchY >= rect.top && endTouchY <= rect.bottom) {
                
                if (pieceType === slotType) {
                    slot.appendChild(activeTouchPiece);
                    activeTouchPiece.classList.add('placed');
                    activeTouchPiece.style.position = 'static';
                    playSynthBeep(523.25, 0.08);
                    placedPiecesCount++;
                    successfullyPlaced = true;
                    checkPuzzleSuccess();
                }
            }
        });

        if (!successfullyPlaced) {
            // Reset position
            activeTouchPiece.style.position = 'static';
            playSynthBeep(180, 0.15);
        }
        activeTouchPiece = null;
    }

    function checkPuzzleSuccess() {
        if (placedPiecesCount === 3) {
            playPuzzleCompleteChime();
            setTimeout(() => {
                // Show beating healed heart animation panel
                healedCard.classList.remove('hidden-opacity');
                healedCard.classList.add('visible-opacity');
                // Hide silhouettes
                document.querySelector('.heart-target-silhouette').style.opacity = "0";
            }, 500);
        }
    }
}

// --- PAGE 11: SKY LANTERNS CANVAS ---
let lanterns = [];
const lanternMessages = [
    "Wishing you eternal bliss. 🌟",
    "May our love grow forever. ❤️",
    "A year of joy and peace. 🏡",
    "May Allah protect you. 🤲",
    "Every day with you is a gift. 🎁",
    "You are my absolute queen. 👑"
];

class SkyLantern {
    constructor(cWidth, cHeight) {
        this.w = cWidth;
        this.h = cHeight;
        this.reset();
        this.y = Math.random() * cHeight; // Scatter initially
    }
    reset() {
        this.x = Math.random() * (this.w - 100) + 50;
        this.y = this.h + 50 + Math.random() * 100;
        this.size = Math.random() * 15 + 15;
        this.speedY = -(Math.random() * 0.8 + 0.4);
        this.speedX = Math.sin(Math.random() * Math.PI) * 0.15;
        this.waveAngle = Math.random() * Math.PI;
        this.waveSpeed = Math.random() * 0.015 + 0.005;
        this.msg = lanternMessages[Math.floor(Math.random() * lanternMessages.length)];
    }
    update() {
        this.y += this.speedY;
        this.waveAngle += this.waveSpeed;
        this.x += Math.sin(this.waveAngle) * 0.25 + this.speedX;
        
        if (this.y < -50) {
            this.reset();
        }
    }
    draw(lCtx) {
        lCtx.save();
        lCtx.translate(this.x, this.y);
        
        // Balloon outer glow
        lCtx.shadowBlur = this.size / 2;
        lCtx.shadowColor = "rgba(255, 140, 0, 0.8)"; // Orange-gold fire glow
        lCtx.fillStyle = "rgba(255, 165, 0, 0.75)";
        
        // Draw lantern capsule
        lCtx.beginPath();
        lCtx.moveTo(-this.size/2, this.size);
        lCtx.quadraticCurveTo(-this.size, -this.size, 0, -this.size * 1.2);
        lCtx.quadraticCurveTo(this.size, -this.size, this.size/2, this.size);
        lCtx.lineTo(-this.size/2, this.size);
        lCtx.fill();

        // Fire basket bottom
        lCtx.fillStyle = "#ff5500";
        lCtx.beginPath();
        lCtx.arc(0, this.size + 2, 4, 0, Math.PI * 2);
        lCtx.fill();
        
        lCtx.restore();
    }
}

function initLanternsCanvas() {
    const lCanvas = document.getElementById('lanterns-canvas');
    const lCtx = lCanvas.getContext('2d');
    const msgBox = document.getElementById('lantern-msg-box');

    const handleResize = () => {
        lCanvas.width = lCanvas.clientWidth;
        lCanvas.height = lCanvas.clientHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Populate lanterns
    for(let i=0; i<6; i++) {
        lanterns.push(new SkyLantern(lCanvas.width, lCanvas.height));
    }

    // Canvas click check
    lCanvas.addEventListener('click', (e) => {
        const rect = lCanvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        lanterns.forEach(lantern => {
            const d = Math.hypot(lantern.x - clickX, lantern.y - clickY);
            if (d < lantern.size * 1.5) {
                playSynthBeep(880.00, 0.08); // A note
                msgBox.innerHTML = `<p class="lantern-msg-text">${lantern.msg}</p>`;
                // Visual impulse
                lantern.y -= 25;
            }
        });
    });

    const animateLanterns = () => {
        lCtx.clearRect(0, 0, lCanvas.width, lCanvas.height);
        
        lanterns.forEach(l => {
            l.update();
            l.draw(lCtx);
        });
        
        requestAnimationFrame(animateLanterns);
    };
    requestAnimationFrame(animateLanterns);
}

// --- PAGE 12: WEDDING COUNTDOWN TICKER ---
function startCountdownTicker() {
    const yearsNode = document.getElementById('c-years');
    const monthsNode = document.getElementById('c-months');
    const daysNode = document.getElementById('c-days');
    const hoursNode = document.getElementById('c-hours');
    const minsNode = document.getElementById('c-mins');
    const secsNode = document.getElementById('c-secs');

    const updateTimer = () => {
        const now = new Date();
        let diffMs = now - WEDDING_DATE;

        if (diffMs < 0) diffMs = 0; // prevent negative displays

        // Basic arithmetic calculations
        const totalSecs = Math.floor(diffMs / 1000);
        const totalMins = Math.floor(totalSecs / 60);
        const totalHours = Math.floor(totalMins / 60);
        const totalDays = Math.floor(totalHours / 24);

        // Approximate years & remaining months
        let years = now.getFullYear() - WEDDING_DATE.getFullYear();
        let months = now.getMonth() - WEDDING_DATE.getMonth();
        let days = now.getDate() - WEDDING_DATE.getDate();

        if (days < 0) {
            months--;
            // Find previous month length
            const prevMonthDate = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonthDate.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        const remHours = now.getHours() - WEDDING_DATE.getHours();
        const hours = remHours < 0 ? remHours + 24 : remHours;

        const remMins = now.getMinutes() - WEDDING_DATE.getMinutes();
        const mins = remMins < 0 ? remMins + 60 : remMins;

        const remSecs = now.getSeconds() - WEDDING_DATE.getSeconds();
        const secs = remSecs < 0 ? remSecs + 60 : remSecs;

        // Apply pad left
        yearsNode.textContent = String(years).padStart(2, '0');
        monthsNode.textContent = String(months).padStart(2, '0');
        daysNode.textContent = String(days).padStart(2, '0');
        hoursNode.textContent = String(hours).padStart(2, '0');
        minsNode.textContent = String(mins).padStart(2, '0');
        secsNode.textContent = String(secs).padStart(2, '0');
    };

    updateTimer();
    setInterval(updateTimer, 1000);
}

// --- PAGE 13: THE MAGIC GARDEN ---
let flowers = [];
let gardenButterflies = [];

class GardenFlower {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 1;
        this.maxSize = Math.random() * 12 + 6;
        this.growSpeed = Math.random() * 0.4 + 0.2;
        this.color = Math.random() > 0.6 ? '#B22222' : '#FFFDD0'; // Crimson or Gold cream
        this.petals = Math.floor(Math.random() * 3) + 5; // 5, 6, or 7 petals
    }
    update() {
        if (this.size < this.maxSize) {
            this.size += this.growSpeed;
        }
    }
    draw(gCtx) {
        gCtx.save();
        gCtx.translate(this.x, this.y);
        
        // Draw petals
        gCtx.fillStyle = this.color;
        for (let i = 0; i < this.petals; i++) {
            gCtx.rotate((Math.PI * 2) / this.petals);
            gCtx.beginPath();
            gCtx.arc(this.size, 0, this.size * 0.6, 0, Math.PI * 2);
            gCtx.fill();
        }

        // Draw flower center pistil
        gCtx.fillStyle = "#ffd700"; // gold center
        gCtx.beginPath();
        gCtx.arc(0, 0, this.size * 0.4, 0, Math.PI * 2);
        gCtx.fill();

        gCtx.restore();
    }
}

class GardenButterfly {
    constructor(w, h) {
        this.w = w;
        this.h = h;
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 5 + 4;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 1.5 + 0.8;
        this.wingState = 0;
        this.wingSpeed = Math.random() * 0.15 + 0.1;
    }
    update() {
        // Flutter pathing
        this.angle += (Math.random() * 0.4 - 0.2);
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;

        this.wingState += this.wingSpeed;

        if (this.x < -20) this.x = this.w + 20;
        if (this.x > this.w + 20) this.x = -20;
        if (this.y < -20) this.y = this.h + 20;
        if (this.y > this.h + 20) this.y = -20;
    }
    draw(gCtx) {
        gCtx.save();
        gCtx.translate(this.x, this.y);
        gCtx.rotate(this.angle);
        gCtx.fillStyle = "rgba(255, 192, 203, 0.8)"; // Pink butterfly wings
        
        // Flapping factor
        const flap = Math.abs(Math.sin(this.wingState));
        
        // Wing Left
        gCtx.beginPath();
        gCtx.ellipse(0, -this.size * flap * 0.6, this.size, this.size * flap * 0.6, -Math.PI / 4, 0, Math.PI * 2);
        gCtx.fill();
        // Wing Right
        gCtx.beginPath();
        gCtx.ellipse(0, this.size * flap * 0.6, this.size, this.size * flap * 0.6, Math.PI / 4, 0, Math.PI * 2);
        gCtx.fill();

        // Antennas
        gCtx.strokeStyle = "#fff";
        gCtx.lineWidth = 1;
        gCtx.beginPath();
        gCtx.moveTo(0,0);
        gCtx.lineTo(this.size * 1.2, -2);
        gCtx.stroke();
        
        gCtx.restore();
    }
}

function initGardenCanvas() {
    const gCanvas = document.getElementById('garden-canvas');
    const gCtx = gCanvas.getContext('2d');

    const handleResize = () => {
        gCanvas.width = gCanvas.clientWidth;
        gCanvas.height = gCanvas.clientHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Populate butterflies
    for(let i=0; i<8; i++) {
        gardenButterflies.push(new GardenButterfly(gCanvas.width, gCanvas.height));
    }

    // Trigger flower bloom trail on mouse move
    gCanvas.addEventListener('mousemove', (e) => {
        const rect = gCanvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (Math.random() > 0.75) {
            flowers.push(new GardenFlower(x, y));
            // Trigger soft synth tone
            playSynthBeep(Math.random() * 200 + 400, 0.05);
        }
    });

    // Touch support for mobiles
    gCanvas.addEventListener('touchmove', (e) => {
        const rect = gCanvas.getBoundingClientRect();
        const x = e.touches[0].clientX - rect.left;
        const y = e.touches[0].clientY - rect.top;

        if (Math.random() > 0.7) {
            flowers.push(new GardenFlower(x, y));
        }
    });

    const animateGarden = () => {
        gCtx.clearRect(0, 0, gCanvas.width, gCanvas.height);

        // Limit flowers lists count
        if (flowers.length > 80) flowers.shift();

        flowers.forEach(f => {
            f.update();
            f.draw(gCtx);
        });

        gardenButterflies.forEach(b => {
            b.update();
            b.draw(gCtx);
        });

        requestAnimationFrame(animateGarden);
    };
    requestAnimationFrame(animateGarden);
}

// --- PAGE 14: THE LOVE QUESTION ---
function initQuestionPage() {
    const yesBtn = document.getElementById('btn-love-yes');

    yesBtn.addEventListener('click', () => {
        // Trigger massive screen wide explosions of hearts in particle system
        playUnlockChime();
        
        for (let i = 0; i < 50; i++) {
            const p = new RosePetal(canvas.width, canvas.height, true);
            p.speedY = -Math.random() * 5 - 3;
            particles.push(p);
        }

        for (let i = 0; i < 40; i++) {
            const g = new MagicalGlitter(canvas.width, canvas.height);
            g.y = canvas.height + 20;
            g.speedY = -Math.random() * 4 - 2;
            particles.push(g);
        }

        // Transition to final slide
        setTimeout(() => {
            goToSlide(14);
        }, 1200);
    });
}

// --- PAGE 15: FINAL SURPRISE & TYPOGRAPHY SHIFT ---
function revealLoveLetterSegments() {
    const segments = document.querySelectorAll('.letter-section');
    const scrollPane = document.querySelector('.letter-scroll-pane');
    const finalHeart = document.getElementById('final-giant-heart');

    // Sequential fade in transitions for paragraphs
    segments.forEach((seg, idx) => {
        setTimeout(() => {
            seg.classList.add('visible-segment');
            
            // Scroll down automatically as text loads
            scrollPane.scrollTo({
                top: scrollPane.scrollHeight,
                behavior: 'smooth'
            });
        }, idx * 1800);
    });

    // Fade in giant heart banner at very end of reading cycle
    const readCycleDuration = segments.length * 1800 + 2000;
    setTimeout(() => {
        finalHeart.classList.remove('hidden-opacity');
        finalHeart.classList.add('visible-opacity');
        
        // Final splash of fireworks & particles
        triggerFinalFireworks();
    }, readCycleDuration);
}

function triggerFinalFireworks() {
    for (let i=0; i<40; i++) {
        setTimeout(() => {
            const p = new RosePetal(canvas.width, canvas.height);
            p.y = canvas.height * 0.4 + (Math.random() * 100 - 50);
            particles.push(p);
        }, i * 150);
    }
}
