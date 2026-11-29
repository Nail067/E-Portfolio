/* =====================================================================
   main.js — Logique partagée du portfolio (en-tête, pied de page,
   thème clair/sombre, bilingue FR/EN, navigation).
   Ce fichier est chargé par TOUTES les pages : modifiez la navigation,
   les textes ou le thème ICI, une seule fois.
   ===================================================================== */

/* --- 1) Stockage protégé (mémorise thème + langue d'une page à l'autre) --- */
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};

/* --- 2) Dictionnaire des traductions — MODIFIEZ LES TEXTES ICI --- */
const i18n = {
  fr: {
    brand_sub: "BUT Réseaux & Télécoms",
    nav_home:"Accueil", nav_about:"À propos", nav_skills:"Compétences", nav_projects:"Projets", nav_path:"Parcours", nav_contact:"Contact",
    hero_eyebrow:"Portfolio · 2025–2028",
    hero_hi:"Bonjour, je suis", hero_role1:"Étudiant en", hero_role2:"BUT Réseaux & Télécommunications",
    hero_lead:"Passionné de réseaux, de systèmes Linux et de cybersécurité, je cherche à mettre la main à la pâte sur des infrastructures réelles — avec rigueur, autonomie et le sens des responsabilités.",
    hero_status:"En recherche d'alternance · dès l'été / septembre 2026",
    hero_cta1:"Voir mes projets", hero_cta2:"Me contacter",
    avatar_tag:"// Strasbourg · 67 — mobilité nationale",
    qf1:"Années de BUT R&T à l'IUT Colmar", qf2:"Anglais (certification CLES)", qf3:"Rythme alternance · ~1 mois école / 1 mois entreprise", qf4:"Certification Pre-Security (TryHackMe)",
    about_eyebrow:"À propos", about_title:"Un profil technique, rigoureux et curieux",
    about_p1:"Je suis étudiant en BUT Réseaux & Télécommunications à l'Université de Haute-Alsace (IUT Colmar). Je recherche une alternance orientée administration systèmes & réseaux, avec une spécialisation cybersécurité ou infrastructures cloud, à partir de la 2ᵉ année.",
    about_p2:"Ce qui m'anime, c'est de comprendre comment l'information circule — du câble RJ45 jusqu'aux couches applicatives — et comment la protéger. J'aime monter des labs, casser des choses pour comprendre comment elles marchent, et documenter proprement ce que je fais.",
    about_p3:"Mes expériences en réception de nuit et en événementiel m'ont appris la fiabilité, la gestion du stress et l'autonomie en situation isolée — des réflexes qui se transposent directement à la gestion d'incidents et à l'exploitation d'une infrastructure.",
    about_p4:"En dehors de l'écran, je suis passionné d'histoire (conflits modernes) et un vrai railfan : j'observe les réseaux ferroviaires avec la même curiosité que les réseaux informatiques — deux systèmes faits de lignes, de nœuds et de signaux. Ma première SAÉ portait d'ailleurs sur la cybersécurité du réseau SNCF.",
    about_lang:"Langues", lang_fr:"Français", lang_native:"Langue maternelle", lang_en:"Anglais",
    about_interests:"Centres d'intérêt", int_history:"Histoire & conflits modernes", int_trains:"Ferroviaire / railfan", int_thm:"TryHackMe", int_homelab:"Home lab & self-hosting",
    about_mobility:"Mobilité", mob_permit:"Permis B", mob_permit_v:"En cours + véhicule", mob_zone:"Zone", mob_zone_v:"Nationale · relocalisation OK",
    skills_eyebrow:"Compétences", skills_title:"Mes compétences, structurées par le référentiel",
    skills_intro:"Le BUT R&T s'articule autour de trois compétences. Pour chacune : le contexte, les apprentissages critiques (AC), composantes essentielles (CE) et situations professionnelles (SP) sur lesquels je m'appuie, les traces qui le prouvent, et une réflexion personnelle.",
    comp_ac_label:"Apprentissages critiques (AC)", comp_ce_label:"Composantes essentielles (CE)", comp_sp_label:"Situation professionnelle (SP)", comp_proof_label:"Traces & preuves", comp_reflect_label:"Réflexif",
    c1_title:"Administrer les réseaux et l'Internet", c1_sub:"BUT1 · Assister l'administrateur du réseau",
    c1_ctx:"Concevoir, configurer et maintenir l'infrastructure et les services réseau d'une entreprise — des équipements actifs (commutateurs, routeurs) jusqu'aux serveurs qui les font vivre.",
    c1_ac:"<li><b>AC11.03</b> — Configurer les fonctions de base du réseau local</li><li><b>AC11.04</b> — Maîtriser les systèmes d'exploitation pour administrer réseaux et services</li><li><b>AC11.05</b> — Identifier les dysfonctionnements du réseau local et savoir les signaler</li><li><b>AC11.02</b> — Comprendre l'architecture des systèmes numériques et les principes de l'Internet</li>",
    c1_ce:"CE1.01 solutions adaptées · CE1.02 sécurité informatique · CE1.03 résolution rigoureuse des dysfonctionnements",
    c1_sp:"Conception et administration de l'infrastructure et des services réseau d'une entreprise.",
    c1_proof:"<a class='proof-link' href='projects.html'>SAÉ 1.02 — EVE-NG</a><a class='proof-link' href='projects.html'>SAÉ 2.01 — GNS3</a><span class='proof-tag'>TP services Linux — Samba, BIND9, pfSense</span>",
    c1_reflect:"C'est la compétence où j'ai le plus progressé. Passer du schéma théorique à une configuration qui « ping » m'a appris la rigueur du diagnostic couche par couche : sur la SAÉ EVE-NG, comprendre pourquoi une requête DHCP ne franchissait pas un routeur — puis la relayer proprement — a été un vrai déclic. Mon home lab Proxmox prolonge cette pratique en dehors des cours.",
    c2_title:"Connecter les entreprises et les usagers", c2_sub:"BUT1 · Découvrir les transmissions et la ToIP",
    c2_ctx:"Relier les usagers et les sites : comprendre les signaux et les supports de transmission, déployer les accès et mettre en service la téléphonie sur IP.",
    c2_ac:"<li><b>AC12.01</b> — Mesurer, analyser et commenter les signaux</li><li><b>AC12.02</b> — Caractériser des systèmes de transmission et leur modélisation mathématique</li><li><b>AC12.03</b> — Déployer des supports de transmission</li><li><b>AC12.04</b> — Connecter les systèmes de ToIP</li><li><b>AC12.05</b> — Communiquer avec un tiers et adapter son discours et sa langue</li>",
    c2_ce:"CE2.01 communication client (parfois en anglais) · CE2.02 démarche scientifique · CE2.03 technologies adaptées",
    c2_sp:"Déploiement des supports de transmission et des systèmes de communication.",
    c2_proof:"<a class='proof-link' href='projects.html'>SAÉ EVE-NG / GNS3 — VLAN &amp; usagers</a><span class='proof-tag'>TP signaux — FDM/BLU (Simulink, MATLAB)</span><span class='proof-tag'>TP ToIP — SIP, Linphone, Yealink</span><span class='proof-tag'>Anglais B2 · CLES</span>",
    c2_reflect:"C'est la facette la plus « télécom » du diplôme, et la plus nouvelle pour moi. Manipuler des signaux sous Simulink ou établir un appel SIP entre deux postes m'a fait toucher du doigt ce qui se passe réellement sous le réseau IP. La modélisation mathématique des transmissions reste le point que je veux le plus consolider.",
    c3_title:"Créer des outils et applications pour les R&T", c3_sub:"BUT1 · S'intégrer dans un service informatique",
    c3_ctx:"Programmer pour outiller le réseau : écrire et adapter des scripts et des applications, manipuler des données, et documenter proprement son travail.",
    c3_ac:"<li><b>AC13.02</b> — Lire, exécuter, corriger et modifier un programme</li><li><b>AC13.03</b> — Traduire un algorithme dans un langage et un environnement donnés</li><li><b>AC13.04</b> — Connaître l'architecture et les technologies d'un site Web</li><li><b>AC13.05</b> — Choisir les mécanismes de gestion de données adaptés et argumenter ses choix</li><li><b>AC13.06</b> — S'intégrer dans un environnement de développement collaboratif</li>",
    c3_ce:"CE3.02 documentation du travail · CE3.03 outils numériques à bon escient · CE3.04 outils de développement adaptés",
    c3_sp:"Développement d'outils informatiques à usage interne d'une équipe.",
    c3_proof:"<a class='proof-link' href='projects.html'>SAÉ 2.03 — Gestion des absences (Django/MySQL)</a><a class='proof-link' href='projects.html'>Web radio ESP32 — C/Arduino</a><span class='proof-tag'>Apps Django (CRUD) — bibliothèque &amp; SNCF</span><span class='proof-tag'>Ce portfolio — HTML/CSS/JS</span><span class='proof-tag'>Scripts Python &amp; Bash</span>",
    c3_reflect:"Pour moi, la programmation est un outil au service du réseau plus qu'une fin en soi. Mes applications Django m'ont fait comprendre le lien entre une interface web et une base de données ; ce portfolio lui-même est une preuve de l'AC13.04. J'apprends surtout à documenter au fil de l'eau plutôt qu'après coup — une habitude que la SAÉ web radio m'a forcé à prendre.",
    skills_tools:"Outils & logiciels", skills_soft:"Savoir-être",
    soft1:"Travail en équipe", soft2:"Gestion du stress", soft3:"Autonomie", soft4:"Rigueur", soft5:"Gestion d'incidents", soft6:"Sens des responsabilités",
    proj_eyebrow:"Projets & SAÉ", proj_title:"Ce que je construis",
    proj_intro:"Une sélection de projets académiques (SAÉ) et personnels, du réseau d'entreprise simulé aux systèmes embarqués.",
    link_todo:"lien à ajouter",
    eve_t:"Réseau d'entreprise multi-VLAN sous EVE-NG", eve_meta:"SAÉ 1.02 · individuel · déc. 2025 → janv. 2026",
    eve_d:"Conception et configuration du réseau local d'une succursale (entreprise fictive RTC) sur matériel Cisco simulé avec EVE-NG. Quatre VLAN (Direction, Utilisateurs, Serveurs, Administration), découpage du réseau 172.20.23.0/24 en sous-réseaux à masque variable, routage inter-VLAN sur routeur Cisco 2800, et service DHCP basculé du commutateur vers un serveur Linux (isc-dhcp-server) grâce à l'ip helper-address. Analyse de trames 802.1Q sous Wireshark et déploiement d'un second commutateur synchronisé par VTP.",
    eve_link:"Topologie & configs",
    gns_t:"Réseau routé et sécurisé sous GNS3", gns_meta:"SAÉ 2.01 · individuel · GNS3",
    gns_d:"Construction complète d'un réseau d'entreprise sous GNS3 : trois VLAN (administration, développeurs, administrateurs), VLAN natif déplacé et tagué (999), routage inter-VLAN et équilibrage de charge par Spanning-Tree sur trois liens. Routage RIP v2 sur liaisons /30, services FTP, Apache et synchronisation rsync sur serveurs Linux. Sécurisation par port-security et listes de contrôle d'accès (ACL) sur les routeurs, jusqu'à l'interconnexion au réseau extérieur de l'IUT.",
    gns_link:"Topologie & configs",
    wr_t:"Web radio portable sur ESP32", wr_meta:"SAÉ 2.02 · systèmes embarqués & IoT",
    wr_d:"Lecteur de radios internet (MP3/AAC) sur microcontrôleur ESP32 (Adafruit HUZZAH32) piloté par un codec audio VS1053, programmé en C/Arduino via le bus SPI. Réglage du volume, de la tonalité et de quatre modes de spatialisation en agissant directement sur les registres du VS1053, connexion WiFi configurable (WiFiManager) et pilotage à distance depuis le téléphone par protocole MQTT (application IoT MQTT Panel).",
    wr_link:"Code (GitHub)",
    sae203_t:"Gestion des absences — application Django/MySQL", sae203_meta:"SAÉ 2.03 · application web · Django 6 + MySQL", sae203_link:"Code (GitHub)",
    sae203_d:"Application web de gestion des absences étudiantes, développée en Django 6 sur une base MySQL en approche <em>database-first</em> (le schéma SQL fait foi, modèles en <code>managed = False</code>). Deux modules au CRUD complet : <code>donnees</code> (groupes, enseignants, étudiants, cours) via des vues génériques basées sur des classes, et <code>absence</code> (clé composite, import CSV) via des vues fonctions et du SQL brut.",
    sae302_t:"Carrefour connecté — priorité aux véhicules de secours", sae302_meta:"SAÉ 3.02 · binôme · sept. → nov. 2026 · Python, PyQt6, sockets, MariaDB",
    sae302_d:"Application client/serveur qui donne la priorité aux véhicules d'urgence à un carrefour (V2I/V2V) : IHM PyQt6, protocole JSON sur sockets TCP bruts, base MariaDB, déploiement automatisé sur 1 à 3 machines virtuelles et journalisation sans perte en cas de panne. Ma part : infrastructure, déploiement, base de données, tests de panne et documentation.",
    sae302_link:"Fiche compétences détaillée", sae302_repo:"Code (GitHub)",
    path_eyebrow:"Parcours", path_title:"Formation & expérience", path_edu:"Formation", path_exp:"Expérience",
    edu1_t:"BUT Réseaux & Télécommunications", edu1_o:"IUT Colmar · Université de Haute-Alsace", edu1_d:"Formation en cours. Réseaux, systèmes, cybersécurité et programmation, par l'approche projet (SAÉ).",
    edu2_o:"Coding pré-MSc", edu2_d:"Formation axée sur la programmation, le travail en équipe et l'apprentissage par projet.",
    edu3_t:"Baccalauréat STMG", edu3_o:"Lycée Sainte-Clotilde · spécialité Gestion & Finances",
    exp1_t:"Réceptionniste de nuit", exp1_1:"Gestion autonome d'un site en horaires nocturnes", exp1_2:"Respect strict des procédures et de la sécurité", exp1_3:"Résolution de problèmes en situation isolée", exp1_4:"Fiabilité, rigueur et gestion des incidents",
    exp2_t:"Serveur / barman événementiel", exp2_1:"Travail en équipe sous pression", exp2_2:"Gestion du stress et des priorités",
    contact_eyebrow:"Contact", contact_title:"Discutons d'une alternance",
    contact_lead:"Je suis disponible pour une alternance en administration systèmes & réseaux, cybersécurité ou cloud, dès l'été / septembre 2026. Mobilité nationale, ouvert à la relocalisation.",
    c_phone:"TÉLÉPHONE", c_loc:"LOCALISATION",
    foot_left:"© 2026 Naïl-Omar Benchekchou · Portfolio BUT R&T",
    foot_right:"// codé entre deux trains sur la ligne Strasbourg–Bâle"
  },
  en: {
    brand_sub: "Networks & Telecom (BUT)",
    nav_home:"Home", nav_about:"About", nav_skills:"Skills", nav_projects:"Projects", nav_path:"Path", nav_contact:"Contact",
    hero_eyebrow:"Portfolio · 2025–2028",
    hero_hi:"Hi, I'm", hero_role1:"Student in", hero_role2:"Networks & Telecommunications (BUT)",
    hero_lead:"Driven by networks, Linux systems and cybersecurity, I'm looking to get hands-on with real infrastructure — bringing rigour, autonomy and a strong sense of responsibility.",
    hero_status:"Looking for an apprenticeship · from summer / September 2026",
    hero_cta1:"View my projects", hero_cta2:"Get in touch",
    avatar_tag:"// Strasbourg · FR — open to relocation",
    qf1:"Years of the BUT R&T degree at IUT Colmar", qf2:"English (CLES certified)", qf3:"Work-study rhythm · ~1 month school / 1 month company", qf4:"Pre-Security certification (TryHackMe)",
    about_eyebrow:"About", about_title:"Technical, methodical and curious",
    about_p1:"I'm a student in the Networks & Telecommunications degree (BUT R&T) at the University of Haute-Alsace (IUT Colmar). I'm seeking a work-study placement focused on systems & network administration, with a specialisation in cybersecurity or cloud infrastructure, from my second year.",
    about_p2:"What drives me is understanding how information flows — from the RJ45 cable up to the application layers — and how to protect it. I love spinning up labs, breaking things to understand how they work, and documenting what I do cleanly.",
    about_p3:"My experience as a night receptionist and in events taught me reliability, stress management and autonomy when working alone — reflexes that map directly onto incident handling and infrastructure operations.",
    about_p4:"Away from the screen, I'm passionate about history (modern conflicts) and a genuine railfan: I watch railway networks with the same curiosity as computer networks — two systems made of lines, nodes and signals. My very first project (SAÉ) was actually about the cybersecurity of the SNCF rail network.",
    about_lang:"Languages", lang_fr:"French", lang_native:"Native", lang_en:"English",
    about_interests:"Interests", int_history:"History & modern conflicts", int_trains:"Railways / railfan", int_thm:"TryHackMe", int_homelab:"Home lab & self-hosting",
    about_mobility:"Mobility", mob_permit:"Driving licence", mob_permit_v:"In progress + vehicle", mob_zone:"Area", mob_zone_v:"Nationwide · relocation OK",
    skills_eyebrow:"Skills", skills_title:"My skills, mapped to the framework",
    skills_intro:"The Networks & Telecom degree is built around three competencies. For each one: the context, the critical learnings (AC), essential components (CE) and professional situations (SP) it draws on, the traces that prove it, and a personal reflection.",
    comp_ac_label:"Critical learnings (AC)", comp_ce_label:"Essential components (CE)", comp_sp_label:"Professional situation (SP)", comp_proof_label:"Traces & evidence", comp_reflect_label:"Reflection",
    c1_title:"Administer networks and the Internet", c1_sub:"Year 1 · Assisting the network administrator",
    c1_ctx:"Designing, configuring and maintaining a company's network infrastructure and services — from active equipment (switches, routers) to the servers running on them.",
    c1_ac:"<li><b>AC11.03</b> — Configure the basic functions of a local network</li><li><b>AC11.04</b> — Use operating systems to administer networks and services</li><li><b>AC11.05</b> — Identify and report local-network malfunctions</li><li><b>AC11.02</b> — Understand digital-system architecture and the principles of the Internet</li>",
    c1_ce:"CE1.01 suitable solutions · CE1.02 information security · CE1.03 rigorous troubleshooting",
    c1_sp:"Designing and administering a company's network infrastructure and services.",
    c1_proof:"<a class='proof-link' href='projects.html'>SAÉ 1.02 — EVE-NG</a><a class='proof-link' href='projects.html'>SAÉ 2.01 — GNS3</a><span class='proof-tag'>Linux services lab — Samba, BIND9, pfSense</span>",
    c1_reflect:"This is the competency I've grown on most. Going from a diagram to a configuration that actually 'pings' taught me layer-by-layer diagnostic discipline: on the EVE-NG project, understanding why a DHCP request wouldn't cross a router — then relaying it properly — was a real turning point. My Proxmox home lab extends that practice beyond class.",
    c2_title:"Connect companies and users", c2_sub:"Year 1 · Discovering transmission and VoIP",
    c2_ctx:"Connecting users and sites: understanding signals and transmission media, deploying access, and commissioning voice over IP.",
    c2_ac:"<li><b>AC12.01</b> — Measure, analyse and comment on signals</li><li><b>AC12.02</b> — Characterise transmission systems and their mathematical modelling</li><li><b>AC12.03</b> — Deploy transmission media</li><li><b>AC12.04</b> — Connect VoIP systems</li><li><b>AC12.05</b> — Communicate with a third party, adapting speech and language</li>",
    c2_ce:"CE2.01 client communication (sometimes in English) · CE2.02 scientific approach · CE2.03 suitable technologies",
    c2_sp:"Deploying transmission media and communication systems.",
    c2_proof:"<a class='proof-link' href='projects.html'>EVE-NG / GNS3 — VLANs &amp; users</a><span class='proof-tag'>Signals lab — FDM/SSB (Simulink, MATLAB)</span><span class='proof-tag'>VoIP lab — SIP, Linphone, Yealink</span><span class='proof-tag'>English B2 · CLES</span>",
    c2_reflect:"This is the most 'telecom' side of the degree, and the newest to me. Working with signals in Simulink, or setting up a SIP call between two handsets, made me feel what actually happens beneath the IP network. The mathematical modelling of transmissions is the point I most want to consolidate.",
    c3_title:"Build tools and applications for networks", c3_sub:"Year 1 · Joining an IT team",
    c3_ctx:"Programming to support the network: writing and adapting scripts and applications, handling data, and documenting your work cleanly.",
    c3_ac:"<li><b>AC13.02</b> — Read, run, fix and modify a program</li><li><b>AC13.03</b> — Translate an algorithm into a given language and environment</li><li><b>AC13.04</b> — Know the architecture and technologies of a website</li><li><b>AC13.05</b> — Choose suitable data-management mechanisms and justify the choice</li><li><b>AC13.06</b> — Fit into a collaborative development environment</li>",
    c3_ce:"CE3.02 documenting the work · CE3.03 sensible use of digital tools · CE3.04 suitable development tools",
    c3_sp:"Developing in-house software tools for a team.",
    c3_proof:"<a class='proof-link' href='projects.html'>SAÉ 2.03 — Absence management (Django/MySQL)</a><a class='proof-link' href='projects.html'>ESP32 web radio — C/Arduino</a><span class='proof-tag'>Django (CRUD) apps — library &amp; SNCF</span><span class='proof-tag'>This portfolio — HTML/CSS/JS</span><span class='proof-tag'>Python &amp; Bash scripts</span>",
    c3_reflect:"For me, programming is a tool serving the network more than an end in itself. My Django apps made me understand the link between a web interface and a database; this portfolio itself is evidence of AC13.04. Above all I'm learning to document as I go rather than afterwards — a habit the web-radio project forced on me.",
    skills_tools:"Tools & software", skills_soft:"Soft skills",
    soft1:"Teamwork", soft2:"Stress management", soft3:"Autonomy", soft4:"Rigour", soft5:"Incident handling", soft6:"Sense of responsibility",
    proj_eyebrow:"Projects & SAÉ", proj_title:"What I build",
    proj_intro:"A selection of academic projects (SAÉ) and personal builds, from a simulated enterprise network to embedded systems.",
    link_todo:"add link",
    eve_t:"Multi-VLAN enterprise network in EVE-NG", eve_meta:"SAÉ 1.02 · individual · Dec 2025 → Jan 2026",
    eve_d:"Designed and configured a branch-office LAN (fictional company RTC) on simulated Cisco hardware with EVE-NG. Four VLANs (Management, Users, Servers, Admin), variable-length subnetting of the 172.20.23.0/24 network, inter-VLAN routing on a Cisco 2800 router, and a DHCP service migrated from the switch to a Linux server (isc-dhcp-server) via ip helper-address. Captured and analysed 802.1Q frames in Wireshark and deployed a second switch synchronised with VTP.",
    eve_link:"Topology & configs",
    gns_t:"Routed & secured network in GNS3", gns_meta:"SAÉ 2.01 · individual · GNS3",
    gns_d:"Built a full enterprise network in GNS3: three VLANs (administration, developers, admins), native VLAN moved and tagged (999), inter-VLAN routing and Spanning-Tree load balancing across three links. RIP v2 routing over /30 links, FTP, Apache and rsync synchronisation on Linux servers. Hardening with port-security and access control lists (ACLs) on the routers, up to interconnection with the external IUT network.",
    gns_link:"Topology & configs",
    wr_t:"Portable web radio on ESP32", wr_meta:"SAÉ 2.02 · embedded systems & IoT",
    wr_d:"An internet-radio player (MP3/AAC) on an ESP32 microcontroller (Adafruit HUZZAH32) driven by a VS1053 audio codec, programmed in C/Arduino over the SPI bus. Volume, tone and four spatialisation modes set by writing directly to the VS1053 registers, configurable WiFi (WiFiManager) and remote control from a phone over MQTT (IoT MQTT Panel app).",
    wr_link:"Code (GitHub)",
    sae203_t:"Absence management — Django/MySQL web app", sae203_meta:"SAÉ 2.03 · web app · Django 6 + MySQL", sae203_link:"Code (GitHub)",
    sae203_d:"A student-absence management web app built with Django 6 on a MySQL database (database-first: the SQL schema is the source of truth, models set to <code>managed = False</code>). Two fully CRUD modules: <code>donnees</code> (groups, teachers, students, courses) using class-based generic views, and <code>absence</code> (composite key, CSV import) using function-based views and raw SQL.",
    sae302_t:"Connected junction — priority for emergency vehicles", sae302_meta:"SAÉ 3.02 · pair project · Sep → Nov 2026 · Python, PyQt6, sockets, MariaDB",
    sae302_d:"A client/server application giving emergency vehicles priority at a junction (V2I/V2V): PyQt6 GUI, JSON protocol over raw TCP sockets, MariaDB database, automated deployment on 1 to 3 virtual machines and loss-free logging when something fails. My part: infrastructure, deployment, database, failure testing and documentation.",
    sae302_link:"Detailed competency sheet", sae302_repo:"Code (GitHub)",
    path_eyebrow:"Path", path_title:"Education & experience", path_edu:"Education", path_exp:"Experience",
    edu1_t:"BUT Networks & Telecommunications", edu1_o:"IUT Colmar · University of Haute-Alsace", edu1_d:"In progress. Networks, systems, cybersecurity and programming through project-based learning (SAÉ).",
    edu2_o:"Coding pre-MSc", edu2_d:"Training focused on programming, teamwork and project-based learning.",
    edu3_t:"STMG Baccalaureate", edu3_o:"Lycée Sainte-Clotilde · Management & Finance major",
    exp1_t:"Night receptionist", exp1_1:"Running a site autonomously on night shifts", exp1_2:"Strict adherence to procedures and security", exp1_3:"Problem-solving while working alone", exp1_4:"Reliability, rigour and incident handling",
    exp2_t:"Event waiter / bartender", exp2_1:"Teamwork under pressure", exp2_2:"Stress and priority management",
    contact_eyebrow:"Contact", contact_title:"Let's talk about an apprenticeship",
    contact_lead:"I'm available for a work-study placement in systems & network administration, cybersecurity or cloud, from summer / September 2026. Nationwide mobility, open to relocation.",
    c_phone:"PHONE", c_loc:"LOCATION",
    foot_left:"© 2026 Naïl-Omar Benchekchou · BUT R&T Portfolio",
    foot_right:"// coded between two trains on the Strasbourg–Basel line"
  }
};

