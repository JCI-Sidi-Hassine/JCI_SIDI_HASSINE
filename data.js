// Firebase Database Configuration
// Remplacer ces valeurs par les vôtres pour activer la base de données en ligne
const firebaseConfig = {
  apiKey: "AIzaSyClWMBpUPlPBNCTm8Kfyxma-1UO5VWKfEE",
  authDomain: "jci-sidi-hassine.firebaseapp.com",
  projectId: "jci-sidi-hassine",
  storageBucket: "jci-sidi-hassine.firebasestorage.app",
  messagingSenderId: "152848986776",
  appId: "1:152848986776:web:57db139c532966734696ed"
};

let db = null;
if (typeof firebase !== "undefined" && firebaseConfig.apiKey !== "VOTRE_API_KEY") {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
}

// JCI Sidi Hassine - Initial Mock Data
const INITIAL_STATS = {
  members: 42,
  targetPublic: 2500,
  actions: 64,
  years: 12
};

const INITIAL_ACTIONS = [
  {
    id: "action-earth-run",
    title: "Earth Run - Course Écologique & Citoyenne",
    description: "Une grande course citoyenne et écologique organisée par JCI Sidi Hassine pour rassembler la communauté autour du sport, du bien-être et de la protection de l'environnement avec plantation d'arbres et sensibilisation éco-citoyenne.",
    date: "2026-05-10",
    image: "image/sabkha.jpg",
    images: ["image/sabkha.jpg", "image/AGP.png", "image/3.png"],
    partners: "Municipalité de Sidi Hassine, Ministère de l'Environnement, Fédérations Sportives"
  },
  {
    id: "action-young-entrepreneurs",
    title: "Young Entrepreneurs - Forum d'Entrepreneuriat & Innovation",
    description: "Le grand forum annuel de JCI Sidi Hassine dédié aux jeunes porteurs de projets et futurs entrepreneurs. Ateliers pratiques, pitchs de startups, networking et mentoring d'experts pour stimuler l'économie locale.",
    date: "2026-04-15",
    image: "image/2.jpg",
    images: ["image/2.jpg", "image/3.png", "image/AGP.png"],
    partners: "UTICA, ANETI, JCI Tunisie"
  },
  {
    id: "action-octobre-rose",
    title: "Octobre Rose - Campagne de Sensibilisation & Dépistage",
    description: "Une journée médicale et sociale de grande envergure consacrée à la sensibilisation et au dépistage précoce du cancer du sein pour les femmes de la région de Sidi Hassine.",
    date: "2025-10-24",
    image: "image/3.png",
    images: ["image/3.png", "image/AGP.png", "image/2.jpg"],
    partners: "Ministère de la Santé, Association Tunisienne d'Assistance aux Malades du Cancer"
  },
  {
    id: "action-eco-hassine",
    title: "Projet Eco-Hassine : Reboisement & Sensibilisation Écologique",
    description: "Une action de sensibilisation écologique de grande envergure avec la plantation de plus de 150 arbres dans les écoles publiques de Sidi Hassine et des ateliers éducatifs interactifs pour les écoliers afin d'encourager les gestes éco-responsables.",
    date: "2026-03-12",
    image: "image/sabkha.jpg",
    images: ["image/sabkha.jpg", "image/AGP.png", "image/3.png"],
    partners: "Municipalité de Sidi Hassine, Ministère de l'Environnement"
  },
  {
    id: "action-solidarite",
    title: "Caravane de Solidarité Hivernale",
    description: "Face aux vagues de froid, JCI Sidi Hassine s'est mobilisée pour distribuer des couvertures chaudes, des vêtements d'hiver et des paniers alimentaires aux familles les plus vulnérables des zones rurales de notre région.",
    date: "2025-12-20",
    image: "image/AGP.png",
    images: ["image/AGP.png", "image/2.jpg", "image/sabkha.jpg"],
    partners: "Croissant Rouge Tunisien, Société Tunisienne d'Assurances"
  }
];

