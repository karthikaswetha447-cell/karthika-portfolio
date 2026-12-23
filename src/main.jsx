import {useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,AnimatePresence,MotionConfig,useScroll,useTransform} from 'framer-motion'
import './style.css'
const EMAIL='karthikaswetha777@gmail.com'
const GH='https://github.com/karthikaswetha447-cell'
const LI='https://www.linkedin.com/in/karthika-r-916259278'
const PIN=''
const roles=['Market Researcher','SEO Specialist','Web Designer','AI Instructor']
const pages=['About','Education','Experience','Skills','Projects','Contact']
const KITCHEN=''
const skills={
'🔍 Market Research':'Market Research,Business Data Research,Data Collection,Company Research,Business Analysis',
'💻 Web Development':'HTML,CSS,JavaScript,WordPress,Frontend Web Design,Website Development',
'🎨 Design':'UI/UX Design,Figma,Poster Designing',
'📈 SEO & Digital Marketing':'SEO & Digital Marketing,On-Page SEO,Off-Page SEO,Technical SEO,Keyword Research,Competitor Analysis,Content Creation,Link Building,Meta Title Optimization,Meta Description Optimization',
'🤖 AI & Creative Technologies':'Applied AI,AI Tools,AI Instruction,AI Video Creation,Vibe Coding',
'🗣️ Languages':'Tamil (Native),English (Working Proficiency)'}
const jobs=[
['AI Instructor','NeuroGen AI Academy','October 2026 – Present',['Working as an Applied AI Instructor.','Teaching Applied AI concepts and practical AI tool applications.','Creating educational content using AI tools.','Working on AI-powered video creation and creative content production.','Exploring AI tools and integrating them into educational workflows.','Developing practical AI learning experiences for students.']],
['SEO & WordPress Website Developer Intern','ProfiQ Digital Marketing Agency','June 2026 – August 2026',['Worked on WordPress website development.','Developed and managed WordPress websites.','Worked on on-page and off-page SEO optimization.','Created website content and performed keyword research.']],
['Web Developer Intern','Zaalima Development','Feb 2026 – May 2026',['Developed a static website using HTML, CSS and JavaScript.','Worked on basic website layout and frontend design.','Gained practical experience in web development.']],
['Market Researcher','lessburn','Oct 2024 – Jan 2026',['Analyzed company websites and collected business data, including company details, products, services, and market information.','Conducted online research and organized the data for further analysis and business requirements.']]]
const edu=[['B.E. Computer Science and Engineering','AAA College of Engineering and Technology, Sivakasi','2020 to 2024'],['HSC','The Coronation Girls Hr Sec School','2019 to 2020'],['SSLC','Karnesh Girls Higher Secondary School, Sivakasi','2017 to 2018']]
const Ext=({href,children,c=''})=><a className={c} href={href} target="_blank" rel="noreferrer" aria-label={typeof children==='string'?undefined:href}>{children}</a>
const up=(d=0)=>({initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.5,delay:d}})
function Roles(){
 const [i,set]=useState(0)
 useEffect(()=>{const t=setInterval(()=>set(n=>(n+1)%roles.length),2400);return()=>clearInterval(t)},[])
 return <div className="role"><AnimatePresence mode="wait"><motion.p key={i} {...up()} exit={{opacity:0,y:-18}}>{roles[i]}</motion.p></AnimatePresence></div>}
let seen=false
function Home(){
 const d=seen?0:1.3
 useEffect(()=>{seen=true},[])
 return <div className="hero"><div>
  <motion.h2 className="tag" initial={{opacity:0,y:40,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:1}}>Transforming Research, Creativity & AI into Digital Solutions.</motion.h2>
  <motion.div {...up(d)}><h1>Karthika R</h1><Roles/>
  <a className="btn" href="./Karthika-R-Resume.pdf" download>Download Resume</a> <a className="btn alt" href="#contact">Contact Me</a></motion.div></div>
  <motion.div className="art" initial={{opacity:0,scale:.85,x:40}} animate={{opacity:1,scale:1,x:0}} transition={{duration:.9,delay:d}}><span className="ring"/><img src="./karthika.png" alt="Karthika R" width="326" height="435"/></motion.div></div>}
const tilt=e=>{const t=e.currentTarget,r=t.getBoundingClientRect();if(e.pointerType==='mouse')t.style.transform=`perspective(800px) rotateX(${(.5-(e.clientY-r.top)/r.height)*5}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*5}deg)`}
const Card=({i=0,c='',children})=><motion.div initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><article className={'card '+c} onPointerMove={c==='project'?tilt:undefined} onPointerLeave={e=>e.currentTarget.style.transform=''}>{children}</article></motion.div>
const About=()=><Card><p className="lead">Creative and detail-oriented web developer and digital marketing professional with hands-on experience in WordPress, SEO, market research, and website analysis. Skilled in collecting and analysing business data, developing websites, creating digital content, and applying AI tools to practical tasks. Currently working in the field of Applied AI education and instruction, with an interest in combining technology, creativity, and research to develop effective digital solutions.</p></Card>
const Education=()=><div className="grid">{edu.map(([a,b,c],i)=><Card key={a} i={i}><h3>{a}</h3><p>{b}</p><small>{c}</small></Card>)}</div>
const Experience=()=><div className="line">{jobs.map(([r,c,w,l],i)=><Card key={c} i={i}><h3>{r}, {c}</h3><small>{w}</small><ul>{l.map(x=><li key={x}>{x}</li>)}</ul></Card>)}</div>
const Skills=()=><div className="grid">{Object.entries(skills).map(([g,l],i)=><Card key={g} i={i}><h3>{g}</h3><div className="tags">{l.split(',').map(x=><span key={x}>{x}</span>)}</div></Card>)}</div>
const projects=[
 ['NeuroChatBot AI','Python, Gradio, Groq API, GPT-OSS-20B','Developed an interactive AI chatbot using Python and Gradio with LLM integration through the Groq API.',['Interactive AI chatbot','LLM integration using Groq API','Developed using Python and Gradio','Code hosted on GitHub','Deployed on Render'],[['Live Demo','https://neurochatbot-ss85.onrender.com'],['GitHub',GH+'/NeurochatBot']]],
 ['SEO for Sowji Papers','SEO and content','Optimised website content and on-page SEO through keyword research, meta tag and heading updates, content creation, competitor analysis and website activities.'],
 ["Karthika's Kitchen",'HTML, CSS, JavaScript','A simple, responsive food and recipe website created using HTML, CSS, and JavaScript.',[],[['Visit Website',KITCHEN]]]]
