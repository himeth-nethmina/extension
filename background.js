chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "loadData") {
    chrome.storage.local.get(["userProfile"], (result) => {
      if (chrome.runtime.lastError) {
        console.error("Error loading data in background:", chrome.runtime.lastError);
        sendResponse({ data: null, error: chrome.runtime.lastError.message });
      } else {
        if (result.userProfile) {
          try {
            const parsedValue = JSON.parse(result.userProfile);
            console.log("Background: Sending data to content script:", parsedValue);
            sendResponse({ data: parsedValue });
          } catch (e) {
            console.error("Error parsing JSON data in background:", e);
            sendResponse({ data: null, error: "Error parsing JSON" });
          }
        } else {
          console.log("Background: No userProfile found in storage.");
          sendResponse({ data: null });
        }
      }
    });
    return true; // Required for asynchronous sendResponse
  }
});
