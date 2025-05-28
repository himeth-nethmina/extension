document.addEventListener("DOMContentLoaded", () => {
  console.log("popup.js loaded");

  const firstNameInput = document.getElementById('firstName');
  const lastNameInput = document.getElementById('lastName');
  const emailInput = document.getElementById('email');
  const addressInput = document.getElementById('address');
  const cityInput = document.getElementById('city');
  const saveButton = document.getElementById('saveButton');
  const statusMessage = document.getElementById('statusMessage');

  function loadAndDisplayData() {
    if (typeof loadData === 'function') {
      loadData("userProfile", (data) => {
        if (data) {
          console.log("Loaded user profile from storage:", data);
          firstNameInput.value = data.firstName || '';
          lastNameInput.value = data.lastName || '';
          emailInput.value = data.email || '';
          addressInput.value = data.address || '';
          cityInput.value = data.city || '';
          statusMessage.textContent = "Data loaded.";
          setTimeout(() => { statusMessage.textContent = ''; }, 2000);
        } else {
          console.log("No user profile found in storage.");
          statusMessage.textContent = "No saved data found.";
          setTimeout(() => { statusMessage.textContent = ''; }, 2000);
        }
      });
    } else {
      console.error("loadData function not found. Ensure storage.js is loaded correctly.");
      statusMessage.textContent = "Error: Storage module not loaded.";
    }
  }

  if (saveButton) {
    saveButton.addEventListener('click', () => {
      const newData = {
        firstName: firstNameInput.value,
        lastName: lastNameInput.value,
        email: emailInput.value,
        address: addressInput.value,
        city: cityInput.value
      };

      if (typeof saveData === 'function') {
        saveData("userProfile", newData);
        statusMessage.textContent = 'Data saved!';
        console.log("Data saved:", newData);
        setTimeout(() => { statusMessage.textContent = ''; }, 3000);
      } else {
        console.error("saveData function not found. Ensure storage.js is loaded correctly.");
        statusMessage.textContent = "Error: Could not save data.";
      }
    });
  } else {
    console.error("Save button not found.");
  }

  // Initial load of data when popup opens
  loadAndDisplayData();
});
