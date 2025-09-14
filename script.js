function loadHTML(id, file) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
    });
}

window.onload = () => {
  loadHTML("header", "Header.html");
  loadHTML("home", "HeroSection.html");
  loadHTML("about", "About.html");
  loadHTML("projects", "ProjectSection.html");
  loadHTML("team", "TeamSection.html");
  loadHTML("contact", "ContactSection.html");
  loadHTML("footer", "Footer.html");
};
