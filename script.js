const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const mainPage = document.getElementById('mainPage');
const thankYouPage = document.getElementById('thankYouPage');

let yesPadV = 14;
let yesPadH = 36;
let yesFontSize = 16;
let hoverCount = 0;

// Place No button near the Yes button initially
noBtn.style.left = (window.innerWidth / 2 + 110) + 'px';
noBtn.style.top = (window.innerHeight - 160) + 'px';

function placeNoBtn() {
  const btnW = noBtn.offsetWidth + 20;
  const btnH = noBtn.offsetHeight + 20;
  const maxX = window.innerWidth - btnW;
  const maxY = window.innerHeight - btnH;
  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
}

// Dodge on hover — no click needed
noBtn.addEventListener('mouseenter', () => {
  hoverCount++;

  // Grow Yes button
  yesFontSize = Math.min(yesFontSize + 3, 48);
  yesPadV    = Math.min(yesPadV + 3, 40);
  yesPadH    = Math.min(yesPadH + 6, 80);
  yesBtn.style.fontSize = yesFontSize + 'px';
  yesBtn.style.padding  = yesPadV + 'px ' + yesPadH + 'px';

  // Shrink No button
  const noFont = Math.max(16 - hoverCount * 1.5, 8);
  const noPadV = Math.max(14 - hoverCount, 4);
  const noPadH = Math.max(28 - hoverCount * 2, 8);
  noBtn.style.fontSize = noFont + 'px';
  noBtn.style.padding  = noPadV + 'px ' + noPadH + 'px';

  // Teleport away
  placeNoBtn();
});

yesBtn.addEventListener('click', () => {
  mainPage.style.display = 'none';
  noBtn.style.display    = 'none';
  thankYouPage.style.display = 'flex';
});