/* --- 3) Gabarits partagés : arrière-plan, en-tête, pied de page --- */
const BG_HTML = `
<div class="bg-layer"></div>
<div class="bg-grid"></div>
<svg class="bg-svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <line x1="120" y1="120" x2="420" y2="220"/><line x1="420" y1="220" x2="760" y2="140"/>
  <line x1="760" y1="140" x2="1040" y2="280"/><line x1="420" y1="220" x2="500" y2="520"/>
  <line x1="500" y1="520" x2="200" y2="640"/><line x1="500" y1="520" x2="860" y2="600"/>
  <line x1="760" y1="140" x2="500" y2="520"/><line x1="1040" y1="280" x2="860" y2="600"/>
  <circle class="node" cx="120" cy="120" r="4"/><circle class="node" cx="420" cy="220" r="5"/>
  <circle class="node" cx="760" cy="140" r="4"/><circle class="node" cx="1040" cy="280" r="4"/>
  <circle class="node" cx="500" cy="520" r="5"/><circle class="node" cx="200" cy="640" r="4"/>
  <circle class="node" cx="860" cy="600" r="4"/>
  <circle class="pulse" r="3.5"><animateMotion dur="7s" repeatCount="indefinite" path="M120,120 L420,220 L760,140 L1040,280"/></circle>
  <circle class="pulse b" r="3.5"><animateMotion dur="9s" repeatCount="indefinite" path="M420,220 L500,520 L860,600"/></circle>
  <circle class="pulse c" r="3.5"><animateMotion dur="11s" repeatCount="indefinite" path="M760,140 L500,520 L200,640"/></circle>
</svg>`;

