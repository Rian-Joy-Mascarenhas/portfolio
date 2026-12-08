const emailLink = document.querySelector('.contact-links a[href^="mailto:"]');
const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');

if (emailLink && copyButton && copyStatus && navigator.clipboard) {
  const address = emailLink.getAttribute('href').slice('mailto:'.length);
  let clearStatus;

  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    window.clearTimeout(clearStatus);

    try {
      await navigator.clipboard.writeText(address);
      copyStatus.textContent = 'Email copied.';
    } catch {
      copyStatus.textContent = address;
    }

    clearStatus = window.setTimeout(() => {
      copyStatus.textContent = '';
    }, 4500);
  });
}
