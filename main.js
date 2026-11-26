const title = "مدرسة الحسين المتطورة";
const titleNode = document.getElementById("t");
const hi = document.getElementById("hi");
const quote = document.getElementById("quote");
const clock = document.getElementById("clock");
const toast = document.getElementById("toast");
const palettes = ["classic", "ocean", "sunset", "berry"];
const paletteNames = { classic: "الألوان الأصلية", ocean: "الأزرق والفيروزي", sunset: "ألوان الغروب", berry: "البنفسجي" };
const quotes = ["العلم نورٌ يضيء لنا الطريق.", "اجتهد اليوم، لتفخر بنفسك غدًا.", "الإبداع يبدأ بفكرة صغيرة وشجاعة كبيرة.", "من جدّ وجد، ومن زرع حصد.", "بالتعاون تصبح أحلامنا أقرب.", "كل خطوة تتعلمها تقرّبك من حلمك."];
let quoteIndex = 0;
let toastTimer;
function typeTitle(){let i=0;const timer=setInterval(()=>{titleNode.textContent=title.slice(0,++i);if(i>=title.length)clearInterval(timer)},95)}
function updateGreeting(){const h=new Date().getHours();hi.textContent=`${h<12?"صباح الخير ☀️":h<18?"نهارك سعيد 🌤️":"مساء الخير 🌙"} وأهلًا بكم في`}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200)}
function nextQuote(){quote.style.opacity="0";setTimeout(()=>{quoteIndex=(quoteIndex+1)%quotes.length;quote.textContent=quotes[quoteIndex];quote.style.opacity="1"},450)}
function confetti(){const colors=["#ffe259","#ff4b5c","#4facfe","#38ef7d","#fff"];for(let i=0;i<90;i++){const e=document.createElement("i");e.className="confetti";e.style.left=`${Math.random()*100}vw`;e.style.background=colors[i%colors.length];e.style.setProperty("--drift",`${Math.random()*180-90}px`);e.style.animationDelay=`${Math.random()*.65}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),4200)}}
function party(){confetti();showToast("🎉 برافو يا ريتاج! استمري في التألق")}
function cyclePalette(){const current=document.body.dataset.theme;const next=palettes[(palettes.indexOf(current)+1)%palettes.length];document.body.dataset.theme=next;try{localStorage.setItem("makram-palette",next)}catch(_){}showToast(`🎨 ${paletteNames[next]}`)}
function toggleMode(){document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");document.getElementById("modeButton").innerHTML=`${dark?"☀":"☾"} <span>${dark?"نهاري":"ليلي"}</span>`;try{localStorage.setItem("makram-dark",dark?"1":"0")}catch(_){}}
function updateClock(){const now=new Date();clock.textContent=`${now.toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long"})} · ${now.toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"})}`}
function popSparks(x,y){for(let i=0;i<7;i++){const s=document.createElement("span");s.className="spark-pop";s.textContent=i%2?"✦":"✧";s.style.left=`${x+(Math.random()*60-30)}px`;s.style.top=`${y+(Math.random()*30-15)}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),850)}}
typeTitle();updateGreeting();quote.textContent=quotes[0];updateClock();setInterval(updateClock,1000);setInterval(updateGreeting,60000);setInterval(nextQuote,2000);
document.getElementById("quoteButton").addEventListener("click",nextQuote);document.getElementById("partyButton").addEventListener("click",party);document.getElementById("paletteButton").addEventListener("click",cyclePalette);document.getElementById("modeButton").addEventListener("click",toggleMode);
const nameButton=document.getElementById("nameButton");nameButton.addEventListener("click",e=>{popSparks(e.clientX,e.clientY);party()});
try{const savedPalette=localStorage.getItem("makram-palette");if(palettes.includes(savedPalette))document.body.dataset.theme=savedPalette;const savedMode=localStorage.getItem("makram-dark");if(savedMode!=="0"){document.body.classList.add("dark");document.getElementById("modeButton").innerHTML="☀ <span>نهاري</span>"}else{document.body.classList.remove("dark");document.getElementById("modeButton").innerHTML="☾ <span>ليلي</span>"}}catch(_){}
if(window.matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches){let last=0;document.addEventListener("pointermove",e=>{if(Date.now()-last<100)return;last=Date.now();const p=document.createElement("span");p.className="spark-pop";p.textContent="✧";p.style.left=`${e.clientX}px`;p.style.top=`${e.clientY}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),850)},{passive:true})}

// Sections glide into view as they enter the screen; cards gently follow the pointer.
const revealTargets = document.querySelectorAll(".values-section, .quote-panel");
if ("IntersectionObserver" in window) {
  revealTargets.forEach(node => node.classList.add("reveal-on-scroll"));
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealTargets.forEach(node => revealObserver.observe(node));
}
if (window.matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) {
  document.querySelectorAll(".value-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - .5;
      const y = (event.clientY - box.top) / box.height - .5;
      card.style.transform = `translateY(-5px) perspective(700px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}


// Start with a brief welcome celebration when the page opens.
setTimeout(party, 650);