const HEADER_HTML = `
<header class="topbar">
  <div class="topbar-inner">
    <a class="brand" href="index.html">
      <span class="mono-mark">NB</span>
      <span>
        <span class="brand-name">Na&iuml;l-Omar Benchekchou</span><br>
        <span class="brand-sub" data-i18n="brand_sub">BUT R&eacute;seaux &amp; T&eacute;l&eacute;coms</span>
      </span>
    </a>
    <nav class="tabs" id="tabs">
      <a class="tab-btn" data-page="index"    href="index.html"    data-i18n="nav_home">Accueil</a>
      <a class="tab-btn" data-page="about"    href="about.html"    data-i18n="nav_about">&Agrave; propos</a>
      <a class="tab-btn" data-page="skills"   href="skills.html"   data-i18n="nav_skills">Comp&eacute;tences</a>
      <a class="tab-btn" data-page="projects" href="projects.html" data-i18n="nav_projects">Projets</a>
      <a class="tab-btn" data-page="parcours" href="parcours.html" data-i18n="nav_path">Parcours</a>
      <a class="tab-btn" data-page="contact"  href="contact.html"  data-i18n="nav_contact">Contact</a>
    </nav>
    <div class="controls">
      <button class="ctrl-btn" id="langBtn" title="Language">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
        <span id="langLabel">EN</span>
      </button>
      <button class="ctrl-btn" id="themeBtn" title="Theme"><span id="themeIcon"></span></button>
      <button class="ctrl-btn menu-toggle" id="menuBtn" title="Menu" aria-label="Menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
    </div>
  </div>
</header>`;

