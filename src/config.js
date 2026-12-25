/* ===== Edit here ===== */
export const CFG={brand:'QYRIXX',tagline:'Build • Innovate • Grow',
 email:'qyrixx26@gmail.com',city:'Chennai, Tamil Nadu, India',
 firebase:{apiKey:import.meta.env.VITE_FIREBASE_API_KEY,authDomain:import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID,appId:import.meta.env.VITE_FIREBASE_APP_ID},
 /* Team emails that can open the CRM in the dashboard (also listed in firestore.rules) */
 admins:(import.meta.env.VITE_ADMIN_EMAILS||'qyrixx2026@gmail.com').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean),
 headlines:['Design with impact. Deliver at scale.','Build smarter. Innovate faster.','Turn your ideas into digital experiences.','Technology that helps your business grow.','Create. Build. Launch. Grow.'],
 sub:'QYRIXX combines thoughtful design, modern development and intelligent automation to turn ideas into digital experiences.',
 social:{X:'https://x.com/Qyrixxtech',Instagram:'https://www.instagram.com/qyrixx_com/'}};
/* Image slots: replace files in /public/assets with the same names */
export const IMG={logo:'/assets/logo.svg',about:'/assets/about.jpg',hero:'/assets/hero.svg',cat:i=>`/assets/cat-${i+1}.svg`,project:'/assets/project.svg',product:'/assets/product.svg'};
/* Visible only after login. Fields: name, desc, img (optional), url (optional) */
export const PROJECTS=[];
export const PRODUCTS=[];

/* ===== New: edit these to change the homepage and dashboard ===== */
/* Product of the week rotates automatically by calendar week through this list: [category name, service name]
   (names must match src/data.js exactly) */
/* video shown with each Product of the week (from public/assets/videos/svc/) */
/* Logo & Brand Studio prices in rupees. Keep in sync with PRICE_LOGO / PRICE_BRANDKIT in Vercel (server/pay.js decides the real amount). */
export const LOGO_PRICES={logo:499,brandkit:1499};
export const PRODUCT_VIDEOS={'Billing & Invoice Solution':'business-solutions-2','AI Chatbot Development':'ai-and-automation-1','CRM Solution':'business-solutions-1','Food Delivery App':'mobile-app-development-1','E-commerce Website':'website-development-1'};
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
/* Each category's own product videos (made with tools/media/render-services.cjs). Three per category. */
const SVC=['website-development','ui-ux-and-branding','ai-and-automation','business-solutions','mobile-app-development','digital-marketing','hosting-and-cloud','support-and-maintenance','career-services'];
const SVC_NAMES=['Website Development','UI/UX & Branding','AI & Automation','Business Solutions','Mobile App Development','Digital Marketing','Hosting & Cloud','Support & Maintenance','Career Services'];
export const SERVICE_VIDEOS_BY_CAT=Object.fromEntries(SVC.map((k,i)=>[SVC_NAMES[i],[1,2,3].map(n=>`/assets/videos/svc/${k}-${n}.mp4`)]));
export const posterOf=src=>src.includes('/videos/svc/')?src.replace(/\.mp4.*$/,'.jpg'):undefined;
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
   Placeholder boxes so the section and its animations can be seen. Replace each one with a real client's
   words (with their permission): name, role, org (business), cat (category name exactly as in src/data.js),
   svc (service name, optional), stars, q (the quote), hl (a phrase from the quote to highlight, optional),
   img (photo path, optional; initials are shown without it). The first one with featured:true is the big blue card. */
const PH='Client feedback goes here. Replace this text with what the client said about the project, the team and the result.';
export const TESTIMONIALS=[
 {name:'Client A',role:'Role',org:'Company name',cat:'Website Development',svc:'Business Website',stars:5,featured:true,q:PH+' Featured reviews can be a little longer so they fill the large card.',hl:'what the client said'},
 {name:'Client B',role:'Role',org:'Company name',cat:'Business Solutions',svc:'CRM Solution',stars:5,q:PH,hl:'the result'},
 {name:'Client C',role:'Role',org:'Company name',cat:'Website Development',svc:'E-commerce Website',stars:5,q:'Short client feedback goes here.',hl:'Short client feedback'},
 {name:'Client D',role:'Role',org:'Company name',cat:'AI & Automation',svc:'AI Chatbot Development',stars:5,q:PH,hl:'the team'},
 {name:'Client E',role:'Role',org:'Company name',cat:'Mobile App Development',svc:'Company App',stars:5,q:PH+' Add one more line here if the client wrote more.',hl:'the project'},
 {name:'Client F',role:'Role',org:'Company name',cat:'UI/UX & Branding',svc:'Logo Design',stars:5,q:'Client feedback goes here. Keep it in the client’s own words.',hl:'own words'},
 {name:'Client G',role:'Role',org:'Company name',cat:'Digital Marketing',svc:'SEO Services',stars:5,q:PH,hl:'Replace this text'},
 {name:'Client H',role:'Role',org:'Company name',cat:'Hosting & Cloud',svc:'Website Hosting Setup',stars:5,q:'Client feedback goes here.',hl:'feedback'},
 {name:'Client I',role:'Role',org:'Company name',cat:'Website Development',svc:'Portfolio Website',stars:5,q:PH,hl:'the team'},
 {name:'Client J',role:'Role',org:'Company name',cat:'Business Solutions',svc:'Billing & Invoice Solution',stars:5,q:'Client feedback goes here. Mention what changed after the project went live.',hl:'went live'},
 {name:'Client K',role:'Role',org:'Company name',cat:'AI & Automation',svc:'WhatsApp Automation',stars:5,q:PH,hl:'the result'},
 {name:'Client L',role:'Role',org:'Company name',cat:'UI/UX & Branding',svc:'Brand Identity Kit',stars:5,q:'Short client feedback goes here.',hl:'Short'},
 {name:'Client M',role:'Role',org:'Company name',cat:'Mobile App Development',svc:'Food Delivery App',stars:5,q:PH,hl:'the project'},
 {name:'Client N',role:'Role',org:'Company name',cat:'Digital Marketing',svc:'Social Media Marketing',stars:5,q:'Client feedback goes here. Keep it in the client’s own words.',hl:'own words'},
 {name:'Client O',role:'Role',org:'Company name',cat:'Support & Maintenance',svc:'Website Maintenance',stars:5,q:PH,hl:'Replace this text'},
 {name:'Client P',role:'Role',org:'Company name',cat:'Website Development',svc:'Landing Page',stars:5,q:'Client feedback goes here.',hl:'feedback'}];

/* ===== ACADEMY (shown on the About page) ===== */
export const ACADEMY={name:'Never AI Academy',status:'Now starting',
 about:'A new academy from the QYRIXX team. Learn AI, web development and automation by building real projects with mentors who ship client work every day.',
 tracks:[['AI & automation','Prompting, AI assistants, chatbots and no-code automation for real business tasks.'],
  ['Web development','HTML, CSS, JavaScript and React, from your first page to a live website.'],
  ['Real projects','Work on briefs modelled on QYRIXX client projects and build a portfolio as you learn.']],
 note:'First batches, timings and fees will be announced here. Register your interest and we will email you first.'};
