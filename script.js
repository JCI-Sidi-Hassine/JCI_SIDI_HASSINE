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
  initBureauDirecteurSection();
  initRecompensesSection();
  renderJumelages();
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

  actions.forEach(action => {
    const card = document.createElement("div");
    card.className = "action-card";
    card.setAttribute("data-id", action.id);
    
    // Check images
    const images = action.images && action.images.length > 0 
      ? action.images 
      : (action.image ? [action.image] : ["https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600"]);

    const mainImg = images[0];

    // Card structure without flag badge (clean project image)
    card.innerHTML = `
      <div class="action-img-wrapper" onclick="openActionDetailsModal('${action.id}')">
        <img src="${mainImg}" alt="${action.title}" class="action-img" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600'">
      </div>
      <div class="action-body">
        <h3 class="action-title" onclick="openActionDetailsModal('${action.id}')">${action.title}</h3>
        <a href="javascript:void(0)" class="action-link" onclick="openActionDetailsModal('${action.id}')">
          <span class="action-link-arrow">&rarr;</span>
          <span>Voir Le Projet</span>
        </a>
      </div>
    `;
    grid.appendChild(card);
  });

  // Initialize horizontal slider carousel controls
  initActionsCarousel(actions.length);
  initActionModalListeners();
}

/* Actions Horizontal Track Slider */
function initActionsCarousel(totalItems) {
  const prevBtn = document.getElementById("actions-prev");
  const nextBtn = document.getElementById("actions-next");
  const grid = document.getElementById("actions-grid");
  if (!prevBtn || !nextBtn || !grid) return;

  let currentIdx = 0;
  
  const getCardStep = () => {
    const card = grid.querySelector(".action-card");
    if (!card) return 380;
    const style = window.getComputedStyle(grid);
    const gap = parseFloat(style.gap) || 30;
    return card.offsetWidth + gap;
  };

  const getVisibleCount = () => {
    const container = grid.parentElement;
    if (!container) return 3;
    const width = container.clientWidth;
    if (width < 640) return 1;
    if (width < 1024) return 2;
    return 3;
  };

  const getMaxIndex = () => {
    const visible = getVisibleCount();
    return Math.max(0, totalItems - visible);
  };

  const updateSlider = () => {
    const maxIdx = getMaxIndex();
    if (currentIdx > maxIdx) currentIdx = maxIdx;
    if (currentIdx < 0) currentIdx = 0;

    const step = getCardStep();
    grid.style.transform = `translateX(-${currentIdx * step}px)`;

    // Update arrows styling & state
    if (currentIdx === 0) {
      prevBtn.classList.add("disabled");
    } else {
      prevBtn.classList.remove("disabled");
    }

    if (currentIdx >= maxIdx) {
      nextBtn.classList.add("disabled");
    } else {
      nextBtn.classList.remove("disabled");
    }
  };

  prevBtn.onclick = (e) => {
    e.preventDefault();
    if (currentIdx > 0) {
      currentIdx--;
      updateSlider();
    }
  };

  nextBtn.onclick = (e) => {
    e.preventDefault();
    if (currentIdx < getMaxIndex()) {
      currentIdx++;
      updateSlider();
    }
  };

  // Support touch swipe gestures on mobile
  let startX = 0;
  let dist = 0;

  grid.ontouchstart = (e) => {
    startX = e.touches[0].clientX;
  };

  grid.ontouchend = (e) => {
    dist = e.changedTouches[0].clientX - startX;
    if (dist < -50 && currentIdx < getMaxIndex()) {
      currentIdx++;
      updateSlider();
    } else if (dist > 50 && currentIdx > 0) {
      currentIdx--;
      updateSlider();
    }
  };

  window.addEventListener("resize", () => {
    updateSlider();
  });

  // Initial update
  setTimeout(updateSlider, 100);
}

/* Modal Multi-Image Viewer Helper */
window.currentModalActionImages = [];
window.changeModalMainImageByIndex = function(idx, thumbElement) {
  const mainImg = document.getElementById("modal-main-preview-img");
  if (mainImg && window.currentModalActionImages && window.currentModalActionImages[idx]) {
    mainImg.src = window.currentModalActionImages[idx];
  }
  const thumbs = document.querySelectorAll(".modal-thumb-box");
  thumbs.forEach(t => t.classList.remove("active"));
  if (thumbElement) {
    thumbElement.classList.add("active");
  }
};
window.changeModalMainImage = function(src, thumbElement) {
  const mainImg = document.getElementById("modal-main-preview-img");
  if (mainImg) {
    mainImg.src = src;
  }
  const thumbs = document.querySelectorAll(".modal-thumb-box");
  thumbs.forEach(t => t.classList.remove("active"));
  if (thumbElement) {
    thumbElement.classList.add("active");
  }
};

