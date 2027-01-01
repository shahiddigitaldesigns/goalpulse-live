// GoalPulse Live — SAMPLE data (demo). Real site: replace with licensed API feed.
// API structure example:
//   Football: GET https://api.football-data.org/v4/competitions/PL/matches  (X-Auth-Token header, server-side only)
//   Cricket:  CricketData.org / TheSportsDB endpoints (key server-side only, cache 60s)
// Never put a real API key in this file.
const MATCHES = [
 {sport:"football",league:"Premier League",minute:"67'",home:"Arsenal",away:"Chelsea",hs:2,as:1,info:"Goals: Saka 23', Ødegaard 58' • Palmer 41'",venue:"Emirates Stadium",color1:"#c8102e",color2:"#034694"},
 {sport:"football",league:"La Liga",minute:"54'",home:"Real Madrid",away:"Barcelona",hs:1,as:1,info:"El Clásico • Goals: Mbappé 31' • Yamal 49'",venue:"Santiago Bernabéu",color1:"#febe10",color2:"#a50044"},
 {sport:"football",league:"Champions League",minute:"78'",home:"Man City",away:"Bayern Munich",hs:3,as:2,info:"Goals: Haaland 12', 66' • Kane 38' (pen)",venue:"Etihad Stadium",color1:"#6cabdd",color2:"#dc052d"},
 {sport:"cricket",league:"T20 International",minute:"18.2 ov",home:"Pakistan",away:"India",hs:"176/5",as:"182/6",info:"Pakistan need 7 runs in 10 balls • Target 183",venue:"Dubai International Stadium",color1:"#046a38",color2:"#1c4fa0"},
 {sport:"cricket",league:"ODI Series",minute:"42.1 ov",home:"Australia",away:"England",hs:"289/7",as:"—",info:"Australia innings • Maxwell 84 (52)",venue:"Melbourne Cricket Ground",color1:"#f9c700",color2:"#00247d"},
 {sport:"cricket",league:"Test Championship",minute:"Day 3",home:"South Africa",away:"New Zealand",hs:"342 & 118/3",as:"301",info:"South Africa lead by 159 runs",venue:"Newlands, Cape Town",color1:"#007749",color2:"#111111"}
];
const SCHEDULE = [
 {date:"Today",time:"10:00 PM",teams:"Liverpool vs Man United",league:"Premier League • Anfield"},
 {date:"Today",time:"11:30 PM",teams:"Inter vs Juventus",league:"Serie A • San Siro"},
 {date:"Tomorrow",time:"2:00 PM",teams:"Pakistan vs Sri Lanka",league:"ODI • Lahore"},
 {date:"Tomorrow",time:"7:00 PM",teams:"India vs Australia",league:"T20I • Mumbai"},
 {date:"Sat",time:"9:00 PM",teams:"PSG vs Marseille",league:"Ligue 1 • Parc des Princes"}
];
const RESULTS = [
 {date:"FT",time:"Yesterday",teams:"Tottenham 1 – 0 Newcastle",league:"Premier League",score:"1-0"},
 {date:"FT",time:"Yesterday",teams:"Atlético Madrid 2 – 2 Sevilla",league:"La Liga",score:"2-2"},
 {date:"FT",time:"Yesterday",teams:"Pakistan 201/4 beat Bangladesh 198/8",league:"T20I • Pakistan won by 6 wickets",score:"Won"},
 {date:"FT",time:"2 days ago",teams:"England 312 beat West Indies 289",league:"ODI • England won by 23 runs",score:"Won"},
 {date:"FT",time:"2 days ago",teams:"Dortmund 4 – 1 Leipzig",league:"Bundesliga",score:"4-1"}
];
const STANDINGS = {
 football:{head:["#","Team","P","W","D","L","GD","Pts"],rows:[
  [1,"Arsenal",20,15,3,2,"+28",48,"zone"],[2,"Man City",20,14,4,2,"+26",46,"zone"],
  [3,"Liverpool",20,13,5,2,"+21",44,"zone"],[4,"Chelsea",20,11,5,4,"+14",38,"zone"],
  [5,"Tottenham",20,10,4,6,"+9",34,""],[6,"Man United",20,9,5,6,"+4",32,""],
  [18,"Burnley",20,3,4,13,"-24",13,"drop"],[19,"Sheffield Utd",20,2,3,15,"-31",9,"drop"]]},
 cricket:{head:["#","Team","P","W","L","NR","NRR","Pts"],rows:[
  [1,"India",10,8,2,0,"+1.12",16,"zone"],[2,"Pakistan",10,7,3,0,"+0.64",14,"zone"],
  [3,"Australia",10,7,3,0,"+0.41",14,"zone"],[4,"England",10,6,4,0,"+0.22",12,"zone"],
  [5,"New Zealand",10,5,5,0,"-0.08",10,""],[6,"South Africa",10,4,6,0,"-0.35",8,""],
  [9,"Bangladesh",10,2,8,0,"-1.04",4,"drop"],[10,"Sri Lanka",10,1,9,0,"-1.31",2,"drop"]]}
};
const NEWS = [
 {cat:"FOOTBALL",emoji:"⚽",bg:"linear-gradient(135deg,#0b5d34,#22e07a)",title:"Title race garam: top 3 teams mein sirf 4 points ka farq",text:"Weekend ke big matches ke baad league table aur tight ho gayi hai. Agla round decisive ho sakta hai."},
 {cat:"CRICKET",emoji:"🏏",bg:"linear-gradient(135deg,#123a8a,#2ea8ff)",title:"Pakistan ki jeet: akhri over mein match palat gaya",text:"Chase ke akhri lamhaat mein boundaries ne stadium hila diya. Series ab 1-1 barabar hai."},
 {cat:"CHAMPIONS LEAGUE",emoji:"🏆",bg:"linear-gradient(135deg,#3a1c71,#ff7a1a)",title:"Knockout draw: bare clubs aamne saamne",text:"Round of 16 mein do heavyweight ties confirm. Pehle legs February mein khele jayenge."},
 {cat:"TRANSFERS",emoji:"🔁",bg:"linear-gradient(135deg,#7a1030,#ff3b57)",title:"January window: kin players par nazar hai?",text:"Top clubs striker aur midfielder ki talash mein. Official confirmation ke baghair koi deal pakki nahi."}
];
// Official / legal watch links only. Availability depends on country & rights.
const WATCH = [
 {name:"ICC Official",desc:"International cricket fixtures, scores, highlights. Kuch regions mein ICC.tv live coverage.",url:"https://www.icc-cricket.com/icc-events"},
 {name:"FIFA Official",desc:"World Cup aur international football ki official info, fixtures aur highlights.",url:"https://www.fifa.com"},
 {name:"Premier League",desc:"Official fixtures, tables, stats aur broadcaster guide (Where to Watch).",url:"https://www.premierleague.com"},
 {name:"UEFA Official",desc:"Champions League / Europa League official match centre aur highlights.",url:"https://www.uefa.com"},
 {name:"ESPNcricinfo",desc:"Ball-by-ball commentary aur scorecards (legal score coverage).",url:"https://www.espncricinfo.com"},
 {name:"BBC Sport",desc:"Live text commentary, scores aur results — football, cricket aur zyada.",url:"https://www.bbc.com/sport"}
];
