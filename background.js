chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "loadData") {
    chrome.storage.local.get(["extractedData"], (result) => {
      if (chrome.runtime.lastError) {
        console.error("Error loading data in background:", chrome.runtime.lastError);
        sendResponse({ data: null, error: chrome.runtime.lastError.message });
      } else {
        if (result.extractedData) {
          try {
            const parsedValue = JSON.parse(result.extractedData);
            console.log("Background: Sending data to content script:", parsedValue);
            sendResponse({ data: parsedValue });
          } catch (e) {
            console.error("Error parsing JSON data in background:", e);
            sendResponse({ data: null, error: "Error parsing JSON" });
          }
        } else {
          console.log("Background: No extractedData found in storage.");
          sendResponse({ data: null });
        }
      }
    });
    return true; // Required for asynchronous sendResponse
  }
});