const INITIAL_FORMATIONS = [
  {
    id: "form-1",
    title: "Art de la Prise de Parole & Charisme",
    description: "Apprenez à vaincre le trac de parler devant une audience, à structurer votre discours et à captiver votre public grâce au langage corporel et aux techniques vocales avancées.",
    date: "2026-08-20",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=60",
    trainer: "Marwen Chikh (Formateur JCI certifié)",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSfDFA-sample-link"
  },
  {
    id: "form-2",
    title: "Gestion de Projet selon la méthodologie JCI",
    description: "De l'analyse des besoins à la mesure d'impact, apprenez à concevoir, financer, budgétiser et gérer un projet communautaire à fort impact social et économique.",
    date: "2026-09-10",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60",
    trainer: "Yassine Mansour (Sénateur JCI)",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSfDFA-sample-link2"
  }
];

const INITIAL_NEWS = [
  {
    id: "news-1",
    title: "Lancement officiel de la Mandature 2026",
    date: "2026-01-05",
    description: "Le bureau exécutif 2026 de la JCI Sidi Hassine a pris ses fonctions officielles lors d'une cérémonie solennelle. Sous la présidence de M. Ahmed Ben Amor, l'équipe s'engage à 'Impacter ensemble pour un avenir durable'.",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&auto=format&fit=crop&q=60"
  },
  {
    id: "news-2",
    title: "Succès historique de la campagne Eco-Hassine",
    date: "2026-03-14",
    description: "Grâce à la mobilisation de nos membres et au soutien de nos partenaires, l'action Eco-Hassine s'est achevée avec succès. Plus de 300 enfants ont été formés au tri sélectif et 150 arbustes fleurissent désormais dans nos écoles.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=60"
  }
];

