const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const titles = {
  home: "Home — Diyar's Portfolio",
  aboutme: "About Me — Diyar's Portfolio",
  familyandheritage: "Family & Heritage — Diyar's Portfolio",
  mybestwork: "My Best Work — Diyar's Portfolio",
  robloxdevelopment: "Roblox Development — Diyar's Portfolio",
  webdevelopment: "Web Development — Diyar's Portfolio",
};
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
      if (entry.isIntersecting) {
          entry.target.classList.add("show");
      }
  });
});

document.querySelectorAll(".image-container").forEach((el) => {
  observer.observe(el);
});

function showPage(pageId) {
  const id = pageId && document.getElementById(pageId) ? pageId : "home";

  pages.forEach((page) => {
    page.classList.toggle("active", page.id === id);
  });

  navLinks.forEach((link) => {
    const target = link.getAttribute("href").slice(1);
    link.classList.toggle("nav-active", target === id);
  });

  const workPages = ["mybestwork", "robloxdevelopment", "webdevelopment"];
  if (workPages.includes(id)) {
    document.querySelector('.dropdown-parent > a[href="#mybestwork"]')?.classList.add("nav-active");
  }

  document.title = titles[id] || "Diyar's Portfolio";
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const pageId = link.getAttribute("href").slice(1);
    showPage(pageId);
    history.pushState(null, "", `#${pageId}`);
  });
});

window.addEventListener("load", () => {
  const pageId = location.hash.slice(1);
  showPage(pageId);
});

window.addEventListener("hashchange", () => {
  showPage(location.hash.slice(1));
});
