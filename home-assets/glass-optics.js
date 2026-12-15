const svgNamespace = 'http://www.w3.org/2000/svg';

function svg(name, attributes) {
  const element = document.createElementNS(svgNamespace, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

export function mountGlassOptics(panel) {
  if (!CSS.supports('backdrop-filter', 'url("#portfolio-rim")')) return;

  const filter = svg('filter', { id: 'portfolio-rim', x: '0%', y: '0%', width: '100%', height: '100%',
    primitiveUnits: 'objectBoundingBox', 'color-interpolation-filters': 'sRGB' });
  const map = svg('feImage', { x: 0, y: 0, width: 1, height: 1, preserveAspectRatio: 'none', result: 'normals' });
  filter.append(map, svg('feDisplacementMap', { in: 'SourceGraphic', in2: 'normals', scale: .021,
    xChannelSelector: 'R', yChannelSelector: 'G' }));
  const definitions = svg('svg', { width: 0, height: 0, 'aria-hidden': 'true', class: 'glass-optics-definitions' });
  definitions.append(filter);
  document.body.append(definitions);

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;
  let previous = '';

  new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (width < 1 || height < 1) return;
    const bounds = panel.getBoundingClientRect();
    const w = panel.offsetWidth || bounds.width;
    const h = panel.offsetHeight || bounds.height;
    const corner = parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 0;
    const signature = [w, h, corner].join('/');
    if (previous === signature) return;
    previous = signature;

    canvas.width = Math.round(Math.min(w, 448));
    canvas.height = Math.round(Math.min(h, 320));
    const pixels = context.createImageData(canvas.width, canvas.height);
    const radius = Math.min(corner, w / 2, h / 2);
    const rim = Math.min(42, h * .11);

    for (let y = 0, i = 0; y < canvas.height; y++) {
      const cy = (y + .5) * h / canvas.height - h / 2;
      for (let x = 0; x < canvas.width; x++, i += 4) {
        const cx = (x + .5) * w / canvas.width - w / 2;
        const qx = Math.abs(cx) - (w / 2 - radius);
        const qy = Math.abs(cy) - (h / 2 - radius);
        let nx = Math.max(0, qx);
        let ny = Math.max(0, qy);
        const length = Math.hypot(nx, ny);
        const distance = radius - length - Math.min(0, Math.max(qx, qy));
        if (length) { nx /= length; ny /= length; }
        else { nx = Number(qx > qy); ny = 1 - nx; }
        const t = Math.max(0, Math.min(1, distance / rim));
        const wave = distance < 0 ? 0 : (1 - t) ** 2 * (.36 + .64 * Math.sin(Math.PI * t));
        pixels.data[i] = 128 - Math.sign(cx) * nx * wave * 121;
        pixels.data[i + 1] = 128 - Math.sign(cy) * ny * wave * 121;
        pixels.data[i + 2] = 128;
        pixels.data[i + 3] = 255;
      }
    }
    context.putImageData(pixels, 0, 0);
    map.setAttribute('href', canvas.toDataURL());
    panel.classList.add('has-rim-optics');
  }).observe(panel);
}