/* Modal Popup for Action Details */
window.openActionDetailsModal = function(actionId) {
  const actions = JciData.getActions();
  const action = actions ? actions.find(a => a.id === actionId) : null;
  if (!action) return;

  const modal = document.getElementById("action-details-modal");
  const modalTitle = document.getElementById("action-modal-title");
  const modalDate = document.getElementById("action-modal-date");
  const modalMedia = document.getElementById("action-modal-media");
  const modalDesc = document.getElementById("action-modal-description");
  const modalPartnersBox = document.getElementById("action-modal-partners-box");

  if (!modal) return;

  modalTitle.textContent = action.title;

  const formatDate = (dateStr) => {
    if (!dateStr) return "Date non spécifiée";
    const d = new Date(dateStr);
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  };

  if (modalDate) {
    modalDate.textContent = formatDate(action.date);
  }
  if (modalPartnersBox) {
    modalPartnersBox.textContent = action.partners || "JCI Sidi Hassine";
  }
  if (modalDesc) {
    modalDesc.textContent = action.description || "Aucune description détaillée disponible pour le moment.";
  }

  // Handle multi-image gallery in modal
  const images = (action.images && action.images.length > 0)
    ? action.images 
    : (action.image ? [action.image] : ["https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800"]);

  window.currentModalActionImages = images;

  if (modalMedia) {
    if (images.length <= 1) {
      modalMedia.innerHTML = `
        <div class="action-modal-main-img-wrapper" onclick="openImageLightbox(document.getElementById('modal-main-preview-img').src)" title="Cliquer pour agrandir l'image">
          <img id="modal-main-preview-img" src="${images[0]}" alt="${action.title}" class="action-modal-img" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800'">
        </div>
      `;
    } else {
      modalMedia.innerHTML = `
        <div class="action-modal-gallery-container">
          <div class="action-modal-main-img-wrapper" onclick="openImageLightbox(document.getElementById('modal-main-preview-img').src)" title="Cliquer pour agrandir l'image">
            <img id="modal-main-preview-img" src="${images[0]}" alt="${action.title}" class="action-modal-img" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800'">
          </div>
          <div class="action-modal-thumbnails">
            ${images.map((img, idx) => `
              <div class="modal-thumb-box ${idx === 0 ? 'active' : ''}" onclick="changeModalMainImageByIndex(${idx}, this)">
                <img src="${img}" alt="Photo ${idx + 1}" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800'">
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable background scrolling
};

window.closeActionDetailsModal = function() {
  const modal = document.getElementById("action-details-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = ""; // Re-enable scrolling
  }
};

/* Fullscreen Image Lightbox Functions */
window.openImageLightbox = function(src) {
  if (!src) return;
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("image-lightbox-img");
  if (lightbox && lightboxImg) {
    lightboxImg.src = src;
    lightbox.classList.add("active");
  }
};

window.closeImageLightbox = function() {
  const lightbox = document.getElementById("image-lightbox");
  if (lightbox) {
    lightbox.classList.remove("active");
  }
};

function initActionModalListeners() {
  const closeBtn = document.getElementById("action-modal-close");
  const closeBtnFooter = document.getElementById("action-modal-close-btn");
  const modal = document.getElementById("action-details-modal");

  const lightbox = document.getElementById("image-lightbox");
  const lightboxClose = document.getElementById("image-lightbox-close");

  if (closeBtn) closeBtn.onclick = window.closeActionDetailsModal;
  if (closeBtnFooter) closeBtnFooter.onclick = window.closeActionDetailsModal;

  if (modal) {
    modal.onclick = (e) => {
      if (e.target === modal) {
        window.closeActionDetailsModal();
      }
    };
  }

  if (lightboxClose) lightboxClose.onclick = window.closeImageLightbox;
  if (lightbox) {
    lightbox.onclick = (e) => {
      if (e.target === lightbox || e.target.classList.contains("image-lightbox-img")) {
        window.closeImageLightbox();
      }
    };
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && lightbox.classList.contains("active")) {
        window.closeImageLightbox();
      } else if (modal && modal.classList.contains("active")) {
        window.closeActionDetailsModal();
      }
    }
  });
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
                <span>Formateur / Formatrice</span>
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
   Bureau Directeur & Archivage System
   ========================================================================== */
