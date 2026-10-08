/* ==========================================================================
   JCI Sidi Hassine - Administrative Backend Script
   ========================================================================== */

let currentActionImages = [];

// Renders thumbnails of images in currentActionImages with a delete button for each
function renderActionImagesPreview() {
  const container = document.getElementById("action-images-preview");
  if (!container) return;

  container.innerHTML = "";

  if (currentActionImages.length === 0) {
    container.innerHTML = `<span style="font-size: 0.9rem; color: var(--text-muted); font-style: italic;">Aucune image sélectionnée (min. 1 requis).</span>`;
    return;
  }

  currentActionImages.forEach((img, index) => {
    const box = document.createElement("div");
    box.className = "action-img-preview-box";
    
    const isImage = img.startsWith("data:") || img.startsWith("http");
    const srcVal = isImage ? img : "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300";

    box.innerHTML = `
      <img src="${srcVal}" alt="Preview" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300'">
      <button type="button" class="action-img-preview-delete" onclick="removeActionPreviewImage(${index})" title="Supprimer">&times;</button>
    `;
    container.appendChild(box);
  });
}

// Global helper to delete a specific preview thumbnail
window.removeActionPreviewImage = function(index) {
  currentActionImages.splice(index, 1);
  renderActionImagesPreview();
};

document.addEventListener("DOMContentLoaded", async () => {
  // Wait for online database sync if active
  if (window.jciDataReady) {
    await window.jciDataReady;
  }

  initAuth();
  initDashboardTabs();
  initFormSubmissions();
});

/* ==========================================================================
   Authentication & Session Control
   ========================================================================== */
const DEFAULT_USER = "admin";
const DEFAULT_PASS = "JCI_sh_2026";

function initAuth() {
  const loginWrapper = document.getElementById("login-wrapper");
  const dashboardWrapper = document.getElementById("dashboard-wrapper");
  const loginForm = document.getElementById("login-form");
  const logoutBtn = document.getElementById("logout-btn");
  const loginAlert = document.getElementById("login-alert");

  // Check current session state
  const isLogged = sessionStorage.getItem("jci_admin_logged_in");
  if (isLogged === "true") {
    loginWrapper.style.display = "none";
    dashboardWrapper.style.display = "flex";
    loadDashboardData();
  } else {
    loginWrapper.style.display = "flex";
    dashboardWrapper.style.display = "none";
  }

  // Handle Login form
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const usernameInput = document.getElementById("username").value.trim();
      const passwordInput = document.getElementById("password").value.trim();

      if (usernameInput === DEFAULT_USER && passwordInput === DEFAULT_PASS) {
        sessionStorage.setItem("jci_admin_logged_in", "true");
        loginAlert.style.display = "none";
        loginForm.reset();
        
        // Transition views
        loginWrapper.style.display = "none";
        dashboardWrapper.style.display = "flex";
        loadDashboardData();
      } else {
        loginAlert.textContent = "Identifiants incorrects. Veuillez réessayer.";
        loginAlert.style.display = "block";
      }
    });
  }

  // Handle Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("jci_admin_logged_in");
      dashboardWrapper.style.display = "none";
      loginWrapper.style.display = "flex";
    });
  }
}

/* ==========================================================================
   Dashboard Tabs Navigation
   ========================================================================== */
function initDashboardTabs() {
  const menuLinks = document.querySelectorAll(".admin-menu-link");
  const sections = document.querySelectorAll(".admin-section");

  menuLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      
      // Remove active states
      menuLinks.forEach(l => l.classList.remove("active"));
      sections.forEach(s => s.classList.remove("active"));

      // Add active state to clicked
      link.classList.add("active");
      const targetId = link.getAttribute("data-target");
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add("active");
      }
    });
  });
}

/* ==========================================================================
   Dashboard Data Loading
   ========================================================================== */
function loadDashboardData() {
  renderAdminActions();
  renderAdminFormations();
  renderAdminStats();
  initAdminBureauSection();
  initAdminBureauDirecteurSection();
  renderAdminPartners();
  renderAdminRecompenses();
  renderAdminJumelages();
}

/* ==========================================================================
   A. Actions CRUD Operations
   ========================================================================== */
