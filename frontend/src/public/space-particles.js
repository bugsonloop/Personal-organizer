// Create floating stardust particles
function createStardustParticles() {
  const container = document.createElement('div');
  container.className = 'stardust-container';
  container.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
    overflow: hidden;
  `;
  
  // Create particles
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 3 + 2;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: ${Math.random() > 0.5 ? 'rgba(245, 230, 211, 0.8)' : 'rgba(193, 39, 45, 0.6)'};
      border-radius: 50%;
      left: ${x}%;
      top: ${y}%;
      animation: twinkle ${duration}s ease-in-out ${delay}s infinite, float ${duration + 2}s ease-in-out ${delay}s infinite;
      box-shadow: 0 0 ${size * 2}px ${Math.random() > 0.5 ? 'rgba(245, 230, 211, 0.5)' : 'rgba(193, 39, 45, 0.4)'};
    `;
    
    container.appendChild(particle);
  }
  
  document.body.appendChild(container);
}

// Initialize on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createStardustParticles);
} else {
  createStardustParticles();
}
