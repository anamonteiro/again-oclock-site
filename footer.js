document.querySelectorAll('.copyright-year').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
