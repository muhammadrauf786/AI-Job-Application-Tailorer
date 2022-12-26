document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const masterResumeInput = document.getElementById('masterResume');
  const saveBtn = document.getElementById('saveBtn');
  const analyzeBtn = document.getElementById('analyzeBtn');
  const resultsDiv = document.getElementById('results');
  const statusDiv = document.getElementById('status');

  chrome.storage.local.get(['openaiApiKey', 'masterResume'], (result) => {
    if (result.openaiApiKey) apiKeyInput.value = result.openaiApiKey;
    if (result.masterResume) masterResumeInput.value = result.masterResume;
  });

  saveBtn.addEventListener('click', () => {
    chrome.storage.local.set({
      openaiApiKey: apiKeyInput.value.trim(),
      masterResume: masterResumeInput.value.trim()
    }, () => {
      statusDiv.style.display = 'block';
      setTimeout(() => statusDiv.style.display = 'none', 2000);
    });
  });

  analyzeBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    analyzeBtn.disabled = true;
    analyzeBtn.innerText = 'Analyzing...';
    resultsDiv.style.display = 'none';

    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['scripts/content.js']
    }, () => {
      chrome.tabs.sendMessage(tab.id, { action: 'scrapeJD' }, (response) => {
        if (!response || !response.text) {
          analyzeBtn.innerText = 'Analyze JD & Suggest Tweaks';
          analyzeBtn.disabled = false;
          resultsDiv.style.display = 'block';
          resultsDiv.innerHTML = '<span style="color:red">Could not extract job description from this page.</span>';
          return;
        }

        chrome.runtime.sendMessage({ 
          action: 'analyzeGap', 
          jd: response.text 
        }, (bgResponse) => {
          analyzeBtn.innerText = 'Analyze JD & Suggest Tweaks';
          analyzeBtn.disabled = false;
          resultsDiv.style.display = 'block';
          
          if (bgResponse && bgResponse.analysis) {
            resultsDiv.innerHTML = bgResponse.analysis.replace(/\n/g, '<br>');
          } else if (bgResponse && bgResponse.error) {
            resultsDiv.innerHTML = `<span style="color:red">Error: ${bgResponse.error}</span>`;
          }
        });
      });
    });
  });
});