const FOOTER_HTML = `
<footer class="foot">
  <div class="rail" aria-hidden="true">
    <div class="track"></div><div class="track b"></div><div class="ties"></div>
    <div class="train">
      <svg viewBox="0 0 46 26" fill="currentColor"><rect x="2" y="3" width="32" height="15" rx="3"/><path d="M34 7h6l4 5v6H34z" fill="currentColor"/><rect x="6" y="6" width="6" height="6" rx="1" fill="var(--bg)"/><rect x="15" y="6" width="6" height="6" rx="1" fill="var(--bg)"/><rect x="24" y="6" width="6" height="6" rx="1" fill="var(--bg)"/><circle cx="11" cy="21" r="3"/><circle cx="26" cy="21" r="3"/><circle cx="39" cy="21" r="3"/></svg>
    </div>
  </div>
  <div class="foot-inner">
    <p data-i18n="foot_left">&copy; 2026 Na&iuml;l-Omar Benchekchou &middot; Portfolio BUT R&amp;T</p>
    <p class="mono" data-i18n="foot_right">// cod&eacute; entre deux trains sur la ligne Strasbourg&ndash;B&acirc;le</p>
  </div>
</footer>`;

/* --- 4) Injection du gabarit partagé dans la page --- */
document.body.insertAdjacentHTML('afterbegin', BG_HTML + HEADER_HTML);
const mainEl = document.querySelector('main');
if (mainEl) mainEl.insertAdjacentHTML('afterend', FOOTER_HTML);

/* --- 5) Thème clair / sombre --- */
const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>';
const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const themeIcon = document.getElementById('themeIcon');
function setTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  themeIcon.innerHTML = (t === 'dark') ? sun : moon;
  store.set('theme', t);
}
setTheme(store.get('theme') || 'light');
document.getElementById('themeBtn').addEventListener('click', () =>
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

/* --- 6) Langue FR / EN --- */
function setLang(lang){
  const dict = i18n[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.getElementById('langLabel').textContent = (lang === 'fr') ? 'EN' : 'FR';
  store.set('lang', lang);
}
let currentLang = store.get('lang') || 'fr';
setLang(currentLang);
document.getElementById('langBtn').addEventListener('click', () => {
  currentLang = (currentLang === 'fr') ? 'en' : 'fr';
  setLang(currentLang);
});

/* --- 7) Onglet actif (selon le fichier ouvert) + menu mobile --- */
const current = document.body.dataset.page || ((location.pathname.split('/').pop() || 'index.html').replace('.html','')) || 'index';
document.querySelectorAll('.tab-btn').forEach(a =>
  a.classList.toggle('active', a.dataset.page === current));
document.getElementById('menuBtn').addEventListener('click', () =>
  document.getElementById('tabs').classList.toggle('open'));
