// Load Ringba function - exactly as provided but as JavaScript function
const loadRingba = () => {
  var script = document.createElement("script");
  script.src = "//b-js.ringba.com/CA2c51225417964aa3acf7ef3a0c2fc631";
  let timeoutId = setTimeout(addRingbaTags, 1000);
  script.onload = function () {
    clearTimeout(timeoutId);
    addRingbaTags();
  };
  document.head.appendChild(script);
};

// Function to add tags - with debt parameter and gtg added
function addRingbaTags() {
  let qualifiedValue =
    new URL(window.location.href).searchParams.get("qualified") || "unknown";
  let debtValue =
    new URL(window.location.href).searchParams.get("debt") || "unknown";

  // Get gtg value from localStorage (set by gtg analysis script)
  let gtgValue = localStorage.getItem("gtg");

  // Initialize rgba_tags array if it doesn't exist
  window._rgba_tags = window._rgba_tags || [];

  // Push individual tags as separate objects
  window._rgba_tags.push({ type: "RT" });
  window._rgba_tags.push({ track_attempted: "yes" });
  window._rgba_tags.push({ qualified: qualifiedValue });
  window._rgba_tags.push({ debt: debtValue });

  // Only add gtg parameter if it exists (not null/undefined)
  if (gtgValue !== null && gtgValue !== undefined && gtgValue !== "null") {
    window._rgba_tags.push({ gtg: gtgValue });
  }

  var intervalId = setInterval(() => {
    if (window.testData && window.testData.rtkcid !== undefined) {
      // Push click-related tags
      window._rgba_tags.push({ clickid: window.testData.rtkcid });
      window._rgba_tags.push({ qualified: qualifiedValue });
      window._rgba_tags.push({ debt: debtValue });

      // Only add gtg parameter if it exists (not null/undefined)
      if (gtgValue !== null && gtgValue !== undefined && gtgValue !== "null") {
        window._rgba_tags.push({ gtg: gtgValue });
      }

      clearInterval(intervalId);
    }
  }, 500);
}

function prepareFinalLayout() {
  const cardContainer = document.querySelector(".cardContainer");
  const multiForm = document.querySelector(".multiFormQuiz");
  const topChoice = document.getElementById("our-top-choice");
  const replacingDiv = document.getElementById("replacingDiv");
  const stageAge = document.getElementById("stage-age");
  const stageMedicare = document.getElementById("stage-medicare");
  const stageResult = document.getElementById("stage-result");
  const qualifiedSection = document.getElementById("qualified-section");
  const disqualifiedSection = document.getElementById("disqualified-section");
  const progressLabel = document.getElementById("progressLabel");
  const progressBar = document.getElementById("bar");
  const flowMeter = document.getElementById("flowMeter");

  if (cardContainer) cardContainer.style.display = "none";
  if (topChoice) topChoice.style.display = "none";
  if (replacingDiv) replacingDiv.style.display = "none";

  if (multiForm) {
    multiForm.classList.remove("hidden");
    multiForm.style.display = "block";
  }

  if (stageAge) stageAge.classList.remove("is-visible");
  if (stageMedicare) stageMedicare.classList.remove("is-visible");
  if (stageResult) stageResult.classList.add("is-visible");

  if (qualifiedSection) qualifiedSection.style.display = "block";
  if (disqualifiedSection) disqualifiedSection.style.display = "none";

  if (progressLabel) progressLabel.textContent = "100% Complete";
  if (progressBar) progressBar.style.width = "100%";
  if (flowMeter) flowMeter.value = 100;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startCountdown(duration = 30) {
  const countdownElement = document.getElementById("countdown");
  if (!countdownElement) return;

  let timeLeft = duration;
  const intervalId = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (timeLeft % 60).toString().padStart(2, "0");
    countdownElement.textContent = `${minutes}:${seconds}`;

    if (timeLeft <= 0) {
      clearInterval(intervalId);
    }
    timeLeft -= 1;
  }, 1000);
}

function loadImages() {
  let images = document.querySelectorAll(".lazyloading");
  images.forEach((image) => {
    if (image.dataset.src) {
      image.src = image.dataset.src;
    }
  });
}

let speed = 500;

function updateAgeGroup(ageGroup) {
  let url = new URL(window.location.href);
  url.searchParams.delete("u65consumer");
  url.searchParams.delete("o65consumer");
  if (ageGroup === "under65") {
    url.searchParams.set("u65consumer", "true");
  } else if (ageGroup === "over65") {
    url.searchParams.set("o65consumer", "true");
  }
  window.history.replaceState({}, "", url);
}

let is_below = false;
let is_between = false;
let is_71plus = false;

loadImages();

// Progress management
const progressMap = {
  age: 0,
  medicare: 50,
  result: 100,
};

function setProgress(key) {
  const pct = progressMap[key] ?? 0;
  document.getElementById("flowMeter").value = pct;
  $("#progressLabel").text(pct + "% Complete");
  $("#bar")
    .css("width", pct + "%")
    .attr("aria-valuenow", String(pct));
}