const INITIAL_BUREAU = {
  "2026": [
    { name: "Ahmed Ben Amor", role: "Président", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80" },
    { name: "Chaima Touati", role: "Secrétaire Générale", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80" },
    { name: "Amine Rezgui", role: "Trésorier", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80" },
    { name: "Meriem Oueslati", role: "Vice-Présidente Formation", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&auto=format&fit=crop&q=80" },
    { name: "Youssef Gharbi", role: "Vice-Président Développement", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80" }
  ],
  "2025": [
    { name: "Faten Khelifi", role: "Présidente", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80" },
    { name: "Farouk Hammami", role: "Secrétaire Général", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80" },
    { name: "Rania Majri", role: "Trésorière", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80" }
  ],
  "2024": [
    { name: "Saber Aloui", role: "Président", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80" },
    { name: "Khaled Dridi", role: "Secrétaire Général", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80" }
  ]
};

const INITIAL_BUREAU_DIRECTEUR = {
  "2026": [
    { name: "Fakhreddin Ouhichi", role: "Commissaire aux comptes", image: "image/fakhreddin_ouhichi_2026.png" },
    { name: "Yassine Kouki", role: "Commissaire aux comptes", image: "image/yassine_kouki_2026.png" },
    { name: "Shaima Arfaoui", role: "C. Sponsoring et Partenariat", image: "image/shaima_arfaoui_2026.png" },
    { name: "Eya Bakari", role: "C. Récompenses", image: "image/eya_bakari_2026.png" },
    { name: "Chaker Boussif", role: "C. SPI", image: "image/chaker_boussif_2026.png" },
    { name: "Semi Zoghlami", role: "C. Media", image: "image/semi_zoghlami_2026.png" },
    { name: "Siwar Ammar", role: "C. Logistique", image: "image/siwar_ammar_2026.png" },
    { name: "Khawla Grira", role: "C. RISE", image: "image/khawla_grira_2026.png" }
  ],
  "2025": [
    { name: "Chawki Mtiri", role: "Commissaire au compte", image: "image/chawki_mtiri_2025.png" },
    { name: "Mohamed Fathali", role: "Commissaire au compte", image: "image/mohamed_fathali_2025.png" },
    { name: "Yasmine Selmi", role: "C. JCI Rise", image: "image/yasmine_selmi_2025.png" },
    { name: "Eya Azouzi", role: "C. SPI", image: "image/eya_azouzi_2025.png" },
    { name: "Elaa Azouzi", role: "C. Récompenses", image: "image/elaa_azouzi_2025.png" },
    { name: "Shaima Arfaoui", role: "C. Entrepreneuriat", image: "image/shaima_arfaoui_2025.png" },
    { name: "Malek Ben Amar", role: "C. Sponsoring et Partenariat", image: "image/malek_ben_amar_2025.png" }
  ]
};

const INITIAL_PARTNERS = [
  { id: "partner-1", name: "Municipalité de Sidi Hassine", logo: "🏛️", link: "#" },
  { id: "partner-2", name: "Tunisie Telecom", logo: "📞", link: "#" },
  { id: "partner-3", name: "Délice Holding", logo: "🥛", link: "#" },
  { id: "partner-4", name: "BIAT", logo: "🏦", link: "#" }
];

const INITIAL_RECOMPENSES = [
  {
    id: "rec-2026-1",
    year: "2026",
    category: "won",
    title: "Trophée de la Meilleure Action Écologique Citoyenne",
    project: "Earth Run",
    date: "2026-05-15",
    description: "Récompense attribuée pour la mobilisation citoyenne et la plantation d'arbres à Sidi Hassine.",
    image: "image/sabkha.jpg"
  },
  {
    id: "rec-2026-2",
    year: "2026",
    category: "national",
    title: "Dossier de Soumission Nationale — Young Entrepreneurs",
    project: "Young Entrepreneurs Forum",
    date: "2026-04-20",
    description: "Soumission au Concours National des Meilleurs Projets Économiques JCI Tunisie.",
    image: "image/2.jpg"
  },
  {
    id: "rec-2026-3",
    year: "2026",
    category: "zonal",
    title: "Soumission Zonale — Projet Eco-Hassine",
    project: "Eco-Hassine",
    date: "2026-03-25",
    description: "Dossier présenté à la Zone A pour l'Impact Communautaire et Écologique.",
    image: "image/sabkha.jpg"
  },
  {
    id: "rec-2026-4",
    year: "2026",
    category: "international",
    title: "Soumission AMEC — Caravane de Solidarité",
    project: "Caravane de Solidarité Hivernale",
    date: "2026-02-10",
    description: "Soumission internationale pour la conférence Afrique et Moyen-Orient (AMEC).",
    image: "image/AGP.png"
  },
  {
    id: "rec-2025-1",
    year: "2025",
    category: "won",
    title: "Prix de la Meilleure Action de Santé Publique",
    project: "Octobre Rose",
    date: "2025-11-05",
    description: "Prix décerné lors de la Convention Nationale JCI Tunisie pour l'impact social d'Octobre Rose.",
    image: "image/3.png"
  },
  {
    id: "rec-2025-2",
    year: "2025",
    category: "national",
    title: "Soumission Nationale — Octobre Rose 2025",
    project: "Octobre Rose",
    date: "2025-10-28",
    description: "Dossier national déposé auprès de la Commission Nationale de Récompenses.",
    image: "image/3.png"
  },
  {
    id: "rec-2025-3",
    year: "2025",
    category: "zonal",
    title: "Soumission Zonale — Caravane de Solidarité 2025",
    project: "Solidarité Hivernale",
    date: "2025-12-22",
    description: "Soumission pour la Zone A dans la catégorie Humanitaire & Solidarité.",
    image: "image/AGP.png"
  },
  {
    id: "rec-2024-1",
    year: "2024",
    category: "won",
    title: "Prix de la Meilleure OLM de la Zone",
    project: "JCI Sidi Hassine",
    date: "2024-12-15",
    description: "Trophée honorifique pour le dynamisme et les projets de l'année 2024.",
    image: "image/AGP.png"
  }
];

const INITIAL_JUMELAGES = [
  {
    id: "jumelage-oued-ellil",
    name: "JCI Oued Ellil",
    title: "Cérémonie de jumelage 2025 – JCI Oued Ellil",
    year: "2025",
    description: "Convention de jumelage national visant à renforcer la coopération entre les deux OLM et créer un impact durable.",
    image: "image/jumelage_ceremony.png"
  },
  {
    id: "jumelage-rades",
    name: "JCI Radès",
    title: "Cérémonie de jumelage 2025 – JCI Radès",
    year: "2025",
    description: "Partenariat stratégique et jumelage national favorisant l'échange de compétences et les projets inter-OLM.",
    image: "image/jumelage_ceremony.png"
  },
  {
    id: "jumelage-nouvelle-medina",
    name: "JCI Nouvelle Médina",
    title: "Cérémonie de jumelage 2025 – JCI Nouvelle Médina",
    year: "2025",
    description: "Alliance fraternelle pour le développement du leadership citoyen et la synergie d'actions locales.",
    image: "image/jumelage_ceremony.png"
  },
  {
    id: "jumelage-manouba",
    name: "JCI Manouba",
    title: "Cérémonie de jumelage 2025 – JCI Manouba",
    year: "2025",
    description: "Convention de partenariat et de jumelage visant à promouvoir l'action communautaire et la formation partagée.",
    image: "image/jumelage_ceremony.png"
  },
  {
    id: "jumelage-bardo",
    name: "JCI Bardo",
    title: "Cérémonie de jumelage 2025 – JCI Bardo",
    year: "2025",
    description: "Jumelage national scellant une collaboration durable pour la création d'initiatives à fort impact social.",
    image: "image/jumelage_ceremony.png"
  }
];


// Global Date Formatter supporting multi-day dates (date ranges)
function formatDateRange(startDateStr, endDateStr) {
  if (!startDateStr) return "";
  
  const dStart = new Date(startDateStr);
  const optionsDay = { day: "numeric" };
  const optionsFull = { day: "numeric", month: "long", year: "numeric" };

  if (!endDateStr || endDateStr === startDateStr) {
    return dStart.toLocaleDateString("fr-FR", optionsFull);
  }

  const dEnd = new Date(endDateStr);

  // If same year and same month
  if (dStart.getFullYear() === dEnd.getFullYear() && dStart.getMonth() === dEnd.getMonth()) {
    const startDay = dStart.toLocaleDateString("fr-FR", optionsDay);
    const endFull = dEnd.toLocaleDateString("fr-FR", optionsFull);
    return `Du ${startDay} au ${endFull}`;
  }

  // If same year but different months
  if (dStart.getFullYear() === dEnd.getFullYear()) {
    const startDayMonth = dStart.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
    const endFull = dEnd.toLocaleDateString("fr-FR", optionsFull);
    return `Du ${startDayMonth} au ${endFull}`;
  }

  // Different years
  const startFull = dStart.toLocaleDateString("fr-FR", optionsFull);
  const endFull = dEnd.toLocaleDateString("fr-FR", optionsFull);
  return `Du ${startFull} au ${endFull}`;
}

const CURRENT_DATA_VERSION = "v9.0_actions_commit1_restored";

// Initialize LocalStorage with mock data if not already present
function initLocalStorage() {
  const savedVersion = localStorage.getItem("jci_data_version");
  if (savedVersion !== CURRENT_DATA_VERSION) {
    localStorage.setItem("jci_actions", JSON.stringify(INITIAL_ACTIONS));
    localStorage.setItem("jci_recompenses", JSON.stringify(INITIAL_RECOMPENSES));
    localStorage.setItem("jci_data_version", CURRENT_DATA_VERSION);
  } else if (!localStorage.getItem("jci_actions")) {
    localStorage.setItem("jci_actions", JSON.stringify(INITIAL_ACTIONS));
  }
  if (!localStorage.getItem("jci_formations")) {
    localStorage.setItem("jci_formations", JSON.stringify(INITIAL_FORMATIONS));
  }
  if (!localStorage.getItem("jci_news")) {
    localStorage.setItem("jci_news", JSON.stringify(INITIAL_NEWS));
  }
  if (!localStorage.getItem("jci_bureau")) {
    localStorage.setItem("jci_bureau", JSON.stringify(INITIAL_BUREAU));
  }
  if (!localStorage.getItem("jci_bureau_directeur")) {
    localStorage.setItem("jci_bureau_directeur", JSON.stringify(INITIAL_BUREAU_DIRECTEUR));
  }
  if (!localStorage.getItem("jci_partners")) {
    localStorage.setItem("jci_partners", JSON.stringify(INITIAL_PARTNERS));
  }
  if (!localStorage.getItem("jci_recompenses")) {
    localStorage.setItem("jci_recompenses", JSON.stringify(INITIAL_RECOMPENSES));
  }
  if (!localStorage.getItem("jci_jumelages")) {
    localStorage.setItem("jci_jumelages", JSON.stringify(INITIAL_JUMELAGES));
  }
}

// Helper to save data online (Firebase Firestore) in background
const saveOnline = async (key, val, updatedAt = Date.now()) => {
  if (!db) return;
  try {
    await db.collection("jci_content").doc(key).set({ value: val, updatedAt });
  } catch (err) {
    console.error(`Error saving ${key} to Firebase:`, err);
  }
};

// Async Database Synchronization Function
async function syncDatabase() {
  if (!db) {
    initLocalStorage();
    return;
  }

  try {
    const snapshot = await db.collection("jci_content").get();

    if (!snapshot.empty) {
      // Sync fetched online data to localStorage (local cache) safely
      snapshot.forEach(doc => {
        const key = doc.id;
        const docData = doc.data();
        const data = docData ? docData.value : null;
        if (!data) return;

        const onlineUpdatedAt = (docData && docData.updatedAt) ? docData.updatedAt : 0;
        const localUpdatedAt = parseInt(localStorage.getItem(`jci_${key}_updated_at`) || "0", 10);

        // Only overwrite local cache if local data doesn't exist OR online data is newer/equal
        if (!localStorage.getItem(`jci_${key}`) || onlineUpdatedAt >= localUpdatedAt) {
          localStorage.setItem(`jci_${key}`, JSON.stringify(data));
          if (onlineUpdatedAt > 0) {
            localStorage.setItem(`jci_${key}_updated_at`, onlineUpdatedAt.toString());
          }
        } else if (localUpdatedAt > onlineUpdatedAt) {
          // Local data is newer! Preserve local data and sync up to Firebase
          const localData = JSON.parse(localStorage.getItem(`jci_${key}`));
          if (localData) {
            saveOnline(key, localData, localUpdatedAt);
          }
        }
      });
    } else {
      // Database is empty, initialize it with mock data
      initLocalStorage();
      
      const now = Date.now();
      const initialPayload = {
        stats: JSON.parse(localStorage.getItem('jci_stats')),
        actions: JSON.parse(localStorage.getItem('jci_actions')),
        formations: JSON.parse(localStorage.getItem('jci_formations')),
        news: JSON.parse(localStorage.getItem('jci_news')),
        bureau: JSON.parse(localStorage.getItem('jci_bureau')),
        bureau_directeur: JSON.parse(localStorage.getItem('jci_bureau_directeur')),
        partners: JSON.parse(localStorage.getItem('jci_partners')),
        recompenses: JSON.parse(localStorage.getItem('jci_recompenses')),
        jumelages: JSON.parse(localStorage.getItem('jci_jumelages'))
      };

      // Write each document
      for (const [key, value] of Object.entries(initialPayload)) {
        await db.collection("jci_content").doc(key).set({ value, updatedAt: now });
      }
    }
  } catch (err) {
    console.error("Failed to sync with Firebase. Using offline localStorage cache.", err);
    initLocalStorage();
  }
}

// Start database sync and expose the promise globally
window.jciDataReady = syncDatabase();

// Export helper functions to retrieve and save data (updates both localStorage and Firebase)
const JciData = {
  getStats: () => JSON.parse(localStorage.getItem("jci_stats")),
  saveStats: (stats) => {
    const now = Date.now();
    localStorage.setItem("jci_stats", JSON.stringify(stats));
    localStorage.setItem("jci_stats_updated_at", now.toString());
    saveOnline("stats", stats, now);
  },

  getActions: () => {
    try {
      const data = localStorage.getItem("jci_actions");
      return data ? JSON.parse(data) : INITIAL_ACTIONS;
    } catch (err) {
      return INITIAL_ACTIONS;
    }
  },
  saveActions: (actions) => {
    const now = Date.now();
    try {
      localStorage.setItem("jci_actions", JSON.stringify(actions));
      localStorage.setItem("jci_actions_updated_at", now.toString());
    } catch (err) {
      console.warn("localStorage quota exceeded, saving online:", err);
    }
    saveOnline("actions", actions, now);
  },

  getFormations: () => JSON.parse(localStorage.getItem("jci_formations")),
  saveFormations: (formations) => {
    const now = Date.now();
    localStorage.setItem("jci_formations", JSON.stringify(formations));
    localStorage.setItem("jci_formations_updated_at", now.toString());
    saveOnline("formations", formations, now);
  },

  getNews: () => JSON.parse(localStorage.getItem("jci_news")),
  saveNews: (news) => {
    const now = Date.now();
    localStorage.setItem("jci_news", JSON.stringify(news));
    localStorage.setItem("jci_news_updated_at", now.toString());
    saveOnline("news", news, now);
  },

  getBureau: () => JSON.parse(localStorage.getItem("jci_bureau")),
  saveBureau: (bureau) => {
    const now = Date.now();
    localStorage.setItem("jci_bureau", JSON.stringify(bureau));
    localStorage.setItem("jci_bureau_updated_at", now.toString());
    saveOnline("bureau", bureau, now);
  },

  getBureauDirecteur: () => JSON.parse(localStorage.getItem("jci_bureau_directeur")),
  saveBureauDirecteur: (bureau_directeur) => {
    const now = Date.now();
    localStorage.setItem("jci_bureau_directeur", JSON.stringify(bureau_directeur));
    localStorage.setItem("jci_bureau_directeur_updated_at", now.toString());
    saveOnline("bureau_directeur", bureau_directeur, now);
  },

  getPartners: () => JSON.parse(localStorage.getItem("jci_partners")),
  savePartners: (partners) => {
    const now = Date.now();
    localStorage.setItem("jci_partners", JSON.stringify(partners));
    localStorage.setItem("jci_partners_updated_at", now.toString());
    saveOnline("partners", partners, now);
  },

  getRecompenses: () => {
    try {
      const data = localStorage.getItem("jci_recompenses");
      return data ? JSON.parse(data) : INITIAL_RECOMPENSES;
    } catch (err) {
      return INITIAL_RECOMPENSES;
    }
  },
  saveRecompenses: (recompenses) => {
    const now = Date.now();
    try {
      localStorage.setItem("jci_recompenses", JSON.stringify(recompenses));
      localStorage.setItem("jci_recompenses_updated_at", now.toString());
    } catch (err) {
      console.warn("localStorage quota exceeded, saving online:", err);
    }
    saveOnline("recompenses", recompenses, now);
  },

  getJumelages: () => {
    try {
      const data = localStorage.getItem("jci_jumelages");
      return data ? JSON.parse(data) : INITIAL_JUMELAGES;
    } catch (err) {
      return INITIAL_JUMELAGES;
    }
  },
  saveJumelages: (jumelages) => {
    const now = Date.now();
    try {
      localStorage.setItem("jci_jumelages", JSON.stringify(jumelages));
      localStorage.setItem("jci_jumelages_updated_at", now.toString());
    } catch (err) {
      console.warn("localStorage quota exceeded, saving online:", err);
    }
    saveOnline("jumelages", jumelages, now);
  }
};