function renderAdminActions() {
  const tbody = document.getElementById("admin-actions-tbody");
  if (!tbody) return;

  const actions = JciData.getActions() || [];
  tbody.innerHTML = "";

  if (actions.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">Aucune action enregistrée.</td></tr>`;
    return;
  }

  actions.forEach(action => {
    const tr = document.createElement("tr");
    const imgUrl = action.image || "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600";
    
    tr.innerHTML = `
      <td><img src="${imgUrl}" alt="${action.title}" onerror="this.src='https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600'"></td>
      <td style="font-weight: 600; color: var(--navy);">${action.title}</td>
      <td>${action.date}</td>
      <td>${action.partners || "N/A"}</td>
      <td>
        <div class="admin-actions">
          <button class="btn-icon btn-icon-edit" onclick="editAction('${action.id}')" title="Modifier">✏️</button>
          <button class="btn-icon btn-icon-delete" onclick="deleteAction('${action.id}')" title="Supprimer">🗑️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Global modal control helpers
window.openActionModal = function() {
  document.getElementById("form-action").reset();
  document.getElementById("action-edit-id").value = "";
  document.getElementById("modal-action-title").textContent = "Ajouter une Action";
  currentActionImages = [];
  renderActionImagesPreview();
  document.getElementById("modal-action").classList.add("active");
};

window.editAction = function(id) {
  const actions = JciData.getActions();
  const action = actions.find(a => a.id === id);
  if (!action) return;

  document.getElementById("action-edit-id").value = action.id;
  document.getElementById("action-title-input").value = action.title;
  document.getElementById("action-date-input").value = action.date;
  document.getElementById("action-image-input").value = ""; // Clear URL field
  document.getElementById("action-partners-input").value = action.partners || "";
  document.getElementById("action-desc-input").value = action.description;

  // Load existing images
  currentActionImages = action.images ? [...action.images] : (action.image ? [action.image] : []);
  renderActionImagesPreview();

  document.getElementById("modal-action-title").textContent = "Modifier l'action";
  document.getElementById("modal-action").classList.add("active");
};

window.deleteAction = function(id) {
  if (confirm("Êtes-vous sûr de vouloir supprimer cette action ?")) {
    let actions = JciData.getActions() || [];
    actions = actions.filter(a => a.id !== id);
    JciData.saveActions(actions);
    renderAdminActions();
  }
};

/* ==========================================================================
   B. Formations & News CRUD Operations
   ========================================================================== */
function renderAdminFormations() {
  const tbody = document.getElementById("admin-formations-tbody");
  if (!tbody) return;

  const formations = JciData.getFormations() || [];
  tbody.innerHTML = "";

  if (formations.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">Aucune formation enregistrée.</td></tr>`;
    return;
  }

  formations.forEach(form => {
    const tr = document.createElement("tr");
    const imgUrl = form.image || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600";

    tr.innerHTML = `
      <td><img src="${imgUrl}" alt="${form.title}" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600'"></td>
      <td style="font-weight: 600; color: var(--navy);">${form.title}</td>
      <td>${form.date}</td>
      <td>${form.trainer}</td>
      <td>
        <div class="admin-actions">
          <button class="btn-icon btn-icon-edit" onclick="editFormation('${form.id}')" title="Modifier">✏️</button>
          <button class="btn-icon btn-icon-delete" onclick="deleteFormation('${form.id}')" title="Supprimer">🗑️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.openFormationModal = function() {
  document.getElementById("form-formation").reset();
  document.getElementById("formation-edit-id").value = "";
  document.getElementById("modal-formation-title").textContent = "Ajouter une Formation";
  document.getElementById("modal-formation").classList.add("active");
};

window.editFormation = function(id) {
  const formations = JciData.getFormations();
  const form = formations.find(f => f.id === id);
  if (!form) return;

  document.getElementById("formation-edit-id").value = form.id;
  document.getElementById("formation-title-input").value = form.title;
  document.getElementById("formation-date-input").value = form.date;
  // If image is a local upload (Base64), do not show it in the URL input
  document.getElementById("formation-image-input").value = form.image.startsWith("data:") ? "" : form.image;
  document.getElementById("formation-trainer-input").value = form.trainer;
  document.getElementById("formation-link-input").value = form.link;
  document.getElementById("formation-desc-input").value = form.description;

  document.getElementById("modal-formation-title").textContent = "Modifier la formation";
  document.getElementById("modal-formation").classList.add("active");
};

window.deleteFormation = function(id) {
  if (confirm("Êtes-vous sûr de vouloir supprimer cette formation ?")) {
    let formations = JciData.getFormations() || [];
    formations = formations.filter(f => f.id !== id);
    JciData.saveFormations(formations);
    renderAdminFormations();
  }
};



/* ==========================================================================
   C. Bureau Exécutif (Archivage System)
   ========================================================================== */
function initAdminBureauSection() {
  const select = document.getElementById("admin-bureau-year-select");
  if (!select) return;

  const bureau = JciData.getBureau() || {};
  select.innerHTML = "";

  const years = Object.keys(bureau).sort((a, b) => b - a);

  if (years.length === 0) {
    select.innerHTML = `<option value="">N/A</option>`;
    renderAdminBureauMembers("");
    return;
  }

  years.forEach(year => {
    const opt = document.createElement("option");
    opt.value = year;
    opt.textContent = year;
    select.appendChild(opt);
  });

  // Render first year
  renderAdminBureauMembers(years[0]);

  // Listen to select
  select.onchange = (e) => {
    renderAdminBureauMembers(e.target.value);
  };
}

function renderAdminBureauMembers(year) {
  const tbody = document.getElementById("admin-bureau-tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  if (!year) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">Aucune mandature.</td></tr>`;
    return;
  }

  const bureau = JciData.getBureau() || {};
  const members = bureau[year] || [];

  if (members.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">Aucun membre inscrit pour ${year}.</td></tr>`;
    return;
  }

  members.forEach((member, index) => {
    const tr = document.createElement("tr");
    const photoUrl = member.image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300";

    tr.innerHTML = `
      <td><img src="${photoUrl}" alt="${member.name}" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'"></td>
      <td style="font-weight: 600; color: var(--navy);">${member.name}</td>
      <td><span class="admin-user-badge" style="background-color: rgba(43,168,224,0.1); color: var(--blue); border: none;">${member.role}</span></td>
      <td>
        <div class="admin-actions">
          <button class="btn-icon btn-icon-edit" onclick="editBureauMember(${index})" title="Modifier">✏️</button>
          <button class="btn-icon btn-icon-delete" onclick="deleteBureauMember(${index})" title="Supprimer">🗑️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Keep track of editing member type and index
window.editingMemberType = "executif";
window.editingMemberIndex = null;

window.openMemberModal = function() {
  const select = document.getElementById("admin-bureau-year-select");
  if (!select || !select.value) {
    alert("Veuillez d'abord créer ou sélectionner une mandature.");
    return;
  }
  
  window.editingMemberType = "executif";
  window.editingMemberIndex = null;
  document.getElementById("form-member").reset();
  
  document.getElementById("member-modal-title").textContent = "Ajouter un Membre de Bureau";
  document.getElementById("member-modal-submit").textContent = "Ajouter le membre";
  
  document.getElementById("modal-member").classList.add("active");
};

window.editBureauMember = function(index) {
  const select = document.getElementById("admin-bureau-year-select");
  const year = select.value;
  if (!year) return;

  const bureau = JciData.getBureau() || {};
  const member = bureau[year][index];
  if (!member) return;

  window.editingMemberType = "executif";
  window.editingMemberIndex = index;

  document.getElementById("member-name-input").value = member.name;
  document.getElementById("member-role-input").value = member.role;
  document.getElementById("member-image-input").value = member.image || "";
  document.getElementById("member-image-file").value = ""; 

  document.getElementById("member-modal-title").textContent = "Modifier un Membre de Bureau";
  document.getElementById("member-modal-submit").textContent = "Enregistrer les modifications";

  document.getElementById("modal-member").classList.add("active");
};

window.deleteBureauMember = function(index) {
  const select = document.getElementById("admin-bureau-year-select");
  const year = select.value;
  if (!year) return;

  if (confirm("Voulez-vous vraiment retirer ce membre de l'équipe ?")) {
    const bureau = JciData.getBureau() || {};
    if (bureau[year]) {
      bureau[year].splice(index, 1);
      JciData.saveBureau(bureau);
      renderAdminBureauMembers(year);
    }
  }
};

/* ==========================================================================
   C2. Bureau Directeur (Archivage System)
   ========================================================================== */
function initAdminBureauDirecteurSection() {
  const select = document.getElementById("admin-bureau-directeur-year-select");
  if (!select) return;

  const bureau = JciData.getBureauDirecteur() || {};
  select.innerHTML = "";

  const years = Object.keys(bureau).sort((a, b) => b - a);

  if (years.length === 0) {
    select.innerHTML = `<option value="">N/A</option>`;
    renderAdminBureauDirecteurMembers("");
    return;
  }

  years.forEach(year => {
    const opt = document.createElement("option");
    opt.value = year;
    opt.textContent = year;
    select.appendChild(opt);
  });

  // Render first year
  renderAdminBureauDirecteurMembers(years[0]);

  // Listen to select
  select.onchange = (e) => {
    renderAdminBureauDirecteurMembers(e.target.value);
  };
}

function renderAdminBureauDirecteurMembers(year) {
  const tbody = document.getElementById("admin-bureau-directeur-tbody");
  if (!tbody) return;
  tbody.innerHTML = "";

  if (!year) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">Aucune mandature.</td></tr>`;
    return;
  }

  const bureau = JciData.getBureauDirecteur() || {};
  const members = bureau[year] || [];

  if (members.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">Aucun membre inscrit pour ${year}.</td></tr>`;
    return;
  }

  members.forEach((member, index) => {
    const tr = document.createElement("tr");
    const photoUrl = member.image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300";

    tr.innerHTML = `
      <td><img src="${photoUrl}" alt="${member.name}" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'"></td>
      <td style="font-weight: 600; color: var(--navy);">${member.name}</td>
      <td><span class="admin-user-badge" style="background-color: rgba(43,168,224,0.1); color: var(--blue); border: none;">${member.role}</span></td>
      <td>
        <div class="admin-actions">
          <button class="btn-icon btn-icon-edit" onclick="editBureauDirecteurMember(${index})" title="Modifier">✏️</button>
          <button class="btn-icon btn-icon-delete" onclick="deleteBureauDirecteurMember(${index})" title="Supprimer">🗑️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.openMemberDirecteurModal = function() {
  const select = document.getElementById("admin-bureau-directeur-year-select");
  if (!select || !select.value) {
    alert("Veuillez d'abord créer ou sélectionner une mandature.");
    return;
  }
  
  window.editingMemberType = "directeur";
  window.editingMemberIndex = null;
  document.getElementById("form-member").reset();
  
  document.getElementById("member-modal-title").textContent = "Ajouter un Membre de Bureau Directeur";
  document.getElementById("member-modal-submit").textContent = "Ajouter le membre";
  
  document.getElementById("modal-member").classList.add("active");
};

window.editBureauDirecteurMember = function(index) {
  const select = document.getElementById("admin-bureau-directeur-year-select");
  const year = select.value;
  if (!year) return;

  const bureau = JciData.getBureauDirecteur() || {};
  const member = bureau[year][index];
  if (!member) return;

  window.editingMemberType = "directeur";
  window.editingMemberIndex = index;

  document.getElementById("member-name-input").value = member.name;
  document.getElementById("member-role-input").value = member.role;
  document.getElementById("member-image-input").value = member.image || "";
  document.getElementById("member-image-file").value = ""; 

  document.getElementById("member-modal-title").textContent = "Modifier un Membre de Bureau Directeur";
  document.getElementById("member-modal-submit").textContent = "Enregistrer les modifications";

  document.getElementById("modal-member").classList.add("active");
};

window.deleteBureauDirecteurMember = function(index) {
  const select = document.getElementById("admin-bureau-directeur-year-select");
  const year = select.value;
  if (!year) return;

  if (confirm("Voulez-vous vraiment retirer ce membre de l'équipe ?")) {
    const bureau = JciData.getBureauDirecteur() || {};
    if (bureau[year]) {
      bureau[year].splice(index, 1);
      JciData.saveBureauDirecteur(bureau);
      renderAdminBureauDirecteurMembers(year);
    }
  }
};

/* ==========================================================================
   D. Stats Management
   ========================================================================== */
function renderAdminStats() {
  const stats = JciData.getStats();
  if (!stats) return;

  document.getElementById("stat-input-members").value = stats.members;
  document.getElementById("stat-input-public").value = stats.targetPublic;
  document.getElementById("stat-input-actions").value = stats.actions;
  document.getElementById("stat-input-years").value = stats.years;
}

/* ==========================================================================
   E. Partners CRUD Operations
   ========================================================================== */
function renderAdminPartners() {
  const tbody = document.getElementById("admin-partners-tbody");
  if (!tbody) return;

  const partners = JciData.getPartners() || [];
  tbody.innerHTML = "";

  if (partners.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">Aucun partenaire enregistré.</td></tr>`;
    return;
  }

  partners.forEach(partner => {
    const tr = document.createElement("tr");
    
    // Check if logo is an image (Base64 or URL) or emoji text
    const isImage = partner.logo && (partner.logo.startsWith("data:") || partner.logo.startsWith("http"));
    const logoHtml = isImage 
      ? `<img src="${partner.logo}" style="width: 50px; height: 50px; object-fit: contain; border-radius: var(--border-radius-sm);" alt="Logo">`
      : `<span style="font-size: 2rem;">${partner.logo || "🤝"}</span>`;

    tr.innerHTML = `
      <td>${logoHtml}</td>
      <td style="font-weight: 600; color: var(--navy);">${partner.name}</td>
      <td><a href="${partner.link || "#"}" target="_blank" style="color: var(--blue); font-weight: 500;">${partner.link || "Aucun"}</a></td>
      <td>
        <div class="admin-actions">
          <button class="btn-icon btn-icon-delete" onclick="deletePartner('${partner.id}')" title="Supprimer">🗑️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.openPartnerModal = function() {
  document.getElementById("form-partner").reset();
  document.getElementById("modal-partner").classList.add("active");
};

window.deletePartner = function(id) {
  if (confirm("Supprimer ce partenaire ?")) {
    let partners = JciData.getPartners() || [];
    partners = partners.filter(p => p.id !== id);
    JciData.savePartners(partners);
    renderAdminPartners();
  }
};

/* ==========================================================================
   F. Récompenses CRUD Operations
   ========================================================================== */
function toggleRecompenseMetaFields() {
  const categorySelect = document.getElementById("recompense-category-input");
  const metaRow = document.getElementById("recompense-meta-row");
  if (!categorySelect || !metaRow) return;

  if (categorySelect.value === "won") {
    metaRow.style.display = "flex";
  } else {
    metaRow.style.display = "none";
  }
}

function renderAdminRecompenses() {
  const tbody = document.getElementById("admin-recompenses-tbody");
  if (!tbody) return;

  const yearFilter = document.getElementById("admin-recompenses-year-filter");
  const selectedYear = yearFilter ? yearFilter.value : "2026";

  const allRecompenses = JciData.getRecompenses() || [];
  const yearItems = allRecompenses.filter(r => r.year === selectedYear);

  tbody.innerHTML = "";

  if (yearItems.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted);">Aucune récompense ou soumission enregistrée pour ${selectedYear}.</td></tr>`;
    return;
  }

  const categoryLabels = {
    zonal: "📍 Soumission Zonale",
    national: "Soumission Nationale",
    international: "🌐 Soumission Internationale",
    won: "🏆 Récompense Obtenue"
  };

  yearItems.forEach(item => {
    const tr = document.createElement("tr");
    const imgUrl = item.image || "image/sabkha.jpg";
    const isWon = item.category === "won";
    const projectDisplay = isWon ? (item.project || "—") : "—";
    const dateDisplay = isWon ? (formatDateRange(item.date) || "—") : "—";

    tr.innerHTML = `
      <td><img src="${imgUrl}" alt="${item.title}" onerror="this.src='image/sabkha.jpg'" style="width: 50px; height: 50px; object-fit: cover; border-radius: 6px;"></td>
      <td style="font-weight: 600; color: var(--navy);">${item.title}</td>
      <td><span class="badge" style="background: var(--navy); color: #fff;">${item.year}</span></td>
      <td><span class="recompense-category-badge badge-${item.category}" style="position: static; display: inline-block;">${categoryLabels[item.category] || item.category}</span></td>
      <td>${projectDisplay}</td>
      <td>${dateDisplay}</td>
      <td>
        <div class="admin-actions">
          <button class="btn-icon btn-icon-edit" onclick="editRecompense('${item.id}')" title="Modifier">✏️</button>
          <button class="btn-icon btn-icon-delete" onclick="deleteRecompense('${item.id}')" title="Supprimer">🗑️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.openRecompenseModal = function() {
  document.getElementById("modal-recompense-title").textContent = "Ajouter une Récompense / Soumission";
  document.getElementById("recompense-edit-id").value = "";
  document.getElementById("form-recompense").reset();
  
  const filterYear = document.getElementById("admin-recompenses-year-filter");
  if (filterYear) {
    document.getElementById("recompense-year-input").value = filterYear.value;
  }

  toggleRecompenseMetaFields();
  document.getElementById("modal-recompense").classList.add("active");
};

window.editRecompense = function(id) {
  const allRecompenses = JciData.getRecompenses() || [];
  const item = allRecompenses.find(r => r.id === id);
  if (!item) return;

  document.getElementById("modal-recompense-title").textContent = "Modifier la Récompense / Soumission";
  document.getElementById("recompense-edit-id").value = item.id;
  document.getElementById("recompense-title-input").value = item.title;
  document.getElementById("recompense-year-input").value = item.year || "2026";
  document.getElementById("recompense-category-input").value = item.category || "zonal";
  document.getElementById("recompense-project-input").value = item.project || "";
  document.getElementById("recompense-date-input").value = item.date || "";
  document.getElementById("recompense-image-input").value = item.image || "";
  document.getElementById("recompense-image-file").value = "";
  document.getElementById("recompense-desc-input").value = item.description || "";

  toggleRecompenseMetaFields();
  document.getElementById("modal-recompense").classList.add("active");
};

window.deleteRecompense = function(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette récompense / soumission ?")) return;

  let allRecompenses = JciData.getRecompenses() || [];
  allRecompenses = allRecompenses.filter(r => r.id !== id);

  JciData.saveRecompenses(allRecompenses);
  renderAdminRecompenses();
};

/* ==========================================================================
   Image Processing Helpers (File Upload & Compression)
   ========================================================================== */

// Reads a local file, resizes it using Canvas (max 600x450) and compresses it to Base64 JPEG.
// This keeps the size under 30KB and avoids filling up localStorage quota.
function compressAndConvertImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = function(event) {
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 500;
        const MAX_HEIGHT = 375;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = Math.round(width);
        canvas.height = Math.round(height);

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Convert to Base64 JPEG with 0.55 quality for ultra-light storage footprint (<20KB)
        const dataUrl = canvas.toDataURL("image/jpeg", 0.55);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error("Failed to load image"));
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

// Asynchronously gets the image Base64 string from file input, or URL string from URL input.
async function getEntityImage(fileInput, urlInput) {
  if (fileInput && fileInput.files && fileInput.files.length > 0) {
    try {
      const file = fileInput.files[0];
      return await compressAndConvertImage(file);
    } catch (err) {
      console.error("Error compressing image:", err);
      alert("Erreur lors de la lecture de l'image. Veuillez réessayer.");
      throw err;
    }
  }
  
  const urlValue = urlInput ? urlInput.value.trim() : "";
  return urlValue;
}

/* ==========================================================================
   Form Submissions Handlers & CRUD Logic
   ========================================================================== */
function initFormSubmissions() {
  // Action Form
  document.getElementById("form-action").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("action-edit-id").value;
    const title = document.getElementById("action-title-input").value.trim();
    const date = document.getElementById("action-date-input").value;
    const partners = document.getElementById("action-partners-input").value.trim();
    const description = document.getElementById("action-desc-input").value.trim();

    // Auto-collect any pending typed URL in the input field
    const urlInput = document.getElementById("action-image-input");
    if (urlInput && urlInput.value.trim()) {
      currentActionImages.push(urlInput.value.trim());
      urlInput.value = "";
    }

    // Auto-collect any pending selected files in the file input
    const fileInput = document.getElementById("action-image-file");
    if (fileInput && fileInput.files && fileInput.files.length > 0) {
      for (let i = 0; i < fileInput.files.length; i++) {
        try {
          const base64 = await compressAndConvertImage(fileInput.files[i]);
          currentActionImages.push(base64);
        } catch (err) {
          console.error("Error processing file:", err);
        }
      }
      fileInput.value = "";
    }

    if (currentActionImages.length === 0) {
      currentActionImages = ["image/sabkha.jpg"];
    }

    let actions = JciData.getActions() || [];

    const actionPayload = {
      id: id || ("action-" + Date.now()),
      title,
      date,
      images: [...currentActionImages],
      image: currentActionImages[0],
      partners,
      description
    };

    if (id) {
      // Edit existing action
      let found = false;
      actions = actions.map(a => {
        if (a.id === id) {
          found = true;
          return actionPayload;
        }
        return a;
      });
      if (!found) {
        actions.push(actionPayload);
      }
    } else {
      // Add new action
      actions.push(actionPayload);
    }

    JciData.saveActions(actions);
    closeModal("modal-action");
    renderAdminActions();
  });

  // Handle Multiple File Upload for Action Images
  const actionFileImgInput = document.getElementById("action-image-file");
  if (actionFileImgInput) {
    actionFileImgInput.addEventListener("change", async (e) => {
      const files = e.target.files;
      if (!files || files.length === 0) return;

      for (let i = 0; i < files.length; i++) {
        try {
          const base64 = await compressAndConvertImage(files[i]);
          currentActionImages.push(base64);
        } catch (err) {
          console.error("Error reading file:", err);
        }
      }
      actionFileImgInput.value = "";
      renderActionImagesPreview();
    });
  }

  // Handle Adding URL for Action Images
  const actionAddUrlBtn = document.getElementById("action-add-image-url-btn");
  if (actionAddUrlBtn) {
    actionAddUrlBtn.addEventListener("click", () => {
      const urlInput = document.getElementById("action-image-input");
      const urlValue = urlInput ? urlInput.value.trim() : "";
      if (!urlValue) return;

      currentActionImages.push(urlValue);
      urlInput.value = "";
      renderActionImagesPreview();
    });
  }

  // Formation Form
  document.getElementById("form-formation").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("formation-edit-id").value;
    const title = document.getElementById("formation-title-input").value.trim();
    const date = document.getElementById("formation-date-input").value;
    const trainer = document.getElementById("formation-trainer-input").value.trim();
    const link = document.getElementById("formation-link-input").value.trim();
    const description = document.getElementById("formation-desc-input").value.trim();

    const fileInput = document.getElementById("formation-image-file");
    const urlInput = document.getElementById("formation-image-input");

    let image = "";
    try {
      image = await getEntityImage(fileInput, urlInput);
    } catch (err) {
      return;
    }

    if (!image) {
      if (id) {
        const formations = JciData.getFormations() || [];
        const existing = formations.find(f => f.id === id);
        if (existing) image = existing.image;
      }
      
      if (!image) {
        alert("Veuillez sélectionner une image locale ou coller une URL d'image.");
        return;
      }
    }

    let formations = JciData.getFormations() || [];

    if (id) {
      formations = formations.map(f => f.id === id ? { id, title, date, image, trainer, link, description } : f);
    } else {
      const newId = "form-" + Date.now();
      formations.push({ id: newId, title, date, image, trainer, link, description });
    }

    JciData.saveFormations(formations);
    closeModal("modal-formation");
    renderAdminFormations();
  });



  // Stats Form
  document.getElementById("stats-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const members = parseInt(document.getElementById("stat-input-members").value, 10);
    const targetPublic = parseInt(document.getElementById("stat-input-public").value, 10);
    const actions = parseInt(document.getElementById("stat-input-actions").value, 10);
    const years = parseInt(document.getElementById("stat-input-years").value, 10);

    const statsAlert = document.getElementById("stats-alert");
    
    JciData.saveStats({ members, targetPublic, actions, years });
    
    statsAlert.textContent = "Statistiques mises à jour avec succès !";
    statsAlert.className = "alert-message alert-success";
    statsAlert.style.display = "block";

    setTimeout(() => {
      statsAlert.style.display = "none";
    }, 4000);
  });

  // Archive new Year Form for Bureau Exécutif
  document.getElementById("add-year-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const yearInput = document.getElementById("new-mandate-year").value.trim();
    if (!yearInput) return;

    const bureau = JciData.getBureau() || {};
    
    if (bureau[yearInput]) {
      alert(`La mandature de l'année ${yearInput} existe déjà.`);
      return;
    }

    bureau[yearInput] = [];
    JciData.saveBureau(bureau);
    
    // Reset Year selector and view
    initAdminBureauSection();
    document.getElementById("admin-bureau-year-select").value = yearInput;
    renderAdminBureauMembers(yearInput);
    document.getElementById("add-year-form").reset();
  });

  // Archive new Year Form for Bureau Directeur
  document.getElementById("add-year-directeur-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const yearInput = document.getElementById("new-mandate-directeur-year").value.trim();
    if (!yearInput) return;

    const bureau = JciData.getBureauDirecteur() || {};
    
    if (bureau[yearInput]) {
      alert(`La mandature de l'année ${yearInput} existe déjà.`);
      return;
    }

    bureau[yearInput] = [];
    JciData.saveBureauDirecteur(bureau);
    
    // Reset Year selector and view
    initAdminBureauDirecteurSection();
    document.getElementById("admin-bureau-directeur-year-select").value = yearInput;
    renderAdminBureauDirecteurMembers(yearInput);
    document.getElementById("add-year-directeur-form").reset();
  });

  // Member Form (Reused for both Bureau Exécutif and Bureau Directeur)
  document.getElementById("form-member").addEventListener("submit", async (e) => {
    e.preventDefault();
    const type = window.editingMemberType || "executif";
    const selectId = type === "executif" ? "admin-bureau-year-select" : "admin-bureau-directeur-year-select";
    const select = document.getElementById(selectId);
    const year = select.value;
    if (!year) return;

    const name = document.getElementById("member-name-input").value.trim();
    const role = document.getElementById("member-role-input").value.trim();

    const fileInput = document.getElementById("member-image-file");
    const urlInput = document.getElementById("member-image-input");

    const getFn = type === "executif" ? JciData.getBureau : JciData.getBureauDirecteur;
    const saveFn = type === "executif" ? JciData.saveBureau : JciData.saveBureauDirecteur;
    const renderFn = type === "executif" ? renderAdminBureauMembers : renderAdminBureauDirecteurMembers;

    const bureau = getFn() || {};
    const existingMember = (window.editingMemberIndex !== null && window.editingMemberIndex !== undefined) ? bureau[year][window.editingMemberIndex] : null;

    let image = "";
    
    // If editing and no new image is provided, reuse the existing image
    if (existingMember && !fileInput.files[0] && !urlInput.value.trim()) {
      image = existingMember.image;
    } else {
      try {
        image = await getEntityImage(fileInput, urlInput);
      } catch (err) {
        return;
      }
    }

    if (!image) {
      alert("Veuillez sélectionner une image locale ou coller une URL d'image.");
      return;
    }

    if (window.editingMemberIndex !== null && window.editingMemberIndex !== undefined) {
      // Edit existing member
      bureau[year][window.editingMemberIndex] = { name, role, image };
    } else {
      // Add new member
      if (!bureau[year]) {
        bureau[year] = [];
      }
      bureau[year].push({ name, role, image });
    }
    
    saveFn(bureau);
    
    closeModal("modal-member");
    renderFn(year);
  });

  // Partner Form
  document.getElementById("form-partner").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("partner-name-input").value.trim();
    const link = document.getElementById("partner-link-input").value.trim();

    const fileInput = document.getElementById("partner-logo-file");
    const urlInput = document.getElementById("partner-logo-input");

    let logo = "";
    try {
      logo = await getEntityImage(fileInput, urlInput);
    } catch (err) {
      return;
    }

    if (!logo) {
      alert("Veuillez sélectionner un logo image ou saisir un texte/emoji.");
      return;
    }

    const partners = JciData.getPartners() || [];
    const newId = "partner-" + Date.now();

    partners.push({ id: newId, name, logo, link: link || "#" });
    JciData.savePartners(partners);

    closeModal("modal-partner");
    renderAdminPartners();
  });

  // Recompense Form
  const categorySelect = document.getElementById("recompense-category-input");
  if (categorySelect) {
    categorySelect.addEventListener("change", toggleRecompenseMetaFields);
  }

  const formRecompense = document.getElementById("form-recompense");
  if (formRecompense) {
    formRecompense.addEventListener("submit", async (e) => {
      e.preventDefault();
      const editId = document.getElementById("recompense-edit-id").value;
      const title = document.getElementById("recompense-title-input").value.trim();
      const year = document.getElementById("recompense-year-input").value;
      const category = document.getElementById("recompense-category-input").value;
      const project = document.getElementById("recompense-project-input").value.trim();
      const date = document.getElementById("recompense-date-input").value;
      const description = document.getElementById("recompense-desc-input").value.trim();

      const fileInput = document.getElementById("recompense-image-file");
      const urlInput = document.getElementById("recompense-image-input");

      let allRecompenses = JciData.getRecompenses() || [];
      const existingItem = editId ? allRecompenses.find(r => r.id === editId) : null;

      let image = "";
      if (existingItem && !fileInput.files[0] && !urlInput.value.trim()) {
        image = existingItem.image || "image/sabkha.jpg";
      } else {
        try {
          image = await getEntityImage(fileInput, urlInput);
        } catch (err) {
          image = "image/sabkha.jpg";
        }
      }

      if (!image) {
        image = "image/sabkha.jpg";
      }

      if (editId) {
        const index = allRecompenses.findIndex(r => r.id === editId);
        if (index !== -1) {
          allRecompenses[index] = {
            id: editId,
            year,
            category,
            title,
            project,
            date,
            description,
            image
          };
        }
      } else {
        const newId = "rec-" + Date.now();
        allRecompenses.push({
          id: newId,
          year,
          category,
          title,
          project,
          date,
          description,
          image
        });
      }

      JciData.saveRecompenses(allRecompenses);
      closeModal("modal-recompense");
      
      // Update year filter in admin if needed to view newly added item
      const adminFilter = document.getElementById("admin-recompenses-year-filter");
      if (adminFilter) {
        adminFilter.value = year;
      }
      renderAdminRecompenses();
    });
  }
}

/* ==========================================================================
   Modal Dialog Windows Control
   ========================================================================== */
window.closeModal = function(modalId) {
  document.getElementById(modalId).classList.remove("active");
};

/* ==========================================================================
   H. Jumelages Nationaux CRUD Operations
   ========================================================================== */
function renderAdminJumelages() {
  const tbody = document.getElementById("admin-jumelages-tbody");
  if (!tbody) return;

  const jumelages = JciData.getJumelages() || [];
  tbody.innerHTML = "";

  if (jumelages.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">Aucun jumelage enregistré.</td></tr>`;
    return;
  }

  jumelages.forEach(item => {
    const tr = document.createElement("tr");
    const imgSrc = item.image || "image/jumelage_ceremony.png";
    const titleText = item.title || `Cérémonie de jumelage ${item.year ? item.year + ' – ' : ''}${item.name}`;

    tr.innerHTML = `
      <td><img src="${imgSrc}" alt="${item.name}" class="admin-table-thumb" onerror="this.src='image/jumelage_ceremony.png'"></td>
      <td><strong>${item.name}</strong></td>
      <td>${titleText}</td>
      <td><span class="badge" style="background: var(--light-bg); color: var(--navy);">${item.year || '2025'}</span></td>
      <td style="max-width: 250px; font-size: 0.85rem;">${item.description || '-'}</td>
      <td>
        <div style="display: flex; gap: 0.5rem;">
          <button class="btn btn-secondary btn-sm" onclick="editJumelage('${item.id}')">Éditer</button>
          <button class="btn btn-secondary btn-sm" style="color: var(--danger); border-color: var(--danger);" onclick="deleteJumelage('${item.id}')">Supprimer</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.openJumelageModal = function(editId = null) {
  const modal = document.getElementById("modal-jumelage");
  const modalTitle = document.getElementById("modal-jumelage-title");
  const form = document.getElementById("form-jumelage");

  if (!modal || !form) return;

  form.reset();
  document.getElementById("jumelage-edit-id").value = "";

  if (editId) {
    const jumelages = JciData.getJumelages() || [];
    const item = jumelages.find(j => j.id === editId);
    if (item) {
      document.getElementById("jumelage-edit-id").value = item.id;
      document.getElementById("jumelage-name-input").value = item.name || "";
      if (document.getElementById("jumelage-year-input")) {
        document.getElementById("jumelage-year-input").value = item.year || "2025";
      }
      document.getElementById("jumelage-title-input").value = item.title || "";
      document.getElementById("jumelage-image-input").value = (item.image && !item.image.startsWith("data:")) ? item.image : "";
      if (document.getElementById("jumelage-desc-input")) {
        document.getElementById("jumelage-desc-input").value = item.description || "";
      }
      modalTitle.textContent = "Éditer le Jumelage";
    }
  } else {
    modalTitle.textContent = "Ajouter un Jumelage National";
  }

  modal.classList.add("active");
};

window.editJumelage = function(id) {
  openJumelageModal(id);
};

window.deleteJumelage = function(id) {
  if (confirm("Voulez-vous vraiment supprimer ce jumelage ?")) {
    let jumelages = JciData.getJumelages() || [];
    jumelages = jumelages.filter(j => j.id !== id);
    JciData.saveJumelages(jumelages);
    renderAdminJumelages();
  }
};

// Form submit listener for Jumelage
const formJumelage = document.getElementById("form-jumelage");
if (formJumelage) {
  formJumelage.addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = document.getElementById("jumelage-edit-id").value;
    const name = document.getElementById("jumelage-name-input").value.trim();
    const yearEl = document.getElementById("jumelage-year-input");
    const year = yearEl ? yearEl.value.trim() : "2025";
    let title = document.getElementById("jumelage-title-input").value.trim();
    if (!title) {
      title = `Cérémonie de jumelage ${year ? year + ' – ' : ''}${name}`;
    }
    const descEl = document.getElementById("jumelage-desc-input");
    const description = descEl ? descEl.value.trim() : "";

    const fileInput = document.getElementById("jumelage-image-file");
    const urlInput = document.getElementById("jumelage-image-input");

    let allJumelages = JciData.getJumelages() || [];
    const existingItem = editId ? allJumelages.find(j => j.id === editId) : null;

    let image = "";
    if (existingItem && !fileInput.files[0] && !urlInput.value.trim()) {
      image = existingItem.image || "image/jumelage_ceremony.png";
    } else {
      try {
        image = await getEntityImage(fileInput, urlInput);
      } catch (err) {
        image = "image/jumelage_ceremony.png";
      }
    }

    if (!image) {
      image = "image/jumelage_ceremony.png";
    }

    if (editId) {
      const index = allJumelages.findIndex(j => j.id === editId);
      if (index !== -1) {
        allJumelages[index] = {
          id: editId,
          name,
          year,
          title,
          description,
          image
        };
      }
    } else {
      const newId = "jumelage-" + Date.now();
      allJumelages.push({
        id: newId,
        name,
        year,
        title,
        description,
        image
      });
    }

    JciData.saveJumelages(allJumelages);
    closeModal("modal-jumelage");
    renderAdminJumelages();
  });
}

