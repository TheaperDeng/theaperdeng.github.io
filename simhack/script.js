const progress = document.querySelector('#progress');
let scrollQueued = false;
function updateProgress() {
  const available = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${available > 0 ? Math.min(100, Math.max(0, window.scrollY / available * 100)) : 0}%`;
  scrollQueued = false;
}
window.addEventListener('scroll', () => {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(() => { updateProgress(); updateActiveSection(); });
  }
}, { passive: true });
window.addEventListener('resize', () => { updateProgress(); updateActiveSection(); });
updateProgress();

const tocLinks = [...document.querySelectorAll('#table-of-contents a')];
const articleSections = tocLinks.map(link => document.querySelector(link.getAttribute('href')));
function updateActiveSection() {
  let active = articleSections[0];
  for (const section of articleSections) {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) active = section;
  }
  for (const link of tocLinks) {
    const selected = link.getAttribute('href') === `#${active.id}`;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
updateActiveSection();

let copyStatusTimer;
document.querySelector('#copy-citation').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  const citation = document.querySelector('#citation-text').textContent;
  clearTimeout(copyStatusTimer);
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(citation);
    status.textContent = 'Citation copied';
    copyStatusTimer = setTimeout(() => { status.textContent = ''; }, 4000);
  } catch {
    const fallback = document.querySelector('#citation-fallback');
    fallback.open = true;
    status.textContent = 'Select and copy the citation below.';
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('#citation-text'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
});
