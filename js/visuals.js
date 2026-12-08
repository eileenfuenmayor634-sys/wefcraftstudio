/* ==========================================================================
   CANVAS VISUAL ENGINES (3D PARTICLE SPHERE & INTERACTIVE DARK SHOWCASE)
   ========================================================================== */
export class ParticleSphereEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: 0, y: 0, active: false };
    this.angleY = 0;
    this.angleX = 0.25;
    this.animId = null;

    this.resize();
    this.initParticles();
    this.bindEvents();
    this.animate();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  initParticles() {
    this.particles = [];
    const count = 210;
    const radius = Math.min(this.width, this.height) * 0.42;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      this.particles.push({
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        size: Math.random() * 2 + 1.2,
        color: i % 3 === 0 ? '#1e40af' : i % 2 === 0 ? '#3b82f6' : '#93c5fd'
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.initParticles();
    });

    this.canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.04;
      this.mouse.y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.04;
      this.mouse.active = true;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.angleY += 0.0035 + (this.mouse.active ? this.mouse.x * 0.4 : 0);
    this.angleX += this.mouse.active ? this.mouse.y * 0.2 : 0.0008;

    const cx = this.width / 2;
    const cy = this.height / 2;
    const fov = 550;

    const cosY = Math.cos(this.angleY);
    const sinY = Math.sin(this.angleY);
    const cosX = Math.cos(this.angleX);
    const sinX = Math.sin(this.angleX);

    for (const p of this.particles) {
      // Rotate Y
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      // Rotate X
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      const scale = fov / (fov + z2 + 240);
      const px = cx + x1 * scale;
      const py = cy + y2 * scale;
      const alpha = Math.max(0.15, Math.min(0.85, (scale - 0.4) * 1.4));

      this.ctx.beginPath();
      this.ctx.arc(px, py, p.size * scale, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = alpha;
      this.ctx.fill();
    }

    this.ctx.globalAlpha = 1;
    this.animId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    if (this.animId) cancelAnimationFrame(this.animId);
  }
}

export class ShowcaseSceneEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.isPlaying = true;
    this.time = 0;
    this.stars = [];
    this.bars = [0.35, 0.48, 0.62, 0.78, 0.95];
    this.tags = [
      { label: 'Meta Ads', xRatio: 0.34, yRatio: 0.36 },
      { label: 'Google Ads', xRatio: 0.51, yRatio: 0.31 },
      { label: 'SEO', xRatio: 0.69, yRatio: 0.29 },
      { label: 'Más consultas por WhatsApp', xRatio: 0.54, yRatio: 0.46 }
    ];

    this.resize();
    this.initStars();
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  initStars() {
    this.stars = Array.from({ length: 70 }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      r: Math.random() * 1.6 + 0.5,
      speed: Math.random() * 0.4 + 0.15
    }));
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  reset() {
    this.time = 0;
  }

  animate() {
    if (this.isPlaying) {
      this.time += 0.025;
    }

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle floating particles
    for (const s of this.stars) {
      if (this.isPlaying) {
        s.y -= s.speed;
        if (s.y < 0) s.y = this.height;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(147, 197, 253, 0.35)';
      ctx.fill();
    }

    // 3D Isometric Growth Bars (matching video 00:06)
    const baseWidth = Math.min(this.width * 0.44, 380);
    const startX = (this.width - baseWidth) / 2;
    const baseY = this.height * 0.84;
    const barW = (baseWidth / this.bars.length) - 12;

    this.bars.forEach((ratio, idx) => {
      const pulse = Math.sin(this.time + idx * 0.7) * 8;
      const barH = ratio * (this.height * 0.42) + pulse;
      const x = startX + idx * (barW + 12);
      const y = baseY - barH;

      const grad = ctx.createLinearGradient(x, y, x, baseY);
      grad.addColorStop(0, '#60a5fa');
      grad.addColorStop(1, '#1e3a8a');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, [8, 8, 0, 0]);
      ctx.fill();

      // Top highlight face
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fillRect(x, y, barW, 4);
    });

    // Floating Pills (Meta Ads, Google Ads, SEO, WhatsApp)
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    this.tags.forEach((tag, idx) => {
      const floatY = Math.sin(this.time * 1.2 + idx) * 5;
      const px = this.width * tag.xRatio;
      const py = this.height * tag.yRatio + floatY;
      const textW = ctx.measureText(tag.label).width;
      const boxW = textW + 24;
      const boxH = 28;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(px - boxW / 2, py - boxH / 2, boxW, boxH, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag.label, px, py);
    });

    requestAnimationFrame(() => this.animate());
  }
}
