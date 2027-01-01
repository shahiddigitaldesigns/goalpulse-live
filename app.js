const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const initials=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
let filter="all", query="";

function card(m){
  const hw=String(m.hs)>String(m.as);
  return `<article class="card">
    <div class="card-top"><span class="league-name">${m.sport==="football"?"⚽":"🏏"} ${m.league}</span><span class="minute">● ${m.minute}</span></div>
    <div class="team-row ${hw?"winner":"loser"}"><span class="badge-sm" style="background:${m.color1}">${initials(m.home)}</span><span class="name">${m.home}</span><span class="score">${m.hs}</span></div>
    <div class="team-row ${hw?"loser":"winner"}"><span class="badge-sm" style="background:${m.color2}">${initials(m.away)}</span><span class="name">${m.away}</span><span class="score">${m.as}</span></div>
    <div class="card-foot">${m.info}<br>📍 ${m.venue} · <a href="#watch">Official watch links →</a></div>
  </article>`;
}
function renderLive(){
  const list=MATCHES.filter(m=>(filter==="all"||m.sport===filter)&&
    (m.home+" "+m.away+" "+m.league).toLowerCase().includes(query));
  $("#liveGrid").innerHTML=list.map(card).join("");
  $("#emptyMsg").hidden=list.length>0;
  $("#statLive").textContent=MATCHES.length;
}
let heroIdx=0,heroTimer;
function renderHero(){
 $("#heroSlides").innerHTML=MATCHES.map((m,i)=>`<article class="hero-slide ${i===0?"active":""}"><p class="league">${m.sport==="football"?"⚽":"🏏"} FEATURED LIVE • ${m.league.toUpperCase()}</p><div class="hero-teams"><div><span class="badge" style="background:${m.color1}">${initials(m.home)}</span><h3>${m.home}</h3></div><div class="hero-score">${m.hs}<br><small>vs ${m.as}</small></div><div><span class="badge" style="background:${m.color2}">${initials(m.away)}</span><h3>${m.away}</h3></div></div><p class="hero-minute">● LIVE • ${m.minute}</p><p class="hero-meta">${m.info}<br>📍 ${m.venue}</p></article>`).join("");
 $("#heroDots").innerHTML=MATCHES.map((_,i)=>`<button class="hero-dot ${i===0?"active":""}" data-slide="${i}" aria-label="Slide ${i+1}"></button>`).join("");
 $$("[data-slide]").forEach(d=>d.onclick=()=>showHero(+d.dataset.slide));
 clearInterval(heroTimer);heroTimer=setInterval(()=>showHero(heroIdx+1),4000);
}
function showHero(i){heroIdx=(i+MATCHES.length)%MATCHES.length;$$(".hero-slide").forEach((s,j)=>s.classList.toggle("active",j===heroIdx));$$(".hero-dot").forEach((s,j)=>s.classList.toggle("active",j===heroIdx));}
function renderCats(){const cats=[["⚽","Football","football"],["🏏","Cricket","cricket"],["🔴","Live Now","all"],["📅","Schedule",""],["✅","Results",""],["🏆","Standings",""],["📰","News",""],["📺","Watch Official",""],["⭐","Premier League","football"],["🌍","World Cricket","cricket"]];$("#categories").innerHTML=cats.map(c=>`<button class="cat-card" data-cat="${c[2]}"><span class="cat-icon">${c[0]}</span>${c[1]}</button>`).join("");$$("[data-cat]").forEach(b=>b.onclick=()=>{if(b.dataset.cat){filter=b.dataset.cat;$$("[data-filter]").forEach(x=>x.classList.toggle("active",x.dataset.filter===filter));renderLive();}document.querySelector("#live").scrollIntoView({behavior:"smooth"});});}
function renderRows(el,rows,score){
  $(el).innerHTML=rows.map(r=>`<div class="row">
    <div class="when"><strong>${r.date}</strong>${r.time}</div>
    <div class="teams">${r.teams}<small>${r.league}</small></div>
    ${score?`<div class="ft">${r.score}</div>`:`<span class="chip">Upcoming</span>`}
  </div>`).join("");
}
function renderTable(kind){
  const t=STANDINGS[kind];
  $("#standingsTable").innerHTML=
   `<tr>${t.head.map((h,i)=>`<th class="${i>1?"num":""}">${h}</th>`).join("")}</tr>`+
   t.rows.map(r=>`<tr class="${r[8]||""}">${r.slice(0,8).map((c,i)=>`<td class="${i>1?"num":""}">${i===1?"<strong>"+c+"</strong>":c}</td>`).join("")}</tr>`).join("");
}
function renderNews(){
  $("#newsGrid").innerHTML=NEWS.map(n=>`<article class="card news-card">
    <div class="news-img" style="background:${n.bg}">${n.emoji}</div>
    <div class="news-body"><span class="cat">${n.cat}</span><h3>${n.title}</h3><p>${n.text}</p></div>
  </article>`).join("");
}
function renderWatch(){
  $("#watchGrid").innerHTML=WATCH.map(w=>`<div class="card watch-card">
    <h3>${w.name}</h3><p>${w.desc}</p>
    <a href="${w.url}" target="_blank" rel="noopener noreferrer">Official site kholo ↗</a>
  </div>`).join("");
}
function renderTicker(){
  const items=MATCHES.map(m=>`<span><b>LIVE ${m.minute}</b> ${m.home} ${m.hs} – ${m.as} ${m.away} (${m.league})</span>`).join("");
  $("#tickerTrack").innerHTML=items+items;
}
$$("[data-filter]").forEach(b=>b.onclick=()=>{filter=b.dataset.filter;
  $$("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));renderLive();});
$$("[data-table]").forEach(b=>b.onclick=()=>{
  $$("[data-table]").forEach(x=>x.classList.toggle("active",x===b));renderTable(b.dataset.table);});
$("#searchInput").addEventListener("input",e=>{query=e.target.value.toLowerCase();renderLive();});
renderTicker();renderHero();renderCats();renderLive();
$("#heroPrev").onclick=()=>showHero(heroIdx-1);$("#heroNext").onclick=()=>showHero(heroIdx+1);$("#catBtn").onclick=()=>$("#catMenu").classList.toggle("open");
renderRows("#scheduleList",SCHEDULE,false);
renderRows("#resultsList",RESULTS,true);
renderTable("football");renderNews();renderWatch();
