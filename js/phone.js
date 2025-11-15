let initialPhoneNumber = null;

async function setInitialPhoneNumber() {
  const phoneElement = document.querySelector("#phone-number");

  if (!phoneElement) {
    console.error("Phone element not found");
    return Promise.resolve();
  }

  try {
    const endpoint = new URL("../number.php", window.location.href);
    const response = await fetch(endpoint.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      const data = await response.json();

      if (data.success && data.phone_number) {
        initialPhoneNumber = "tel:+" + data.phone_number;
        phoneElement.href = initialPhoneNumber;

        const phoneText = document.getElementById("phone-text");
        if (phoneText) {
          phoneText.textContent = data.formatted_number;
        } else {
          phoneElement.textContent = data.formatted_number;
        }
      }
    }
  } catch (error) {
    console.error("Error fetching phone number:", error);
  }
}

document.addEventListener("DOMContentLoaded", setInitialPhoneNumber);

function showRingbaNumber(maxWaitTime = 5000, pollInterval = 100) {
  const phoneElement = document.querySelector("#phone-number");
  const phoneLoader = document.getElementById("phone-loader");
  const phoneText = document.getElementById("phone-text");

  if (!phoneElement) {
    console.error("Phone element not found");
    return;
  }

  const startTime = Date.now();

  const checkRingbaReplacement = () => {
    const currentHref = phoneElement.href;
    const currentText = phoneElement.textContent.trim();
    const isReplaced = initialPhoneNumber && currentHref !== initialPhoneNumber;

    if (isReplaced || Date.now() - startTime > maxWaitTime) {
      let ringbaNumber = currentText;

      if (!phoneLoader || !phoneText) {
        phoneElement.innerHTML =
          '<span id="phone-loader" class="phone-loader" style="display: none;"><span class="spinner"></span></span>' +
          '<span id="phone-text">' +
          ringbaNumber +
          "</span>";

        const newLoader = document.getElementById("phone-loader");
        const newText = document.getElementById("phone-text");
        if (newLoader && newText) {
          newLoader.style.display = "none";
          newText.style.display = "inline-block";
        }
      } else {
        phoneLoader.style.display = "none";
        phoneText.style.display = "inline-block";
        phoneText.textContent = ringbaNumber;
      }
    } else {
      setTimeout(checkRingbaReplacement, pollInterval);
    }
  };

  checkRingbaReplacement();
}

function initializePhoneLoader() {
  const phoneLoader = document.getElementById("phone-loader");
  const phoneText = document.getElementById("phone-text");

  if (phoneLoader && phoneText) {
    phoneLoader.style.display = "inline-flex";
    phoneText.style.display = "none";
  }
}

window.setInitialPhoneNumber = setInitialPhoneNumber;
window.showRingbaNumber = showRingbaNumber;
window.initializePhoneLoader = initializePhoneLoader;
