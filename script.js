/**
 * Fullscreen Video — Autoplay Guarantee
 * Ensures the video plays automatically on all browsers/devices.
 */

(function () {
  'use strict';

  const video = document.getElementById('bg-video');

  if (!video) return;

  /**
   * Attempt to play the video.
   * On mobile browsers, autoplay only works when muted — this ensures it.
   */
  function tryPlay() {
    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise.catch(function () {
        // If autoplay is blocked, ensure muted and retry
        video.muted = true;
        video.play();
      });
    }
  }

  // Play as soon as the video has enough data
  if (video.readyState >= 3) {
    tryPlay();
  } else {
    video.addEventListener('canplay', tryPlay, { once: true });
  }

  // Also try on page visibility change (tab switch back)
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && video.paused) {
      tryPlay();
    }
  });
})();
