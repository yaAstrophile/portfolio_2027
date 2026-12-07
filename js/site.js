/* ============================================================
   CERTIFICATE / COURSE GALLERY — EDIT THIS LIST
   ------------------------------------------------------------
   ADD: copy one object below, paste it as a new entry, and edit
        title, issuer, date, type and image.
   IMAGE: put the JPG/PNG in assets/certificates/ and use its path.
   REMOVE: delete the complete object (including its comma).
   HIDE IMAGE: use image:"" to show the course details without
               a certificate scan.
   PRIVACY: redact candidate numbers, birth dates and ID numbers
            before publishing certificate scans publicly.
   ============================================================ */
const certificateData = [
 {title:"PLC & HMI Training for Industrial Automation",issuer:"BCSIR · Pilot Plant & Process Development Centre",date:"August – November 2025",type:"Professional training",image:"assets/certificates/plc-hmi-training.jpg"},
 {title:"AI+ Prompt Engineer Level 1",issuer:"AI CERTs",date:"July 2025",type:"Professional certification",image:"assets/certificates/ai-prompt-engineer.png"},
 {title:"IEEE BECITHCON Conference",issuer:"IEEE Bangladesh Section · Southeast University",date:"November 2024",type:"Conference paper presentation",image:"assets/certificates/ieee-becithcon.jpg"},
 {title:"IEEE ICICT4SD Conference",issuer:"IEEE Bangladesh Section · Bangladesh University of Professionals",date:"September 2023",type:"Conference paper presentation",image:"assets/certificates/ieee-icict4sd.jpg"},
 {title:"IELTS Academic · Overall 6.5",issuer:"British Council",date:"March 2025",type:"English language qualification",image:"",note:"Upload a redacted copy before displaying. Remove date of birth, candidate number and other identity details."},
 {title:"Deep Learning",issuer:"Simplilearn SkillUp",date:"October 2024",type:"Online course",image:"assets/certificates/deep-learning.png"},
 {title:"Blockchain and Cryptocurrency",issuer:"Programming Hero",date:"June 2024",type:"Online course",image:"assets/certificates/blockchain-cryptocurrency.jpg"},
 {title:"Introduction to Artificial Intelligence",issuer:"Simplilearn SkillUp",date:"August 2024",type:"Online course",image:"assets/certificates/introduction-to-ai.png"},
 {title:"Python Course",issuer:"Programming Hero",date:"June 2024",type:"Online course",image:"assets/certificates/python-course.jpg"},
 {title:"Supply Chain Data Analyst",issuer:"Unilever Team · Coursera",date:"August 2026",type:"Professional certificate",image:"assets/certificates/supply-chain-data-analyst.jpg",note:"Add your certificate image as supply-chain-data-analyst.jpg."},
 {title:"Economics and International Business",issuer:"International Business Management Institute (IBMI), Berlin",date:"March 2026",type:"Professional course",image:"assets/certificates/economics-international-business.jpg",note:"Add your certificate image as economics-international-business.jpg."}
];

const grid=document.querySelector("#certificate-grid");
grid.innerHTML=certificateData.map((c,i)=>`
 <button class="certificate-card reveal" type="button" data-cert="${i}" aria-label="View ${c.title}">
  <div class="certificate-thumb">${c.image?`<img src="${c.image}" alt="${c.title} certificate" loading="lazy" onerror="this.style.display='none';this.parentElement.classList.add('missing')">`:""}${!c.image?'<div class="missing-label">CERTIFICATE IMAGE<br>NOT DISPLAYED</div>':""}</div>
  <div class="certificate-meta"><small>${c.type} · ${c.date}</small><h3>${c.title}</h3><p>${c.issuer}</p></div>
 </button>`).join("");

const lightbox=document.querySelector(".lightbox"), lbImg=lightbox.querySelector("img"), caption=lightbox.querySelector("figcaption");
let activeCert=0;
function showCert(index){
 activeCert=(index+certificateData.length)%certificateData.length;
 const c=certificateData[activeCert];
 if(!c.image){caption.textContent=`${c.title} — ${c.note||"Certificate image to be added."}`;lbImg.removeAttribute("src");lbImg.alt=c.title;return;}
 lbImg.src=c.image;lbImg.alt=c.title;caption.textContent=`${c.title} · ${c.issuer} · ${c.date}`;
}
function openCert(index){showCert(index);lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeCert(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.style.overflow="";}
grid.addEventListener("click",e=>{const card=e.target.closest("[data-cert]");if(card)openCert(Number(card.dataset.cert));});
lightbox.querySelector(".lightbox-close").addEventListener("click",closeCert);
lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>showCert(activeCert-1));
lightbox.querySelector(".lightbox-next").addEventListener("click",()=>showCert(activeCert+1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeCert();});
document.addEventListener("keydown",e=>{if(!lightbox.classList.contains("open"))return;if(e.key==="Escape")closeCert();if(e.key==="ArrowRight")showCert(activeCert+1);if(e.key==="ArrowLeft")showCert(activeCert-1);});

document.querySelector("#year").textContent=new Date().getFullYear();
const header=document.querySelector(".header");
window.addEventListener("scroll",()=>header.classList.toggle("scrolled",scrollY>30),{passive:true});
const menuBtn=document.querySelector(".menu-btn"),nav=document.querySelector(".nav");
menuBtn.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuBtn.setAttribute("aria-expanded",String(open));menuBtn.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuBtn.textContent="☰";menuBtn.setAttribute("aria-expanded","false");}));

const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
window.addEventListener("load",()=>{
 const pre=document.querySelector(".preloader");
 if(!reduced&&window.gsap){gsap.to(".preload-track i",{width:"100%",duration:.85,ease:"power2.inOut"});gsap.to(pre,{autoAlpha:0,delay:.95,duration:.6,onComplete:()=>pre.remove()});}
 else pre.remove();
 if(reduced){document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));return;}
 if(window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".hero-kicker",{y:15,opacity:0,duration:.7,delay:.3});
  gsap.from(".hero-title span",{yPercent:115,opacity:0,stagger:.15,duration:1.05,delay:.35,ease:"power4.out"});
  gsap.from(".hero-role,.hero-intro,.hero-buttons,.hero-facts",{y:22,opacity:0,stagger:.12,duration:.75,delay:.85});
  gsap.from(".portrait",{y:40,opacity:0,scale:.96,duration:1.2,delay:.45,ease:"power3.out"});
  gsap.utils.toArray(".reveal").forEach(el=>gsap.fromTo(el,{y:30,opacity:0},{y:0,opacity:1,duration:.8,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true},onComplete:()=>el.classList.add("visible")}));
 }else{
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target);}}),{threshold:.1});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
 }
 if(window.Lenis){const lenis=new Lenis({duration:1.05,smoothWheel:true});lenis.on("scroll",()=>window.ScrollTrigger?.update());if(window.gsap){gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}else{const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);}}
});
