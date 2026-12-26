import {lazy,Suspense,useEffect,useState} from 'react'
import {motion,AnimatePresence,useScroll,useMotionValue,useSpring,useMotionTemplate} from 'framer-motion'
import {Menu,X,ArrowUp,Download,Github,ExternalLink,Code2,Server,Database,Terminal,Brain} from 'lucide-react'
import {profile,about,skills,projects,timeline} from './data'
import Contact from './Contact'
const Scene=lazy(()=>import('./Scene'))
const links=['about','skills','projects','journey','contact']
const icons={Frontend:Code2,Backend:Server,Database,Programming:Terminal,'AI/ML':Brain}
function Tilt({className='',children}){const x=useSpring(0),y=useSpring(0)
 return <motion.div style={{rotateX:x,rotateY:y,transformPerspective:900}} className={'glass p-6 '+className}
  onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();y.set(((e.clientX-r.left)/r.width-.5)*12);x.set(-((e.clientY-r.top)/r.height-.5)*12)}}
  onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.div>}
const Reveal=({children})=><motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>{children}</motion.div>
export default function App(){
 const [loading,setLoading]=useState(true),[open,setOpen]=useState(false),[role,setRole]=useState(0),[filter,setFilter]=useState('All'),[top,setTop]=useState(false),[note,setNote]=useState('')
 const {scrollYProgress}=useScroll(),mx=useMotionValue(-500),my=useMotionValue(-500)
 const glow=useMotionTemplate`radial-gradient(350px at ${mx}px ${my}px,rgba(99,102,241,.2),transparent)`
 const dx=useSpring(-100,{stiffness:500,damping:35}),dy=useSpring(-100,{stiffness:500,damping:35})
 useEffect(()=>{const a=setTimeout(()=>setLoading(false),900),b=setInterval(()=>setRole(r=>(r+1)%profile.roles.length),2500)
  const m=e=>{mx.set(e.clientX);my.set(e.clientY);dx.set(e.clientX-12);dy.set(e.clientY-12)},s=()=>setTop(scrollY>600)
  addEventListener('pointermove',m);addEventListener('scroll',s)
  return()=>{clearTimeout(a);clearInterval(b);removeEventListener('pointermove',m);removeEventListener('scroll',s)}},[])
 return <>
  <AnimatePresence>{loading&&<motion.div exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center bg-[#060818]" role="status"><div className="text-center"><div className="mx-auto mb-4 h-14 w-14 animate-spin rounded-full border-4 border-violet-500 border-t-transparent"/>Loading portfolio</div></motion.div>}</AnimatePresence>
  <Suspense fallback={null}><Scene/></Suspense>
  <motion.div aria-hidden style={{background:glow}} className="pointer-events-none fixed inset-0 -z-10"/>
  <motion.div aria-hidden style={{x:dx,y:dy}} className="pointer-events-none fixed left-0 top-0 z-40 hidden h-6 w-6 rounded-full border border-blue-300 [@media(pointer:fine)]:block"/>
  <motion.div aria-hidden style={{scaleX:scrollYProgress}} className="fixed inset-x-0 top-0 z-40 h-1 origin-left bg-gradient-to-r from-blue-500 to-violet-500"/>
  <header className="fixed inset-x-3 top-3 z-30 mx-auto max-w-6xl"><nav className="glass flex items-center justify-between px-5 py-3 !bg-[#0a0e27]/80">
   <a href="#home" className="text-xl font-extrabold">Abis</a>
   <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
   <ul className={(open?'flex':'hidden')+' absolute inset-x-0 top-16 flex-col gap-4 rounded-2xl bg-[#0a0e27] p-5 capitalize md:static md:flex md:flex-row md:bg-transparent md:p-0'}>{links.map(l=><li key={l}><a href={'#'+l} onClick={()=>setOpen(false)}>{l}</a></li>)}</ul></nav></header>
  <main>
  <section id="home" className="grid min-h-screen items-center gap-10 !pt-28 md:grid-cols-2">
   <motion.div initial={{opacity:0,x:-40}} animate={{opacity:1,x:0}} transition={{delay:1}}>
    <h1 className="text-5xl font-extrabold text-white lg:text-7xl">Hi, I’m Abis.</h1>
    <div className="my-6 h-9 text-xl md:text-2xl"><AnimatePresence mode="wait"><motion.p key={role} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15}} className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">{profile.roles[role]}</motion.p></AnimatePresence></div>
    <div className="flex flex-wrap gap-3"><a href="#projects" className="btn primary">Explore My Work</a>
     {profile.resume?<a href={profile.resume} download className="btn"><Download size={18}/>Download Resume</a>:<button className="btn" onClick={()=>setNote('The resume hasn’t been added yet.')}><Download size={18}/>Download Resume</button>}</div>
    <p role="status" className="mt-3 text-sm text-slate-400">{note}</p></motion.div>
   <Tilt className="relative mx-auto w-full max-w-md !p-0">
    <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-blue-600 to-violet-600 opacity-60 blur-3xl"/>
    <img src="/abis.webp" alt="Portrait of Abis" className="relative w-full rounded-b-3xl" style={{maskImage:'linear-gradient(#000 80%,transparent)'}}/>
    {[['React','left-0 top-12'],['Node.js','right-0 top-1/4'],['Python','left-2 bottom-20'],['MongoDB','right-2 bottom-10']].map(([t,p],i)=><span key={t} className={'glass float absolute px-4 py-2 text-sm '+p} style={{animationDelay:i+'s'}}>{t}</span>)}
   </Tilt></section>
  <section id="about"><h2>About me</h2>
   <div className="mb-5 grid grid-cols-3 gap-3 text-center">{[[Object.keys(skills).length,'skill areas'],[new Set(Object.values(skills).flat().map(s=>s.name)).size,'technologies'],[profile.roles.length,'focus roles']].map(([n,l])=><Reveal key={l}><div className="glass p-4"><b className="text-4xl text-blue-400">{n}</b><p className="text-sm">{l}</p></div></Reveal>)}</div>
   <div className="grid gap-5 md:grid-cols-6">{about.map(([t,d],i)=><Tilt key={t} className={i<2?'md:col-span-3':'md:col-span-2'}><h3 className="mb-2 text-lg font-semibold text-white">{t}</h3><p>{d}</p></Tilt>)}</div></section>
  <section id="skills"><h2>Technical skills</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([c,l])=>{const I=icons[c];return <Tilt key={c}><I className="mb-3 text-violet-400"/><h3 className="mb-3 font-semibold text-white">{c}</h3><ul className="space-y-2">{l.map(s=><li key={s.name}>{s.name}{s.level!=null&&<meter className="ml-3" min="0" max="100" value={s.level}>{s.level}%</meter>}</li>)}</ul></Tilt>})}</div></section>
  <section id="projects"><h2>Projects</h2>
   <div className="mb-6 flex flex-wrap gap-2">{['All','Full Stack','AI/ML'].map(f=><button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)} className={'btn '+(f===filter?'primary':'')}>{f}</button>)}</div>
   <motion.div layout className="grid gap-5 md:grid-cols-3">{projects.filter(p=>filter==='All'||p.category===filter).map(p=><motion.div layout key={p.title} initial={{opacity:0}} animate={{opacity:1}}><Tilt className="h-full">
    {p.image?<img src={p.image} alt={p.title+' screenshot'} className="mb-4 aspect-video rounded-xl object-cover"/>:<div className="mb-4 grid aspect-video place-items-center rounded-xl bg-gradient-to-br from-blue-900 to-violet-900 text-sm">Screenshot placeholder</div>}
    <h3 className="font-semibold text-white">{p.title}</h3><p className="my-2 text-sm">{p.text}</p>
    <p className="flex flex-wrap gap-2 text-xs">{p.tags.map(t=><span key={t} className="rounded-full bg-white/10 px-3 py-1">{t}</span>)}</p>
    <div className="mt-4 flex gap-2 text-sm">{[[Github,'GitHub',p.github],[ExternalLink,'Live Demo',p.demo]].map(([I,n,h])=>h?<a key={n} href={h} target="_blank" rel="noreferrer" className="btn !px-4"><I size={16}/>{n}</a>:<button key={n} disabled title="Link not added" className="btn !px-4"><I size={16}/>{n}</button>)}</div></Tilt></motion.div>)}</motion.div></section>
  <section id="journey"><h2>Education and experience</h2><ol className="border-l-2 border-violet-500/50">{timeline.map(t=><li key={t.type} className="relative mb-6 pl-6"><span className="absolute -left-[7px] top-7 h-3 w-3 rounded-full bg-blue-400"/><Reveal><div className="glass p-5"><p className="text-sm text-blue-300">{t.type}</p><h3 className="font-semibold text-white">{t.title}</h3><p className="text-sm">{t.place}, {t.period}</p></div></Reveal></li>)}</ol></section>
  <Contact/></main>
  <footer className="p-8 text-center text-sm text-slate-400">© {new Date().getFullYear()} Abis</footer>
  {top&&<a href="#home" aria-label="Back to top" className="btn primary fixed bottom-5 right-5 z-30 !p-3"><ArrowUp/></a>}
 </>}
