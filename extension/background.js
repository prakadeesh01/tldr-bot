// background.js

// Extension installed or updated
chrome.runtime.onInstalled.addListener(() => {
  // Stub: Extension installed. Add logic here if needed.
});

// Listener for messages from other extension parts (e.g., content or popup)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // Stub: Handle background messages here if added in future.
});