function switchStage(id, key) {
  $(".ux-stage.is-visible").removeClass("is-visible");
  $("#" + id).addClass("is-visible");
  setProgress(key);
}

var buttonValue;
var currentStep;

// Form step handling - adapted from chatbot to multi-step form
$("button[data-goto]").on("click", function () {
  currentStep = $(this).attr("data-form-step");
  buttonValue = $(this).attr("data-form-value");
  const nextStage = $(this).attr("data-goto");

  if (currentStep == 2) {
    // Debt selection
    var newUrl = new URL(window.location.href);

    if (buttonValue == "under_10k") {
      newUrl.searchParams.delete("debt");
      newUrl.searchParams.set("debt", "10");
      updateAgeGroup("under65");
      is_below = true;
    } else if (buttonValue == "10k_15k") {
      newUrl.searchParams.delete("debt");
      newUrl.searchParams.set("debt", "15");
      updateAgeGroup("over65");
      is_between = true;
    } else if (buttonValue == "15k_20k") {
      newUrl.searchParams.delete("debt");
      newUrl.searchParams.set("debt", "20");
      updateAgeGroup("over65");
      is_71plus = true;
    } else if (buttonValue == "over_20k") {
      newUrl.searchParams.delete("debt");
      newUrl.searchParams.set("debt", "25");
      updateAgeGroup("over65");
      is_71plus = true;
    }

    // Update the URL with the new debt parameter
    window.history.replaceState({}, "", newUrl);

    // Go to Medicare question
    switchStage("stage-medicare", "medicare");
  }

  if (currentStep == 3) {
    // Medicare A&B question
    var newUrl = new URL(window.location.href);

    if (buttonValue == "Yes") {
      newUrl.searchParams.delete("qualified");
      newUrl.searchParams.set("qualified", "no");
    } else if (buttonValue == "No") {
      newUrl.searchParams.delete("qualified");
      newUrl.searchParams.set("qualified", "yes");
    }

    // Update the URL with the new qualified parameter
    window.history.replaceState({}, "", newUrl);

    // Show results section first
    showResults();

    // Load Ringba - the href has already been set from number.php on page load
    // Ringba DNI will replace it with their pool number
    loadRingba();

    // Start polling for Ringba DNI replacement
    // showRingbaNumber will wait until Ringba actually replaces the number
    if (typeof window.showRingbaNumber === "function") {
      window.showRingbaNumber();
    }
  }
});

function showResults() {
  // Always show qualified message regardless of Medicare answer
  let isQualified = true;

  // Everyone qualifies now - show the qualified message
  $("#qualified-section").show();
  $("#disqualified-section").hide();
  startCountdown();

  switchStage("stage-result", "result");

  // Initialize loader immediately (show loader, hide phone text)
  // This happens while Ringba DNI is processing
  if (typeof window.initializePhoneLoader === "function") {
    window.initializePhoneLoader();
  }
}

function scrollToBottom() {
  var object = $("main");
  $("html, body").animate(
    {
      scrollTop:
        object.offset().top + object.outerHeight() - $(window).height(),
    },
    "fast"
  );
}

function typingEffect() {
  string =
    '<div class="temp-typing bg-gray-200 p-3 rounded-lg shadow-xs mt-2 inline-block">';
  string += '<div class="typing-animation">';
  string += '<div class="typing-dot"></div>';
  string += '<div class="typing-dot"></div>';
  string += '<div class="typing-dot"></div>';
  string += "</div>";
  string += "</div>";
  return string;
}

let userId = localStorage.getItem("user_id");
if (!userId) {
  userId = Math.random().toString(36).substring(2) + Date.now().toString(36);
  localStorage.setItem("user_id", userId);
}

// Handle "Check If You Qualify" button clicks from first 4 cards
let qualifyButtonHandlerAttached = false;

