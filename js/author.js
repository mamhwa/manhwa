// === Author Home Screen Logic ===

document.addEventListener('DOMContentLoaded', () => {
  const scrollArea = document.querySelector('.ah-scroll-area');
  const header = document.querySelector('.ah-header');

  if(scrollArea && header) {
    scrollArea.addEventListener('scroll', () => {
      if (scrollArea.scrollTop > 10) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    });
  }
});

function toggleAuthorInfo() {
  const chevron = document.getElementById('ahInfoChevron');
  const body = document.getElementById('ahInfoBody');
  if(chevron && body) {
    chevron.classList.toggle('open');
    body.classList.toggle('open');
  }
}

function selectAuthorTab(tabId) {
  // Update Tabs
  document.querySelectorAll('.ah-tab-item').forEach(el => {
    el.classList.remove('active');
    if (el.innerText.includes(tabId === 'post' ? '게시글' : '보고있는작품')) {
      el.classList.add('active');
    }
  });

  // Update Panels
  document.querySelectorAll('.ah-tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`ahPanel${tabId === 'post' ? 'Post' : 'Watching'}`).classList.add('active');
}

function expandPost(btn) {
  const text = btn.previousElementSibling;
  if(text) {
    text.classList.add('expanded');
    btn.style.display = 'none';
  }
}
