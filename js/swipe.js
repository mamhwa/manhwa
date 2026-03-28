// === Swipe Logic for Tabs ===

function setupSwipe(containerSelector, onSwipe) {
  const c = document.querySelector(containerSelector);
  if(!c) return;

  let startX = 0; let startY = 0;
  let isDragging = false;
  let isScrolling = false;
  
  c.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    isDragging = true;
    isScrolling = false;
  }, {passive:true});

  c.addEventListener('touchmove', (e) => {
    if(!isDragging) return;
    let diffX = e.touches[0].clientX - startX;
    let diffY = e.touches[0].clientY - startY;
    
    // If vertical scroll is more prominent, stop capturing horizontal swipe
    if(Math.abs(diffY) > Math.abs(diffX)) {
      isScrolling = true;
    }
  }, {passive:true});

  c.addEventListener('touchend', (e) => {
    if(!isDragging || isScrolling) {
      isDragging = false; return;
    }
    
    let endX = e.changedTouches[0].clientX;
    let diffX = endX - startX;
    
    if(Math.abs(diffX) > 60) {
      onSwipe(diffX > 0 ? 'right' : 'left');
    }
    isDragging = false;
  }, {passive:true});
}
