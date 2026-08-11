/* ==========================================================================
   JCI Sidi Hassine - Frontend Script
   ========================================================================== */

document.addEventListener("DOMContentLoaded", async () => {
  // Wait for online database sync if active
  if (window.jciDataReady) {
    await window.jciDataReady;
  }

  // Initialize Page Component Renderings
  initMobileMenu();
  initHeaderScroll();
  initScrollReveal();
  renderStats();
  renderActions();
  renderFormationsAndNews();
  initBureauSection();
  renderPartners();
});

/* ==========================================================================
   Navigation & UI Utilities
   ========================================================================== */

// Mobile Navigation Menu Toggle
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      toggleBtn.classList.toggle("active");
      
      // Animate hamburger to X
      const spans = toggleBtn.querySelectorAll("span");
      if (navMenu.classList.contains("active")) {
        spans[0].style.transform = "rotate(45deg) translate(6px, 6px)";
        spans[1].style.opacity = "0";
        spans[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
      } else {
        spans[0].style.transform = "none";
        spans[1].style.opacity = "1";
        spans[2].style.transform = "none";
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        const spans = toggleBtn.querySelectorAll("span");
        spans[0].style.transform = "none";
        spans[1].style.opacity = "1";
        spans[2].style.transform = "none";
      });
    });
  }
}

// Sticky Header & Active Link Highlight on Scroll
function initHeaderScroll() {
  const header = document.getElementById("header");
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    // Header background change
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Active link highlight
    let currentId = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });
}

// Intersection Observer for Scroll Animations
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Trigger animation only once
      }
    });
  }, observerOptions);

  reveals.forEach(reveal => observer.observe(reveal));
}

/* ==========================================================================
   Statistics Count-Up Animation
   ========================================================================== */
function renderStats() {
  const stats = JciData.getStats();
  if (!stats) return;

  // Bind stats to elements
  const elMembers = document.getElementById("stat-members");
  const elPublic = document.getElementById("stat-public");
  const elActions = document.getElementById("stat-actions");
  const elYears = document.getElementById("stat-years");

  if (elMembers) elMembers.setAttribute("data-target", stats.members);
  if (elPublic) elPublic.setAttribute("data-target", stats.targetPublic);
  if (elActions) elActions.setAttribute("data-target", stats.actions);
  if (elYears) elYears.setAttribute("data-target", stats.years);

  // Setup count up observer
  const statsSection = document.getElementById("stats");
  if (!statsSection) return;

  const countUp = (element) => {
    const target = parseInt(element.getAttribute("data-target"), 10);
    const duration = 1500; // 1.5 seconds animation
    const stepTime = Math.max(Math.floor(duration / target), 15);
    let start = 0;
    
    // For large numbers, increment by larger steps
    const stepIncrement = target > 500 ? Math.ceil(target / 100) : 1;

    const timer = setInterval(() => {
      start += stepIncrement;
      if (start >= target) {
        element.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        element.textContent = start.toLocaleString();
      }
    }, stepTime);
  };

  let animated = false;
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        const counters = document.querySelectorAll(".stat-number");
        counters.forEach(counter => countUp(counter));
        animated = true;
      }
    });
  }, { threshold: 0.3 });

  statsObserver.observe(statsSection);
}

/* ==========================================================================
   Nos Actions Section Renderer
   ========================================================================== */
