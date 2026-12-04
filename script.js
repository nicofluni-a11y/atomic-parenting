
// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// Display the current year in the footer

const footer = document.querySelector("footer");

if (footer) {
  const year = footer.querySelector("p:last-child");
  if (year) {
    year.textContent = "© " + new Date().getFullYear() + " Atomic Parenting";
  }
}
