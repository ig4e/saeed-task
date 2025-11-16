  
  // --- Desktop Menu ---
  const desktopToggle = document.getElementById("desktop-properties-toggle");
  const desktopMenu = document.getElementById("desktop-mega-menu");
  
  desktopToggle?.addEventListener("click", (e) => {
    e.preventDefault();
    const isHidden = desktopMenu.classList.contains("hidden");
    desktopMenu.classList.toggle("hidden", !isHidden);
    desktopToggle.classList.toggle("active-link", isHidden);
  });
  
  document.addEventListener("click", (e) => {
    const dropdown = document.getElementById("desktop-properties-dropdown");
    if (!dropdown || dropdown.contains(e.target)) return;
    desktopMenu?.classList.add("hidden");
    desktopToggle?.classList.remove("active-link");
  });
  
  // --- Mobile Menu ---
  const mobileBtn = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon");
  const iconClose = document.getElementById("close-icon");
  
  mobileBtn?.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden", !isHidden);
    iconOpen.classList.toggle("hidden", isHidden);
    iconClose.classList.toggle("hidden", !isHidden);
  });
  
  // Mobile dropdowns
  document.querySelectorAll(".mobile-dropdown-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector("i");
  
      const isHidden = content.classList.contains("hidden");
      content.classList.toggle("hidden", !isHidden);
      icon.style.transform = isHidden ? "rotate(180deg)" : "rotate(0deg)";
    });
  });
  
  // Close mobile menu on link
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      iconOpen.classList.remove("hidden");
      iconClose.classList.add("hidden");
    });
  });
  
  // --- Tabs ---
  function activateTab(tabId) {
    document.querySelectorAll(".tab-content").forEach((el) => {
      el.classList.remove("active");
      el.style.display = "none";
    });
  
    document.querySelectorAll(".tab-button").forEach((btn) => {
      btn.classList.remove("text-violet-600", "border-violet-600", "bg-violet-50");
      btn.classList.add("text-gray-600", "border-transparent");
    });
  
    const content = document.getElementById(tabId);
    const button = document.querySelector(`button[data-tab="${tabId}"]`);
  
    if (content) {
      content.classList.add("active");
      content.style.display = "block";
    }
  
    if (button) {
      button.classList.add("text-violet-600", "border-violet-600", "bg-violet-50");
    }
  }
  
  document.querySelectorAll(".tab-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab(btn.getAttribute("data-tab"));
    });
  });
  
  // --- Testimonial Slider ---
  let currentSlide = 0;
  const totalSlides = 4;
  
  function updateSlider() {
    const slider = document.getElementById("testimonialSlider");
    const dots = document.querySelectorAll(".carousel-dot");
  
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
  
    dots.forEach((dot) => {
      const i = parseInt(dot.getAttribute("data-slide"));
      dot.classList.toggle("bg-white", i === currentSlide);
      dot.classList.toggle("bg-white/30", i !== currentSlide);
    });
  }
  
  document.getElementById("prev-testimonial")?.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  });
  
  document.getElementById("next-testimonial")?.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  });
  
  document.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      currentSlide = parseInt(dot.getAttribute("data-slide"));
      updateSlider();
    });
  });
  
  setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }, 5000);
  
  // --- FAQ Accordion ---
  function toggleFAQ(id) {
    const content = document.getElementById(`faq-content-${id}`);
    const icon = document.getElementById(`faq-icon-${id}`);
    const allContents = document.querySelectorAll(".faq-content");
  
    const isOpen = content.classList.contains("active");
  
    allContents.forEach((el, index) => {
      if (el !== content) {
        el.style.height = "0px";
        el.classList.remove("active");
        const otherIcon = document.getElementById(`faq-icon-${index + 1}`);
        otherIcon?.classList.remove("rotate-180");
      }
    });
  
    if (isOpen) {
      content.style.height = "0px";
      content.classList.remove("active");
      icon.classList.remove("rotate-180");
    } else {
      content.classList.add("active");
      content.style.height = content.scrollHeight + "px";
      icon.classList.add("rotate-180");
  
      content.addEventListener(
        "transitionend",
        function handler() {
          if (content.classList.contains("active")) {
            content.style.height = "auto";
          }
          content.removeEventListener("transitionend", handler);
        }
      );
    }
  }
  
  document.querySelectorAll(".faq-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleFAQ(parseInt(btn.getAttribute("data-faq")));
    });
  });
  
  // --- Smooth Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      target?.scrollIntoView({ behavior: "smooth" });
    });
  });
  
  // --- Active Section Highlight ---
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  
  function highlightSection() {
    let current = "";
    const scrollPos = window.scrollY + 100;
  
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.clientHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.id;
      }
    });
  
    navLinks.forEach((link) => {
      if (link.tagName === "BUTTON") return;
      const href = link.getAttribute("href");
      const id = href?.slice(1);
  
      link.classList.toggle("active-link", id === current);
    });
  }
  
  window.addEventListener("scroll", highlightSection);
  highlightSection();
  