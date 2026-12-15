(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const clips = document.querySelectorAll('#supershelf .supershelf-media video');
  const sync = () => {
    for (const clip of clips) {
      clip.autoplay = !reduce.matches;
      if (reduce.matches) clip.pause();
      else clip.play().catch(() => {});
    }
  };
  if (reduce.matches) sync();
  reduce.addEventListener('change', sync);
})();
