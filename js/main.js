(function () {
  function normalizePath(pathname) {
    if (!pathname) return "";
    if (pathname.endsWith("/")) return pathname;
    return pathname;
  }

  var path = normalizePath(window.location.pathname);
  var file = path.split("/").pop();

  var links = document.querySelectorAll(".nav a[data-page]");
  links.forEach(function (a) {
    var page = a.getAttribute("data-page");
    if (!page) return;

    if (file === "" && page === "index.html") {
      a.classList.add("active");
      return;
    }

    if (file === page) {
      a.classList.add("active");
    }

    // Also mark projects as active if on a project detail page
    if (file.startsWith("project-") && page === "projects.html") {
      a.classList.add("active");
    }
  });

  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Add intersection observer for scroll animations
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.1
    });

    document.querySelectorAll('.card').forEach(function(card) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(card);
    });
  }
})();
