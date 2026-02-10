document.addEventListener('DOMContentLoaded', () => {
    const introOverlay = document.getElementById('intro-overlay');
    const mainContent = document.getElementById('main-content');
    const stickyPlayer = document.getElementById('sticky-player');
    const btnIniciar = document.getElementById('btn-iniciar');
    const audio = document.getElementById('bg-music');
    const playPauseBtn = document.getElementById('play-pause-btn');

    // Full Screen Player Elements
    const fullScreenPlayer = document.getElementById('full-screen-player');
    const fullPlayerVideo = document.getElementById('full-player-video');
    const btnCloseFullPlayer = document.getElementById('btn-close-full-player');
    const fullPlayPauseBtn = document.getElementById('full-play-pause-btn');



    let isPlaying = false;

    // Function to update play/pause icon
    // SVG definitions
    const playIconSVG = `<svg class="player-icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-opacity="1" stroke="currentColor" stroke-dasharray="38" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 6l10 6l-10 6Z"></path></svg>`;
    const pauseIconSVG = `<svg class="player-icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" stroke="currentColor" stroke-dasharray="30" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 6h2v12h-2Z M15 6h2v12h-2Z"></path></svg>`;

    const fullPlayIconSVG = `<svg class="full-player-icon-svg" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.14v14l11-7z"/></svg>`;
    const fullPauseIconSVG = `<svg class="full-player-icon-svg" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24"><path fill="currentColor" d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;

    function updateIcons() {
        if (isPlaying) {
            playPauseBtn.innerHTML = pauseIconSVG;
            fullPlayPauseBtn.innerHTML = fullPauseIconSVG;
            fullPlayerVideo.play();
        } else {
            playPauseBtn.innerHTML = playIconSVG;
            fullPlayPauseBtn.innerHTML = fullPlayIconSVG;
            fullPlayerVideo.pause();
        }
    }

    // Start Experience
    btnIniciar.addEventListener('click', () => {
        // Hide overlay
        introOverlay.style.opacity = '0';
        setTimeout(() => {
            introOverlay.style.display = 'none';
        }, 500);

        // Show main content and player
        mainContent.classList.remove('hidden');
        stickyPlayer.classList.remove('hidden');

        // Attempt to play audio
        audio.play().then(() => {
            isPlaying = true;
            updateIcons();
        }).catch(err => {
            console.log("Audio play blocked:", err);
            isPlaying = false;
        });
    });

    const togglePlay = () => {
        if (isPlaying) {
            audio.pause();
            isPlaying = false;
        } else {
            audio.play();
            isPlaying = true;
        }
        updateIcons();
    };

    // Toggle Play/Pause (Both Buttons)
    playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Don't trigger full player open
        togglePlay();
    });

    fullPlayPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
    });

    // Full Screen Player Logic
    stickyPlayer.addEventListener('click', () => {
        fullScreenPlayer.classList.remove('hidden');
        if (isPlaying) {
            fullPlayerVideo.play();
        }
    });

    btnCloseFullPlayer.addEventListener('click', (e) => {
        e.stopPropagation();
        fullScreenPlayer.classList.add('hidden');
    });

    // Smooth Transition Observer
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.full-screen-section').forEach(section => {
        observer.observe(section);
    });

    // Countdown Logic
    const targetDate = new Date('March 28, 2026 21:30:00').getTime();

    const animateValue = (id, newValue) => {
        const el = document.getElementById(id);
        if (el.innerText !== newValue) {
            // Trigger flip animation
            el.classList.remove('flip-animate');
            void el.offsetWidth; // Trigger reflow
            el.classList.add('flip-animate');

            // Change text in the middle of the animation (when invisible)
            setTimeout(() => {
                el.innerText = newValue;
            }, 300);
        }
    };

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            document.getElementById('countdown').style.display = 'none';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        animateValue('days', days.toString().padStart(2, '0'));
        animateValue('hours', hours.toString().padStart(2, '0'));
        animateValue('minutes', minutes.toString().padStart(2, '0'));
        animateValue('seconds', seconds.toString().padStart(2, '0'));
    };

    // Audio Progress Bar Updates
    const progressBar = document.getElementById('progress-bar');
    const fullProgressBar = document.getElementById('full-progress-bar');

    if (audio) {
        audio.addEventListener('timeupdate', () => {
            const progress = (audio.currentTime / audio.duration) * 100;
            if (progressBar) progressBar.style.width = `${progress}%`;
            if (fullProgressBar) fullProgressBar.style.width = `${progress}%`;
        });
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Copy Alias Functionality
    const btnCopyAlias = document.getElementById('btn-copy-alias');
    const copyModal = document.getElementById('copy-modal');
    const btnCloseCopyModal = document.getElementById('btn-close-copy-modal');
    const ALIAS_TEXT = 'brisa.torandell';

    function fallbackCopyTextToClipboard(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;

        // Ensure it doesn't scroll to bottom
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";

        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            const successful = document.execCommand('copy');
            if (successful && copyModal) {
                copyModal.classList.remove('hidden');
            }
        } catch (err) {
            console.error('Fallback: Error al copiar', err);
        }

        document.body.removeChild(textArea);
    }

    if (btnCopyAlias) {
        btnCopyAlias.addEventListener('click', () => {
            if (!navigator.clipboard) {
                fallbackCopyTextToClipboard(ALIAS_TEXT);
                return;
            }
            navigator.clipboard.writeText(ALIAS_TEXT).then(() => {
                if (copyModal) copyModal.classList.remove('hidden');
            }).catch(err => {
                console.error('Async: Error al copiar', err);
                fallbackCopyTextToClipboard(ALIAS_TEXT);
            });
        });
    }

    if (btnCloseCopyModal && copyModal) {
        btnCloseCopyModal.addEventListener('click', () => {
            copyModal.classList.add('hidden');
        });

        // Close on overlay click
        copyModal.addEventListener('click', (e) => {
            if (e.target === copyModal) {
                copyModal.classList.add('hidden');
            }
        });
    }
});
