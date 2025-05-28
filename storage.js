function saveData(key, value) {
  try {
    if (chrome.storage && chrome.storage.local) {
      const jsonValue = JSON.stringify(value);
      chrome.storage.local.set({ [key]: jsonValue }, () => {
        if (chrome.runtime.lastError) {
          console.error("Error saving data:", chrome.runtime.lastError);
        } else {
          console.log("Data saved successfully:", key, value);
        }
      });
    } else {
      console.error("chrome.storage.local is not available.");
    }
  } catch (e) {
    console.error("Error saving data (exception):", e);
  }
}

function loadData(key, callback) {
  try {
    if (chrome.storage && chrome.storage.local) {
      chrome.storage.local.get([key], (result) => {
        if (chrome.runtime.lastError) {
          console.error("Error loading data:", chrome.runtime.lastError);
          callback(null);
        } else {
          if (result[key]) {
            try {
              const parsedValue = JSON.parse(result[key]);
              callback(parsedValue);
            } catch (e) {
              console.error("Error parsing JSON data:", e);
              callback(null);
            }
          } else {
            callback(null);
          }
        }
      });
    } else {
      console.error("chrome.storage.local is not available.");
      callback(null);
    }
  } catch (e) {
    console.error("Error loading data (exception):", e);
    callback(null);
  }
}
