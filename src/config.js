/* ===== Edit here ===== */
export const CFG={brand:'QYRIXX',tagline:'Build • Innovate • Grow',
 email:'qyrixx26@gmail.com',city:'Chennai, Tamil Nadu, India',
 firebase:{apiKey:import.meta.env.VITE_FIREBASE_API_KEY,authDomain:import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID,appId:import.meta.env.VITE_FIREBASE_APP_ID},
 /* Team emails that can open the CRM in the dashboard (also listed in firestore.rules) */
 admins:(import.meta.env.VITE_ADMIN_EMAILS||'qyrixx2026@gmail.com').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean),
 headlines:['Design with impact. Deliver at scale.','Build smarter. Innovate faster.','Turn your ideas into digital experiences.','Technology that helps your business grow.','Create. Build. Launch. Grow.'],
 sub:'QYRIXX combines thoughtful design, modern development and intelligent automation to turn ideas into digital experiences.',
 social:{Instagram:'',LinkedIn:'',GitHub:''}};
/* Image slots: replace files in /public/assets with the same names */
export const IMG={logo:'/assets/logo.svg',about:'/assets/about.jpg',hero:'/assets/hero.svg',cat:i=>`/assets/cat-${i+1}.svg`,project:'/assets/project.svg',product:'/assets/product.svg'};
/* Visible only after login. Fields: name, desc, img (optional), url (optional) */
export const PROJECTS=[];
export const PRODUCTS=[];

/* ===== New: edit these to change the homepage and dashboard ===== */
/* Product of the week rotates automatically by calendar week through this list: [category name, service name]
   (names must match src/data.js exactly) */
export const PRODUCTS_OF_WEEK=[
 ['Business Solutions','Billing & Invoice Solution'],
 ['AI & Automation','AI Chatbot Development'],
 ['Business Solutions','CRM Solution'],
 ['Mobile App Development','Food Delivery App'],
 ['Website Development','E-commerce Website']];

/* ===== VIDEOS (files are in public/assets/videos/) ===== */
/* Videos are videos: they go in the *_VIDEO / DEMO_VIDEOS lists. Pictures (.jpg) go in the *_POSTER / *_IMAGES lists. */

/* HERO VIDEO: big frame under the ask bar on the homepage */
export const HERO_VIDEO='/assets/videos/hemavideo.mp4';
export const HERO_POSTER='';   /* leave empty when a video is used */

/* 7 DEMO VIDEOS. Order of the cards:
   1 Restaurant, 2 Clinic, 3 Clothing store, 4 Real estate, 5 Agency, 6 Portfolio, 7 School
   Change the file names below to move a video to a different card. '' = show the picture from DEMO_POSTERS instead.
   (#t=0.1 just makes the first frame show before playing) */
export const DEMO_VIDEOS=[
 '/assets/videos/video1.mp4#t=0.1',   /* 1 Restaurant */
 '/assets/videos/video2.mp4#t=0.1',   /* 2 Clinic */
 '/assets/videos/video3.mp4#t=0.1',   /* 3 Clothing store */
 '/assets/videos/video4.mp4#t=0.1',   /* 4 Real estate */
 '/assets/videos/video5.mp4#t=0.1',   /* 5 Agency */
 '/assets/videos/intasia.mp4#t=0.1',  /* 6 Portfolio */
 ''];                                 /* 7 School (no video yet, shows picture) */
/* SERVICE PAGE VIDEOS: real videos shown on every service page (hero + "A look at the result").
   Each service picks 4 from this list, starting at a different place, so pages do not all look the same.
   To give a category its own videos, put files in public/assets/videos/ and list them in SERVICE_VIDEOS_BY_CAT
   (key = category name from src/data.js), e.g. 'AI & Automation':['/assets/videos/ai1.mp4','/assets/videos/ai2.mp4']. */
export const SERVICE_VIDEOS=['video1','video2','video3','video4','video5','intasia'].map(n=>`/assets/videos/${n}.mp4#t=0.1`);
export const SERVICE_VIDEOS_BY_CAT={};
/* Optional picture for a demo card whose video is '' (same order as above), e.g. '/assets/img/school.jpg'.
   Left empty, the card shows the built-in animated demo of that kind of site. */
export const DEMO_POSTERS=[];

/* ===== PICTURES (files are in public/assets/img/) ===== */
/* Service categories (9, same order as src/data.js): the poster shown in the homepage services section.
   Files are in public/assets/services/. Set a position to '' to show the built-in animated illustration instead. */
export const CAT_IMAGES=['website-development','ui-ux-and-branding','ai-and-automation','business-solutions','mobile-app-development','digital-marketing','hosting-and-cloud','support-and-maintenance','career-services'].map(n=>`/assets/services/${n}.jpg`);
/* Product of the week: built-in illustration per product. To use your own picture: {'CRM Solution':'/assets/img/crm.jpg'} */
export const PRODUCT_IMAGES={};

/* Pictures in the two sliding rows under the hero (need at least 8). Do NOT leave this empty. */
export const GALLERY=['molina','bakery','car','caras','elite','velvetique','kiko','luna','mamonde','springdale','finnegan','everwood'].map(n=>`/assets/img/${n}.jpg`);
/* Posters beside the FAQ (one per question, same order as the questions; files in public/assets/faq/).
   Set a position to '' to show the built-in animated illustration for that question instead. */