function renderActions() {
  const grid = document.getElementById("actions-grid");
  if (!grid) return;

  const actions = JciData.getActions();
  grid.innerHTML = "";

  if (!actions || actions.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Aucune action enregistrée pour le moment.</p>`;
    return;
  }

  // Format date helper
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  };

  actions.forEach(action => {
    const card = document.createElement("div");
    card.className = "action-card";
    
    // Check if the action has multiple images, otherwise fall back to single image
    const images = action.images && action.images.length > 0 
      ? action.images 
      : (action.image ? [action.image] : ["https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600"]);

    let imageSectionHtml = "";

    if (images.length <= 1) {
      // Single Image layout
      imageSectionHtml = `
        <div class="action-img-wrapper">
          <img src="${images[0]}" alt="${action.title}" class="action-img" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600'">
          <div class="action-date-tag">${formatDate(action.date)}</div>
        </div>
      `;
    } else {
      // Carousel layout for multiple images
      imageSectionHtml = `
        <div class="action-img-wrapper">
          <div class="action-slides-container">
            ${images.map((img, i) => `
              <img src="${img}" alt="${action.title}" class="action-img ${i === 0 ? 'active' : ''}" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600'">
            `).join('')}
          </div>
          <button class="carousel-arrow prev-arrow" aria-label="Image précédente">&lt;</button>
          <button class="carousel-arrow next-arrow" aria-label="Image suivante">&gt;</button>
          <div class="carousel-dots">
            ${images.map((img, i) => `
              <span class="carousel-dot ${i === 0 ? 'active' : ''}" data-slide="${i}"></span>
            `).join('')}
          </div>
          <div class="action-date-tag" style="z-index: 6;">${formatDate(action.date)}</div>
        </div>
      `;
    }

    card.innerHTML = `
      ${imageSectionHtml}
      <div class="action-body">
        <h3 class="action-title">${action.title}</h3>
        <p class="action-desc">${action.description}</p>
        <div class="action-partners-box">
          <div class="action-partners-title">Partenaires de l'action</div>
          <div class="action-partners-list">${action.partners || "JCI Sidi Hassine"}</div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Initialize interactive controls for all carousels
  initCarousels();
}

/* ==========================================================================
   Formations & News (Actualités) Renderer
   ========================================================================== */
function renderFormationsAndNews() {
  // 1. Render Formations
  const formList = document.getElementById("formations-list");
  if (formList) {
    const formations = JciData.getFormations();
    formList.innerHTML = "";

    if (!formations || formations.length === 0) {
      formList.innerHTML = `<p style="color: var(--text-muted);">Aucune formation annoncée pour le moment.</p>`;
    } else {
      const formatDateShort = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
      };

      formations.forEach(form => {
        const card = document.createElement("div");
        card.className = "formation-card";
        
        const imgUrl = form.image || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600";

        card.innerHTML = `
          <div class="formation-img-wrapper">
            <img src="${imgUrl}" alt="${form.title}" class="formation-img" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600'">
          </div>
          <div class="formation-body">
            <div class="formation-date">${formatDateShort(form.date)}</div>
            <h4 class="formation-card-title">${form.title}</h4>
            <p class="formation-desc">${form.description}</p>
            <div class="formation-meta">
              <div class="trainer-info">
                <span>Formateur</span>
                ${form.trainer}
              </div>
              <a href="${form.link}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">S'inscrire</a>
            </div>
          </div>
        `;
        formList.appendChild(card);
      });
    }
  }

  // 2. Render News/Actualités
  const newsList = document.getElementById("news-list");
  if (newsList) {
    const news = JciData.getNews();
    newsList.innerHTML = "";

    if (!news || news.length === 0) {
      newsList.innerHTML = `<p style="color: var(--text-muted);">Aucune actualité publiée pour le moment.</p>`;
    } else {
      const formatDateShort = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
      };

      news.forEach(item => {
        const card = document.createElement("div");
        card.className = "news-card";

        const imgUrl = item.image || "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600";

        card.innerHTML = `
          <div class="news-img-wrapper">
            <img src="${imgUrl}" alt="${item.title}" class="news-img" onerror="this.src='https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600'">
          </div>
          <div class="news-body">
            <div class="news-date">${formatDateShort(item.date)}</div>
            <h4 class="news-card-title">${item.title}</h4>
            <p class="news-desc">${item.description}</p>
          </div>
        `;
        newsList.appendChild(card);
      });
    }
  }
}

/* ==========================================================================
   Bureau Exécutif & Archivage System
   ========================================================================== */
