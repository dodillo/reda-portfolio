const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const createParticle = (width, height) => {
  const angle = Math.random() * Math.PI * 2;
  const speed = 0.05 + Math.random() * 0.15;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: 80 + Math.random() * 140,
    hue: 210 + Math.random() * 120,
    alpha: 0.18 + Math.random() * 0.25
  };
};

export function initHeroBackground(canvas) {
  if (!canvas || prefersReducedMotion) {
    return () => {};
  }

  const ctx = canvas.getContext("2d");
  const hero = canvas.closest(".hero");
  const dpr = window.devicePixelRatio || 1;

  let particles = [];
  let width = hero.clientWidth;
  let height = hero.clientHeight;
  let animationFrame;

  const resize = () => {
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: 28 }, () => createParticle(width, height));
  };

  const drawGradient = () => {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "rgba(122, 92, 255, 0.28)");
    gradient.addColorStop(0.5, "rgba(93, 156, 255, 0.18)");
    gradient.addColorStop(1, "rgba(73, 246, 206, 0.22)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);
    drawGradient();

    ctx.globalCompositeOperation = "lighter";

    particles.forEach((particle) => {
      ctx.beginPath();
      const gradient = ctx.createRadialGradient(
        particle.x,
        particle.y,
        particle.radius * 0.15,
        particle.x,
        particle.y,
        particle.radius
      );
      gradient.addColorStop(0, `hsla(${particle.hue}, 95%, 72%, ${particle.alpha})`);
      gradient.addColorStop(1, "hsla(230, 70%, 10%, 0)");

      ctx.fillStyle = gradient;
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();

      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -particle.radius) particle.x = width + particle.radius;
      if (particle.x > width + particle.radius) particle.x = -particle.radius;
      if (particle.y < -particle.radius) particle.y = height + particle.radius;
      if (particle.y > height + particle.radius) particle.y = -particle.radius;
    });

    ctx.globalCompositeOperation = "source-over";
    animationFrame = requestAnimationFrame(render);
  };

  resize();
  render();

  window.addEventListener("resize", resize);

  return () => {
    cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resize);
  };
}
