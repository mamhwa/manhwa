// === MY Screen Logic ===

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('myHeader');
  if(header) {
    window.addEventListener('scroll', () => {
       if (document.getElementById('screenMy').classList.contains('active')) {
         if (window.scrollY > 10) header.classList.add('scrolled');
         else header.classList.remove('scrolled');
       }
    });
  }

  // Edit Mode state
  let isEditing = false;
  window.myEditing = isEditing;
});

function selectMyTab(tabId) {
  // Update Tabs
  document.querySelectorAll('.my-tab-item').forEach(el => {
    el.classList.remove('active');
    if(el.getAttribute('onclick')?.includes(`'${tabId}'`)) el.classList.add('active');
  });

  // Update Panels
  document.querySelectorAll('.my-tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`myPanel${tabId}`).classList.add('active');

  // Cancel edit mode if exiting related tabs
  cancelEdit();
}

function selectRecentChip(el) {
  if(el.parentElement) {
    el.parentElement.querySelectorAll('.my-recent-chip').forEach(c => c.classList.remove('active'));
  }
  el.classList.add('active');
}

function selectSortMy(el, txt) {
  // handled in overlay.js selectMySort, selectCollectionSort, etc
  selectMySort(el, txt);
}

// === Edit Mode Logic ===
function enterEditMode() {
  window.myEditing = true;
  document.querySelectorAll('.my-wt-item').forEach(item => {
    item.classList.add('edit-mode');
    const cb = item.querySelector('.my-wt-checkbox');
    if(cb) cb.style.display = 'flex';
  });
  const bottomBar = document.getElementById('myEditBottomBar');
  if(bottomBar) bottomBar.classList.add('show');
}

function cancelEdit() {
  window.myEditing = false;
  document.querySelectorAll('.my-wt-item').forEach(item => {
    item.classList.remove('edit-mode');
    const cb = item.querySelector('.my-wt-checkbox');
    if(cb) {
      cb.style.display = 'none';
      cb.classList.remove('checked');
    }
  });
  const bottomBar = document.getElementById('myEditBottomBar');
  if(bottomBar) bottomBar.classList.remove('show');
}

function toggleCheck(el) {
  if(!window.myEditing) return;
  const cb = el.querySelector('.my-wt-checkbox');
  if(cb) cb.classList.toggle('checked');
  updateDeleteBtn();
}

function updateDeleteBtn() {
  const checked = document.querySelectorAll('.my-wt-checkbox.checked').length;
  const btn = document.getElementById('myDeleteBtn');
  if(btn) {
    btn.innerHTML = checked > 0 ? `삭제(${checked})` : '삭제';
    btn.style.opacity = checked > 0 ? '1' : '0.5';
    btn.style.pointerEvents = checked > 0 ? 'auto' : 'none';
  }
}

function deleteSelected() {
  const checkedItems = document.querySelectorAll('.my-wt-checkbox.checked');
  checkedItems.forEach(cb => {
    if(cb.closest('.my-wt-item')) cb.closest('.my-wt-item').remove();
  });
  cancelEdit();
}
