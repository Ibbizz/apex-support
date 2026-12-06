(() => {
  const gallery = document.getElementById("screenshot-gallery");
  const controls = document.querySelector(".gallery-controls");
  if (!gallery || !controls) return;
  const previous = controls.querySelector('[data-gallery-step="-1"]');
  const next = controls.querySelector('[data-gallery-step="1"]');
  const motion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const step = () => gallery.querySelector("figure").getBoundingClientRect().width + (parseFloat(getComputedStyle(gallery).columnGap) || 0);
  const update = () => {
    previous.disabled = gallery.scrollLeft <= 4;
    next.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 4;
  };
  controls.hidden = false;
  controls.addEventListener("click", event => {
    const button = event.target.closest("[data-gallery-step]");
    if (button) gallery.scrollBy({ left: Number(button.dataset.galleryStep) * step(), behavior: motion() });
  });
  gallery.addEventListener("scroll", update, { passive: true });
  gallery.addEventListener("keydown", event => {
    if (event.target !== gallery || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      gallery.scrollBy({ left: (event.key === "ArrowLeft" ? -1 : 1) * step(), behavior: motion() });
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      gallery.scrollTo({ left: event.key === "Home" ? 0 : gallery.scrollWidth, behavior: motion() });
    }
  });
  window.addEventListener("resize", update, { passive: true });
  update();
})();
