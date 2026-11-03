let copyStatusTimer;
document.querySelector('#copy-citation').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  const citation = document.querySelector('#citation-text').textContent;
  clearTimeout(copyStatusTimer);
  let copied = false;
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(citation);
    copied = true;
  } catch {
    const area = document.createElement('textarea');
    area.value = citation;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    area.remove();
  }
  status.textContent = copied ? 'Citation copied' : 'Copy failed';
  copyStatusTimer = setTimeout(() => { status.textContent = ''; }, 4000);
});
