import {useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'
const EMAIL='karthikaswetha777@gmail.com'
const GH='https://github.com/karthikaswetha447-cell'
const LI='https://www.linkedin.com/in/karthika-r-916259278'
const roles=['Market Researcher','SEO Specialist','Web Designer']
const skills={
 'Research and teamwork':['Market Research','Data Collection & Analysis','Competitor Research','Business Data Research','Team Collaboration'],
 'Web and design':['HTML','CSS','JavaScript','WordPress','Front-End Web Design','UI/UX Design','Wireframing & Prototyping','Figma'],
 'Digital marketing':['SEO: On-Page & Off-Page'],
 'AI, used in NeuroChatBot':['Python','Gradio','Groq API','GPT-OSS-20B','Prompt Engineering'],
 'Languages':['Tamil (Native)','English (Working Proficiency)']}
const jobs=[
 ['SEO & Web Developer','ProfiQ','Internship, present','Worked on WordPress websites and SEO, including keyword research, on-page optimization, meta tags, headings, content updates, competitor analysis, and website audits.'],
 ['Web Developer','Zaalima Development','Internship, Feb 2026 to May 2026','Developed a real-time chat application enabling users to send instant messages, create group chats, and share multimedia content.'],
 ['Market Researcher','lessburn','Oct 2024 to Jan 2026','Analyzed company websites and collected business data, including company details, products, services, and market information. Conducted online research and organized the data for further analysis and business requirements.']]
const edu=[['B.E. Computer Science and Engineering','AAA College of Engineering and Technology','2020 to 2024'],['HSC','The Coronation Girls Hr Sec School','2019 to 2020'],['SSLC','The Coronation Girls Hr Sec School','2017 to 2018']]
const Ext=({href,children,c=''})=><a className={c} href={href} target="_blank" rel="noreferrer">{children}</a>
function Typing(){
 const [s,set]=useState({i:0,n:0,del:false})
 useEffect(()=>{const w=roles[s.i],full=!s.del&&s.n===w.length
  const t=setTimeout(()=>set(full?{...s,del:true}:s.del&&s.n===0?{i:(s.i+1)%3,n:0,del:false}:{...s,n:s.n+(s.del?-1:1)}),full?1500:s.del?35:75)
  return()=>clearTimeout(t)},[s])
 return <p className="typing" aria-label={roles.join(', ')}>{roles[s.i].slice(0,s.n)}<i/></p>}
const Sec=({id,title,children})=><section id={id} className="reveal"><h2>{title}</h2>{children}</section>
function App(){
 const [open,setOpen]=useState(false)
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.08})
  document.querySelectorAll('.reveal').forEach(x=>o.observe(x));return()=>o.disconnect()},[])
 const send=e=>{e.preventDefault();const f=new FormData(e.target)
  location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from '+f.get('name'))}&body=${encodeURIComponent(f.get('message')+'\n\nReply to: '+f.get('email'))}`}
 return <>
 <header><a href="#home" className="logo">Karthika R</a>
  <button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
  <nav className={open?'open':''} onClick={()=>setOpen(false)}>{['About','Skills','Projects','Experience','Education','Contact'].map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</nav></header>
 <main>
 <div id="home" className="hero">
  <div><h1>Karthika R</h1><Typing/>
   <p>I research markets, improve websites for search and design user-focused digital experiences.</p>
   <a className="btn" href="./Karthika-R-Resume.pdf" download>Download Resume</a> <a className="btn alt" href="#contact">Contact Me</a></div>
  <div className="art"><span className="ring"/><img src="./karthika.png" alt="Karthika R" width="326" height="435"/>
   <b className="chip a">SEO</b><b className="chip b">WordPress</b><b className="chip c">AI</b></div></div>
 <Sec id="about" title="About me"><p className="lead">Creative and detail-oriented web developer and digital marketing professional with hands-on experience in WordPress, SEO, UI/UX design, market research, and website analysis. I am looking to use my technical and analytical skills to create user-focused digital experiences and contribute to meaningful business growth.</p>
  <p>I hold a B.E. in CSE, have worked as a Market Researcher, and have web development and SEO internship experience.</p></Sec>
 <Sec id="skills" title="Skills"><div className="grid">{Object.entries(skills).map(([g,l])=><article className="card" key={g}><h3>{g}</h3>{l.map((x,i)=><div className="skill" key={x}>{x}<span style={{'--d':i*.12+'s'}}/></div>)}</article>)}</div></Sec>
 <Sec id="projects" title="Projects">
  <article className="card feature"><img src="./ai-network.gif" alt="Animated neural network" loading="lazy" width="400" height="220"/>
   <div><h3>NeuroChatBot</h3><p>An AI-powered chatbot developed using Python, Gradio, Groq API and GPT-OSS-20B.</p>
   <ul>{['Interactive AI chatbot','LLM integration using Groq API','Prompt engineering','Custom system prompts and context configuration','Model parameter configuration','Structured AI responses'].map(x=><li key={x}>{x}</li>)}</ul>
   <Ext c="btn" href="https://neurochatbot-ss85.onrender.com">Live Demo</Ext> <Ext c="btn alt" href={GH+'/NeurochatBot'}>GitHub</Ext></div></article>
  <div className="grid"><article className="card"><h3>Karthika's Kitchen</h3><p>Designed and developed a responsive restaurant website using HTML and CSS, with sections for branding, menu, and visual presentation.</p></article>
  <article className="card"><h3>SEO for Sowji Papers</h3><p>Optimized website content and on-page SEO by updating keywords, meta tags and headings, and analyzed competitor websites for SEO opportunities.</p></article></div></Sec>
 <Sec id="experience" title="Experience"><div className="line">{jobs.map(([r,c,w,d])=><article className="card" key={c}><h3>{r}, {c}</h3><small>{w}</small><p>{d}</p></article>)}</div></Sec>
 <Sec id="education" title="Education"><div className="grid">{edu.map(([a,b,c])=><article className="card" key={a}><h3>{a}</h3><p>{b}</p><small>{c}</small></article>)}</div></Sec>
 <Sec id="contact" title="Contact me"><div className="contact">
  <div><p><a href={'mailto:'+EMAIL}>{EMAIL}</a></p><p><a href="tel:+91883873093">+91 883873093</a></p><p>A.Meenachipuram, Thiruthangal</p><p><Ext href={LI}>LinkedIn</Ext></p><p><Ext href={GH}>GitHub</Ext></p></div>
  <form className="card" onSubmit={send}><label>Your name<input name="name" required/></label><label>Your email<input name="email" type="email" required/></label><label>Message<textarea name="message" rows="4" required/></label><button className="btn">Open in email app</button></form></div></Sec>
 </main><footer>Karthika R</footer></>}
createRoot(document.getElementById('root')).render(<App/>)
