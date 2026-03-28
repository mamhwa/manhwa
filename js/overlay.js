// === Overlay & Bottom Sheet Logic ===

// UI Elements
const overlay = document.getElementById('overlay');
const sortSheet = document.getElementById('sortSheet');
const mySortSheet = document.getElementById('mySortSheet');
const collectionSortSheet = document.getElementById('collectionSortSheet');
const commentSortSheet = document.getElementById('commentSortSheet');
const wtSortSheet = document.getElementById('wtSortSheet');
const moreMenuSheet = document.getElementById('moreMenuSheet');
const searchOverlay = document.getElementById('searchOverlay');
const profileManageOverlay = document.getElementById('profileManageOverlay');
const privacyManageOverlay = document.getElementById('privacyManageOverlay');

const body = document.body;

function __lockBody() {
  body.style.overflow = 'hidden';
}

function __unlockBody() {
  body.style.overflow = '';
}

// ---------------------------------
// GENERAL OVERLAY & SHEETS
// ---------------------------------
function closeAllSheets() {
  document.querySelectorAll('.bottom-sheet').forEach(s => s.classList.remove('show'));
  document.querySelectorAll('.my-sort-sheet').forEach(s => s.classList.remove('show'));
  document.querySelectorAll('.more-menu-sheet').forEach(s => s.classList.remove('show'));
  if (overlay) overlay.classList.remove('show');
  __unlockBody();
}

function openSortSheet() {
  if (overlay) overlay.classList.add('show');
  if (sortSheet) sortSheet.classList.add('show');
  document.getElementById('headerChevron').classList.add('open');
  __lockBody();
}

function openMySortSheet() {
  if (overlay) overlay.classList.add('show');
  if (mySortSheet) mySortSheet.classList.add('show');
  __lockBody();
}

function openCollectionSortSheet() {
  if (overlay) overlay.classList.add('show');
  if (collectionSortSheet) collectionSortSheet.classList.add('show');
  __lockBody();
}

function openCommentSortSheet() {
  if (overlay) overlay.classList.add('show');
  if (commentSortSheet) commentSortSheet.classList.add('show');
  __lockBody();
}

function openWtSortSheet() {
  if (overlay) overlay.classList.add('show');
  if (wtSortSheet) wtSortSheet.classList.add('show');
  __lockBody();
}

function openMoreMenu() {
  if (overlay) overlay.classList.add('show');
  if (moreMenuSheet) moreMenuSheet.classList.add('show');
  __lockBody();
}
function closeMoreMenu() {
  if (overlay) overlay.classList.remove('show');
  if (moreMenuSheet) moreMenuSheet.classList.remove('show');
  __unlockBody();
}

if (overlay) {
  overlay.addEventListener('click', () => {
    closeAllSheets();
    const chevron = document.getElementById('headerChevron');
    if (chevron) chevron.classList.remove('open');
  });
}

// Option Selecting in Bottom Sheets
function selectSort(el) {
  const lbl = document.getElementById('sortLabel');
  if(lbl) {
    lbl.innerText = el.innerText;
    document.getElementById('headerChevron').classList.remove('open');
  }
  closeAllSheets();
}

function selectMySort(el, txt) {
  mySortSheet.querySelectorAll('.my-sort-option').forEach(e => {
    e.classList.remove('selected');
    e.querySelector('.my-sort-check')?.remove();
  });
  el.classList.add('selected');
  el.innerHTML = `<span class="my-sort-check">✓</span> ${txt}`;
  document.querySelector('.my-sort-btn').innerHTML = `${txt} <svg class="my-sort-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,9 12,15 18,9"/></svg>`;
  closeAllSheets();
}

function selectCollectionSort(el, txt) {
  collectionSortSheet.querySelectorAll('.my-sort-option').forEach(e => {
    e.classList.remove('selected');
    e.querySelector('.my-sort-check')?.remove();
  });
  el.classList.add('selected');
  el.innerHTML = `<span class="my-sort-check">✓</span> ${txt}`;
  document.querySelector('.my-collection-sort-btn').innerHTML = `${txt} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,9 12,15 18,9"/></svg>`;
  closeAllSheets();
}

