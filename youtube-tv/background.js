// The ✕ (or nothing playing for a while) closes the window: the browser ends and the panel shows again underneath.
chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg && msg.close && sender.tab) chrome.windows.remove(sender.tab.windowId);
});
// A new or changed extension does not reach the page that is already open: reload it once
chrome.runtime.onInstalled.addListener(() => {
  chrome.tabs.query({}, (tabs) => tabs.forEach((t) => chrome.tabs.reload(t.id)));
});
