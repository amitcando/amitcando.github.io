const links = [...document.querySelectorAll("nav a")];
function highlightSection() {
  const active = links.filter(link =>
    document.querySelector(link.hash).getBoundingClientRect().top <= window.innerHeight * .35
  ).pop() || links[0];
  for (const link of links) {
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", highlightSection, { passive: true });
window.addEventListener("resize", highlightSection);
highlightSection();

// Replace with your email address before publishing.
const recipient = "amitthecoders@gmail.com";
document.querySelector("form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const body = [data.get("message"), "", data.get("sender"), data.get("email"), data.get("mobile")].join("\n");
  form.querySelector("small").textContent = "Send the draft in your email app. If it didn’t open, email " + recipient + ".";
  location.href = "mailto:" + recipient + "?subject=" + encodeURIComponent("Portfolio inquiry from " + data.get("sender")) + "&body=" + encodeURIComponent(body);
});
