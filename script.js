for (const group of document.querySelectorAll('[data-choice]')) {
  const choice = group.dataset.choice;
  const photos = group.closest('[data-piece]').querySelectorAll(`[data-${choice}]`);

  group.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-value]');
    if (!button) return;

    for (const option of group.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option === button));
    }

    for (const photo of photos) {
      photo.hidden = photo.dataset[choice] !== button.dataset.value;
    }
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const videos = document.querySelectorAll('.film video');
  const waitingToPlay = new WeakSet(videos);
  const visibleRatio = 0.35;

  const observer = new IntersectionObserver((entries) => {
    for (const { target: video, intersectionRatio } of entries) {
      if (intersectionRatio >= visibleRatio) {
        if (waitingToPlay.delete(video)) {
          video.play().catch(() => {
            // The native controls remain available if autoplay is blocked.
          });
        }
      } else if (!video.paused && video !== document.pictureInPictureElement) {
        waitingToPlay.add(video);
        video.pause();
      }
    }
  }, { threshold: visibleRatio });

  for (const video of videos) {
    observer.observe(video);
  }
}
