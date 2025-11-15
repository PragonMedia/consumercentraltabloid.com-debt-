const debtValueMap = {
  under_10k: "10",
  "10k_15k": "15",
  "15k_20k": "20",
  over_20k: "25",
};

function initializeStepOne() {
  const stageAge = document.getElementById("stage-age");
  const stageMedicare = document.getElementById("stage-medicare");
  const stageResult = document.getElementById("stage-result");
  const progressLabel = document.getElementById("progressLabel");
  const progressBar = document.getElementById("bar");
  const flowMeter = document.getElementById("flowMeter");

  if (stageAge) stageAge.classList.add("is-visible");
  if (stageMedicare) stageMedicare.classList.remove("is-visible");
  if (stageResult) stageResult.classList.remove("is-visible");

  if (progressLabel) progressLabel.textContent = "0% Complete";
  if (progressBar) progressBar.style.width = "0%";
  if (flowMeter) flowMeter.value = 0;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleDebtSelection(event) {
  event.preventDefault();
  const button = event.currentTarget;
  const debtValue = debtValueMap[button.dataset.formValue];
  if (!debtValue) return;

  const params = new URLSearchParams(window.location.search);
  params.set("debt", debtValue);

  const targetUrl = new URL("../p2/", window.location.href);
  targetUrl.search = params.toString();
  window.location.href = targetUrl.toString();
}

function setupDebtButtons() {
  const debtButtons = document.querySelectorAll('button[data-form-step="2"]');
  debtButtons.forEach((button) => {
    button.addEventListener("click", handleDebtSelection);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initializeStepOne();
  setupDebtButtons();
});