function initBureauSection() {
  const select = document.getElementById("bureau-year-select");
  const grid = document.getElementById("bureau-grid");
  if (!select || !grid) return;

  const bureauData = JciData.getBureau();
  if (!bureauData) return;

  // Clear select options
  select.innerHTML = "";

  // Get available years sorted descending
  const years = Object.keys(bureauData).sort((a, b) => b - a);

  if (years.length === 0) {
    select.innerHTML = `<option value="">N/A</option>`;
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Aucun membre de bureau enregistré.</p>`;
    return;
  }

  // Populate year select
  years.forEach(year => {
    const opt = document.createElement("option");
    opt.value = year;
    opt.textContent = year;
    select.appendChild(opt);
  });

  // Render members helper
  const renderMembersForYear = (year) => {
    grid.innerHTML = "";
    const members = bureauData[year];
    
    if (!members || members.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Aucun membre enregistré pour la mandature ${year}.</p>`;
      return;
    }

    // Role priority mapping for sorting
    const getRolePriority = (role) => {
      const r = role.toLowerCase();
      if (r.includes("ppi") || r.includes("past") || r.includes("ancien")) return 1;
      if (r.includes("président") || r.includes("présidente")) return 2;
      if (r.includes("c.j") || r.includes("cj") || r.includes("conseill") || r.includes("juridique")) return 3;
      if (r.includes("relations") || r.includes("vppre")) return 4;
      if (r.includes("trésor")) return 5;
      if (r.includes("secrétaire") || r.includes("secretaire")) return 6;
      if (r.includes("formation") || r.includes("vpfd") || r.includes("développement")) return 7;
      return 8;
    };

    // Sort members
    const sortedMembers = [...members].sort((a, b) => getRolePriority(a.role) - getRolePriority(b.role));

    // Grouping
    const topRowMembers = sortedMembers.filter(m => getRolePriority(m.role) <= 3);
    const bottomRowMembers = sortedMembers.filter(m => getRolePriority(m.role) > 3);

    let htmlContent = "";

    // 1. Top Row (PPI, President, CJ)
    if (topRowMembers.length > 0) {
      htmlContent += `
        <div class="bureau-row-container top-row">
          ${topRowMembers.map(member => {
            const imgUrl = member.image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300";
            return `
              <div class="bureau-card">
                <div class="bureau-img-wrapper">
                  <img src="${imgUrl}" alt="${member.name}" class="bureau-img" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'">
                </div>
                <div class="bureau-info">
                  <h4 class="bureau-name">${member.name}</h4>
                  <span class="bureau-role">${member.role}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    // 2. Bottom Row (VPs, Treasurer, Secretary General)
    if (bottomRowMembers.length > 0) {
      htmlContent += `
        <div class="bureau-row-container bottom-row">
          ${bottomRowMembers.map(member => {
            const imgUrl = member.image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300";
            return `
              <div class="bureau-card">
                <div class="bureau-img-wrapper">
                  <img src="${imgUrl}" alt="${member.name}" class="bureau-img" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'">
                </div>
                <div class="bureau-info">
                  <h4 class="bureau-name">${member.name}</h4>
                  <span class="bureau-role">${member.role}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    // 3. JCI Sidi Hassine Logo at the bottom of the section
    htmlContent += `
      <div class="bureau-footer-logo">
        <img src="image/logo.png" alt="JCI Sidi Hassine Logo">
      </div>
    `;

    grid.innerHTML = htmlContent;
  };

  // Render default (latest year)
  const defaultYear = years[0];
  renderMembersForYear(defaultYear);

  // Listen to select changes
  select.addEventListener("change", (e) => {
    renderMembersForYear(e.target.value);
  });
}

/* ==========================================================================
   Partners Section Renderer
   ========================================================================== */
function renderPartners() {
  const grid = document.getElementById("partners-grid");
  if (!grid) return;

  const partners = JciData.getPartners();
  grid.innerHTML = "";

  if (!partners || partners.length === 0) {
    grid.innerHTML = `<p style="text-align: center; color: var(--text-muted);">Aucun partenaire pour le moment.</p>`;
    return;
  }

  partners.forEach(partner => {
    const box = document.createElement("a");
    box.href = partner.link || "#";
    box.target = partner.link && partner.link !== "#" ? "_blank" : "_self";
    box.rel = "noopener";
    box.className = "partner-logo-box";

    // Render image if Base64 or URL, else render emoji text
    const isImage = partner.logo && (partner.logo.startsWith("data:") || partner.logo.startsWith("http"));
    const logoHtml = isImage 
      ? `<img src="${partner.logo}" style="max-width: 100%; max-height: 65px; object-fit: contain; margin-bottom: 0.5rem;" alt="${partner.name}">`
      : `<div class="partner-logo-icon" style="margin-bottom: 0.25rem;">${partner.logo || "🤝"}</div>`;

    box.innerHTML = `
      ${logoHtml}
      <div class="partner-logo-name">${partner.name}</div>
    `;
    grid.appendChild(box);
  });
}

// Initializes interactive controls for all multi-image carousels on action cards
function initCarousels() {
  const wrappers = document.querySelectorAll(".action-img-wrapper");
  wrappers.forEach(wrapper => {
    const slidesContainer = wrapper.querySelector(".action-slides-container");
    if (!slidesContainer) return; // Only single image, skip

    const slides = slidesContainer.querySelectorAll(".action-img");
    const dots = wrapper.querySelectorAll(".carousel-dot");
    const prevBtn = wrapper.querySelector(".prev-arrow");
    const nextBtn = wrapper.querySelector(".next-arrow");

    if (slides.length <= 1) return;

    let activeIdx = 0;

    const showSlide = (idx) => {
      if (idx < 0) idx = slides.length - 1;
      if (idx >= slides.length) idx = 0;
      activeIdx = idx;

      // Update slide images visibility
      slides.forEach((slide, i) => {
        if (i === activeIdx) {
          slide.classList.add("active");
        } else {
          slide.classList.remove("active");
        }
      });

      // Update indicators (dots) active state
      dots.forEach((dot, i) => {
        if (i === activeIdx) {
          dot.classList.add("active");
        } else {
          dot.classList.remove("active");
        }
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showSlide(activeIdx - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showSlide(activeIdx + 1);
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        showSlide(i);
      });
    });
  });
}