function setupQualifyButtons() {
  const cardContainer = document.querySelector(".cardContainer");

  if (cardContainer) {
    // Get all buttons directly
    const qualifyButtons = cardContainer.querySelectorAll(".visit-site");

    if (qualifyButtons.length > 0 && !qualifyButtonHandlerAttached) {
      // Add listeners directly to each button
      qualifyButtons.forEach((button, index) => {
        button.addEventListener(
          "click",
          function (e) {
            e.stopPropagation();
            e.stopImmediatePropagation();

            // Scroll to top of page
            window.scrollTo({ top: 0, behavior: "smooth" });

            // After scroll, hide cardContainer and show multiFormQuiz
            setTimeout(function () {
              cardContainer.style.display = "none";

              // Hide "Our Top Choice" section
              const ourTopChoice = document.getElementById("our-top-choice");
              if (ourTopChoice) {
                ourTopChoice.style.display = "none";
              }

              // Hide the card under "Our Top Choice"
              const replacingDiv = document.getElementById("replacingDiv");
              if (replacingDiv) {
                replacingDiv.style.display = "none";
              }

              const multiFormQuizEl = document.querySelector(".multiFormQuiz");
              if (multiFormQuizEl) {
                multiFormQuizEl.classList.remove("hidden");
                multiFormQuizEl.style.display = "block";
              }
            }, 300); // Small delay to allow scroll to start

            return false;
          },
          true
        ); // Use capture phase
      });

      qualifyButtonHandlerAttached = true;
    }

    // Also add event delegation as backup
    cardContainer.addEventListener(
      "click",
      function (e) {
        const button = e.target.closest(".visit-site");

        if (button) {
          e.stopPropagation();
          e.stopImmediatePropagation();

          // Scroll to top of page
          window.scrollTo({ top: 0, behavior: "smooth" });

          // After scroll, hide cardContainer and show multiFormQuiz
          setTimeout(function () {
            cardContainer.style.display = "none";

            // Hide "Our Top Choice" section
            const ourTopChoice = document.getElementById("our-top-choice");
            if (ourTopChoice) {
              ourTopChoice.style.display = "none";
            }

            // Hide the card under "Our Top Choice"
            const replacingDiv = document.getElementById("replacingDiv");
            if (replacingDiv) {
              replacingDiv.style.display = "none";
            }

            const multiFormQuizEl = document.querySelector(".multiFormQuiz");
            if (multiFormQuizEl) {
              multiFormQuizEl.classList.remove("hidden");
              multiFormQuizEl.style.display = "block";
            }
          }, 300); // Small delay to allow scroll to start

          return false;
        }
      },
      true
    );
  }
}

// Handle "Our Top Choice" button click
function setupTopChoiceButton() {
  const replacingDiv = document.getElementById("replacingDiv");

  if (replacingDiv) {
    const topChoiceButton = replacingDiv.querySelector(".visit-site");

    if (
      topChoiceButton &&
      !topChoiceButton.hasAttribute("data-top-choice-handled")
    ) {
      topChoiceButton.setAttribute("data-top-choice-handled", "true");

      topChoiceButton.addEventListener(
        "click",
        function (e) {
          e.stopPropagation();
          e.stopImmediatePropagation();

          // Scroll to top of page
          window.scrollTo({ top: 0, behavior: "smooth" });

          // After scroll, hide cardContainer and show multiFormQuiz
          setTimeout(function () {
            const cardContainer = document.querySelector(".cardContainer");
            if (cardContainer) {
              cardContainer.style.display = "none";
            }

            // Hide "Our Top Choice" section
            const ourTopChoice = document.getElementById("our-top-choice");
            if (ourTopChoice) {
              ourTopChoice.style.display = "none";
            }

            // Hide the card under "Our Top Choice"
            const replacingDiv = document.getElementById("replacingDiv");
            if (replacingDiv) {
              replacingDiv.style.display = "none";
            }

            const multiFormQuizEl = document.querySelector(".multiFormQuiz");
            if (multiFormQuizEl) {
              multiFormQuizEl.classList.remove("hidden");
              multiFormQuizEl.style.display = "block";
            }
          }, 300); // Small delay to allow scroll to start

          return false;
        },
        true
      );
    }
  }
}

// Try multiple times to ensure it runs after all scripts
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupQualifyButtons);
  document.addEventListener("DOMContentLoaded", setupTopChoiceButton);
} else {
  setupQualifyButtons();
  setupTopChoiceButton();
}

window.addEventListener("load", function () {
  setTimeout(setupQualifyButtons, 100);
  setTimeout(setupTopChoiceButton, 100);
});

// Try after longer delays to catch late-loading scripts (especially Pingtree)
setTimeout(setupQualifyButtons, 500);
setTimeout(setupTopChoiceButton, 500);
setTimeout(setupQualifyButtons, 1000);
setTimeout(setupTopChoiceButton, 1000);
setTimeout(setupQualifyButtons, 2000);
setTimeout(setupTopChoiceButton, 2000);
setTimeout(setupQualifyButtons, 3000);
setTimeout(setupTopChoiceButton, 3000);

const PROGRESS_COMPLETE = 100;

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);

  if (!params.has("debt") || !params.has("qualified")) {
    window.location.replace("../p1/");
    return;
  }

  const multiForm = document.querySelector(".multiFormQuiz");
  if (multiForm) {
    multiForm.classList.remove("hidden");
    multiForm.style.display = "block";
  }

  const progressLabel = document.getElementById("progressLabel");
  if (progressLabel)
    progressLabel.textContent = `${PROGRESS_COMPLETE}% Complete`;

  const progressBar = document.getElementById("bar");
  if (progressBar) progressBar.style.width = `${PROGRESS_COMPLETE}%`;

  const flowMeter = document.getElementById("flowMeter");
  if (flowMeter) flowMeter.value = PROGRESS_COMPLETE;

  const qualifiedSection = document.getElementById("qualified-section");
  if (qualifiedSection) qualifiedSection.style.display = "block";

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (typeof initializePhoneLoader === "function") {
    initializePhoneLoader();
  }

  // Ensure Ringba tags are sent after DOM is ready
  if (typeof addRingbaTags === "function") {
    addRingbaTags();
  }

  setTimeout(() => {
    if (typeof showRingbaNumber === "function") {
      showRingbaNumber();
    }
  }, 500);
});
