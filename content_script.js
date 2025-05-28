console.log("content_script.js loaded");

function getUserData(callback) {
  console.log("Requesting user data from background script...");
  chrome.runtime.sendMessage({ action: "loadData" }, (response) => {
    if (chrome.runtime.lastError) {
      console.error("Error sending message to background:", chrome.runtime.lastError.message);
      callback(null);
    } else {
      if (response && response.data) {
        console.log("User data received from background script:", response.data);
        callback(response.data);
      } else if (response && response.error) {
        console.error("Error from background script:", response.error);
        callback(null);
      } else {
        console.log("No user data received or unexpected response format.");
        callback(null);
      }
    }
  });
}

function mapForms(userData) {
  if (!userData) {
    console.log("No user data available to map forms.");
    return;
  }
  console.log("Mapping forms with user data:", userData);

  const forms = document.querySelectorAll('form');
  console.log("Forms found:", forms.length);

  forms.forEach((form, formIndex) => {
    console.log(`Form #${formIndex + 1}:`, form);

    const inputs = form.querySelectorAll('input, select, textarea');
    console.log(`  Input fields in Form #${formIndex + 1}:`, inputs.length);

    inputs.forEach((inputField, inputIndex) => {
      const fieldName = inputField.name ? inputField.name.toLowerCase() : "";
      const fieldId = inputField.id ? inputField.id.toLowerCase() : "";
      const fieldPlaceholder = inputField.placeholder ? inputField.placeholder.toLowerCase() : "";
      let mappedValue = null;

      if (fieldName.includes("firstname") || fieldId.includes("firstname") || fieldPlaceholder.includes("firstname") ||
          fieldName.includes("first_name") || fieldId.includes("first_name") || fieldPlaceholder.includes("first_name") ||
          fieldName.includes("fname") || fieldId.includes("fname") || fieldPlaceholder.includes("fname")) {
        mappedValue = userData.firstName;
      } else if (fieldName.includes("lastname") || fieldId.includes("lastname") || fieldPlaceholder.includes("lastname") ||
                 fieldName.includes("last_name") || fieldId.includes("last_name") || fieldPlaceholder.includes("last_name") ||
                 fieldName.includes("lname") || fieldId.includes("lname") || fieldPlaceholder.includes("lname")) {
        mappedValue = userData.lastName;
      } else if (fieldName.includes("email") || fieldId.includes("email") || fieldPlaceholder.includes("email") ||
                 fieldName.includes("e-mail") || fieldId.includes("e-mail") || fieldPlaceholder.includes("e-mail")) {
        mappedValue = userData.email;
      } else if (fieldName.includes("address") || fieldId.includes("address") || fieldPlaceholder.includes("address")) {
        mappedValue = userData.address;
      } else if (fieldName.includes("city") || fieldId.includes("city") || fieldPlaceholder.includes("city")) {
        mappedValue = userData.city;
      }
      // Add more rules here if needed for other common fields

      if (mappedValue !== null) {
        console.log(`    Input #${inputIndex + 1}:`, inputField, `maps to data: "${mappedValue}"`);
        if (inputField.tagName.toLowerCase() === 'input' || inputField.tagName.toLowerCase() === 'textarea') {
          inputField.value = mappedValue;
          console.log("Filled field:", inputField, "with data:", mappedValue);
          
          // Dispatch events
          inputField.dispatchEvent(new Event('input', { bubbles: true }));
          inputField.dispatchEvent(new Event('change', { bubbles: true }));
        } else if (inputField.tagName.toLowerCase() === 'select') {
          // Attempt to set select value
          let optionFound = false;
          for (const option of inputField.options) {
            if (option.value.toLowerCase() === mappedValue.toLowerCase() || option.text.toLowerCase() === mappedValue.toLowerCase()) {
              option.selected = true;
              optionFound = true;
              break;
            }
          }
          if (optionFound) {
            console.log("Selected option in field:", inputField, "with data:", mappedValue);
            inputField.dispatchEvent(new Event('input', { bubbles: true }));
            inputField.dispatchEvent(new Event('change', { bubbles: true }));
          } else {
            console.log("Could not find matching option for select field:", inputField, "with data:", mappedValue);
          }
        }
      } else {
        // console.log(`    Input #${inputIndex + 1}:`, inputField, "did not map to any user data.");
      }
    });
  });
}

// Initial execution
function init() {
  console.log("Initializing Smart Form Filler content script.");
  getUserData((userData) => {
    if (userData) {
      mapForms(userData);
    } else {
      console.log("Could not retrieve user data. Form filling aborted.");
    }
  });
}

// Run the script after the DOM is fully loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
