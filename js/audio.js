const musicBtn = document.getElementById('musicBtn');
const landingMusic = document.getElementById('landingMusic');
const musicToast = document.getElementById('musicToast');

function toast(message) {
    if (!musicToast) return;
    musicToast.textContent = message;
    musicToast.classList.add('show');
    clearTimeout(window.__musicToastTimer);
    window.__musicToastTimer = setTimeout(() => musicToast.classList.remove('show'), 2600);
}

function syncMusicButton() {
    if (!musicBtn || !landingMusic) return;
    const playing = !landingMusic.paused;
    musicBtn.classList.toggle('playing', playing);
    musicBtn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    musicBtn.setAttribute('title', playing ? 'Pause music' : 'Play music');
}

musicBtn?.addEventListener('click', async () => {
    if (!landingMusic) return;
    try {
        if (landingMusic.paused) {
            await landingMusic.play();
            toast('Music enabled');
        } else {
            landingMusic.pause();
            toast('Music paused');
        }
    } catch (error) {
        toast('Audio unavailable: check audio/Theme.mp3');
        console.warn('Audio playback unavailable:', error);
    }
});

landingMusic?.addEventListener('play', syncMusicButton);
landingMusic?.addEventListener('pause', syncMusicButton);
landingMusic?.addEventListener('error', () => toast('Missing audio/Theme.mp3'));
