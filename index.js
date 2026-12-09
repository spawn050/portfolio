(function () {
  // Email copy to clipboard
  const emailLink = document.querySelector('.email-copy');
  const toast = document.getElementById('toast');
  const emailAddress = 'omkarsatam.office@gmail.com';
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      toast.classList.remove('show');
    }, 2000);
  }

  if (emailLink) {
    emailLink.addEventListener('click', function (e) {
      e.preventDefault();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(emailAddress).then(function () {
          showToast('Email copied to clipboard');
        }).catch(function () {
          showToast('Failed to copy email');
        });
      } else {
        // Fallback for older browsers
        try {
          const textarea = document.createElement('textarea');
          textarea.value = emailAddress;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          showToast('Email copied to clipboard');
        } catch (err) {
          showToast('Failed to copy email');
        }
      }
    });
  }

  // Project demo videos: play only while on screen, and not at all if the user prefers reduced motion
  const projectMedia = document.querySelectorAll('.project-media');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.play().catch(function () { /* autoplay blocked; poster stays */ });
        } else {
          entry.target.pause();
        }
      });
    }, { threshold: 0.35 });
    projectMedia.forEach(function (video) { observer.observe(video); });
  }

  // Lightbox for project demo videos
  const lightbox = document.getElementById('lightbox');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastTrigger = null;

  function openLightbox(sourceVideo, trigger) {
    if (!lightbox || !lightboxVideo) return;
    lastTrigger = trigger || null;
    lightboxVideo.src = sourceVideo.currentSrc || sourceVideo.querySelector('source').src;
    lightboxVideo.poster = sourceVideo.poster;
    lightboxVideo.setAttribute('aria-label', sourceVideo.getAttribute('aria-label') || '');
    lightboxVideo.controls = reduceMotion.matches;
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (!reduceMotion.matches) {
      lightboxVideo.play().catch(function () { /* user can press controls */ });
    }
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll('.media-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const video = btn.querySelector('.project-media');
      if (video) openLightbox(video, btn);
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      // Click on the backdrop, the video itself or the close button dismisses it
      // (with reduced motion the video shows native controls, so clicking it must not close the lightbox)
      const clickedVideo = e.target === lightboxVideo && !lightboxVideo.controls;
      if (e.target === lightbox || clickedVideo || e.target === lightboxClose) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('show')) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'Tab' && !lightboxVideo.controls) {
      // Minimal focus trap: the close button is the only focusable control in the dialog
      // (skipped when native video controls are shown, so keyboard users can reach them)
      e.preventDefault();
      if (lightboxClose) lightboxClose.focus();
    }
  });

  // Wake-on-demand live link
  var liveLink = document.getElementById('live-link');
  if (liveLink) {
    var LIVE_URL = liveLink.getAttribute('data-live-url') || 'http://lwiggy.duckdns.org';
    var LAMBDA_URL = 'https://ckwxde5lzj2sgdd2pab6blaley0djgxo.lambda-url.ap-south-1.on.aws/';
    var TIMEOUT = 10000;
    var MAX_RETRIES = 15;
    var BASE_DELAY = 2000;
    var MAX_DELAY = 30000;
    var JITTER = 0.3;

    var liveLabel = liveLink.querySelector('.live-label');
    var abortCtrl = null;
    var pollTimer = null;
    var currentState = 'idle';

    function setLiveState(state, text) {
      currentState = state;
      liveLink.classList.remove('live-link--polling', 'live-link--ready', 'live-link--offline');
      if (state !== 'idle') {
        liveLink.classList.add('live-link--' + state);
      }
      if (liveLabel) liveLabel.textContent = text;
    }

    function cancelLive() {
      if (abortCtrl) abortCtrl.abort();
      if (pollTimer) clearTimeout(pollTimer);
      abortCtrl = null;
      pollTimer = null;
    }

    function checkHealth() {
      abortCtrl = new AbortController();
      var timer = setTimeout(function () { abortCtrl.abort(); }, TIMEOUT);
      return fetch(LAMBDA_URL, { signal: abortCtrl.signal })
        .then(function (res) {
          clearTimeout(timer);
          return res.json();
        })
        .then(function (data) {
          return data.status === 'running';
        })
        .catch(function () {
          clearTimeout(timer);
          return false;
        });
    }

    function poll(attempt) {
      if (attempt >= MAX_RETRIES) {
        setLiveState('offline', 'Server offline');
        return;
      }

      checkHealth().then(function (up) {
        if (currentState !== 'polling') return;
        if (up) {
          setLiveState('ready', 'Open Lwiggy →');
          return;
        }

        var delay = Math.min(BASE_DELAY * Math.pow(2, attempt), MAX_DELAY);
        var jittered = Math.round(delay * (1 - JITTER / 2 + Math.random() * JITTER));
        pollTimer = setTimeout(function () {
          poll(attempt + 1);
        }, jittered);
      });
    }

    liveLink.addEventListener('click', function (e) {
      if (currentState === 'polling') {
        e.preventDefault();
        cancelLive();
        setLiveState('idle', 'Try it live');
        return;
      }
      if (currentState === 'ready') {
        setLiveState('idle', 'Try it live');
        return;
      }
      if (currentState === 'offline') {
        e.preventDefault();
        cancelLive();
        setLiveState('polling', 'Waking server... (may take ~2 mins)');
        poll(0);
        return;
      }

      e.preventDefault();
      cancelLive();
      setLiveState('polling', 'Waking server... (may take ~2 mins)');
      checkHealth().then(function (up) {
        if (currentState !== 'polling') return;
        if (up) {
          window.open(LIVE_URL, '_blank');
          setLiveState('idle', 'Try it live');
        } else {
          poll(0);
        }
      });
    });
  }
})();
