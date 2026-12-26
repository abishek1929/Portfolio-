import {useState} from 'react'
import {Github,Linkedin,Mail,Send} from 'lucide-react'
import {profile} from './data'
const url=import.meta.env.VITE_CONTACT_ENDPOINT
export default function Contact(){
 const [err,setErr]=useState({}),[status,setStatus]=useState(''),[busy,setBusy]=useState(false)
 async function submit(e){e.preventDefault();const form=e.currentTarget,d=Object.fromEntries(new FormData(form)),x={}
  for(const k in d)if(!d[k].trim())x[k]='This field is required'
  if(d.email&&!/^\S+@\S+\.\S+$/.test(d.email))x.email='Enter a valid email address'
  if(d.message.trim()&&d.message.trim().length<10)x.message='Write at least 10 characters'
  setErr(x);setStatus('');if(Object.keys(x).length)return
  if(!url){if(profile.email){location.href=`mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message+'\n\n'+d.name+' <'+d.email+'>')}`;setStatus('Opening your email app. Press send there.')}else setStatus('Not sent: the contact form is not connected yet.');return}
  setBusy(true)
  try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});if(!r.ok)throw 0;form.reset();setStatus('Message sent.')}
  catch{setStatus('Not sent. Check your connection and try again.')}finally{setBusy(false)}}
 return <section id="contact"><h2>Get in touch</h2>
  <form noValidate onSubmit={submit} className="glass grid gap-4 p-6 md:grid-cols-2">
  {['name','email','subject','message'].map(k=><label key={k} className={'capitalize '+(k==='subject'||k==='message'?'md:col-span-2':'')}>{k}
   {k==='message'?<textarea name={k} rows="5" className="field mt-1" aria-invalid={!!err[k]}/>:<input name={k} type={k==='email'?'email':'text'} className="field mt-1" aria-invalid={!!err[k]}/>}
   {err[k]&&<span role="alert" className="text-sm text-rose-400">{err[k]}</span>}</label>)}
  <div><button className="btn primary" disabled={busy}><Send size={18}/>{busy?'Sending':'Send Message'}</button><p role="status" className="mt-3">{status}</p></div></form>
  <div className="mt-6 flex flex-wrap gap-3">{[[Github,'GitHub',profile.github],[Linkedin,'LinkedIn',profile.linkedin],[Mail,'Email',profile.email&&'mailto:'+profile.email]].map(([I,n,h])=>h?<a key={n} className="btn" href={h} target="_blank" rel="noreferrer"><I size={18}/>{n}</a>:<span key={n} className="btn opacity-40"><I size={18}/>{n} not added</span>)}</div></section>}