export const FAQ_IMAGES=['what-qyrixx-does','how-to-start','what-sets-the-price','what-we-build','project-cost','hosting-setup','your-domain','search-and-seo'].map(n=>`/assets/faq/${n}.jpg`);

/* Reels shown in the dashboard (service names). Each one plays its video from public/assets/reels/<service-name>.mp4
   (cover picture: the .jpg with the same name). Posters use public/assets/posters/<service-name>.jpg.
   File names are the service name in lower case with dashes, e.g. 'Logo Design' -> logo-design.mp4.
   A service without a file falls back to the built-in animated card. To remake the files: tools/media/render.cjs */
export const mediaFile=(dir,name,ext)=>`/assets/${dir}/${name.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}.${ext}`;
export const REELS=['Logo Design','Static Website','AI Chatbot Development','SEO Services','Company App','Domain Setup'];
/* Posters shown in the dashboard: one per service category (names must match src/data.js).
   Pictures: public/assets/posters/<category-name>.jpg, e.g. website-development.jpg */
export const POSTERS=['Website Development','UI/UX & Branding','AI & Automation','Business Solutions','Mobile App Development','Digital Marketing','Hosting & Cloud','Support & Maintenance','Career Services'];
export const weekOfYear=(d=new Date())=>{const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t-y)/864e5+1)/7)};
export const daysToMonday=(d=new Date())=>{const n=d.getDay()||7;return 8-n};
/* ===== TESTIMONIALS (homepage "What clients say") =====
   The entries below are SAMPLES written to show the layout. They are not real clients.
   Entries with sample:true are shown in `npm run dev` and on Vercel preview links, but are HIDDEN on the live site.
   To publish a review: replace the text with a real client's words (with their permission), then set sample:false.
   cat = category name exactly as in src/data.js. hl = a phrase from the quote to highlight (optional). */
export const TESTIMONIALS=[
 {sample:true,name:'Priya Raghavan',role:'Founder',org:'Saffron Kitchen, Chennai',cat:'Website Development',svc:'Business Website',stars:5,featured:true,
  q:'We had been putting off a website for two years. QYRIXX shared a written scope on day one, kept us posted every week, and the site went live before our Pongal menu launch. Online table bookings now come in every evening.',hl:'went live before our Pongal menu launch'},
 {sample:true,name:'Dr. Arvind Kumar',role:'Director',org:'CareWell Clinic, Coimbatore',cat:'Business Solutions',svc:'Appointment Management',stars:5,
  q:'Our front desk used to juggle a notebook and three WhatsApp groups. The appointment system is simple enough that our receptionist learnt it in an afternoon, and patients get reminders automatically.',hl:'learnt it in an afternoon'},
 {sample:true,name:'Meera Iyer',role:'Co-founder',org:'Atelier Threads',cat:'Website Development',svc:'E-commerce Website',stars:5,
  q:'They understood that a boutique store needs to feel like the shop itself. Product pages load fast on mobile, and payments and shipping just work.',hl:'feel like the shop itself'},
 {sample:true,name:'Karthik Subramanian',role:'Operations Head',org:'Haven Realty',cat:'AI & Automation',svc:'WhatsApp Automation',stars:5,
  q:'Every enquiry from our ads now gets a WhatsApp reply in seconds with the brochure and site-visit slots. My team only talks to people who are actually interested.',hl:'a WhatsApp reply in seconds'},
 {sample:true,name:'Fathima Nasreen',role:'Founder',org:'Bright Minds Tuition',cat:'Business Solutions',svc:'Tuition Management System',stars:4,
  q:'Fee tracking, attendance and parent updates are in one place now. There were a few small changes after launch and they handled each one quickly.',hl:'in one place now'},
 {sample:true,name:'Rahul Menon',role:'Product Manager',org:'Orbit Logistics',cat:'Mobile App Development',svc:'Logistics App',stars:5,
  q:'The driver app had to work on low-end Android phones with patchy network. QYRIXX tested it on the phones our drivers actually use before handover.',hl:'tested it on the phones our drivers actually use'},
 {sample:true,name:'Sneha Varghese',role:'Marketing Lead',org:'Folio Studio',cat:'UI/UX & Branding',svc:'Brand Identity Kit',stars:5,
  q:'We came in with a vague mood board. We left with a logo, colours, type and social templates our whole team can use without asking a designer.',hl:'our whole team can use'},
 {sample:true,name:'Vignesh Balaji',role:'Owner',org:'VB Motors',cat:'Digital Marketing',svc:'SEO Services',stars:4,
  q:'Clear monthly reports in plain language, and no promises of overnight rankings. Calls from Google search have gone up steadily since we started.',hl:'no promises of overnight rankings'},
 {sample:true,name:'Anitha Joseph',role:'IT Manager',org:'Springdale School',cat:'Hosting & Cloud',svc:'Cloud Migration',stars:5,
  q:'They moved our school portal to the cloud over a weekend with backups in place. Parents did not notice a thing, which is exactly what we wanted.',hl:'Parents did not notice a thing'}];
export const SHOW_SAMPLE_TESTIMONIALS=__DEPLOY_ENV__!=='production';
