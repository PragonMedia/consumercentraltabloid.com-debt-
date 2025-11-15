const QUALIFIED_PARAM_MAP = {
  Yes: "yes",
  No: "no",
};

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  if (!params.has("debt")) {
    window.location.replace("../p1/");
    return;
  }

  ["our-top-choice", "replacingDiv"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });

  const multiForm = document.querySelector(".multiFormQuiz");
  if (multiForm) {
    multiForm.classList.remove("hidden");
    multiForm.style.display = "block";
  }

  const progressLabel = document.getElementById("progressLabel");
  if (progressLabel) progressLabel.textContent = "50% Complete";

  const progressBar = document.getElementById("bar");
  if (progressBar) progressBar.style.width = "50%";

  const flowMeter = document.getElementById("flowMeter");
  if (flowMeter) flowMeter.value = 50;

  const questionSection = document.getElementById("stage-age");
  if (questionSection) questionSection.classList.add("is-visible");

  window.scrollTo({ top: 0, behavior: "smooth" });

  document.querySelectorAll("button[data-form-step='3']").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();

      const selection = button.dataset.formValue;
      const qualifiedValue = QUALIFIED_PARAM_MAP[selection];
      if (qualifiedValue) {
        params.set("qualified", qualifiedValue);
      }

      const targetUrl = new URL("../p3/", window.location.href);
      targetUrl.search = params.toString();

      // Redirect to p3 - Ringba will be loaded on p3 page
      window.location.href = targetUrl.toString();
    });
  });
});
