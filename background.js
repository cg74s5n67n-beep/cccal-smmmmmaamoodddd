chrome.action.onClicked.addListener(async () => {
  const url = chrome.runtime.getURL("app.html");
  const existing = await chrome.tabs.query({ url });

  if (existing.length > 0) {
    const tab = existing[0];
    await chrome.tabs.update(tab.id, { active: true });
    await chrome.windows.update(tab.windowId, { focused: true });
  } else {
    await chrome.tabs.create({ url });
  }
});
