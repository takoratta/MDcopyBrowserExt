chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === 'COPY_MARKDOWN') {
    // TODO: implement clipboard write once markdown conversion is ready.
    sendResponse({ ok: true });
  }
});
