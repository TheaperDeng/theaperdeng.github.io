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