function selectCommentSort(el, txt) {
  commentSortSheet.querySelectorAll('.my-sort-option').forEach(e => {
    e.classList.remove('selected');
    e.querySelector('.my-sort-check')?.remove();
  });
  el.classList.add('selected');
  el.innerHTML = `<span class="my-sort-check">✓</span> ${txt}`;
  document.querySelector('.my-comment-sort-btn').innerHTML = `${txt} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,9 12,15 18,9"/></svg>`;
  closeAllSheets();
}

function selectWtSort(el, txt) {
  wtSortSheet.querySelectorAll('.my-sort-option').forEach(e => {
    e.classList.remove('selected');
    e.querySelector('.my-sort-check')?.remove();
  });
  el.classList.add('selected');
  el.innerHTML = `<span class="my-sort-check">✓</span> ${txt}`;
  document.querySelector('.my-wt-sort-btn').innerHTML = `${txt} <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,9 12,15 18,9"/></svg>`;
  closeAllSheets();
}

// ---------------------------------
// SEARCH OVERLAY logic
// ---------------------------------
function openSearch() {
  if(searchOverlay) searchOverlay.classList.add('show');
  __lockBody();
}
function closeSearch() {
  if (searchOverlay) searchOverlay.classList.remove('show');
  __unlockBody();
}
function clearSearch() {
  const input = document.getElementById('searchInput');
  if(input) {
    input.value = '';
    onSearchInput('');
  }
}
function onSearchInput(val) {
  const clearBtn = document.getElementById('searchClearBtn');
  const dflt = document.getElementById('searchDefault');
  const results = document.getElementById('searchResults');
  if(clearBtn) clearBtn.classList.toggle('visible', val.length > 0);
  if (val.length > 0) {
    if(dflt) dflt.style.display = 'none';
    if(results) results.classList.add('show');
  } else {
    if(dflt) dflt.style.display = 'block';
    if(results) results.classList.remove('show');
  }
}
function clearRecent() {
  const rt = document.getElementById('recentTags');
  if(rt) rt.innerHTML = '';
}
function removeTag(e, el) {
  e.stopPropagation();
  if(el.parentElement) el.parentElement.remove();
}
function selectSearchTab(el) {
  if(!el.parentElement) return;
  el.parentElement.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}
function searchTag(el) {
  const val = el.innerText.replace('×', '').trim();
  const input = document.getElementById('searchInput');
  if(input) {
    input.value = val;
    onSearchInput(val);
  }
}

// ---------------------------------
// PROFILE MANAGE OVERLAY logic
// ---------------------------------
function openProfileManage() {
  if(profileManageOverlay) profileManageOverlay.classList.add('show');
  __lockBody();
}
function closeProfileManage() {
  if(profileManageOverlay) profileManageOverlay.classList.remove('show');
  __unlockBody();
}

function updateNameCounter(el) {
  const c = document.getElementById('pmNameCounter');
  if(c) c.innerText = `${el.value.length}/20`;
}
function updateBioCounter(el) {
  const c = document.getElementById('pmBioCounter');
  if(c) c.innerText = `${el.value.length}/2000`;
}
function handleUrlInput(el) {
  const p = document.getElementById('pmUrlText');
  if(p) {
    p.innerText = el.value || 'abcd';
  }
}

// ---------------------------------
// PRIVACY MANAGE OVERLAY logic
// ---------------------------------
function openPrivacyManage() {
  if(privacyManageOverlay) privacyManageOverlay.classList.add('show');
  __lockBody();
}
function closePrivacyManage() {
  if(privacyManageOverlay) privacyManageOverlay.classList.remove('show');
  __unlockBody();
}
function toggleSwitch(el) {
  if(el) el.classList.toggle('on');
}
