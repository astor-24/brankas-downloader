/* ============================================
   FetchFlow — Premium Downloader
   Modular Vanilla JS
   ============================================ */

(function () {
    'use strict';

    // ===== INTERNATIONALIZATION =====
    const i18n = {
        en: {
            hero_badge: 'All-in-One Media Downloader',
            hero_title: 'Download anything.<br><span class="gradient-text">Beautifully simple.</span>',
            hero_subtitle: 'Paste a link from Instagram, YouTube, Google Drive, or Google Images — and download instantly in HD.',
            input_placeholder: 'Paste your link here...',
            download_btn: 'Download',
            processing_btn: 'Processing...',
            fetching: 'Fetching media info...',
            analyzing: 'Analyzing content...',
            preparing: 'Preparing download...',
            almost_done: 'Almost done...',
            quality_label: 'Select Quality:',
            download_hd: 'Download HD',
            copy_link: 'Copy Link',
            error_title: 'Something went wrong',
            error_message: 'Please check your URL and try again.',
            error_invalid_url: 'Please enter a valid URL from a supported platform.',
            error_network: 'Network error. Please check your connection.',
            retry_btn: 'Try Again',
            copied: 'Link copied to clipboard!',
            footer_built: 'Built with',
            footer_by: 'by',
            footer_sub: 'Free. Fast. No login required.',
            platform_youtube: 'YouTube',
            platform_instagram: 'Instagram',
            platform_gdrive: 'Google Drive',
            platform_gimage: 'Google Images',
        },
        id: {
            hero_badge: 'Pengunduh Media Serba Guna',
            hero_title: 'Unduh apapun.<br><span class="gradient-text">Simpel & elegan.</span>',
            hero_subtitle: 'Tempel tautan dari Instagram, YouTube, Google Drive, atau Google Images — dan unduh langsung dalam kualitas HD.',
            input_placeholder: 'Tempel tautan di sini...',
            download_btn: 'Unduh',
            processing_btn: 'Memproses...',
            fetching: 'Mengambil info media...',
            analyzing: 'Menganalisis konten...',
            preparing: 'Menyiapkan unduhan...',
            almost_done: 'Hampir selesai...',
            quality_label: 'Pilih Kualitas:',
            download_hd: 'Unduh HD',
            copy_link: 'Salin Tautan',
            error_title: 'Terjadi kesalahan',
            error_message: 'Periksa URL Anda dan coba lagi.',
            error_invalid_url: 'Masukkan URL yang valid dari platform yang didukung.',
            error_network: 'Kesalahan jaringan. Periksa koneksi Anda.',
            retry_btn: 'Coba Lagi',
            copied: 'Tautan disalin ke clipboard!',
            footer_built: 'Dibuat dengan',
            footer_by: 'oleh',
            footer_sub: 'Gratis. Cepat. Tanpa login.',
            platform_youtube: 'YouTube',
            platform_instagram: 'Instagram',
            platform_gdrive: 'Google Drive',
            platform_gimage: 'Google Images',
        }
    };

    // ===== STATE =====
    const state = {
        currentLang: localStorage.getItem('fetchflow_lang') || 'en',
        currentTheme: localStorage.getItem('fetchflow_theme') || 'light',
        isProcessing: false,
        detectedPlatform: null,
        downloadData: null,
        selectedQuality: null,
    };

    // ===== DOM ELEMENTS =====
    const dom = {
        html: document.documentElement,
        themeToggle: document.getElementById('themeToggle'),
        langToggle: document.getElementById('langToggle'),
        langFlag: document.getElementById('langFlag'),
        urlInput: document.getElementById('urlInput'),
        inputWrapper: document.getElementById('inputWrapper'),
        platformIcon: document.getElementById('platformIcon'),
        pasteBtn: document.getElementById('pasteBtn'),
        clearBtn: document.getElementById('clearBtn'),
        downloadBtn: document.getElementById('downloadBtn'),
        btnContent: document.getElementById('btnContent'),
        btnLoader: document.getElementById('btnLoader'),
        progressSection: document.getElementById('progressSection'),
        progressBar: document.getElementById('progressBar'),
        progressText: document.getElementById('progressText'),
        progressPercent: document.getElementById('progressPercent'),
        previewSection: document.getElementById('previewSection'),
        previewCard: document.getElementById('previewCard'),
        previewThumbnail: document.getElementById('previewThumbnail'),
        previewDuration: document.getElementById('previewDuration'),
        previewPlatformBadge: document.getElementById('previewPlatformBadge'),
        previewPlatformName: document.getElementById('previewPlatformName'),
        previewTitle: document.getElementById('previewTitle'),
        previewAuthor: document.getElementById('previewAuthor'),
        qualityBadge: document.getElementById('qualityBadge'),
        sizeBadge: document.getElementById('sizeBadge'),
        formatBadge: document.getElementById('formatBadge'),
        qualitySelector: document.getElementById('qualitySelector'),
        qualityOptions: document.getElementById('qualityOptions'),
        hdDownloadBtn: document.getElementById('hdDownloadBtn'),
        copyLinkBtn: document.getElementById('copyLinkBtn'),
        errorCard: document.getElementById('errorCard'),
        errorTitle: document.getElementById('errorTitle'),
        errorMessage: document.getElementById('errorMessage'),
        errorRetryBtn: document.getElementById('errorRetryBtn'),
        toast: document.getElementById('toast'),
        toastMessage: document.getElementById('toastMessage'),
    };

    // ===== PLATFORM DETECTION =====
    const platforms = {
        youtube: {
            patterns: [
                /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=[\w-]+/,
                /(?:https?:\/\/)?youtu\.be\/[\w-]+/,
                /(?:https?:\/\/)?(?:www\.)?youtube\.com\/shorts\/[\w-]+/,
                /(?:https?:\/\/)?(?:m\.)?youtube\.com\/watch\?v=[\w-]+/,
            ],
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/>
                <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="white"/>
            </svg>`,
            color: 'youtube',
        },
        instagram: {
            patterns: [
                /(?:https?:\/\/)?(?:www\.)?instagram\.com\/(?:p|reel|tv)\/[\w-]+/,
                /(?:https?:\/\/)?(?:www\.)?instagram\.com\/stories\/[\w.]+\/\d+/,
            ],
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>`,
            color: 'instagram',
        },
        gdrive: {
            patterns: [
                /(?:https?:\/\/)?drive\.google\.com\/file\/d\/[\w-]+/,
                /(?:https?:\/\/)?drive\.google\.com\/open\?id=[\w-]+/,
                /(?:https?:\/\/)?docs\.google\.com\/[\w/]*/,
            ],
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.433 22l-3.2-5.54L8.8 2h6.4l-7.567 13.1L4.433 22zm15.134 0H7.467l3.2-5.54h12.8L20.267 22h-.7zM14.267 14.16L21.6 2h-6.4L7.633 14.16h6.634z"/>
            </svg>`,
            color: 'gdrive',
        },
        gimage: {
            patterns: [
                /(?:https?:\/\/)?(?:www\.)?google\.com\/imgres/,
                /(?:https?:\/\/)?images\.google\.com/,
                /\.(jpg|jpeg|png|gif|webp|svg|bmp|ico)(\?.*)?$/i,
            ],
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
            </svg>`,
            color: 'gimage',
        },
    };

    const defaultLinkIcon = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>`;

    // ===== THEME MODULE =====
    const ThemeModule = {
        init() {
            dom.html.setAttribute('data-theme', state.currentTheme);
            dom.themeToggle.addEventListener('click', () => this.toggle());
        },

        toggle() {
            state.currentTheme = state.currentTheme === 'light' ? 'dark' : 'light';
            dom.html.setAttribute('data-theme', state.currentTheme);
            localStorage.setItem('fetchflow_theme', state.currentTheme);
        },
    };

    // ===== LANGUAGE MODULE =====
    const LangModule = {
        init() {
            this.apply(state.currentLang);
            dom.langToggle.addEventListener('click', () => this.toggle());
        },

        toggle() {
            state.currentLang = state.currentLang === 'en' ? 'id' : 'en';
            localStorage.setItem('fetchflow_lang', state.currentLang);
            this.apply(state.currentLang);
        },

        apply(lang) {
            const strings = i18n[lang];
            if (!strings) return;

            dom.langFlag.textContent = lang.toUpperCase();

            // Update all data-i18n elements
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (strings[key]) {
                    el.innerHTML = strings[key];
                }
            });

            // Update placeholders
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (strings[key]) {
                    el.placeholder = strings[key];
                }
            });
        },

        t(key) {
            return i18n[state.currentLang]?.[key] || i18n.en[key] || key;
        },
    };

    // ===== PLATFORM DETECTION MODULE =====
    const PlatformModule = {
        detect(url) {
            if (!url || url.trim().length < 5) {
                state.detectedPlatform = null;
                this.updateIcon(null);
                return null;
            }

            for (const [name, config] of Object.entries(platforms)) {
                for (const pattern of config.patterns) {
                    if (pattern.test(url.trim())) {
                        state.detectedPlatform = name;
                        this.updateIcon(name);
                        return name;
                    }
                }
            }

            // Check if it's a generic URL
            try {
                new URL(url.trim());
                state.detectedPlatform = null;
                this.updateIcon(null);
                return 'generic';
            } catch {
                state.detectedPlatform = null;
                this.updateIcon(null);
                return null;
            }
        },

        updateIcon(platform) {
            // Remove all platform classes
            dom.platformIcon.classList.remove('detected', 'youtube', 'instagram', 'gdrive', 'gimage');

            if (platform && platforms[platform]) {
                dom.platformIcon.innerHTML = platforms[platform].icon;
                dom.platformIcon.classList.add('detected', platforms[platform].color);
            } else {
                dom.platformIcon.innerHTML = defaultLinkIcon;
            }
        },
    };

    // ===== PROGRESS MODULE =====
    const ProgressModule = {
        interval: null,
        currentProgress: 0,

        show() {
            dom.progressSection.classList.remove('hidden');
            this.currentProgress = 0;
            this.update(0);
            this.startSimulation();
        },

        hide() {
            this.stopSimulation();
            dom.progressSection.classList.add('hidden');
            this.currentProgress = 0;
            this.update(0);
        },

        update(percent) {
            this.currentProgress = percent;
            dom.progressBar.style.width = percent + '%';
            dom.progressPercent.textContent = Math.round(percent) + '%';

            // Update text based on progress
            if (percent < 25) {
                dom.progressText.textContent = LangModule.t('fetching');
            } else if (percent < 55) {
                dom.progressText.textContent = LangModule.t('analyzing');
            } else if (percent < 85) {
                dom.progressText.textContent = LangModule.t('preparing');
            } else {
                dom.progressText.textContent = LangModule.t('almost_done');
            }
        },

        startSimulation() {
            this.stopSimulation();
            let progress = 0;
            this.interval = setInterval(() => {
                // Slow down as we approach limits
                if (progress < 30) {
                    progress += Math.random() * 8;
                } else if (progress < 60) {
                    progress += Math.random() * 4;
                } else if (progress < 85) {
                    progress += Math.random() * 2;
                } else if (progress < 92) {
                    progress += Math.random() * 0.5;
                }
                // Cap at 92 until real completion
                progress = Math.min(progress, 92);
                this.update(progress);
            }, 300);
        },

        complete() {
            this.stopSimulation();
            this.update(100);
            setTimeout(() => this.hide(), 600);
        },

        stopSimulation() {
            if (this.interval) {
                clearInterval(this.interval);
                this.interval = null;
            }
        },
    };

    // ===== TOAST MODULE =====
    const ToastModule = {
        timeout: null,

        show(message, duration = 3000) {
            if (this.timeout) clearTimeout(this.timeout);

            dom.toastMessage.textContent = message;
            dom.toast.classList.remove('hidden');

            // Force reflow
            void dom.toast.offsetWidth;
            dom.toast.classList.add('show');

            this.timeout = setTimeout(() => {
                dom.toast.classList.remove('show');
                setTimeout(() => {
                    dom.toast.classList.add('hidden');
                }, 300);
            }, duration);
        },
    };

    // ===== PREVIEW MODULE =====
    const PreviewModule = {
        show(data) {
            state.downloadData = data;

            // Set thumbnail
            if (data.thumbnail) {
                dom.previewThumbnail.src = data.thumbnail;
                dom.previewThumbnail.alt = data.title || 'Preview';
            } else {
                // Placeholder gradient
                dom.previewThumbnail.src = 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg width="640" height="360" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#667eea"/>
                                <stop offset="100%" style="stop-color:#764ba2"/>
                            </linearGradient>
                        </defs>
                        <rect width="640" height="360" fill="url(#g)"/>
                        <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="white" font-size="24" font-family="Inter,sans-serif" font-weight="600">Media Preview</text>
                    </svg>
                `);
            }

            // Duration
            if (data.duration) {
                dom.previewDuration.textContent = data.duration;
                dom.previewDuration.classList.remove('hidden');
            } else {
                dom.previewDuration.classList.add('hidden');
            }

            // Platform badge
            const platform = state.detectedPlatform || 'generic';
            dom.previewPlatformBadge.className = 'preview-platform-badge';
            if (platforms[platform]) {
                dom.previewPlatformBadge.classList.add(platform);
                dom.previewPlatformName.textContent = LangModule.t('platform_' + platform);
            } else {
                dom.previewPlatformName.textContent = 'Media';
            }

            // Title
            dom.previewTitle.textContent = data.title || 'Untitled Media';

            // Author
            if (data.author) {
                dom.previewAuthor.textContent = data.author;
                dom.previewAuthor.parentElement.classList.remove('hidden');
            }

            // Badges
            dom.qualityBadge.textContent = data.quality || 'HD';
            dom.sizeBadge.textContent = data.fileSize || '-- MB';
            dom.formatBadge.textContent = data.format || 'MP4';

            // Quality selector
            if (data.qualities && data.qualities.length > 1) {
                dom.qualitySelector.classList.remove('hidden');
                dom.qualityOptions.innerHTML = '';

                data.qualities.forEach((q, index) => {
                    const btn = document.createElement('button');
                    btn.className = 'quality-option' + (index === 0 ? ' selected' : '');
                    btn.innerHTML = `
                        <span>${q.label}</span>
                        ${q.size ? `<span class="quality-size">${q.size}</span>` : ''}
                    `;
                    btn.addEventListener('click', () => {
                        document.querySelectorAll('.quality-option').forEach(b => b.classList.remove('selected'));
                        btn.classList.add('selected');
                        state.selectedQuality = q;
                        dom.qualityBadge.textContent = q.label;
                        if (q.size) dom.sizeBadge.textContent = q.size;
                    });
                    dom.qualityOptions.appendChild(btn);
                });

                state.selectedQuality = data.qualities[0];
            } else {
                dom.qualitySelector.classList.add('hidden');
                state.selectedQuality = null;
            }

            // Show section
            dom.previewSection.classList.remove('hidden');
            dom.errorCard.classList.add('hidden');

            // Scroll to preview
            setTimeout(() => {
                dom.previewSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 200);
        },

        hide() {
            dom.previewSection.classList.add('hidden');
            state.downloadData = null;
            state.selectedQuality = null;
        },
    };

    // ===== ERROR MODULE =====
    const ErrorModule = {
        show(title, message) {
            dom.errorTitle.textContent = title || LangModule.t('error_title');
            dom.errorMessage.textContent = message || LangModule.t('error_message');
            dom.errorCard.classList.remove('hidden');
            dom.previewSection.classList.add('hidden');

            setTimeout(() => {
                dom.errorCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        },

        hide() {
            dom.errorCard.classList.add('hidden');
        },
    };

    // ===== DOWNLOAD MODULE =====
    const DownloadModule = {
        async process(url) {
            if (state.isProcessing) return;

            // Validate URL
            const platform = PlatformModule.detect(url);
            if (!platform) {
                ErrorModule.show(
                    LangModule.t('error_title'),
                    LangModule.t('error_invalid_url')
                );
                return;
            }

            state.isProcessing = true;
            this.setLoadingState(true);
            PreviewModule.hide();
            ErrorModule.hide();
            ProgressModule.show();

            try {
                const response = await fetch('/.netlify/functions/download', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        url: url.trim(),
                        platform: state.detectedPlatform,
                    }),
                });

                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    throw new Error(errorData.message || `Server error: ${response.status}`);
                }

                const data = await response.json();
                ProgressModule.complete();

                setTimeout(() => {
                    PreviewModule.show(data);
                    this.setLoadingState(false);
                    state.isProcessing = false;
                }, 700);

            } catch (error) {
                ProgressModule.hide();
                this.setLoadingState(false);
                state.isProcessing = false;

                if (error.name === 'TypeError' && error.message.includes('fetch')) {
                    ErrorModule.show(
                        LangModule.t('error_title'),
                        LangModule.t('error_network')
                    );
                } else {
                    ErrorModule.show(
                        LangModule.t('error_title'),
                        error.message || LangModule.t('error_message')
                    );
                }
            }
        },

        setLoadingState(loading) {
            dom.downloadBtn.disabled = loading;
            dom.urlInput.disabled = loading;

            if (loading) {
                dom.btnContent.classList.add('hidden');
                dom.btnLoader.classList.remove('hidden');
            } else {
                dom.btnContent.classList.remove('hidden');
                dom.btnLoader.classList.add('hidden');
                this.validateInput();
            }
        },

        validateInput() {
            const url = dom.urlInput.value.trim();
            const hasUrl = url.length > 0;

            dom.downloadBtn.disabled = !hasUrl || state.isProcessing;
            dom.clearBtn.classList.toggle('hidden', !hasUrl);
            dom.pasteBtn.classList.toggle('hidden', hasUrl);
        },

        triggerFileDownload(downloadUrl, filename) {
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = filename || 'download';
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        },
    };

    // ===== EVENT HANDLERS =====
    function initEventListeners() {
        // URL Input
        dom.urlInput.addEventListener('input', () => {
            PlatformModule.detect(dom.urlInput.value);
            DownloadModule.validateInput();
        });

        // Enter key
        dom.urlInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && dom.urlInput.value.trim()) {
                e.preventDefault();
                DownloadModule.process(dom.urlInput.value);
            }
        });

        // Download button
        dom.downloadBtn.addEventListener('click', () => {
            if (dom.urlInput.value.trim()) {
                DownloadModule.process(dom.urlInput.value);
            }
        });

        // Paste button
        dom.pasteBtn.addEventListener('click', async () => {
            try {
                const text = await navigator.clipboard.readText();
                if (text) {
                    dom.urlInput.value = text;
                    PlatformModule.detect(text);
                    DownloadModule.validateInput();
                    dom.urlInput.focus();
                }
            } catch (err) {
                // Fallback: focus input for manual paste
                dom.urlInput.focus();
                console.warn('Clipboard access denied:', err);
            }
        });

        // Clear button
        dom.clearBtn.addEventListener('click', () => {
            dom.urlInput.value = '';
            PlatformModule.detect('');
            DownloadModule.validateInput();
            PreviewModule.hide();
            ErrorModule.hide();
            ProgressModule.hide();
            dom.urlInput.focus();
        });

        // HD Download button
        dom.hdDownloadBtn.addEventListener('click', () => {
            if (!state.downloadData) return;

            const downloadUrl = state.selectedQuality?.url || state.downloadData.downloadUrl;
            const filename = state.downloadData.filename || 'download';

            if (downloadUrl) {
                DownloadModule.triggerFileDownload(downloadUrl, filename);
            } else {
                ToastModule.show('Download URL not available');
            }
        });

        // Copy link button
        dom.copyLinkBtn.addEventListener('click', async () => {
            const url = dom.urlInput.value.trim();
            if (!url) return;

            try {
                await navigator.clipboard.writeText(url);
                ToastModule.show(LangModule.t('copied'));
            } catch (err) {
                // Fallback
                const textarea = document.createElement('textarea');
                textarea.value = url;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                ToastModule.show(LangModule.t('copied'));
            }
        });

        // Error retry
        dom.errorRetryBtn.addEventListener('click', () => {
            ErrorModule.hide();
            if (dom.urlInput.value.trim()) {
                DownloadModule.process(dom.urlInput.value);
            } else {
                dom.urlInput.focus();
            }
        });

        // Handle paste event on document (auto-fill if input is empty)
        document.addEventListener('paste', (e) => {
            if (document.activeElement !== dom.urlInput && !dom.urlInput.value.trim()) {
                const text = e.clipboardData?.getData('text');
                if (text) {
                    dom.urlInput.value = text;
                    PlatformModule.detect(text);
                    DownloadModule.validateInput();
                    dom.urlInput.focus();
                    e.preventDefault();
                }
            }
        });
    }

    // ===== HEADER SCROLL EFFECT =====
    function initScrollEffect() {
        let lastScroll = 0;
        const header = document.getElementById('header');

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 10) {
                header.style.boxShadow = 'var(--shadow-sm)';
            } else {
                header.style.boxShadow = 'none';
            }

            lastScroll = currentScroll;
        }, { passive: true });
    }

    // ===== INIT =====
    function init() {
        ThemeModule.init();
        LangModule.init();
        initEventListeners();
        initScrollEffect();
        DownloadModule.validateInput();

        // Auto-detect system theme preference
        if (!localStorage.getItem('fetchflow_theme')) {
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                state.currentTheme = 'dark';
                dom.html.setAttribute('data-theme', 'dark');
            }
        }

        // Focus input after load
        setTimeout(() => {
            dom.urlInput.focus();
        }, 800);
    }

    // Start
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
