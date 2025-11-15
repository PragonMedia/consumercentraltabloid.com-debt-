const loadRingba = () => {
  // Check if Ringba script is already loaded
  const existingScript = document.querySelector('script[src*="ringba.com"]');
  if (existingScript) {
    // Script already loaded, just send tags
    addRingbaTags();
    return;
  }

  // Initialize tags array before loading script
  window._rgba_tags = window._rgba_tags || [];
  addRingbaTags();

  const script = document.createElement("script");
  script.src = "//b-js.ringba.com/CA2c51225417964aa3acf7ef3a0c2fc631";
  const timeoutId = setTimeout(addRingbaTags, 1000);
  script.onload = function () {
    clearTimeout(timeoutId);
    addRingbaTags();
  };
  document.head.appendChild(script);
};

function addRingbaTags() {
  const url = new URL(window.location.href);
  const qualifiedValue = url.searchParams.get("qualified") || "unknown";
  const debtValue = url.searchParams.get("debt") || "unknown";
  const clickidValue = localStorage.getItem("rt_clickid") || "unknown";
  const gtgValue = localStorage.getItem("gtg");

  window._rgba_tags = window._rgba_tags || [];
  window._rgba_tags.push({ type: "RT" });
  window._rgba_tags.push({ track_attempted: "yes" });
  window._rgba_tags.push({ qualified: qualifiedValue });
  window._rgba_tags.push({ debt: debtValue });
  window._rgba_tags.push({ clickid: clickidValue });

  // Always send gtg if it exists in localStorage (even if value is "null")
  if (gtgValue !== null && gtgValue !== undefined) {
    window._rgba_tags.push({ gtg: gtgValue });
  }

  console.log("Sending tags to Ringba:", {
    type: "RT",
    track_attempted: "yes",
    qualified: qualifiedValue,
    debt: debtValue,
    clickid: clickidValue,
    gtg: gtgValue,
  });
}

// Expose functions globally so they can be called from other scripts
window.loadRingba = loadRingba;
window.addRingbaTags = addRingbaTags;
