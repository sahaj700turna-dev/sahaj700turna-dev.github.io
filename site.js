/* Swan Chat website - single place for links.
   Play Store publish hone ke baad SIRF DOWNLOAD_URL badlo, baaki sab pages apne aap update ho jayenge. */
window.SWAN = {
  // TEMPORARY: is repo ke Releases me APK attach karo. Play Store link milte hi yahan daal do.
  DOWNLOAD_URL: "https://github.com/sahaj700turna-dev/sahaj700turna-dev.github.io/releases/latest",
  SCHEME: "swanchat"
};

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-download]").forEach(function (a) {
    a.setAttribute("href", window.SWAN.DOWNLOAD_URL);
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
