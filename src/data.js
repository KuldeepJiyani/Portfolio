const NP = (slug) => `https://kuldeepjiyani.notion.site/${slug}`;

export const profile = {
  name: 'Kuldeep Jiyani',
  role: 'Senior UI/UX Designer',
  place: 'Ahmedabad, India',
  email: 'kuldeepjiyani007@gmail.com',
  phone: '+91 98795 72927',
  links: {
    linkedin: 'https://in.linkedin.com/in/kuldeepjiyani007',
    dribbble: 'https://dribbble.com/kuldeepjiyani',
    figma: 'https://www.figma.com/@kuldeep007',
    notion: 'https://kuldeepjiyani.notion.site/3491090d63054b4e931b97fb61394162?v=6abdfa05a0af4d039ce13a7622569625',
    whatsapp: 'https://wa.link/vqum0k',
  },
};

// kind drives the generated cover art: dash | mobile | web | brand
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const projects = [
  { t: 'Mobile DevOps Platform', s: 'App releases platform', tags: ['Product', 'SaaS'], kind: 'dash', c: '#ff4a1c', url: NP('Mobile-devops-platform-App-Releases-platform-6158343b9cab49c8b428b3682fdabf91') },
  { t: 'Shipping Platform', s: 'Report module', tags: ['UI/UX', 'Analytics'], kind: 'dash', c: '#3d7bff', url: NP('Shipping-platform-report-module-b9cece7d144b4537994ce7f2a9c85cf9') },
  { t: 'RentCity', s: 'Property management platform', tags: ['UI/UX', 'Octet'], kind: 'web', c: '#1fb57a', url: 'https://octet.design/project/rentcity/' },
  { t: 'Instashipping', s: 'Orders, shipping and delivery tracking SaaS', tags: ['UI/UX', 'Logistics'], kind: 'dash', c: '#e8467c', url: 'https://www.behance.net/gallery/131280355/Orders-Shipping-Delivery-Tracking-Logistics-SaaS' },
  { t: 'Performance Tracking Platform', s: 'Team insight dashboard', tags: ['UI/UX', 'Data viz'], kind: 'dash', c: '#8b5cf6', url: 'https://www.behance.net/gallery/187582265/Performance-Tracking-Platform' },
  { t: 'BreatheWise', s: 'Intelligent air purifier app', tags: ['Mobile', 'IoT'], kind: 'mobile', c: '#22b8cf', url: 'https://dribbble.com/shots/20893103-BreatheWise-Your-Intelligent-Air-Purifier-App' },
  { t: 'COVIDEX', s: 'COVID-19 management dashboard', tags: ['Dashboard', 'Healthcare'], kind: 'dash', c: '#ef4444', url: 'https://dribbble.com/shots/20328510-COVIDEX-COVID-19-Management-Dashboard' },
  { t: 'CmC Medico', s: 'Healthcare dashboard', tags: ['Dashboard', 'Healthcare'], kind: 'dash', c: '#10b981', url: 'https://dribbble.com/shots/20316027-CmC-Medico-Healthcare-Dashboard' },
  { t: 'CCY NFT Marketplace', s: 'Marketplace dashboard', tags: ['UI/UX', 'Web3'], kind: 'dash', c: '#a855f7', url: 'https://www.behance.net/gallery/141518945/CCY-NFT-Marketplace-Dashboard' },
  { t: 'PMIN', s: 'Project management dashboard', tags: ['Dashboard', 'SaaS'], kind: 'dash', c: '#f59e0b', url: 'https://dribbble.com/shots/20278637-PMIN-Project-Management-Dashboard' },
  { t: 'Trend Analysis App', s: 'Market trends on mobile', tags: ['UI/UX', 'Mobile'], kind: 'mobile', c: '#3d7bff', url: 'https://www.behance.net/gallery/158613395/Trend-Analysis-App' },
  { t: 'Crypto Staking App', s: 'Stake, earn, track', tags: ['UI/UX', 'Fintech'], kind: 'mobile', c: '#84cc16', url: 'https://www.behance.net/gallery/156248491/Crypto-Staking-App' },
  { t: 'SPECYUR', s: 'Japanese restro bar branding', tags: ['Brand'], kind: 'brand', c: '#dc2626', url: 'https://www.behance.net/gallery/141580209/SPECYUR-Japanese-Restro-Bar-%28Branding%29' },
  { t: 'Ocean Art', s: 'NFT marketplace app', tags: ['Mobile', 'Web3'], kind: 'mobile', c: '#0ea5e9', url: 'https://www.behance.net/gallery/133774101/Ocean-Art-NFT-Marketplace' },
  { t: 'Health & Activity Tracker', s: 'Daily health companion', tags: ['Mobile', 'Health'], kind: 'mobile', c: '#f97316', url: 'https://dribbble.com/shots/15300224-Health-and-Activity-tracker-app' },
  { t: 'Fitness Mirror App', s: 'Smart mirror workouts', tags: ['Mobile', 'Fitness'], kind: 'mobile', c: '#e11d48', url: 'https://dribbble.com/shots/17688082-Fitness-Tracker-App' },
  { t: 'Centro', s: 'Virtual reality platform landing', tags: ['Website', 'VR'], kind: 'web', c: '#6366f1', url: 'https://dribbble.com/shots/17635499-Centro-Virtual-Reality-Platform' },
  { t: 'Helexo', s: 'Heart-rate tracker', tags: ['Mobile', 'Health'], kind: 'mobile', c: '#ef4444', url: 'https://dribbble.com/shots/20533334-Helexo-Heart-Rate-Tracker' },
  { t: 'Boomek', s: 'Flight booking app', tags: ['Mobile', 'Travel'], kind: 'mobile', c: '#0284c7', url: 'https://dribbble.com/shots/20196184-Boomek-Booking-App' },
  { t: 'Finance News App', s: 'Markets, headlines, watchlists', tags: ['Mobile', 'Fintech'], kind: 'mobile', c: '#16a34a', url: 'https://dribbble.com/shots/20150791-Finance-News-App' },
  { t: 'Pairwise', s: 'The font pairing hub', tags: ['Website', 'Tool'], kind: 'web', c: '#f4f1ea', url: NP('Pairwise-The-Font-Pairing-Hub-d5aff8013b4c4fba9682caf1157671c8') },
  { t: 'Trend Analyser', s: 'Case study', tags: ['Case study', 'Mobile'], kind: 'mobile', c: '#8b5cf6', url: 'https://dribbble.com/shots/20012373-Trend-analyser-app-Case-study' },
  { t: 'Crypto App', s: 'Staking on the go', tags: ['Mobile', 'Fintech'], kind: 'mobile', c: '#facc15', url: 'https://dribbble.com/shots/19926099-Crypto-Staking-App' },
  { t: 'AI Chat Experience', s: 'ChatGPT meets Midjourney', tags: ['Concept', 'AI'], kind: 'web', c: '#14b8a6', url: 'https://dribbble.com/shots/20575602-AI-Powered-Chat-Experience-The-Fusion-of-ChatGPT-Midjourney' },
  { t: 'Creators Platform', s: 'Influencer marketing landing page', tags: ['Website', 'UI/UX'], kind: 'web', c: '#ec4899', url: 'https://www.behance.net/gallery/151954033/Creators-Influencers-Marketing-Platform' },
  { t: 'Crowdfunding Website', s: 'Landing page design', tags: ['Website'], kind: 'web', c: '#22c55e', url: NP('Crowdfunding-Website-Landing-Page-Design-96a08bb566944391b3326c78fae80491') },
  { t: 'Spirito', s: 'Mood tracking app', tags: ['Mobile', 'Wellbeing'], kind: 'mobile', c: '#c084fc', url: 'https://dribbble.com/shots/18550151-Spirito-Mood-Tracking-App' },
  { t: 'Trenco', s: 'Language translator app', tags: ['Mobile'], kind: 'mobile', c: '#f97316', url: 'https://dribbble.com/shots/18559971-Trenco-Language-Translator-App' },
  { t: 'Insurance App', s: 'Policies made simple', tags: ['Mobile', 'Insurtech'], kind: 'mobile', c: '#2563eb', url: 'https://dribbble.com/shots/18534247-Insurance-App-Design' },
  { t: 'Online Courses App', s: 'Learn anywhere', tags: ['Mobile', 'Edtech'], kind: 'mobile', c: '#eab308', url: 'https://dribbble.com/shots/15501967-Online-Courses-Mobile-App' },
  { t: 'FinServe', s: 'Credit card management app', tags: ['Mobile', 'Fintech'], kind: 'mobile', c: '#0f766e', noImg: true, url: 'https://dribbble.com/shots/21307756-FinServe-Credit-Card-Management-App' },
];

