/* A published studio website, open to anyone with the link: /s/<id> */
import {useEffect,useState} from 'react';
import {useParams} from 'react-router-dom';
import {loadPublished} from '../backend';
import Site from './Site';
import './studio.css';

export default function Published({slug}){
 const p=useParams(),id=slug||p.id,[site,setSite]=useState(undefined);
 useEffect(()=>{loadPublished(id).then(setSite)},[id]);
 useEffect(()=>{if(site){document.title=site.brand||site.name;const d=document.querySelector('meta[name=description]');if(d){const h=site.sections.find(s=>s.type==='hero');d.content=h?.data?.text||site.name}}},[site]);
 if(site===undefined)return <div className="pub-miss"><p>Loading…</p></div>;
 if(!site)return <div className="pub-miss"><div><h1>This website is not available</h1><p>The link may be wrong, or the owner has taken the website offline.</p><a href="/">Go to QYRIXX</a></div></div>;
 return <><Site site={site}/><a className="pub-bar" href="/" target="_blank" rel="noopener"><img src="/assets/logo.svg" alt=""/>Made with QYRIXX</a></>;
}
