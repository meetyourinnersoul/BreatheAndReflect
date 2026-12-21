// The library list — add one entry per audio/video. The page builds cards from this.
const LIBRARY = [
  { type:"audio", section:"One-minute meditations", title:"Breathe", desc:"One breath, one true line.", src:"Sounds/meditation-1-breathe.mp3", icon:"🕯️" },
  { type:"audio", section:"One-minute meditations", title:"Let go", desc:"Releasing I could have.", src:"Sounds/meditation-2-let-go.mp3", icon:"🤍" },
  { type:"audio", section:"One-minute meditations", title:"Come back", desc:"Back to yourself, gently.", src:"Sounds/meditation-3-come-back.mp3", icon:"🌿" },
  { type:"video", section:"Watch", title:"Five Tiny Reclaims", desc:"Lessons from my 2026.", src:"https://www.instagram.com/reel/DhG11EUTZdS/", icon:"✨" },
  { type:"video", section:"Watch", title:"Kisi ke raaste mein kaante", desc:"What you plant for others, you harvest for yourself.", src:"https://www.tiktok.com/@meditateyoursoul24/video/7721435383409446157", icon:"🌿" },
  // Story meditations go here as you record them:
  // { type:"audio", section:"Story meditations", title:"...", desc:"...", src:"Sounds/story-....mp3", icon:"🕯️" },
];
function renderLibrary(){
  const host=document.getElementById("library"); if(!host) return;
  const sections=[...new Set(LIBRARY.map(i=>i.section))];
  host.innerHTML=sections.map(sec=>`<section><h2>${sec}</h2><div class="grid">`+
    LIBRARY.filter(i=>i.section===sec).map(i=> i.type==="audio"
      ? `<div class="card tool"><div class="ic">${i.icon||"🕯️"}</div><h3>${i.title}</h3><p>${i.desc}</p><audio controls src="${i.src}" style="width:100%;margin-top:14px"></audio></div>`
      : `<div class="card tool"><div class="ic">${i.icon||"✨"}</div><h3>${i.title}</h3><p>${i.desc}</p><p style="margin-top:12px"><a href="${i.src}" target="_blank" rel="noopener">Watch →</a></p></div>`
    ).join("")+`</div></section>`).join("");
}
window.addEventListener("load",renderLibrary);
