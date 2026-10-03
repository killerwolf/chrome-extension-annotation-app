// src/service-worker.js
chrome.runtime.onInstalled.addListener(() => {
  console.log('Annotation app installed.');
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    updateTooltip(tab);
  }
});

function updateTooltip(tab) {
  const url = tab.url;
  chrome.storage.sync.get([`annotation-${url}`], (result) => {
    const hasAnnotation = result[`annotation-${url}`] !== undefined;
    chrome.action.setTitle({
      tabId: tab.id,
      title: hasAnnotation ? "Annotation present" : "No annotation"
    });
  });
}

if (chrome.sidePanel) {
  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch((error) => console.error(error));
} else {
  console.error("chrome.sidePanel is undefined. Ensure the API is supported and permissions are set.");
}
