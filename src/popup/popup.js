const copyButton = document.querySelector('#copy-btn');
const copyRichButton = document.querySelector('#copy-rich-btn');
const downloadButton = document.querySelector('#download-btn');
const status = document.querySelector('#status');

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

function setBusy(isBusy) {
  copyButton.disabled = isBusy;
  copyRichButton.disabled = isBusy;
  downloadButton.disabled = isBusy;
}

function sanitizeFilename(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

async function requestMarkdown() {
  const tab = await getActiveTab();
  return chrome.tabs.sendMessage(tab.id, { type: 'REQUEST_MARKDOWN' });
}

async function writeRichClipboard({ html, text }) {
  if (window.ClipboardItem && html) {
    try {
      const item = new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([text], { type: 'text/plain' }),
      });
      await navigator.clipboard.write([item]);
      return;
    } catch (error) {
      console.warn('ClipboardItem write failed, falling back.', error);
    }
  }

  const onCopy = (event) => {
    event.preventDefault();
    event.clipboardData?.setData('text/html', html || text);
    event.clipboardData?.setData('text/plain', text);
  };

  document.addEventListener('copy', onCopy, { once: true });
  const success = document.execCommand('copy');
  if (!success) {
    await navigator.clipboard.writeText(text);
  }
}

copyButton.addEventListener('click', async () => {
  setBusy(true);
  status.textContent = 'Extracting content...';

  try {
    const response = await requestMarkdown();
    const markdown = response?.markdown ?? '';
    await navigator.clipboard.writeText(markdown);

    status.textContent = 'Copied to clipboard.';
  } catch (error) {
    status.textContent = 'Failed to copy. See console.';
    console.error(error);
  } finally {
    setBusy(false);
  }
});

copyRichButton.addEventListener('click', async () => {
  setBusy(true);
  status.textContent = 'Preparing rich text...';

  try {
    const response = await requestMarkdown();
    const markdown = response?.markdown ?? '';
    const html = response?.html ?? '';
    await writeRichClipboard({ html, text: markdown });

    status.textContent = 'Copied rich text to clipboard.';
  } catch (error) {
    status.textContent = 'Failed to copy rich text. See console.';
    console.error(error);
  } finally {
    setBusy(false);
  }
});

downloadButton.addEventListener('click', async () => {
  setBusy(true);
  status.textContent = 'Preparing download...';

  try {
    const response = await requestMarkdown();
    const markdown = response?.markdown ?? '';
    const title = response?.title ?? 'mdcopy';
    const filename = `${sanitizeFilename(title) || 'mdcopy'}.md`;

    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);

    status.textContent = 'Download started.';
  } catch (error) {
    status.textContent = 'Failed to download. See console.';
    console.error(error);
  } finally {
    setBusy(false);
  }
});
