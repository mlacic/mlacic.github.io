// The address is never in the HTML. It is decoded only when someone clicks,
// so scrapers that read the source (or run scripts without interacting) never see it.
const encoded = "bW9jLmxpYW1nQDAwY2ljYWxhbQ==";
const address = () => [...atob(encoded)].reverse().join("");

document.querySelectorAll("[data-mail]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    location.href = `mailto:${address()}?subject=Hello%20Mario`;
  });
});

const copyButton = document.querySelector("[data-copy]");
const status = document.querySelector(".copy-status");

if (copyButton) {
  copyButton.hidden = false;
  let timer;

  copyButton.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address());
      status.textContent = "Email copied.";
    } catch {
      status.textContent = `Copy this address: ${address()}`;
    }
    timer = setTimeout(() => { status.textContent = ""; }, 6000);
  });
}
