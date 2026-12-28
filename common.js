// Общий код всех проектов
const AFRAME_JS = 'https://aframe.io/releases/1.6.0/aframe.min.js';

function startButton() {
  const b = document.createElement('button');
  b.textContent = 'Нажмите, чтобы начать';
  b.style.cssText = 'position:fixed;left:10%;right:10%;bottom:10%;padding:18px;font-size:18px;z-index:9999';
  b.onclick = () => {
    // телефон разрешает звук и видео только после нажатия
    document.querySelectorAll('.media').forEach(m => {
      const p = m.play();
      if (p && !m.hasAttribute('data-keep')) p.then(() => m.pause()).catch(() => {});
    });
    b.remove();
  };
  document.body.appendChild(b);
}

function bindMedia() {
  document.querySelectorAll('[data-media]').forEach(marker => {
    const media = document.querySelector(marker.dataset.media);
    marker.addEventListener('markerFound', () => media.play());
    marker.addEventListener('markerLost', () => media.pause());
  });
}

function render(html) {
  document.body.insertAdjacentHTML('beforeend', html);
  bindMedia();
  startButton();
}

const abs = path => new URL(path, location.href).href;