const AR = {"centro": 1.3333, "instashipping": 1.6241, "cmc-medico": 1.3333, "creators-platform": 1.7731, "shipping-platform": 1.3333, "crypto-app": 1.3333, "health-activity-tracker": 1.3333, "pmin": 1.3333, "ccy-nft-marketplace": 1.7896, "finance-news-app": 1.3333, "trend-analyser": 1.2121, "crypto-staking-app": 1.013, "specyur": 1.3333, "ocean-art": 1.8203, "insurance-app": 1.3333, "spirito": 1.3333, "fitness-mirror-app": 1.3333, "helexo": 1.3333, "boomek": 1.3333, "mobile-devops-platform": 1.3333, "trenco": 1.3333, "crowdfunding-website": 1.3333, "trend-analysis-app": 0.995, "performance-tracking-platform": 1.3333, "pairwise": 1.3333, "ai-chat-experience": 1.3333, "covidex": 1.3333, "rentcity": 1.3333, "online-courses-app": 1.3333, "breathewise": 1.3333};
projects.forEach((p) => { p.img = p.noImg ? null : `work/${slug(p.t)}.webp`; p.ar = AR[slug(p.t)] || 4 / 3; });

export const featured = [7, 15, 9, 5, 6, 0, 2, 1].map((i) => projects[i]);
// order of cards floating in the 3D hero
export const heroSet = [7, 15, 13, 17, 6, 5, 9, 18, 23, 26, 2, 4, 16, 12, 14, 27, 21, 11, 3, 24].map((i) => projects[i]);

