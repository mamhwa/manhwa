// === Webtoon Screen Logic ===

const days = ['신작','매일','월','화','수','목','금','토','일','완결'];
let currentDayIdx = 2; // Default Monday

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('mainHeader');
  if(header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    });
  }

  // Swipe setup for Webtoon grid
  setupSwipe('.webtoon-grid', (dir) => {
    if (dir === 'left' && currentDayIdx < days.length - 1) {
      currentDayIdx++;
      selectDay(days[currentDayIdx]);
    } else if (dir === 'right' && currentDayIdx > 0) {
      currentDayIdx--;
      selectDay(days[currentDayIdx]);
    }
  });

  // Swipe setup for Best Challenge
  const bdDays = ['전체','월','화','수','목','금','토','일'];
  let currentBdIdx = 1; // Default
  setupSwipe('.bd-list', (dir) => {
    if (dir === 'left' && currentBdIdx < bdDays.length - 1) {
      currentBdIdx++;
      selectBdDay(bdDays[currentBdIdx]);
    } else if (dir === 'right' && currentBdIdx > 0) {
      currentBdIdx--;
      selectBdDay(bdDays[currentBdIdx]);
    }
  });
});

function toggleFilter() {
  const wrapper = document.getElementById('filterWrapper');
  if(wrapper) wrapper.classList.toggle('visible');
}

function selectDay(dayLabel) {
  // Update Day Tabs
  document.querySelectorAll('.tab-item').forEach(el => {
    el.classList.remove('active');
    if (el.innerText.includes(dayLabel)) {
      el.classList.add('active');
      el.scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'});
    }
  });

  // Re-animate grid for visual feedback
  const grid = document.querySelector('.webtoon-grid');
  if(grid) {
    grid.style.opacity = '0';
    setTimeout(() => { grid.style.opacity = '1'; }, 50);
  }
}

function selectBdDay(dayLabel) {
  // Update Best Challenge Day Tabs
  document.querySelectorAll('.bd-tab-item').forEach(el => {
    el.classList.remove('active');
    if (el.innerText.includes(dayLabel)) {
      el.classList.add('active');
      el.scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'});
    }
  });
}

function clickCoin(btn) {
  btn.classList.add('clicked');
  setTimeout(() => btn.classList.remove('clicked'), 300);
}

function toggleSheetTooltip() {
  const t = document.getElementById('sheetTooltip');
  if(t) t.classList.toggle('show');
}
function hideSheetTooltip() {
  const t = document.getElementById('sheetTooltip');
  if(t) t.classList.remove('show');
}
