// script.js
// Requires qrious (included in HTML via CDN)

const textInput = document.getElementById('textInput');
const sizeInput = document.getElementById('size');
const sizeValue = document.getElementById('sizeValue');
const fgColor = document.getElementById('fgColor');
const bgColor = document.getElementById('bgColor');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const clearBtn = document.getElementById('clearBtn');
const canvas = document.getElementById('qr');

// create qrious instance pointing to the canvas
const qr = new QRious({
  element: canvas,
  value: '',
  size: parseInt(sizeInput.value, 10),
  background: bgColor.value,
  foreground: fgColor.value,
  level: 'H' // error correction (L, M, Q, H)
});

// update size label
sizeValue.textContent = sizeInput.value;

// handlers
sizeInput.addEventListener('input', () => {
  sizeValue.textContent = sizeInput.value;
  qr.size = parseInt(sizeInput.value, 10);
});

fgColor.addEventListener('input', () => {
  qr.foreground = fgColor.value;
});

bgColor.addEventListener('input', () => {
  qr.background = bgColor.value;
});

generateBtn.addEventListener('click', () => {
  const v = textInput.value.trim();
  if (!v) {
    alert('Please enter text or a URL to generate a QR code.');
    return;
  }
  qr.value = v;
  // enable download
  downloadBtn.disabled = false;
});

// allow pressing Enter (Cmd/Ctrl+Enter) to generate
textInput.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    generateBtn.click();
  }
});

// download function
downloadBtn.addEventListener('click', () => {
  // QRious renders to canvas; get PNG data URL
  const dataUrl = canvas.toDataURL('image/png');
  // create temporary link
  const link = document.createElement('a');
  link.href = dataUrl;
  const fileBase = (new Date()).toISOString().slice(0,19).replace(/[:T]/g,'-');
  link.download = `qr-${fileBase}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
});

// clear
clearBtn.addEventListener('click', () => {
  textInput.value = '';
  qr.value = '';
  downloadBtn.disabled = true;
});