const Projects=()=><div className="projects">{projects.map(([n,t,d,f=[],l=[]],i)=><Card key={n} i={i} c="project">
 <div className="cover">{i<2?<img src={i?'./seo.gif':'./ai-network.gif'} alt={i?'Animated SEO ranking chart':'Animated neural network'} loading="lazy"/>:<b className="food" aria-label="Food">🍲 🥗 🍰</b>}</div>
 <h3>{n}</h3><small>{t}</small><p>{d}</p>{f.length>0&&<ul>{f.map(x=><li key={x}>{x}</li>)}</ul>}
 <div className="links">{l.map(([x,h])=>h?<Ext key={x} c="btn" href={h}>{x}</Ext>:<span key={x} className="btn alt off">{x}</span>)}</div></Card>)}</div>
const Contact=()=>{
 const send=e=>{e.preventDefault();const f=new FormData(e.target)
  location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from '+f.get('name'))}&body=${encodeURIComponent(f.get('message')+'\n\nReply to: '+f.get('email'))}`}
 return <div className="contact">
  <div><p><a href={'mailto:'+EMAIL}>{EMAIL}</a></p><p><a href="tel:+91883873093">+91 883873093</a></p><p>Thiruthangal, Sivakasi, Tamil Nadu{PIN&&' – '+PIN}, India</p><p><Ext href={LI}>LinkedIn</Ext></p><p><Ext href={GH}>GitHub</Ext></p></div>
  <form className="card" onSubmit={send}><label>Your name<input name="name" required/></label><label>Your email<input name="email" type="email" required/></label><label>Message<textarea name="message" rows="4" required/></label><button className="btn">Open in email app</button></form></div>}
const views={About,Education,Experience,Skills,Projects,Contact}
const icons={GitHub:[GH,'M9 19c-5 1.5-5-2.5-7-3m14 6v-4c0-1-.3-2-1-2.500 3-.4 6-1.500 6-7a5 5 0 0 0-1.500-3.500 5 5 0 0 0-.1-3.500s-1.200-.4-3.900 1.500a13 13 0 0 0-7 0C5.800.6 4.600 1 4.600 1a5 5 0 0 0-.1 3.500A5 5 0 0 0 3 8c0 5.500 3 6.600 6 7-.700.6-1 1.500-1 2.500v4'],
 LinkedIn:[LI,'M4 9h4v12H4zM6 3v2M12 21V9m0 4c2-5 8-5 8 1v7'],Email:['mailto:'+EMAIL,'M3 5h18v14H3zM3 6l9 7 9-7']}
function App(){
 const [loading,setLoading]=useState(true),{scrollY}=useScroll(),par=useTransform(scrollY,[0,800],[0,-120])
 useEffect(()=>{const t=setTimeout(()=>setLoading(false),900);const m=e=>{document.documentElement.style.setProperty('--x',e.clientX+'px');document.documentElement.style.setProperty('--y',e.clientY+'px')};addEventListener('pointermove',m);return()=>{clearTimeout(t);removeEventListener('pointermove',m)}},[])
 const [hash,setHash]=useState(location.hash),[open,setOpen]=useState(false)
 useEffect(()=>{const f=()=>{setHash(location.hash);setOpen(false);scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
 const name=pages.find(p=>'#'+p.toLowerCase()===hash),View=views[name]
 if(loading)return <div className="loader" role="status" aria-label="Loading"><i/></div>
 return <MotionConfig reducedMotion="user">
 <div className="glow" aria-hidden="true"/>
 <motion.div className="blobs" style={{y:par}} aria-hidden="true"><i/><i/><i/></motion.div>
 <header><a href="#home" className="logo">Karthika R</a>
  <button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
  <nav className={open?'open':''}>{pages.map(n=><a key={n} href={'#'+n.toLowerCase()} className={n===name?'on':''}>{n}{n===name&&<motion.i layoutId="bar"/>}</a>)}</nav></header>
 <main><AnimatePresence mode="wait"><motion.section key={name||'home'} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} transition={{duration:.3}}>
  {View?<><h2>{name==='About'?'About me':name}</h2><View/></>:<Home/>}</motion.section></AnimatePresence></main>
 <motion.footer initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><h3>Building. Learning. Creating. Innovating.</h3>
  <div>{Object.entries(icons).map(([n,[h,p]])=><a key={n} href={h} aria-label={n} target={n==='Email'?undefined:'_blank'} rel="noreferrer"><svg viewBox="0 0 24 24"><path d={p}/></svg></a>)}</div>
  <p>© 2026 Karthika R. All rights reserved.</p></motion.footer></MotionConfig>}
createRoot(document.getElementById('root')).render(<App/>)
