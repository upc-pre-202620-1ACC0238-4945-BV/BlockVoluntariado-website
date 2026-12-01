/**
 * Paste your video links below (YouTube, Vimeo, Google Drive, or direct URL).
 * You can alternatively set data-video-url="..." directly on #about-the-product or #about-the-team in index.html.
 */
const VIDEO_LINKS = {
    aboutProduct: '',
    aboutTeam: ''
};

function toEmbedUrl(rawUrl) {
    const url = (rawUrl || '').trim();
    if (!url) return null;

    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (ytMatch) {
        return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
    }

    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
        return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
    }

    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch) {
        return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
    }

    return url;
}

document.addEventListener('DOMContentLoaded', () => {
    const slotMap = {
        'about-the-product': VIDEO_LINKS.aboutProduct,
        'about-the-team': VIDEO_LINKS.aboutTeam
    };

    Object.entries(slotMap).forEach(([slotId, configuredUrl]) => {
        const card = document.getElementById(slotId);
        if (!card) return;

        const frame = card.querySelector('.video-frame');
        if (!frame) return;

        const rawUrl = (frame.dataset.videoUrl || configuredUrl || '').trim();
        const embedUrl = toEmbedUrl(rawUrl);

        if (embedUrl) {
            frame.innerHTML = '';
            const iframe = document.createElement('iframe');
            iframe.src = embedUrl;
            iframe.title = card.querySelector('h3')?.textContent?.trim() || 'BlockVoluntariado Video';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.allowFullscreen = true;
            iframe.loading = 'lazy';
            frame.referrerPolicy = 'strict-origin-when-cross-origin';
            frame.className = 'video-embed';
            frame.frameBorder = '0';
            frame.setAttribute('allowfullscreen', '');
            frame.style.border = '0';
            frame.style.width = '100%';
            frame.style.height = '100%';
            frame.setAttribute('aria-label', iframe.title);
            frame.appendChild(iframe);
        }
    });
});
