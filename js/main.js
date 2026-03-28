// === Main Navigation & Initialization ===

document.addEventListener('DOMContentLoaded', () => {
  // Add 100vh fix for mobile browsers
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
  window.addEventListener('resize', () => {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  });

  // Initialize first view
  switchTab('webtoon');
});

// Switch Main Bottom Tabs
function switchTab(tabId) {
  // Update Screens
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  
  if(tabId === 'webtoon') {
    document.getElementById('screenWebtoon').classList.add('active');
  } else if(tabId === 'author') {
    // authorHomeOverlay is now an independent screen 'screenAuthor'
    document.getElementById('screenAuthor').classList.add('active');
  } else if(tabId === 'my') {
    document.getElementById('screenMy').classList.add('active');
  } else if(tabId === 'more') {
    document.getElementById('screenMore').classList.add('active');
  }

  // Update Bottom Nav UI
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('onclick')?.includes(`switchTab('${tabId}')`)) {
       item.classList.add('active');
    }
  });

  // Reset scrolls to top when switching
  window.scrollTo(0, 0);

  // Close any open overlays or bottom sheets just in case
  closeAllSheets();
}