function initBureauDirecteurSection() {
  const select = document.getElementById("bureau-directeur-year-select");
  const grid = document.getElementById("bureau-directeur-grid");
  if (!select || !grid) return;

  const bureauData = JciData.getBureauDirecteur();
  if (!bureauData) return;

  // Clear select options
  select.innerHTML = "";

  // Get available years sorted descending
  const years = Object.keys(bureauData).sort((a, b) => b - a);

  if (years.length === 0) {
    select.innerHTML = `<option value="">N/A</option>`;
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Aucun membre de bureau directeur enregistré.</p>`;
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
      if (r.includes("commissaire aux comptes") || r.includes("commissaire au compte")) return 1;
      return 2;
    };

    // Sort members
    const sortedMembers = [...members].sort((a, b) => getRolePriority(a.role) - getRolePriority(b.role));

    // Grouping
    const topRowMembers = sortedMembers.filter(m => getRolePriority(m.role) === 1);
    const bottomRowMembers = sortedMembers.filter(m => getRolePriority(m.role) === 2);

    let htmlContent = "";

    // 1. Top Row (Commissaires)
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

    // 2. Bottom Row (Commissioners/C.)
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
    // Hide carousel arrows if no partners
    const wrapper = grid.closest(".partners-carousel-wrapper");
    if (wrapper) {
      wrapper.querySelectorAll(".partners-arrow").forEach(btn => btn.style.display = "none");
    }
    return;
  }

  // Create original elements
  partners.forEach(partner => {
    const box = createPartnerLogoBox(partner);
    grid.appendChild(box);
  });

  // For seamless infinite looping, clone the first 3 items and append them
  const visibleCount = 3; // Max items visible at a time
  for (let i = 0; i < Math.min(visibleCount, partners.length); i++) {
    const clone = createPartnerLogoBox(partners[i]);
    clone.classList.add("partner-clone");
    grid.appendChild(clone);
  }

  // Setup Carousel functionality
  initPartnersCarousel(partners.length);
}

function createPartnerLogoBox(partner) {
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
  return box;
}

function initPartnersCarousel(originalItemCount) {
  const prevBtn = document.getElementById("partners-prev");
  const nextBtn = document.getElementById("partners-next");
  const grid = document.getElementById("partners-grid");
  if (!prevBtn || !nextBtn || !grid) return;

  let currentIdx = 0;
  let autoPlayTimer = null;
  const slideInterval = 2000; // Shift every 2 seconds
  
  // Calculate item width including gap (partner-logo-box is 220px, gap is 20px)
  const itemWidth = 220;
  const gap = 20;
  const step = itemWidth + gap;

  // Function to get visible items count based on parent container width
  const getVisibleCount = () => {
    const container = grid.parentElement;
    if (!container) return 3;
    const width = container.clientWidth;
    if (width < 500) return 1;
    if (width < 720) return 2;
    return 3;
  };

  const updateSlider = (smooth = true) => {
    if (smooth) {
      grid.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    } else {
      grid.style.transition = 'none';
    }
    grid.style.transform = `translateX(-${currentIdx * step}px)`;
  };

  // Autoplay control functions
  const startAutoPlay = () => {
    const visibleCount = getVisibleCount();
    if (originalItemCount <= visibleCount) return;
    
    if (autoPlayTimer) return;
    autoPlayTimer = setInterval(() => {
      currentIdx++;
      updateSlider(true);
    }, slideInterval);
  };

  const stopAutoPlay = () => {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  };

  const resetAutoPlay = () => {
    stopAutoPlay();
    startAutoPlay();
  };

  // Seamless loop adjustment on transition end
  grid.addEventListener('transitionend', () => {
    const visibleCount = getVisibleCount();
    if (currentIdx >= originalItemCount) {
      // Snap back to start silently
      currentIdx = 0;
      updateSlider(false);
    }
  });

  // Event Listeners
  prevBtn.onclick = (e) => {
    e.preventDefault();
    const visibleCount = getVisibleCount();
    if (originalItemCount <= visibleCount) return;

    if (currentIdx <= 0) {
      // Snap to the end (cloned area) silently
      currentIdx = originalItemCount;
      updateSlider(false);
      // Flush CSS
      grid.offsetHeight;
    }
    currentIdx--;
    updateSlider(true);
    resetAutoPlay();
  };

  nextBtn.onclick = (e) => {
    e.preventDefault();
    const visibleCount = getVisibleCount();
    if (originalItemCount <= visibleCount) return;

    currentIdx++;
    updateSlider(true);
    resetAutoPlay();
  };

  // Pause on hover, resume on leave
  grid.onmouseenter = stopAutoPlay;
  grid.onmouseleave = startAutoPlay;

  // Initial Visibility Setup
  const setupVisibility = () => {
    const visibleCount = getVisibleCount();
    if (originalItemCount <= visibleCount) {
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
      stopAutoPlay();
      currentIdx = 0;
      updateSlider(false);
    } else {
      prevBtn.style.display = "flex";
      nextBtn.style.display = "flex";
      startAutoPlay();
    }
  };

  // Listen to window resize
  window.addEventListener("resize", () => {
    setupVisibility();
    updateSlider(false);
  });

  // Initial run
  setTimeout(() => {
    setupVisibility();
    updateSlider(false);
  }, 150);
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

/* ==========================================================================
   Récompenses & Valorisations Section
   ========================================================================== */
function initRecompensesSection() {
  const selectEl = document.getElementById("recompenses-year-select");
  if (!selectEl) return;

  const handleYearChange = () => {
    const selectedYear = selectEl.value;
    renderRecompensesForYear(selectedYear);
  };

  selectEl.addEventListener("change", handleYearChange);
  // Initial render for default selected year
  renderRecompensesForYear(selectEl.value || "2026");
}

function renderRecompensesForYear(year) {
  const container = document.getElementById("recompenses-container");
  if (!container) return;

  const allRecompenses = JciData.getRecompenses() || [];
  const yearItems = allRecompenses.filter(item => item.year === year);

  if (yearItems.length === 0) {
    container.innerHTML = `
      <div class="no-recompenses-msg">
        <p>Aucune soumission ou récompense enregistrée pour la mandature ${year}.</p>
      </div>
    `;
    return;
  }

  const categoryDefinitions = [
    { key: "zonal", title: "📍 Soumissions Zonales", badgeClass: "badge-zonal", label: "Soumission Zonale" },
    { key: "national", title: "Soumissions Nationales", badgeClass: "badge-national", label: "Soumission Nationale" },
    { key: "international", title: "🌐 Soumissions Internationales", badgeClass: "badge-international", label: "Soumission Internationale" },
    { key: "won", title: "🏆 Récompenses Obtenues", badgeClass: "badge-won", label: "Récompense Gagnée" }
  ];

  let html = "";

  categoryDefinitions.forEach(cat => {
    const catItems = yearItems.filter(item => item.category === cat.key);
    if (catItems.length === 0) return;

    html += `
      <div class="recompense-category-block">
        <h3 class="recompense-category-title">
          <span>${cat.title}</span>
        </h3>
        <div class="recompenses-grid">
    `;

    catItems.forEach(item => {
      const formattedDate = formatDateRange(item.date);
      const imgSrc = item.image || "image/sabkha.jpg";
      const isWon = cat.key === "won";
      const hasMeta = isWon && (item.project || formattedDate);

      html += `
        <div class="recompense-card">
          <div class="recompense-img-box">
            <img src="${imgSrc}" alt="${item.title}" loading="lazy">
            <span class="recompense-category-badge ${cat.badgeClass}">${cat.label}</span>
          </div>
          <div class="recompense-body">
            <h4 class="recompense-title">${item.title}</h4>
            ${hasMeta ? `
            <div class="recompense-meta">
              ${item.project ? `<span class="recompense-project-tag">📌 ${item.project}</span>` : ''}
              ${formattedDate ? `<span>📅 ${formattedDate}</span>` : ''}
            </div>
            ` : ''}
            <p class="recompense-desc">${(item.description || '').replace(/\n/g, '<br>')}</p>
          </div>
        </div>
      `;
    });

    html += `
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

/* ==========================================================================
   Jumelages Nationaux Renderer
   ========================================================================== */
function renderJumelages() {
  const container = document.getElementById("jumelages-grid");
  if (!container) return;

  const jumelages = JciData.getJumelages();
  container.innerHTML = "";

  if (!jumelages || jumelages.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-light-muted);">Aucun jumelage enregistré pour le moment.</p>`;
    return;
  }

  jumelages.forEach(item => {
    const card = document.createElement("div");
    card.className = "jumelage-card";

    const titleText = item.title || `Cérémonie de jumelage ${item.year ? item.year + ' – ' : ''}${item.name}`;
    const imgSrc = item.image || "image/jumelage_ceremony.png";

    card.innerHTML = `
      <div class="jumelage-img-wrapper">
        <img src="${imgSrc}" alt="${item.name}" class="jumelage-img" onerror="this.src='image/jumelage_ceremony.png'">
      </div>
      <div class="jumelage-content">
        <h3 class="jumelage-title">${titleText}</h3>
      </div>
    `;
    container.appendChild(card);
  });
}



