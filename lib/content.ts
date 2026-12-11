// All copy lives here, in both languages side by side. Components stay presentational.
// Edit a string here, rebuild, done.

export const LANGS = ["en", "fr"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

export type Clip = { key: string; label: string };
export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tag: string;
  year: string;
  award?: string;
  pitch: string;
  highlights: string[];
  stack: string[];
  team: string;
  layout: "browser" | "duo" | "phones";
  url?: string;
  urlLabel?: string;
  links: Link[];
  demo: string;
  clips: Clip[];
  tint: string;
  accent: string;
  study: { problemTitle: string; problem: string; builtTitle: string; built: string; features: string[] };
};

const CDN = "https://cdn.jsdelivr.net/gh";

export const site = {
  name: "Oussema Hafsi",
  email: "ousemahafsi@gmail.com",
  phone: "+216 28 117 289",
  whatsapp: "21628117289",
  linkedin: "https://www.linkedin.com/in/oussemahafsi",
  github: "https://github.com/hafsioussema",
  url: "https://oussema-hafsi.vercel.app",
  timezone: "Africa/Tunis",
};

export function getContent(lang: Lang) {
  const t = (en: string, fr: string) => (lang === "fr" ? fr : en);

  const projects: Project[] = [
    {
      slug: "xora",
      name: "XORA",
      tag: t("AI × Web3 platform", "Plateforme IA × Web3"),
      year: "2026",
      award: t("1st prize · ESPRIT SIM 2026", "1er prix · SIM ESPRIT 2026"),
      pitch: t(
        "Describe what you want in plain words. XORA writes, audits and deploys the smart contract, builds the website or mints the NFT.",
        "Décrivez ce que vous voulez en langage naturel. XORA écrit, audite et déploie le smart contract, génère le site web ou crée le NFT.",
      ),
      highlights: [
        t("AI smart-contract generator with security audit and reliability score", "Générateur de smart contracts par IA, avec audit de sécurité et score de fiabilité"),
        t("A full website from one prompt, with live preview and GitHub export", "Un site web complet à partir d'un prompt, avec aperçu en direct et export GitHub"),
        t("Live crypto charts, AI price prediction, multi-chain NFT marketplace", "Graphiques crypto en direct, prédiction de prix par IA, marketplace NFT multi-chaînes"),
      ],
      stack: ["Next.js", "NestJS", "Flutter", "TypeScript", "Solidity", "Hardhat", "OpenAI", "LangChain", "MongoDB", "Redis", "Docker"],
      team: t("Team of 4 · ESPRIT project · Feb – May 2026", "Équipe de 4 · projet ESPRIT · févr. – mai 2026"),
      layout: "browser",
      url: "https://prompt-chain-web.vercel.app",
      urlLabel: "prompt-chain-web.vercel.app",
      links: [
        { label: t("Live app", "App en ligne"), href: "https://prompt-chain-web.vercel.app" },
        { label: "Web", href: "https://github.com/hafsioussema/Xora-web" },
        { label: "API", href: "https://github.com/hafsioussema/Xora-api" },
        { label: "Mobile", href: "https://github.com/hafsioussema/Xora-mobile" },
      ],
      demo: `${CDN}/hafsioussema/Xora-web@0089af5d3743b41e43282684f74a86fb94bb60a8/docs/demo/Xora_Demo_Horizontal.mp4`,
      clips: [
        { key: "xora-nft", label: t("AI NFT studio", "Studio NFT IA") },
        { key: "xora-contract", label: t("Smart contracts", "Smart contracts") },
        { key: "xora-website", label: t("Site from a prompt", "Site en un prompt") },
        { key: "xora-market", label: t("Market AI", "Marché & IA") },
        { key: "xora-workflow", label: t("Workflows", "Workflows") },
        { key: "xora-marketplace", label: "Marketplace" },
      ],
      tint: "#120d2b",
      accent: "#9b7bff",
      study: {
        problemTitle: t("The problem", "Le problème"),
        problem: t(
          "Building on a blockchain means writing Solidity, auditing it, choosing a network and deploying. For most teams that is a wall, and the tooling is scattered across a dozen products.",
          "Construire sur une blockchain, c'est écrire du Solidity, l'auditer, choisir un réseau et déployer. Pour la plupart des équipes, c'est un mur, et les outils sont éparpillés dans une dizaine de produits.",
        ),
        builtTitle: t("What we built", "Ce que nous avons construit"),
        built: t(
          "One web and mobile platform where an AI pipeline turns plain-language intent into audited, deployable code, plus everything around it: website generation, market tracking, NFT creation and automated workflows. It won first prize of the Mobile Information Systems track at ESPRIT and placed 4th at the ESPRIT Incubator competition.",
          "Une seule plateforme web et mobile où un pipeline IA transforme une intention en langage naturel en code audité et déployable, avec tout ce qui l'entoure : génération de sites, suivi du marché, création de NFT et workflows automatisés. Premier prix de l'option SIM à ESPRIT et 4e place au concours de l'Incubateur ESPRIT.",
        ),
        features: [
          t("Smart-contract generator: model choice, budget, reliability score and security audit", "Générateur de smart contracts : choix du modèle, budget, score de fiabilité et audit de sécurité"),
          t("Cross-chain migration and deployment to the Hedera testnet", "Migration cross-chain et déploiement sur le testnet Hedera"),
          t("Full website from one prompt, live preview, ZIP or GitHub export", "Site complet en un prompt, aperçu en direct, export ZIP ou GitHub"),
          t("Crypto news, live charts and AI price prediction", "Actualités crypto, graphiques en direct et prédiction de prix par IA"),
          t("AI NFT generation, minting and a multi-chain marketplace", "Génération de NFT par IA, mint et marketplace multi-chaînes"),
          t("AI workflow builder with security, cost and performance analysis", "Constructeur de workflows IA avec analyse sécurité, coût et performance"),
        ],
      },
    },
    {
      slug: "thirdeye",
      name: "ThirdEye",
      tag: t("Field-team management PWA", "PWA de gestion d'équipes terrain"),
      year: "2026",
      pitch: t(
        "Sales promoters in hypermarkets check in at their stand, keep working offline and report their day, while the manager follows the whole team live.",
        "Les animateurs commerciaux en hypermarché pointent à leur stand, continuent hors ligne et font leur rapport, pendant que le manager suit toute l'équipe en direct.",
      ),
      highlights: [
        t("Geofenced check-in with distance alerts, privacy first", "Pointage géolocalisé avec alertes de distance, respect de la vie privée"),
        t("Works offline: actions are queued, then synced automatically", "Fonctionne hors ligne : les actions sont mises en file, puis synchronisées"),
        t("Week planner, absences & swaps, hours approval, PDF and CSV reports", "Planning, absences et échanges, validation des heures, rapports PDF et CSV"),
      ],
      stack: ["Next.js", "React", "TypeScript", "MongoDB", "PWA", "Offline sync", "JWT & roles", "Maps", "PDF / CSV"],
      team: t("Team of 6 · 2026", "Équipe de 6 · 2026"),
      layout: "duo",
      url: "https://thirdeye-pwa.vercel.app",
      urlLabel: "thirdeye-pwa.vercel.app",
      links: [
        { label: t("Live app", "App en ligne"), href: "https://thirdeye-pwa.vercel.app" },
        { label: "GitHub", href: "https://github.com/hafsioussema/thirdeye-pwa" },
      ],
      demo: `${CDN}/hafsioussema/thirdeye-pwa@e5b9c46608f23cdc9fee40fb5d13ee6aca62f4f9/docs/demo/ThirdEye_Demo_Horizontal.mp4`,
      clips: [
        { key: "thirdeye-day", label: t("Start of the day", "Début de journée") },
        { key: "thirdeye-offline", label: t("Works offline", "Hors ligne") },
        { key: "thirdeye-geofence", label: t("Geofenced check-in", "Pointage géolocalisé") },
        { key: "thirdeye-planner", label: t("Week planner", "Planning") },
        { key: "thirdeye-map", label: t("Team map", "Carte d'équipe") },
        { key: "thirdeye-reports", label: t("Reports", "Rapports") },
      ],
      tint: "#0b231d",
      accent: "#3ccf9e",
      study: {
        problemTitle: t("The problem", "Le problème"),
        problem: t(
          "Brands staff promoters on stands across many stores. Managers chase check-ins by phone, absences surface too late, and hours are rebuilt by hand at the end of the month.",
          "Les marques placent des animateurs sur des stands dans de nombreux magasins. Les managers relancent les pointages par téléphone, les absences arrivent trop tard et les heures sont reconstituées à la main en fin de mois.",
        ),
        builtTitle: t("What we built", "Ce que nous avons construit"),
        built: t(
          "An installable web app with two faces: a dashboard for the project manager and a phone-first app for promoters. Check-ins are geofenced, actions survive a lost connection, and every report is ready for payroll.",
          "Une web app installable à deux visages : un tableau de bord pour le chef de projet et une app pensée pour le téléphone des animateurs. Les pointages sont géolocalisés, les actions survivent à une perte de réseau et chaque rapport est prêt pour la paie.",
        ),
        features: [
          t("Manager dashboard: missing check-ins, absences to cover, approvals", "Tableau de bord manager : pointages manquants, absences à couvrir, validations"),
          t("Offline mode with automatic sync when the network is back", "Mode hors ligne avec synchronisation automatique au retour du réseau"),
          t("Geofenced check-in, distance alerts and stand inspections", "Pointage géolocalisé, alertes de distance et inspections de stand"),
          t("Briefs with read receipts and replies", "Briefs avec accusés de lecture et réponses"),
          t("Week planner, day swaps and hours approval", "Planning de la semaine, échanges de jours et validation des heures"),
          t("Mission summaries as PDF, attendance exports as CSV, 6 roles", "Bilans de mission en PDF, exports de présence en CSV, 6 rôles"),
        ],
      },
    },
    {
      slug: "moviq",
      name: "MOVIQ",
      tag: t("Native iOS & Android app", "App native iOS & Android"),
      year: "2025 – 26",
      pitch: t(
        "A movie companion built twice, natively: SwiftUI on iOS and Jetpack Compose on Android, with AI that recognises actors and recommends by mood.",
        "Un compagnon cinéma développé deux fois, en natif : SwiftUI sur iOS et Jetpack Compose sur Android, avec une IA qui reconnaît les acteurs et recommande selon l'humeur.",
      ),
      highlights: [
        t("AI Vision: take a photo and MOVIQ names the actor", "Vision IA : une photo, et MOVIQ reconnaît l'acteur"),
        t("3D World Tour globe, swipe roulette and an emoji guessing game", "Globe 3D World Tour, roulette à swiper et jeu de devinettes en emojis"),
        t("Real-time community feed and chats with movie characters", "Fil communautaire en temps réel et discussions avec des personnages de films"),
      ],
      stack: ["SwiftUI", "Kotlin", "Jetpack Compose", "MVVM", "NestJS", "MongoDB", "Redis", "Socket.IO", "Gemini", "Cloud Vision", "GitHub Actions"],
      team: t("Team of 3 · ESPRIT project · Sep 2025 – Jan 2026", "Équipe de 3 · projet ESPRIT · sept. 2025 – janv. 2026"),
      layout: "phones",
      links: [
        { label: "iOS", href: "https://github.com/hafsioussema/MOVIQ-IOS" },
        { label: "Android", href: "https://github.com/ChkiliSaif741/MOVIQ-Android" },
      ],
      demo: `${CDN}/ChkiliSaif741/MOVIQ-Android@2154d0fe026d68f6073d9de9dbf4689204d54dd3/docs/demo/MOVIQ_Demo_Horizontal.mp4`,
      clips: [
        { key: "moviq-globe", label: t("World Tour globe", "Globe World Tour") },
        { key: "moviq-roulette", label: t("Movie roulette", "Roulette de films") },
        { key: "moviq-vision", label: t("Actor recognition", "Reconnaissance d'acteurs") },
        { key: "moviq-emoji", label: t("Emoji game", "Jeu des emojis") },
        { key: "moviq-universe", label: t("Cinematic universe", "Univers cinéma") },
        { key: "moviq-chat", label: t("AI characters", "Personnages IA") },
      ],
      tint: "#1b0b2e",
      accent: "#c58bff",
      study: {
        problemTitle: t("The idea", "L'idée"),
        problem: t(
          "Movie apps list films. We wanted one that plays with you: recognise a face on a poster, travel the world's cinema on a globe, or let an AI suggest tonight's film from your mood.",
          "Les apps de films listent des films. Nous en voulions une qui joue avec vous : reconnaître un visage sur une affiche, voyager dans le cinéma du monde sur un globe, ou laisser une IA proposer le film du soir selon votre humeur.",
        ),
        builtTitle: t("What we built", "Ce que nous avons construit"),
        built: t(
          "Two fully native apps sharing one NestJS backend, with OAuth 2.0 / JWT security, real-time features over Socket.IO and a CI/CD pipeline on GitHub Actions and Fly.io. AI comes from Google Gemini, Cloud Vision and Face++.",
          "Deux apps entièrement natives partageant un même backend NestJS, avec sécurité OAuth 2.0 / JWT, fonctionnalités temps réel via Socket.IO et un pipeline CI/CD sur GitHub Actions et Fly.io. L'IA s'appuie sur Google Gemini, Cloud Vision et Face++.",
        ),
        features: [
          t("Actor recognition from a photo (Cloud Vision, Face++)", "Reconnaissance d'acteurs à partir d'une photo (Cloud Vision, Face++)"),
          t("Mood-based suggestions and a personalised home", "Suggestions selon l'humeur et accueil personnalisé"),
          t("Interactive 3D globe: top movies country by country", "Globe 3D interactif : les meilleurs films pays par pays"),
          t("Swipe roulette, emoji game, chats with AI characters", "Roulette à swiper, jeu des emojis, discussions avec des personnages IA"),
          t("Community feed, AI memes and cinema news", "Fil communautaire, mèmes IA et actualités cinéma"),
          t("Cinematic-universe graph, playlists, stats and profile", "Graphe des univers cinéma, playlists, statistiques et profil"),
        ],
      },
    },
    {
      slug: "catalyst",
      name: "Catalyst",
      tag: t("Social events app · Flutter", "App d'événements · Flutter"),
      year: "2025",
      pitch: t(
        "Find people who share your interests, plan your weekend in one tap and turn free time into real meetups.",
        "Trouvez des gens qui partagent vos centres d'intérêt, planifiez votre week-end en un geste et transformez le temps libre en vraies rencontres.",
      ),
      highlights: [
        t("Automatic weekend planner built from your dates and preferences", "Planificateur de week-end automatique selon vos dates et vos goûts"),
        t("Create events with photos, price and a place on the map", "Création d'événements avec photos, prix et lieu sur la carte"),
        t("Join requests, real-time group chat and a trust score", "Demandes de participation, chat de groupe en temps réel et score de confiance"),
      ],
      stack: ["Flutter", "Dart", "Provider", "OpenStreetMap", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT", "FCM"],
      team: t("Solo · app and backend · internship at Codingaholic, 2025", "Solo · app et backend · stage chez Codingaholic, 2025"),
      layout: "phones",
      links: [{ label: "GitHub", href: "https://github.com/hafsioussema/PlanninGo" }],
      demo: `${CDN}/hafsioussema/PlanninGo@02787e21378c994e93833e9d6968bc2d585f3add/docs/demo/Catalyst_Demo_Horizontal.mp4`,
      clips: [
        { key: "catalyst-home", label: t("Personalised home", "Accueil personnalisé") },
        { key: "catalyst-planner", label: t("Weekend planner", "Planificateur") },
        { key: "catalyst-create", label: t("Create an event", "Créer un événement") },
        { key: "catalyst-event", label: t("Event & map", "Événement & carte") },
        { key: "catalyst-chat", label: t("Group chat", "Chat de groupe") },
        { key: "catalyst-search", label: t("Search & join", "Rechercher") },
      ],
      tint: "#0a2532",
      accent: "#3fd6c6",
      study: {
        problemTitle: t("The idea", "L'idée"),
        problem: t(
          "Free time gets wasted because organising is a chore: finding the activity, the people and the place takes longer than the outing itself.",
          "Le temps libre se perd parce qu'organiser est une corvée : trouver l'activité, les gens et le lieu prend plus de temps que la sortie elle-même.",
        ),
        builtTitle: t("What I built", "Ce que j'ai construit"),
        built: t(
          "During my 2025 internship at Codingaholic I designed and developed the app (first named PlanninGo) and its Node.js / Express microservices backend: secure JWT auth, Socket.IO chat, OpenStreetMap geolocation, recommendations, FCM push notifications and an automatic weekend planner.",
          "Pendant mon stage 2025 chez Codingaholic, j'ai conçu et développé l'app (d'abord appelée PlanninGo) et son backend Node.js / Express en microservices : authentification JWT, chat Socket.IO, géolocalisation OpenStreetMap, recommandations, notifications push FCM et un planificateur de week-end automatique.",
        ),
        features: [
          t("Onboarding by interests and a personalised home", "Onboarding par centres d'intérêt et accueil personnalisé"),
          t("Search by category, then join with one tap", "Recherche par catégorie, puis participation en un geste"),
          t("Day-by-day weekend program generated from your preferences", "Programme du week-end généré jour par jour selon vos préférences"),
          t("Event creation with photo, price, category, date and map", "Création d'événements avec photo, prix, catégorie, date et carte"),
          t("Organiser approvals and real-time group chat", "Validation par l'organisateur et chat de groupe en temps réel"),
          t("Nearby people with shared interests, invitations, trust score", "Personnes proches aux intérêts communs, invitations, score de confiance"),
        ],
      },
    },
  ];

  return {
    lang,
    meta: {
      title: t(
        "Oussema Hafsi · Mobile & full-stack developer · iOS, Android, Web, AI",
        "Oussema Hafsi · Développeur mobile & full-stack · iOS, Android, Web, IA",
      ),
      description: t(
        "I design and build mobile apps, web platforms and AI features, end to end. Flutter, SwiftUI, Jetpack Compose, Next.js, NestJS. Based in Tunis, working with clients anywhere.",
        "Je conçois et développe des applications mobiles, des plateformes web et des fonctionnalités IA, de A à Z. Flutter, SwiftUI, Jetpack Compose, Next.js, NestJS. Basé à Tunis, je travaille avec des clients partout.",
      ),
    },
    nav: {
      links: [
        { id: "work", label: t("Work", "Réalisations") },
        { id: "services", label: "Services" },
        { id: "process", label: t("Process", "Méthode") },
        { id: "about", label: t("About", "Profil") },
      ],
      cta: t("Start a project", "Démarrer un projet"),
      theme: t("Switch theme", "Changer de thème"),
      lang: t("Version française", "English version"),
      menu: t("Menu", "Menu"),
      close: t("Close", "Fermer"),
    },
    hero: {
      status: t("Available for new projects", "Disponible pour de nouveaux projets"),
      status2: t("PFE internship from Jan 2027", "Stage PFE dès janvier 2027"),
      // [face] and [reel] are replaced by media; *word* is set in the italic serif.
      lines: lang === "fr" ? ["Je conçois [face]", "des apps qu'on", "[reel] *adopte.*"] : ["I build [face]", "apps people", "[reel] actually *use.*"],
      lede: t(
        "Mobile & full-stack developer based in Tunis. I take products from the first sketch to your users' hands: native or Flutter apps, web platforms, the backend behind them and the AI that makes them smarter.",
        "Développeur mobile & full-stack basé à Tunis. J'emmène les produits de la première esquisse jusqu'aux mains de vos utilisateurs : apps natives ou Flutter, plateformes web, le backend derrière, et l'IA qui les rend plus intelligentes.",
      ),
      ctaPrimary: t("Start a project", "Démarrer un projet"),
      ctaSecondary: t("See the work", "Voir les réalisations"),
      proof: [t("1st prize · ESPRIT SIM 2026", "1er prix · SIM ESPRIT 2026"), "AWS Academy · Cloud Foundations", t("iOS · Android · Web", "iOS · Android · Web")],
      note: t("Every screen on this site is real footage from apps I worked on. No mockups.", "Chaque écran de ce site est filmé dans une app sur laquelle j'ai travaillé. Aucune maquette."),
      badges: ["Flutter · SwiftUI · Compose", "Next.js · NestJS", t("OpenAI · Gemini · RAG", "OpenAI · Gemini · RAG")],
      scroll: t("Scroll", "Défiler"),
    },
    marquee: ["Flutter", "SwiftUI", "Jetpack Compose", "Next.js", "NestJS", "Node.js", "OpenAI", "Gemini", "MongoDB", "PostgreSQL", "Socket.IO", "Docker", "Solidity", "Redis", "Firebase"],
    stats: {
      label: t("In numbers", "En chiffres"),
      items: [
        { value: 5, suffix: "", label: t("products shipped, solo and in teams", "produits livrés, en solo et en équipe") },
        { value: 3, suffix: "", label: t("platforms: iOS, Android and the web", "plateformes : iOS, Android et le web") },
        { value: 1, suffix: t("st", "er"), label: t("prize, Mobile Information Systems track, ESPRIT 2026", "prix, option Systèmes d'Information Mobiles, ESPRIT 2026") },
        { value: 42, suffix: "h", label: t("from zero to a working platform, Maratech hackathon", "de zéro à une plateforme qui tourne, hackathon Maratech") },
      ],
    },
    work: {
      label: t("Selected work", "Réalisations"),
      title: t("Four products, filmed for real.", "Quatre produits, filmés pour de vrai."),
      hint: t("Pick a feature to watch it run.", "Choisissez une fonctionnalité pour la voir tourner."),
      scrollHint: t("Keep scrolling", "Continuez à défiler"),
      caseStudy: t("Case study", "Étude de cas"),
      watch: t("Watch the full demo", "Voir la démo complète"),
      code: t("Code", "Code"),
      features: t("Key features", "Fonctionnalités clés"),
      stack: t("Stack", "Technologies"),
      team: t("Team & role", "Équipe & rôle"),
      gallery: t("More from the app", "Plus de l'application"),
      fullDemo: t("Full product demo, with chapters on screen", "Démo produit complète, avec chapitres à l'écran"),
      close: t("Close", "Fermer"),
      also: {
        label: t("Also built", "Aussi réalisé"),
        name: "TILI",
        tag: t("Hackathon · 42 hours", "Hackathon · 42 heures"),
        text: t(
          "An internal management platform built in 42 hours at the Maratech hackathon (Feb 2026): documents, meetings and projects with an AI assistant, accessible and available in four languages. Team of 3.",
          "Une plateforme de gestion interne construite en 42 heures au hackathon Maratech (févr. 2026) : documents, réunions et projets avec un assistant IA, accessible et disponible en quatre langues. Équipe de 3.",
        ),
        stack: ["Next.js", "NestJS", "MongoDB", t("AI assistant", "Assistant IA"), "i18n"],
        links: [
          { label: "Web", href: "https://github.com/hafsioussema/TILI-web" },
          { label: "API", href: "https://github.com/hafsioussema/TILI-api" },
        ],
        more: t("Everything else on GitHub", "Tout le reste sur GitHub"),
      },
      projects,
    },
    services: {
      label: "Services",
      title: t("What I can build for you", "Ce que je peux construire pour vous"),
      intro: t(
        "For startups, businesses and agencies who need a product that works on day one and keeps working after.",
        "Pour les startups, entreprises et agences qui veulent un produit qui marche dès le premier jour, et longtemps après.",
      ),
      seen: t("Seen in", "Vu dans"),
      items: [
        {
          title: t("Mobile apps", "Applications mobiles"),
          text: t(
            "iOS and Android, native with SwiftUI and Jetpack Compose or cross-platform with Flutter. Offline mode, maps, real-time chat and push notifications.",
            "iOS et Android, en natif avec SwiftUI et Jetpack Compose ou en multiplateforme avec Flutter. Mode hors ligne, cartes, chat temps réel et notifications push.",
          ),
          tags: [t("Flutter or native", "Flutter ou natif"), "Offline-first", t("Push & real-time", "Push & temps réel"), t("Release builds", "Builds de production")],
          seen: ["MOVIQ", "Catalyst"],
          preview: "catalyst-home",
          kind: "phone",
        },
        {
          title: t("Web platforms & PWAs", "Plateformes web & PWA"),
          text: t(
            "Dashboards, SaaS products, back-offices and installable web apps with Next.js and React: fast, responsive and simple to run.",
            "Tableaux de bord, SaaS, back-offices et web apps installables avec Next.js et React : rapides, responsive et simples à exploiter.",
          ),
          tags: ["Next.js · React", t("Dashboards", "Tableaux de bord"), "PWA", t("Roles & permissions", "Rôles & permissions")],
          seen: ["ThirdEye", "XORA"],
          preview: "thirdeye-day-web",
          kind: "web",
        },
        {
          title: t("AI features", "Fonctionnalités IA"),
          text: t(
            "Assistants, RAG over your own documents, image recognition, recommendations and automation with OpenAI, Gemini and n8n, built into the product, not bolted on.",
            "Assistants, RAG sur vos propres documents, reconnaissance d'images, recommandations et automatisation avec OpenAI, Gemini et n8n, intégrés au produit plutôt qu'ajoutés après coup.",
          ),
          tags: ["OpenAI · Gemini", "RAG", t("Vision", "Vision"), "n8n"],
          seen: ["XORA", "MOVIQ"],
          preview: "xora-nft",
          kind: "web",
        },
        {
          title: t("Backend, APIs & real-time", "Backend, API & temps réel"),
          text: t(
            "NestJS and Node.js microservices, REST APIs, OAuth 2.0 and JWT, Socket.IO, Docker and CI/CD pipelines that make every release safe.",
            "Microservices NestJS et Node.js, API REST, OAuth 2.0 et JWT, Socket.IO, Docker et pipelines CI/CD qui sécurisent chaque mise en production.",
          ),
          tags: ["NestJS · Node.js", "REST", "Socket.IO", "Docker · CI/CD"],
          seen: ["Catalyst", "MOVIQ"],
          preview: "catalyst-chat",
          kind: "phone",
        },
      ],
    },
    process: {
      label: t("Process", "Méthode"),
      title: t("How we'll work together", "Comment nous allons travailler"),
      steps: [
        {
          when: t("Day 1", "Jour 1"),
          title: t("Call & scope", "Appel & cadrage"),
          text: t(
            "A short call to understand your goal, your users and your constraints. You get a written scope, a timeline and a clear estimate.",
            "Un court appel pour comprendre votre objectif, vos utilisateurs et vos contraintes. Vous recevez un périmètre écrit, un planning et une estimation claire.",
          ),
        },
        {
          when: t("Week 1", "Semaine 1"),
          title: t("Design", "Design"),
          text: t(
            "Wireframes, then a clickable Figma prototype you can try on your phone before a single line of code.",
            "Des wireframes, puis un prototype Figma cliquable à tester sur votre téléphone avant la moindre ligne de code.",
          ),
        },
        {
          when: t("Every week", "Chaque semaine"),
          title: t("Build in sprints", "Développement en sprints"),
          text: t(
            "A demo every week: a live link or a test build on your phone. You see progress, not promises.",
            "Une démo chaque semaine : un lien en ligne ou une version de test sur votre téléphone. Vous voyez des progrès, pas des promesses.",
          ),
        },
        {
          when: t("Launch", "Lancement"),
          title: t("Ship & support", "Mise en ligne & suivi"),
          text: t(
            "Deployment, store submission, documentation and handover. I stay around for fixes and the next version.",
            "Déploiement, publication sur les stores, documentation et passation. Je reste disponible pour les corrections et la version suivante.",
          ),
        },
      ],
      promises: [
        t("Code you own, documented", "Un code qui vous appartient, documenté"),
        t("A demo every week", "Une démo chaque semaine"),
        t("CI/CD from day one", "CI/CD dès le premier jour"),
        t("French · English · Arabic", "Français · anglais · arabe"),
      ],
    },
    about: {
      label: t("About", "Profil"),
      title: t("Hi, I'm Oussema.", "Bonjour, moi c'est Oussema."),
      bio: [
        t(
          "I'm a final-year software engineering student at ESPRIT, in the Mobile Information Systems track, and a developer who likes shipping complete products. Across three internships and several award-winning projects I have built microservice backends, native and Flutter apps, web platforms and AI features.",
          "Je suis élève ingénieur en dernière année de génie logiciel à ESPRIT, option Systèmes d'Information Mobiles, et un développeur qui aime livrer des produits complets. Au fil de trois stages et de plusieurs projets primés, j'ai construit des backends en microservices, des apps natives et Flutter, des plateformes web et des fonctionnalités IA.",
        ),
        t(
          "I care about what users feel: speed, offline behaviour, clear screens and features that actually get used.",
          "Je soigne ce que les utilisateurs ressentent : la vitesse, le comportement hors ligne, des écrans clairs et des fonctionnalités vraiment utilisées.",
        ),
      ],
      nowLabel: t("Right now", "En ce moment"),
      now: t(
        "Open to freelance projects, and looking for a 6-month final-year internship (PFE) from January 2027, in Tunisia, abroad or remote.",
        "Ouvert aux missions freelance, et à la recherche d'un stage de fin d'études (PFE) de 6 mois à partir de janvier 2027, en Tunisie, à l'étranger ou à distance.",
      ),
      place: t("Tunis, Tunisia", "Tunis, Tunisie"),
      expLabel: t("Experience", "Expérience"),
      experience: [
        {
          when: t("Jul – Sep 2026", "Juil. – sept. 2026"),
          role: t("Full-stack & mobile developer intern", "Stagiaire développeur full-stack & mobile"),
          org: "Codingaholic · Ariana",
          text: t(
            "Microservices backend with secured REST APIs, geolocated check-in, messaging, FCM push notifications, logistics and staff modules, reporting dashboards.",
            "Backend en microservices avec API REST sécurisées, pointage géolocalisé, messagerie, notifications push FCM, modules logistique et personnel, tableaux de bord.",
          ),
        },
        {
          when: t("Jun – Aug 2025", "Juin – août 2025"),
          role: t("Mobile developer intern", "Stagiaire développeur mobile"),
          org: "Codingaholic · Ariana",
          text: t(
            "Designed and built PlanninGo (now Catalyst) in Flutter with its Node.js / Express microservices: JWT, Socket.IO chat, OpenStreetMap, weekend planner.",
            "Conception et développement de PlanninGo (aujourd'hui Catalyst) en Flutter avec ses microservices Node.js / Express : JWT, chat Socket.IO, OpenStreetMap, planificateur.",
          ),
        },
        {
          when: t("Jul – Aug 2023", "Juil. – août 2023"),
          role: t("IT support & systems intern", "Stagiaire support IT & systèmes"),
          org: "STEG · Le Kef",
          text: t(
            "System maintenance, hardware and software troubleshooting, internal network and user support.",
            "Maintenance des systèmes, diagnostic matériel et logiciel, réseau interne et support utilisateurs.",
          ),
        },
        {
          when: "2022 – 2027",
          role: t("Engineering degree, software engineering", "Diplôme d'ingénieur, génie logiciel"),
          org: t("ESPRIT · Mobile Information Systems track", "ESPRIT · option Systèmes d'Information Mobiles"),
          text: "",
        },
      ],
      awardsLabel: t("Recognition", "Distinctions"),
      awards: [
        { title: t("1st prize, Mobile Information Systems track", "1er prix, option Systèmes d'Information Mobiles"), meta: "ESPRIT 2026 · XORA" },
        { title: t("4th place, ESPRIT Incubator competition", "4e place, concours de l'Incubateur ESPRIT"), meta: t("All specialties · 2026", "Toutes spécialités · 2026") },
        { title: "AWS Academy Graduate · Cloud Foundations", meta: t("Amazon Web Services · Oct 2026", "Amazon Web Services · oct. 2026") },
        { title: t("Maratech hackathon, 42-hour build", "Hackathon Maratech, 42 heures"), meta: t("TILI · Feb 2026", "TILI · févr. 2026") },
      ],
      toolsLabel: t("Toolbox", "Boîte à outils"),
      tools: [
        { group: "Mobile", items: ["Flutter", "Dart", "Kotlin", "Jetpack Compose", "Swift", "SwiftUI"] },
        { group: "Web", items: ["Next.js", "React", "TypeScript", "PWA"] },
        { group: "Backend", items: ["NestJS", "Node.js", "Express", "REST", "Socket.IO", "OAuth 2.0", "JWT"] },
        { group: t("Data", "Données"), items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase"] },
        { group: t("AI", "IA"), items: ["OpenAI", "Gemini", "RAG", "n8n", "LangChain"] },
        { group: "DevOps", items: ["Docker", "GitHub Actions", "Fly.io", "Vercel", "Figma"] },
      ],
      langsLabel: t("Languages", "Langues"),
      langs: t(
        "Arabic (native) · French (B2) · English (B2) · German & Spanish (basics)",
        "Arabe (maternelle) · français (B2) · anglais (B2) · allemand & espagnol (notions)",
      ),
      cv: t("Download my CV", "Télécharger mon CV"),
    },
    contact: {
      label: "Contact",
      title: lang === "fr" ? ["Une idée ?", "*On la lance.*"] : ["Got an idea?", "*Let's ship it.*"],
      intro: t(
        "Tell me what you are building. A few lines are enough to start.",
        "Parlez-moi de votre projet. Quelques lignes suffisent pour commencer.",
      ),
      needLabel: t("I need", "J'ai besoin"),
      needs: [
        t("A mobile app", "D'une app mobile"),
        t("A web platform", "D'une plateforme web"),
        t("An AI feature", "D'une fonctionnalité IA"),
        t("A backend / API", "D'un backend / API"),
        t("A PFE intern", "D'un stagiaire PFE"),
        t("Something else", "D'autre chose"),
      ],
      whenLabel: t("Timeline", "Délai"),
      whens: [t("As soon as possible", "Au plus vite"), t("1 to 3 months", "1 à 3 mois"), t("Flexible", "Flexible")],
      nameLabel: t("Your name", "Votre nom"),
      msgLabel: t("Your project", "Votre projet"),
      msgPlaceholder: t("What are you building, for whom, and what would success look like?", "Que construisez-vous, pour qui, et à quoi ressemblerait la réussite ?"),
      send: t("Send by email", "Envoyer par e-mail"),
      whatsapp: "WhatsApp",
      subject: t("New project", "Nouveau projet"),
      hello: t("Hello Oussema,", "Bonjour Oussema,"),
      copy: t("Copy email", "Copier l'e-mail"),
      copied: t("Copied", "Copié"),
      direct: t("Or reach me directly", "Ou contactez-moi directement"),
      cvEn: "CV · English",
      cvFr: "CV · Français",
    },
    footer: {
      local: t("Local time in Tunis", "Heure locale à Tunis"),
      built: t("Designed & built by Oussema Hafsi.", "Conçu et développé par Oussema Hafsi."),
      top: t("Back to top", "Retour en haut"),
    },
  };
}

export type Content = ReturnType<typeof getContent>;
