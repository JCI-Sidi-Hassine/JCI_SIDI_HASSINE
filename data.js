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
    id: "action-1",
    title: "Eco-Hassine : Reboisement & Sensibilisation",
    description: "Une action de sensibilisation écologique de grande envergure avec la plantation de plus de 150 arbres dans les écoles publiques de Sidi Hassine et des ateliers éducatifs interactifs pour les écoliers afin d'encourager les gestes éco-responsables.",
    date: "2026-03-12",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&auto=format&fit=crop&q=60",
    partners: "Municipalité de Sidi Hassine, Ministère de l'Environnement"
  },
  {
    id: "action-2",
    title: "Solidarité Hivernale 2025",
    description: "Face aux vagues de froid, JCI Sidi Hassine s'est mobilisée pour distribuer des couvertures chaudes, des vêtements d'hiver et des paniers alimentaires aux familles les plus vulnérables des zones rurales de notre région.",
    date: "2025-12-20",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&auto=format&fit=crop&q=60",
    partners: "Croissant Rouge Tunisien, Société Tunisienne d'Assurances"
  },
  {
    id: "action-3",
    title: "Academy of Talents",
    description: "Un programme intensif d'employabilité de trois jours pour 50 jeunes diplômés chômeurs de Sidi Hassine, incluant des simulations d'entretiens d'embauche, la rédaction de CV et des ateliers sur la confiance en soi.",
    date: "2025-10-05",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=60",
    partners: "Agence Nationale pour l'Emploi (ANETI)"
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

// Initialize LocalStorage with mock data if not already present
function initLocalStorage() {
  if (!localStorage.getItem("jci_stats")) {
    localStorage.setItem("jci_stats", JSON.stringify(INITIAL_STATS));
  }
  if (!localStorage.getItem("jci_actions")) {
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
}

// Helper to save data online (Firebase Firestore) in background
const saveOnline = async (key, val) => {
  if (!db) return;
  try {
    await db.collection("jci_content").doc(key).set({ value: val });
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
      // Sync fetched online data to localStorage (local cache)
      snapshot.forEach(doc => {
        const key = doc.id;
        const data = doc.data().value;
        if (key === 'stats') localStorage.setItem('jci_stats', JSON.stringify(data));
        if (key === 'actions') localStorage.setItem('jci_actions', JSON.stringify(data));
        if (key === 'formations') localStorage.setItem('jci_formations', JSON.stringify(data));
        if (key === 'news') localStorage.setItem('jci_news', JSON.stringify(data));
        if (key === 'bureau') localStorage.setItem('jci_bureau', JSON.stringify(data));
        if (key === 'bureau_directeur') localStorage.setItem('jci_bureau_directeur', JSON.stringify(data));
        if (key === 'partners') localStorage.setItem('jci_partners', JSON.stringify(data));
      });
    } else {
      // Database is empty, initialize it with mock data
      initLocalStorage();
      
      const initialPayload = {
        stats: JSON.parse(localStorage.getItem('jci_stats')),
        actions: JSON.parse(localStorage.getItem('jci_actions')),
        formations: JSON.parse(localStorage.getItem('jci_formations')),
        news: JSON.parse(localStorage.getItem('jci_news')),
        bureau: JSON.parse(localStorage.getItem('jci_bureau')),
        bureau_directeur: JSON.parse(localStorage.getItem('jci_bureau_directeur')),
        partners: JSON.parse(localStorage.getItem('jci_partners'))
      };

      // Write each document
      for (const [key, value] of Object.entries(initialPayload)) {
        await db.collection("jci_content").doc(key).set({ value });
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
    localStorage.setItem("jci_stats", JSON.stringify(stats));
    saveOnline("stats", stats);
  },

  getActions: () => JSON.parse(localStorage.getItem("jci_actions")),
  saveActions: (actions) => {
    localStorage.setItem("jci_actions", JSON.stringify(actions));
    saveOnline("actions", actions);
  },

  getFormations: () => JSON.parse(localStorage.getItem("jci_formations")),
  saveFormations: (formations) => {
    localStorage.setItem("jci_formations", JSON.stringify(formations));
    saveOnline("formations", formations);
  },

  getNews: () => JSON.parse(localStorage.getItem("jci_news")),
  saveNews: (news) => {
    localStorage.setItem("jci_news", JSON.stringify(news));
    saveOnline("news", news);
  },

  getBureau: () => JSON.parse(localStorage.getItem("jci_bureau")),
  saveBureau: (bureau) => {
    localStorage.setItem("jci_bureau", JSON.stringify(bureau));
    saveOnline("bureau", bureau);
  },

  getBureauDirecteur: () => JSON.parse(localStorage.getItem("jci_bureau_directeur")),
  saveBureauDirecteur: (bureau_directeur) => {
    localStorage.setItem("jci_bureau_directeur", JSON.stringify(bureau_directeur));
    saveOnline("bureau_directeur", bureau_directeur);
  },

  getPartners: () => JSON.parse(localStorage.getItem("jci_partners")),
  savePartners: (partners) => {
    localStorage.setItem("jci_partners", JSON.stringify(partners));
    saveOnline("partners", partners);
  }
};
