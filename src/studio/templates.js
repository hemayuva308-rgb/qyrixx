/* Starting points for the website studio. Each template is a list of sections with sample content
   that the customer edits. Order matches the dashboard template cards and the demo videos. */
export const FONTS=[
 {k:'sora',n:'Sora',head:'Sora',body:'Sora',q:'Sora:wght@400;600;700;800'},
 {k:'serif',n:'Playfair + Inter',head:'Playfair Display',body:'Inter',q:'Playfair+Display:wght@600;700&family=Inter:wght@400;500;600'},
 {k:'poppins',n:'Poppins',head:'Poppins',body:'Poppins',q:'Poppins:wght@400;500;600;700'},
 {k:'dm',n:'DM Serif + DM Sans',head:'DM Serif Display',body:'DM Sans',q:'DM+Serif+Display&family=DM+Sans:wght@400;500;700'},
 {k:'grotesk',n:'Space Grotesk',head:'Space Grotesk',body:'Space Grotesk',q:'Space+Grotesk:wght@400;500;700'}];
export const PALETTES=[
 ['#e11d48','#fb7185','#fff7f8','#1a1014'],['#0ea5e9','#38bdf8','#f3fbff','#0b1b26'],['#111111','#8b5cf6','#faf8ff','#111111'],
 ['#116dff','#7dd3fc','#f5f8ff','#0b1530'],['#660016','#c3e3fc','#ffffff','#0c0c0c'],['#0f766e','#5eead4','#f3fbf9','#0b1f1d'],['#f59e0b','#38bdf8','#fffbf2','#1f1405']];

/* section types and what can be added from the "Add section" menu */
export const SECTION_TYPES={
 hero:{n:'Hero banner',d:()=>({kicker:'Welcome',title:'Your headline goes here',text:'One or two lines about what you offer and who it is for.',cta:'Get started',cta2:'Learn more',image:'',layout:'split'})},
 features:{n:'Highlights',d:()=>({title:'Why choose us',items:[{title:'First point',text:'A short line that explains it.'},{title:'Second point',text:'A short line that explains it.'},{title:'Third point',text:'A short line that explains it.'}]})},
 about:{n:'About',d:()=>({title:'About us',text:'Tell visitors your story: who you are, what you do and why you do it.',image:''})},
 list:{n:'List with prices',d:()=>({title:'What we offer',items:[{name:'Item one',text:'Short description',price:'₹499'},{name:'Item two',text:'Short description',price:'₹799'},{name:'Item three',text:'Short description',price:'₹999'}]})},
 gallery:{n:'Picture gallery',d:()=>({title:'Gallery',images:['','','','']})},
 testimonial:{n:'Customer review',d:()=>({quote:'Write what a happy customer said about you.',author:'Customer name'})},
 cta:{n:'Call to action',d:()=>({title:'Ready to get started?',text:'Tell visitors what to do next.',cta:'Contact us'})},
 contact:{n:'Contact',d:()=>({title:'Visit or contact us',text:'We reply within one working day.',address:'Your street address, City',email:'hello@yourbusiness.in',hours:'Mon–Sat, 10 am – 7 pm',cta:'Send a message'})}};

const sec=(type,data)=>({type,data:{...SECTION_TYPES[type]?.d?.(),...data}});
const T=(name,brand,pal,font,sections)=>({name,brand,theme:{primary:pal[0],accent:pal[1],bg:pal[2],ink:pal[3],font,radius:16},sections});

/* pictures that come with the templates (public/assets/studio/) */
const P=n=>`/assets/studio/${n}.jpg`;