export const enterprise = [
  { t: 'Wind & Solar Digital Twin', d: 'Live digital twin of wind and solar plants for monitoring, performance and asset health across sites.', where: 'Adani Green Energy', tag: 'Renewable energy' },
  { t: 'Fleet Activity Management', d: 'Platform for planning and tracking fleet activity, crews and aircraft operations.', where: 'Karnavati Aviation', tag: 'Aviation' },
  { t: 'Adani Climate Solutions', d: 'Turns detailed weather data into insights businesses can act on, so teams can plan ahead and run operations around what the weather is about to do.', where: 'Adani', tag: 'Climate & weather' },
  { t: 'DSM Platform', d: 'Tracks scheduled against actual power generation across renewable plants, flags deviations, and feeds accurate forecasting, compliance reporting and portfolio optimisation.', where: 'Adani Green Energy', tag: 'Renewable energy' },
  { t: 'Market Price Intelligence', d: 'Analytics product that turns market price data into decisions for commercial teams.', where: 'Enterprise', tag: 'Analytics' },
];

export const experience = [
  { role: 'Senior UI/UX Designer', co: 'Adani Green Energy', when: 'Apr 2024 — Now', d: 'Define requirements with stakeholders and PMs across domains, ship UI and UX through a lean research–design–test loop, validate feasibility with engineering, and build full-product prototypes stakeholders use like the real thing.' },
  { role: 'Senior UI/UX Designer', co: 'Octet Design Studio', when: 'Jun 2023 — Oct 2024', d: 'Worked directly with the CEO and design team on wireframes, UI and UX. Gathered requirements from clients, ran design QC with developers and built clickable full-product prototypes.' },
  { role: 'UI/UX Designer', co: 'MindInventory', when: 'Dec 2020 — Jun 2023', d: 'Designed apps and websites from wireframe to UI, ran requirement sessions that turned business goals into experiences, and prototyped how every product would look and behave.' },
];

export const services = ['Product Design', 'UX Strategy', 'Design Systems', 'Dashboards & Data Viz', 'Web & Mobile Apps', 'Prototyping'];
export const industries = ['Renewable energy', 'Aviation', 'Healthcare', 'Finance', 'Enterprise SaaS', 'Web3'];
export const tools = ['Figma', 'Framer', 'Adobe XD', 'Photoshop', 'Illustrator', 'Power BI', 'Claude AI'];
