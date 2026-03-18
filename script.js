/**
 * Fullscreen Video — Autoplay & Sound Toggle
 */

(function () {
  'use strict';

  const video = document.getElementById('bg-video');
  const toggleBtn = document.getElementById('sound-toggle');
  const iconMuted = document.getElementById('icon-muted');
  const iconUnmuted = document.getElementById('icon-unmuted');

  if (!video) return;

  /* ── Autoplay guarantee ── */

  function tryPlay() {
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(function () {
        video.muted = true;
        video.play();
      });
    }
  }

  if (video.readyState >= 3) {
    tryPlay();
  } else {
    video.addEventListener('canplay', tryPlay, { once: true });
  }

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && video.paused) {
      tryPlay();
    }
  });

  /* ── Sound toggle ── */

  function updateIcon() {
    if (video.muted) {
      iconMuted.style.display = '';
      iconUnmuted.style.display = 'none';
      toggleBtn.setAttribute('aria-label', 'Ativar som');
      toggleBtn.setAttribute('title', 'Ativar som');
    } else {
      iconMuted.style.display = 'none';
      iconUnmuted.style.display = '';
      toggleBtn.setAttribute('aria-label', 'Desativar som');
      toggleBtn.setAttribute('title', 'Desativar som');
      // Stop pulse animation after unmuting
      toggleBtn.style.animation = 'none';
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      video.muted = !video.muted;
      updateIcon();
    });
  }
})();