export const TEMPLATES=[
 T('Restaurant','Saffron',PALETTES[0],'serif',[
  sec('hero',{kicker:'Family kitchen · Anna Nagar, Chennai',title:'Fresh food, cooked the way you remember',text:'Home-style meals made every morning with seasonal ingredients. Dine in, take away or order for delivery.',cta:'See the menu',cta2:'Book a table',image:P('pastry'),layout:'split'}),
  sec('features',{title:'Why guests come back',items:[{title:'Fresh every day',text:'Vegetables and spices bought every morning from the local market.'},{title:'Family recipes',text:'Dishes passed down for three generations.'},{title:'Fast delivery',text:'Hot food at your door in about 30 minutes.'}]}),
  sec('list',{title:'Our menu',items:[{name:'South Indian meals',text:'Rice, sambar, rasam, two poriyal, curd, payasam',price:'₹180'},{name:'Chicken biryani',text:'Seeraga samba rice, raita, brinjal curry',price:'₹260'},{name:'Ghee roast dosa',text:'Crispy dosa, potato masala, three chutneys',price:'₹110'},{name:'Filter coffee',text:'Strong, frothy, made fresh',price:'₹40'}]}),
  sec('gallery',{title:'From our kitchen',images:[P('croissants'),P('pastry'),'','']}),
  sec('testimonial',{quote:'Write what a regular guest said about your food here.',author:'Guest name'}),
  sec('contact',{title:'Visit us',text:'Walk in, call ahead or order online.',address:'12, 2nd Avenue, Anna Nagar, Chennai',email:'hello@saffron.in',hours:'Every day, 11 am – 11 pm',cta:'Book a table'})]),
 T('Bakery & café','Crumb & Co.',['#9a3412','#fbbf24','#fffaf2','#1c1006'],'dm',[
  sec('hero',{kicker:'Baked fresh at 6 am',title:'Butter croissants, sourdough and good coffee',text:'A neighbourhood bakery with small batches, real butter and no shortcuts. Order before 10 pm for next-morning pickup.',cta:'Order for pickup',cta2:'Our bakes',image:P('croissants'),layout:'split'}),
  sec('list',{title:'Today at the counter',items:[{name:'Butter croissant',text:'72-hour laminated dough, French butter',price:'₹120'},{name:'Almond danish',text:'Frangipane, toasted almonds',price:'₹160'},{name:'Country sourdough',text:'48-hour ferment, 800 g loaf',price:'₹240'},{name:'Cappuccino',text:'Single-origin beans from Chikmagalur',price:'₹150'}]}),
  sec('gallery',{title:'Fresh out of the oven',images:[P('pastry'),P('croissants'),'','']}),
  sec('features',{title:'Custom orders',items:[{title:'Birthday cakes',text:'Eggless options, 2 days’ notice.'},{title:'Office boxes',text:'Pastry boxes for 10 to 200 people.'},{title:'Weekend brunch',text:'Reserve a table for Saturday or Sunday.'}]}),
  sec('contact',{title:'Find the bakery',text:'Free parking on the street. Dogs welcome on the patio.',address:'4, Besant Avenue, Adyar, Chennai',email:'orders@crumbandco.in',hours:'Tue–Sun, 7 am – 9 pm',cta:'Place an order'})]),
 T('Clinic','CareWell',PALETTES[1],'sora',[
  sec('hero',{kicker:'Family health clinic',title:'Care you can trust, close to home',text:'Experienced doctors, short waiting times and clear advice for the whole family.',cta:'Book an appointment',cta2:'Our services',layout:'center'}),
  sec('features',{title:'How we care for you',items:[{title:'Same-day visits',text:'Book in the morning, see a doctor the same day.'},{title:'Clear advice',text:'We explain every test and treatment in plain words.'},{title:'Family records',text:'Your history in one place for every visit.'}]}),
  sec('list',{title:'Services & fees',items:[{name:'General consultation',text:'Check-ups, fever, cold and everyday care',price:'₹400'},{name:'Child health',text:'Vaccinations and growth check-ups',price:'₹500'},{name:'Full body check-up',text:'Blood tests, ECG and doctor review',price:'₹1,999'},{name:'Home visit',text:'Within 5 km, by appointment',price:'₹900'}]}),
  sec('about',{title:'Meet the doctor',text:'Write about the lead doctor: qualifications, years of experience and what patients can expect at their first visit.'}),
  sec('cta',{title:'Need to see a doctor today?',text:'Call before 12 noon for a same-day appointment.',cta:'Call the clinic'}),
  sec('contact',{title:'Book a visit',text:'Choose a time that suits you. We confirm by SMS.',address:'Your clinic address, City',email:'appointments@carewell.in',hours:'Mon–Sat, 9 am – 8 pm',cta:'Book an appointment'})]),
 T('Skincare brand','Lumière',['#be185d','#f9a8d4','#fff7fa','#2a0f1c'],'serif',[
  sec('hero',{kicker:'Clean skincare · Made in India',title:'Radiant skin, real confidence',text:'Gentle formulas with niacinamide, ceramides and botanical extracts. Dermatologist-tested and cruelty-free.',cta:'Shop bestsellers',cta2:'Find your routine',image:P('skincare'),layout:'split'}),
  sec('list',{title:'Bestsellers',items:[{name:'Radiance face serum',text:'10% niacinamide · 30 ml',price:'₹1,299'},{name:'Gentle cleanser',text:'Chamomile & aloe · 150 ml',price:'₹649'},{name:'Dew boost moisturiser',text:'Ceramides & hyaluronic acid · 50 g',price:'₹899'}]}),
  sec('features',{title:'What goes in, and what never does',items:[{title:'Clean ingredients',text:'No parabens, sulphates or added fragrance.'},{title:'Tested on skin',text:'Patch-tested on Indian skin types.'},{title:'Recyclable packs',text:'Glass bottles and paper boxes.'}]}),
  sec('gallery',{title:'#GlowWithLumière',images:[P('glow'),P('skincare'),'','']}),
  sec('testimonial',{quote:'Write what a customer said about the products here.',author:'Customer name'}),
  sec('cta',{title:'Free shipping over ₹999',text:'Cash on delivery and easy 7-day returns.',cta:'Shop now'})]),
 T('Clothing store','Atelier',PALETTES[2],'dm',[
  sec('hero',{kicker:'New season · Autumn edit',title:'Clothes made to be lived in',text:'Soft fabrics, honest prices and fits that work every day.',cta:'Shop new arrivals',cta2:'Our story',image:P('fashion'),layout:'cover'}),
  sec('list',{title:'New arrivals',items:[{name:'Linen shirt',text:'Breathable linen in five colours',price:'₹1,499'},{name:'Bucket hat',text:'Washed cotton canvas',price:'₹799'},{name:'Wide-leg trousers',text:'High-rise, soft drape',price:'₹1,799'}]}),
  sec('gallery',{title:'The lookbook',images:[P('fashion'),'','','']}),
  sec('about',{title:'Our story',text:'Tell customers who makes your clothes, where the fabric comes from and what makes your store different.',image:P('fashion')}),
  sec('contact',{title:'Visit the store',text:'Try everything on before you buy.',address:'Your store address, City',email:'hello@atelier.in',hours:'Tue–Sun, 11 am – 9 pm',cta:'Get directions'})]),
 T('Real estate','Haven',PALETTES[3],'sora',[
  sec('hero',{kicker:'Homes in your city',title:'Find a home that fits your life',text:'Verified listings, honest advice and help with every step from site visit to keys.',cta:'View homes',cta2:'Talk to an agent',image:P('building'),layout:'split'}),
  sec('list',{title:'Featured homes',items:[{name:'2 BHK apartment · Porur',text:'1,050 sq ft · near metro · ready to move',price:'₹68 L'},{name:'3 BHK villa · ECR',text:'1,850 sq ft · private garden · gated community',price:'₹1.4 Cr'},{name:'Studio · OMR',text:'520 sq ft · furnished · for rent',price:'₹18,000/mo'}]}),
  sec('features',{title:'Why buy with us',items:[{title:'Verified listings',text:'Every document checked before we list.'},{title:'Site visits',text:'We take you to every home you shortlist.'},{title:'Loan help',text:'We work with leading banks for you.'}]}),
  sec('gallery',{title:'Recent projects',images:[P('building'),P('house'),'','']}),
  sec('contact',{title:'Talk to an agent',text:'Tell us your budget and area; we send matching homes within a day.',address:'Your office address, City',email:'homes@haven.in',hours:'Every day, 9 am – 7 pm',cta:'Request a call back'})]),
 T('Interior studio','Forma',['#3f3f2e','#a3b18a','#f7f6f1','#1c1c14'],'grotesk',[
  sec('hero',{kicker:'Interior design studio',title:'Calm, useful spaces for the way you live',text:'Homes, cafés and offices designed end to end: layout, materials, furniture and site supervision.',cta:'See projects',cta2:'Book a consultation',image:P('vases'),layout:'cover'}),
  sec('features',{title:'How a project runs',items:[{title:'1. Visit & brief',text:'We measure the space and listen.'},{title:'2. Design',text:'3D views and a fixed quote.'},{title:'3. Build',text:'Our team supervises every day on site.'}]}),
  sec('gallery',{title:'Selected work',images:[P('vases'),P('house'),P('building'),'']}),
  sec('list',{title:'Services',items:[{name:'Full home interiors',text:'2 & 3 BHK, 10–12 weeks',price:'from ₹6 L'},{name:'Modular kitchen',text:'Design, make and install',price:'from ₹1.8 L'},{name:'Design consultation',text:'2 hours at your home',price:'₹2,500'}]}),
  sec('contact',{title:'Start your project',text:'Send us your floor plan and a few photos.',address:'Studio address, City',email:'studio@forma.in',hours:'Mon–Sat, 10 am – 6 pm',cta:'Book a consultation'})]),
 T('Car showroom','Velocity Motors',['#dc2626','#f87171','#f8fafc','#0b0b0f'],'grotesk',[
  sec('hero',{kicker:'Showroom · Service · Finance',title:'Drive home your next car this week',text:'New and certified pre-owned cars, transparent pricing and quick loan approval.',cta:'Book a test drive',cta2:'View cars',image:P('car'),layout:'center'}),
  sec('list',{title:'In the showroom',items:[{name:'Sports coupé',text:'2.0 L turbo · automatic · 0–100 in 6.1 s',price:'₹48 L'},{name:'Family SUV',text:'7 seats · diesel · 6 airbags',price:'₹19.5 L'},{name:'City hatchback',text:'CNG option · 22 km/l',price:'₹7.2 L'}]}),
  sec('features',{title:'Why buy here',items:[{title:'Certified pre-owned',text:'140-point check and 1-year warranty.'},{title:'Loans in 24 hours',text:'Tie-ups with 9 banks.'},{title:'Doorstep service',text:'Pickup and drop for every service.'}]}),
  sec('cta',{title:'Exchange your old car',text:'Get a fair price in 30 minutes at the showroom.',cta:'Get a quote'}),
  sec('contact',{title:'Visit the showroom',text:'Test drives every day, including Sunday.',address:'Showroom address, City',email:'sales@velocitymotors.in',hours:'Every day, 9 am – 8 pm',cta:'Book a test drive'})]),
 T('Agency','Orbit',PALETTES[4],'grotesk',[
  sec('hero',{kicker:'Creative studio',title:'Brands, websites and campaigns that get noticed',text:'A small team of designers and developers who care about your results.',cta:'See our work',cta2:'Start a project',image:P('book'),layout:'center'}),
  sec('features',{title:'What we do',items:[{title:'Brand identity',text:'Logos, colours and guidelines.'},{title:'Websites',text:'Fast, mobile-friendly websites.'},{title:'Marketing',text:'Social media and ad campaigns.'}]}),
  sec('gallery',{title:'Recent work',images:[P('book'),P('icons'),P('glow'),'']}),
  sec('about',{title:'How we work',text:'Describe your process: a discovery call, a written proposal, design rounds and a launch plan.'}),
  sec('cta',{title:'Have a project in mind?',text:'Tell us about it and get a proposal in two days.',cta:'Start a project'}),
  sec('contact',{title:'Say hello',address:'Studio address, City',email:'hello@orbit.studio',hours:'Mon–Fri, 10 am – 7 pm'})]),
 T('Portfolio','Folio',PALETTES[2].map((c,i)=>i===0?'#0f172a':i===1?'#a78bfa':c),'sora',[
  sec('hero',{kicker:'Designer & developer',title:'Hi, I design and build digital products',text:'I help start-ups and small businesses turn ideas into clear, usable websites and apps.',cta:'See my work',cta2:'Download CV',image:P('icons'),layout:'split'}),
  sec('gallery',{title:'Selected work',images:[P('book'),P('icons'),P('glow'),P('vases')]}),
  sec('about',{title:'About me',text:'Write a few lines about your background, the tools you use and the kind of work you enjoy.'}),
  sec('list',{title:'Experience',items:[{name:'Product designer',text:'Company name · 2023 – now',price:''},{name:'UI developer',text:'Company name · 2021 – 2023',price:''},{name:'Freelance',text:'Websites for local businesses · 2019 – 2021',price:''}]}),
  sec('contact',{title:'Let’s work together',text:'I reply to every message within a day.',address:'',email:'you@email.com',hours:'',cta:'Email me'})]),
 T('School','Bright',PALETTES[6],'poppins',[
  sec('hero',{kicker:'Admissions open 2025–26',title:'A happy place to learn and grow',text:'Small classes, caring teachers and a curriculum that builds confidence.',cta:'Apply now',cta2:'Visit the campus',image:P('house'),layout:'split'}),
  sec('features',{title:'Why parents choose us',items:[{title:'Small classes',text:'25 children per class, two teachers.'},{title:'Activities',text:'Sports, music, art and clubs.'},{title:'Safe campus',text:'CCTV, GPS buses and trained staff.'}]}),
  sec('list',{title:'Programs',items:[{name:'Kindergarten',text:'Ages 3–5 · play-based learning',price:''},{name:'Primary school',text:'Grades 1–5',price:''},{name:'Middle school',text:'Grades 6–8',price:''}]}),
  sec('cta',{title:'Visit us on Saturday',text:'Campus tours every Saturday at 10 am.',cta:'Book a tour'}),
  sec('contact',{title:'Admissions',text:'Book a campus visit or ask about fees.',address:'School address, City',email:'admissions@brightschool.in',hours:'Mon–Fri, 9 am – 4 pm',cta:'Enquire now'})]),
 T('Fitness studio','Pulse',['#16a34a','#bef264','#f7fee7','#0b1406'],'poppins',[
  sec('hero',{kicker:'Strength · Yoga · HIIT',title:'Get stronger in 45 minutes, three times a week',text:'Small-group classes with coaches who know your name. First class is free.',cta:'Book a free class',cta2:'See the timetable',layout:'center'}),
  sec('list',{title:'Memberships',items:[{name:'Drop-in class',text:'Any one class',price:'₹500'},{name:'Monthly unlimited',text:'All classes, open gym',price:'₹3,499'},{name:'Personal training',text:'8 sessions with one coach',price:'₹8,000'}]}),
  sec('features',{title:'This week’s classes',items:[{title:'Morning strength',text:'Mon / Wed / Fri · 6:30 am'},{title:'Power yoga',text:'Tue / Thu · 7:00 am & 6:30 pm'},{title:'HIIT 30',text:'Daily · 7:30 pm'}]}),
  sec('testimonial',{quote:'Write what a member said about your classes here.',author:'Member name'}),
  sec('contact',{title:'Find the studio',text:'Showers, lockers and parking available.',address:'Studio address, City',email:'hello@pulsefit.in',hours:'Mon–Sat, 6 am – 9 pm',cta:'Book a free class'})])];

const rid=()=>Math.random().toString(36).slice(2,9);
export function siteFromTemplate(k){
 const t=TEMPLATES[k]||TEMPLATES[0];
 return {name:`${t.brand} website`,template:t.name,brand:t.brand,theme:{...t.theme},status:'draft',
  sections:t.sections.map(s=>({id:rid(),type:s.type,data:JSON.parse(JSON.stringify(s.data))}))};
}
export const newSection=type=>({id:rid(),type,data:SECTION_TYPES[type].d()});
export const dupSection=s=>({...JSON.parse(JSON.stringify(s)),id:rid()});
