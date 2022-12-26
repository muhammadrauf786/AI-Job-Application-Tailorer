chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeGap') {
    chrome.storage.local.get(['openaiApiKey', 'masterResume'], async (result) => {
      const apiKey = result.openaiApiKey;
      const resume = result.masterResume;

      if (!apiKey || !resume) {
        sendResponse({ error: 'Please provide both an API Key and Master Resume in settings.' });
        return;
      }

      try {
        const prompt = `You are a career advisor. Compare the following Master Resume to the Job Description. 
1) Identify 3 key missing keywords or skills in the resume that are in the JD.
2) Suggest 3 tailored bullet points the candidate could add to their resume to match the JD better (remind them to only use them if they actually have the experience).

Master Resume:
${resume}

Job Description:
${request.jd}`;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.5
          })
        });

        const data = await response.json();
        if (data.error) {
          sendResponse({ error: data.error.message });
        } else {
          sendResponse({ analysis: data.choices[0].message.content });
        }
      } catch (err) {
        sendResponse({ error: err.message });
      }
    });

    return true;
  }
});
