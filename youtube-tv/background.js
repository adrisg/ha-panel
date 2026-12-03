// The ✕ (or nothing playing for a while) closes the window: the browser ends and the panel shows again underneath.
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && msg.close && sender.tab) chrome.windows.remove(sender.tab.windowId);
});
