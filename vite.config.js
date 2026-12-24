import {defineConfig,loadEnv} from 'vite';import react from '@vitejs/plugin-react';
/* In `npm run dev`, POST /api/lead and /api/pay run the same code as the Vercel function (server/lead.js). */
const api=()=>({name:'qyrixx-api',configureServer(server){
 const env=loadEnv(server.config.mode,process.cwd(),'');Object.assign(process.env,env);
 server.middlewares.use('/api/lead',async(req,res)=>{const m=await server.ssrLoadModule('/server/lead.js');await m.default(req,res)});
 server.middlewares.use('/api/pay',async(req,res)=>{const m=await server.ssrLoadModule('/server/pay.js');await m.default(req,res)});
}});
/* On build, write sitemap.xml and robots.txt for search engines. Set SITE_URL in Vercel if the domain changes. */
const seo=()=>({name:'qyrixx-seo',async generateBundle(){
 const {CATS}=await import('./src/data.js'),site=(process.env.SITE_URL||'https://qyrixx.vercel.app').replace(/\/$/,'');
 const paths=['/','/services','/pricing','/about','/contact','/privacy','/terms',...CATS.flatMap(c=>['/services/'+c.slug,...c.items.map(s=>`/services/${c.slug}/${s.slug}`)])];
 this.emitFile({type:'asset',fileName:'sitemap.xml',source:`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p=>`<url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`});
 this.emitFile({type:'asset',fileName:'robots.txt',source:`User-agent: *\nAllow: /\nDisallow: /app\nDisallow: /studio\nSitemap: ${site}/sitemap.xml\n`});
}});
export default defineConfig({plugins:[react(),api(),seo()]});
