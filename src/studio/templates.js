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
  sec('contact',{title:'Find the studio',text:'Showers, lockers and parking available.',address:'Studio address, City',email:'hello@pulsefit.in',hours:'Mon–Sat, 6 am – 9 pm',cta:'Book a free class'})]),
 T('Salon & spa','Velvet',['#9d174d','#f9a8d4','#fff6f9','#2a0f1c'],'serif',[
  sec('hero',{kicker:'Hair · Skin · Nails · T. Nagar',title:'Look good, feel better',text:'Trained stylists, hygienic tools and products you can trust. Walk in or book a slot in seconds.',cta:'Book an appointment',cta2:'See services',image:P('glow'),layout:'split'}),
  sec('list',{title:'Popular services',items:[{name:'Haircut & styling',text:'Wash, cut and blow-dry',price:'₹499'},{name:'Bridal makeup',text:'Trial, HD makeup and draping',price:'₹14,999'},{name:'Hydra facial',text:'Deep cleanse and glow, 60 min',price:'₹2,499'},{name:'Gel manicure',text:'Shape, cuticle care and gel colour',price:'₹899'}]}),
  sec('features',{title:'Why clients love us',items:[{title:'Hygiene first',text:'Fresh towels and sterilised tools for every client.'},{title:'Senior stylists',text:'Ten-plus years of salon experience.'},{title:'On-time slots',text:'Your appointment starts when it should.'}]}),
  sec('gallery',{title:'Recent looks',images:[P('glow'),P('skincare'),'','']}),
  sec('testimonial',{quote:'Write what a happy client said about their visit here.',author:'Client name'}),
  sec('contact',{title:'Visit the salon',text:'Parking available. Walk-ins welcome when slots are free.',address:'Your salon address, City',email:'book@velvetsalon.in',hours:'Every day, 10 am – 9 pm',cta:'Book now'})]),
 T('Wedding & events','Mangalam Events',['#b45309','#fcd34d','#fffbf2','#231505'],'serif',[
  sec('hero',{kicker:'Weddings · Receptions · Corporate events',title:'Your celebration, planned to the last flower',text:'Venues, decor, catering, photography and guest care handled by one team, so your family can enjoy the day.',cta:'Plan my event',cta2:'Our packages',layout:'center'}),
  sec('features',{title:'What we take care of',items:[{title:'Decor & mandap',text:'Traditional and modern themes, fresh flowers.'},{title:'Catering',text:'Veg and non-veg menus for 100 to 3,000 guests.'},{title:'Guest care',text:'Travel, rooms and welcome desk for out-of-town guests.'}]}),
  sec('list',{title:'Packages',items:[{name:'Engagement',text:'Decor, sound and photography',price:'From ₹1,50,000'},{name:'Wedding',text:'Full planning, decor and coordination',price:'From ₹6,00,000'},{name:'Corporate event',text:'Venue, stage, AV and hospitality',price:'On request'}]}),
  sec('gallery',{title:'Moments we made',images:['','','','']}),
  sec('cta',{title:'Dates fill up fast',text:'Tell us your date and guest count. We reply with ideas and a budget in two days.',cta:'Check availability'})]),
 T('Hotel & homestay','Hillnest Stays',['#0f766e','#99f6e4','#f3fbf9','#0b1f1d'],'dm',[
  sec('hero',{kicker:'Kodaikanal · Valley view rooms',title:'Wake up above the clouds',text:'Cosy rooms, home-cooked breakfast and a fireplace for cold evenings. Ten minutes from the lake.',cta:'Check availability',cta2:'See rooms',image:P('house'),layout:'cover'}),
  sec('list',{title:'Rooms',items:[{name:'Deluxe double',text:'Valley view, queen bed, breakfast',price:'₹3,800 / night'},{name:'Family suite',text:'Two rooms, sit-out, breakfast for 4',price:'₹6,500 / night'},{name:'Cottage',text:'Private garden, fireplace',price:'₹7,900 / night'}]}),
  sec('features',{title:'Included with every stay',items:[{title:'Breakfast',text:'Fresh South Indian and continental breakfast.'},{title:'Free parking',text:'Covered parking for cars and bikes.'},{title:'Local guide',text:'Day trips planned by our host.'}]}),
  sec('gallery',{title:'Around the property',images:[P('house'),P('building'),'','']}),
  sec('contact',{title:'Book your stay',text:'Pay 30% to confirm. Free cancellation up to 7 days before.',address:'Your property address, City',email:'stay@hillnest.in',hours:'Check-in 1 pm · Check-out 11 am',cta:'Book now'})]),
 T('Tuition centre','BrightPath Academy',['#4338ca','#a5b4fc','#f6f7ff','#14123a'],'poppins',[
  sec('hero',{kicker:'Classes 6 – 12 · NEET · JEE',title:'Small batches. Big results.',text:'Experienced teachers, weekly tests and personal doubt-clearing so every student keeps up.',cta:'Book a free demo class',cta2:'See courses',image:P('book'),layout:'split'}),
  sec('list',{title:'Courses',items:[{name:'Class 10 board',text:'Maths, Science · 4 days a week',price:'₹2,500 / month'},{name:'Class 12 PCM',text:'Board + JEE basics',price:'₹4,000 / month'},{name:'NEET crash course',text:'90 days, daily tests',price:'₹24,000'}]}),
  sec('features',{title:'How we teach',items:[{title:'15 students per batch',text:'Every student gets attention.'},{title:'Weekly tests',text:'Reports shared with parents every Sunday.'},{title:'Online + offline',text:'Missed a class? Watch the recording.'}]}),
  sec('testimonial',{quote:'Write what a student or parent said about the classes here.',author:'Parent name'}),
  sec('contact',{title:'Visit the centre',text:'Talk to a teacher and see a class before you join.',address:'Your centre address, City',email:'admissions@brightpath.in',hours:'Mon–Sat, 7 am – 8 pm',cta:'Book a demo'})]),
 T('Law firm','Raman & Associates',['#1e293b','#c8a24a','#f8f7f4','#0f172a'],'serif',[
  sec('hero',{kicker:'Advocates · High Court of Madras',title:'Clear legal advice, firmly represented',text:'Civil, property, family and corporate matters. We explain your options in plain language before we act.',cta:'Book a consultation',cta2:'Practice areas',layout:'center'}),
  sec('features',{title:'Practice areas',items:[{title:'Property & land',text:'Title checks, registration and disputes.'},{title:'Family law',text:'Divorce, custody and succession.'},{title:'Business law',text:'Contracts, company matters and recovery.'}]}),
  sec('about',{title:'About the firm',text:'Write about the founding advocate: years of practice, courts, and the kind of cases the firm handles.',image:''}),
  sec('cta',{title:'Have a legal question?',text:'First consultation by phone or in person, with a clear fee estimate.',cta:'Talk to an advocate'}),
  sec('contact',{title:'Chambers',text:'Meetings by appointment.',address:'Your office address, City',email:'office@ramanlaw.in',hours:'Mon–Sat, 10 am – 7 pm',cta:'Book a consultation'})]),
 T('Photography studio','Frame Story',['#111111','#f97316','#fafafa','#111111'],'grotesk',[
  sec('hero',{kicker:'Weddings · Portraits · Products',title:'Photos you will want to keep forever',text:'Natural, candid photography and films for weddings, families and brands across Tamil Nadu.',cta:'Check my date',cta2:'See portfolio',image:P('vases'),layout:'cover'}),
  sec('gallery',{title:'Portfolio',images:[P('vases'),P('fashion'),P('glow'),'']}),
  sec('list',{title:'Packages',items:[{name:'Wedding candid',text:'2 photographers, edited album',price:'From ₹75,000'},{name:'Family portrait',text:'1 hour, 25 edited photos',price:'₹6,000'},{name:'Product shoot',text:'Up to 20 products, white background',price:'₹8,500'}]}),
  sec('testimonial',{quote:'Write what a couple or client said about their photos here.',author:'Client name'}),
  sec('contact',{title:'Let’s talk about your day',text:'Share your date and city; we reply within a day.',address:'Studio address, City',email:'hello@framestory.in',hours:'By appointment',cta:'Enquire now'})]),
 T('Dental clinic','SmileCare Dental',['#0284c7','#7dd3fc','#f3fbff','#082f49'],'sora',[
  sec('hero',{kicker:'Painless dentistry · Velachery',title:'A healthy smile without the fear',text:'Modern equipment, gentle dentists and clear prices for check-ups, cleaning, braces and implants.',cta:'Book a check-up',cta2:'Treatments',layout:'split'}),
  sec('list',{title:'Treatments',items:[{name:'Check-up & X-ray',text:'Full exam with digital X-ray',price:'₹500'},{name:'Cleaning & polish',text:'Scaling, polishing, 40 min',price:'₹1,200'},{name:'Clear aligners',text:'3D scan and treatment plan',price:'From ₹65,000'},{name:'Dental implant',text:'Single tooth, with crown',price:'From ₹28,000'}]}),
  sec('features',{title:'Why patients choose us',items:[{title:'Sterilised kits',text:'A sealed kit opened in front of you.'},{title:'EMI available',text:'No-cost EMI for treatments above ₹10,000.'},{title:'Evening slots',text:'Open till 9 pm for working patients.'}]}),
  sec('cta',{title:'Tooth pain right now?',text:'Same-day emergency appointments available.',cta:'Call now'}),
  sec('contact',{title:'Visit the clinic',text:'Lift access and parking available.',address:'Your clinic address, City',email:'smile@smilecare.in',hours:'Mon–Sat, 10 am – 9 pm',cta:'Book a check-up'})]),
 T('Travel agency','Yatra Trails',['#ea580c','#38bdf8','#fff8f2','#1f1206'],'poppins',[
  sec('hero',{kicker:'Holidays · Pilgrimages · Group tours',title:'Trips planned by people who have been there',text:'Hand-picked hotels, comfortable travel and a 24×7 helpline on every trip.',cta:'Plan my trip',cta2:'See packages',image:P('building'),layout:'cover'}),
  sec('list',{title:'Popular packages',items:[{name:'Kerala backwaters',text:'4 nights · houseboat stay',price:'₹18,900 / person'},{name:'Char Dham yatra',text:'11 nights · all meals',price:'₹42,500 / person'},{name:'Bali getaway',text:'5 nights · flights included',price:'₹64,000 / person'}]}),
  sec('features',{title:'Travel without worry',items:[{title:'No hidden costs',text:'Taxes and transfers included in the price.'},{title:'Verified hotels',text:'Every hotel visited by our team.'},{title:'24×7 support',text:'One phone number for the whole trip.'}]}),
  sec('testimonial',{quote:'Write what a traveller said about their trip here.',author:'Traveller name'}),
  sec('contact',{title:'Talk to a travel expert',text:'Tell us where and when; we send a plan in 24 hours.',address:'Your office address, City',email:'trips@yatratrails.in',hours:'Every day, 9 am – 9 pm',cta:'Get a quote'})]),
 T('Jewellery store','Swarna Jewels',['#a16207','#fde68a','#fffcf3','#1f1503'],'serif',[
  sec('hero',{kicker:'BIS hallmarked gold · Since 1986',title:'Jewellery for every celebration',text:'Temple, antique and everyday gold, diamonds and silver, with transparent making charges.',cta:'See collections',cta2:'Gold rate today',image:P('vases'),layout:'split'}),
  sec('features',{title:'Shop with confidence',items:[{title:'Hallmarked',text:'Every piece BIS hallmarked with HUID.'},{title:'Lifetime exchange',text:'Full value on gold exchange.'},{title:'Custom designs',text:'Made to order in 21 days.'}]}),
  sec('list',{title:'Collections',items:[{name:'Bridal sets',text:'Temple and antique necklaces',price:'Visit store'},{name:'Daily wear',text:'Chains, studs and bangles',price:'From ₹8,000'},{name:'Diamonds',text:'Certified solitaires and rings',price:'From ₹22,000'}]}),
  sec('cta',{title:'Gold savings scheme',text:'Pay monthly for 11 months; we add the 12th instalment.',cta:'Join the scheme'}),
  sec('contact',{title:'Visit the showroom',text:'Private viewing room for bridal shopping.',address:'Your showroom address, City',email:'care@swarnajewels.in',hours:'Every day, 10 am – 9 pm',cta:'Book a visit'})]),
 T('Home services','FixRight',['#16a34a','#facc15','#f6fdf8','#0b2213'],'grotesk',[
  sec('hero',{kicker:'Electrician · Plumber · AC service · Cleaning',title:'Trusted help at home, on time',text:'Verified technicians, upfront prices and 30-day service warranty. Book in one minute.',cta:'Book a service',cta2:'See prices',layout:'center'}),
  sec('list',{title:'Services & prices',items:[{name:'AC service',text:'Jet wash, gas check',price:'₹599'},{name:'Electrician visit',text:'Fan, light, switch repairs',price:'₹249'},{name:'Plumbing visit',text:'Leaks, taps, blockages',price:'₹299'},{name:'Deep home cleaning',text:'2 BHK, 5 hours, 3 people',price:'₹3,499'}]}),
  sec('features',{title:'Why FixRight',items:[{title:'Verified pros',text:'ID and background checked.'},{title:'Fixed prices',text:'Know the price before we arrive.'},{title:'30-day warranty',text:'Free re-visit if the problem comes back.'}]}),
  sec('testimonial',{quote:'Write what a customer said about the service here.',author:'Customer name'}),
  sec('contact',{title:'Book a technician',text:'Same-day slots in most areas.',address:'Service area: Your city',email:'help@fixright.in',hours:'Every day, 8 am – 8 pm',cta:'Book now'})])];

const rid=()=>Math.random().toString(36).slice(2,9);
export function siteFromTemplate(k){
 const t=TEMPLATES[k]||TEMPLATES[0];
 return {name:`${t.brand} website`,template:t.name,brand:t.brand,theme:{...t.theme},status:'draft',
  sections:t.sections.map(s=>({id:rid(),type:s.type,data:JSON.parse(JSON.stringify(s.data))}))};
}
export const newSection=type=>({id:rid(),type,data:SECTION_TYPES[type].d()});
export const dupSection=s=>({...JSON.parse(JSON.stringify(s)),id:rid()});
