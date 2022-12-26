chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'scrapeJD') {
    let jdText = '';
    const possibleSelectors = ['.jobs-description__content', '.job-description', '#job-details', '.description'];
    
    for (const selector of possibleSelectors) {
      const el = document.querySelector(selector);
      if (el) {
        jdText = el.innerText;
        break;
      }
    }

    if (!jdText) {
      jdText = document.body.innerText;
    }

    const words = jdText.split(/\s+/);
    if (words.length > 2000) {
      jdText = words.slice(0, 2000).join(' ');
    }

    sendResponse({ text: jdText });
  }
  return true;
});
