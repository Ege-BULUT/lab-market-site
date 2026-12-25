/* Lab Market web demo */window.DEMO=["water","lava","ice","sand","oil","honey","flour","corn","jelly","slime","soap","soda","vinegar","wood","stone","cat","hole","baby"];(()=>{const ke={GAS:0,GRAIN:1,SMOOTH:2,CLEAR:3},Ne={LIQ:1,BRITTLE:2,GAS:4,GRAN:8,CAT:16,BLAST:32},P=[null],w={},se=48;function q(e,t,o,i,s){const r={key:e,tr:t,en:o,aisle:i,form:"pour",rho:1,vol:1,K:24e3,G:0,y:0,fr:0,nu:0,relax:1e4,melt:1e5,mr:1,cool:.02,cond:.5,lo:null,hi:null,ign:1e5,burn:0,bheat:0,ash:null,grav:1,tough:1.25,flags:0,sub:3,col:"#ffffff",kind:ke.SMOOTH,rough:.5,metal:0,scat:0,rad:1,absb:[0,0,0],em:0,t0:20,snd:"goo",...s};w[e]=P.length,P.push(r)}const{LIQ:J,BRITTLE:ze,GRAN:D,CAT:Et,BLAST:Nt}=Ne,{GRAIN:ne,SMOOTH:O,CLEAR:K}=ke;q("water","Su","Water",1,{flags:J,nu:1,kind:K,col:"#cfeef2",absb:[.085,.024,.016],rough:.04,lo:[-1,"ice"],hi:[100,"steam"],cond:.8,snd:"liq"}),q("ice","Buz","Ice",4,{form:"cube",rho:.92,K:18e3,G:15e3,y:5200,flags:ze,tough:1.12,kind:K,col:"#e4f6ff",absb:[.07,.025,.015],scat:.09,rough:.12,t0:-18,hi:[1,"water"],cond:.5,cool:.004,snd:"crack"}),q("snow","Kar","Snow",2,{rho:.45,K:9e3,G:7e3,y:420,fr:.75,flags:D,kind:O,col:"#f4f8ff",rough:.95,t0:-8,hi:[2,"water"],cool:.002,cond:.3,snd:"soft"}),q("steam","Buhar","Steam",0,{rho:.05,flags:Ne.GAS,kind:ke.GAS,col:"#eef4f6",grav:-.5,cool:.25,t0:110,snd:"air"}),q("sand","Kum","Sand",2,{rho:1.5,K:2e4,G:15e3,y:0,fr:.85,flags:D,kind:ne,col:"#d9a860",rough:.9,hi:[820,"glass"],cond:.35,snd:"grain",rad:.72}),q("glass","Cam","Glass",4,{form:"ball",rho:2.2,K:19e3,G:17e3,y:5200,flags:ze,tough:1.1,nu:40,melt:700,mr:90,kind:K,col:"#dff5ea",absb:[.075,.02,.045],rough:.02,cond:.35,snd:"crack"}),q("stone","Ta\u015F","Stone",4,{form:"cube",rho:2.4,K:19e3,G:18e3,y:8200,flags:ze,tough:1.12,kind:O,col:"#77787c",rough:.85,hi:[1050,"lava"],cond:.35,snd:"crack"}),q("lava","Lav","Lava",1,{sub:4,rho:2.3,K:19e3,flags:J,nu:38,kind:O,col:"#2b1512",rough:.7,t0:1250,lo:[610,"stone"],cool:.0016,cond:.55,em:1,snd:"goo"}),q("wood","Odun","Wood",4,{form:"plank",rho:.62,K:19e3,G:17e3,y:9e3,flags:ze,tough:1.2,kind:O,col:"#a8703c",rough:.8,ign:290,burn:.01,bheat:26,ash:"charcoal",cond:.22,snd:"wood"}),q("charcoal","K\xF6m\xFCr","Charcoal",0,{rho:.5,K:15e3,G:12e3,y:700,fr:.7,flags:D,kind:ne,col:"#1f1d1f",rough:.85,ign:420,burn:.004,bheat:18,ash:"ash",cond:.3,snd:"crack",rad:1}),q("ash","K\xFCl","Ash",0,{rho:.4,K:8e3,G:5e3,y:30,fr:.55,flags:D,kind:ne,col:"#a5a19e",rough:1,snd:"soft",rad:.75}),q("smoke","Duman","Smoke",0,{rho:.05,flags:Ne.GAS,kind:ke.GAS,col:"#4a4648",grav:-.42,cool:.2,t0:200,snd:"air"}),q("oil","Ya\u011F","Oil",1,{rho:.8,flags:J,nu:6,kind:K,col:"#f5c531",absb:[.012,.07,.42],rough:.03,ign:330,burn:.012,bheat:34,ash:"smoke",cond:.4,snd:"liq"}),q("honey","Bal","Honey",1,{sub:5,rho:1.35,flags:J,nu:70,kind:K,col:"#f0981a",absb:[.02,.17,.75],scat:.05,rough:.05,hi:[190,"caramel"],cond:.3,snd:"goo"}),q("butter","Tereya\u011F\u0131","Butter",3,{form:"cube",rho:.93,K:19e3,G:1e4,y:2500,relax:90,nu:5,melt:36,mr:7,kind:O,col:"#f7d766",rough:.38,scat:.5,t0:8,cool:.008,ign:420,burn:.008,bheat:24,ash:"smoke",cond:.5,snd:"goo"}),q("choco","\xC7ikolata","Chocolate",3,{form:"bar",rho:1.2,K:19e3,G:14e3,y:5600,flags:ze,tough:1.15,nu:26,melt:38,mr:6,kind:O,col:"#4a2413",rough:.26,scat:.15,t0:16,cool:.012,hi:[260,"charcoal"],cond:.5,snd:"crack"}),q("sugar","\u015Eeker","Sugar",2,{rho:1.3,K:19e3,G:13e3,fr:.8,flags:D,kind:ne,col:"#fbf7f2",rough:.35,hi:[165,"caramel"],cond:.55,snd:"grain",rad:.7}),q("caramel","Karamel","Caramel",0,{rho:1.35,K:19e3,G:12e3,y:4700,flags:ze,tough:1.15,relax:20,nu:45,melt:90,mr:45,kind:K,col:"#c25a10",absb:[.07,.36,1.1],scat:.04,rough:.05,hi:[330,"charcoal"],cond:.4,snd:"goo"}),q("flour","Un","Flour",2,{rho:.7,K:12e3,G:8e3,y:120,fr:.7,flags:D,kind:O,col:"#f3ead9",rough:1,ign:380,burn:.09,bheat:45,ash:"smoke",cond:.3,snd:"soft"}),q("dough","Hamur","Dough",3,{form:"ball",rho:1.05,K:18e3,G:5200,y:1500,relax:14,kind:O,col:"#eed9ae",rough:.7,scat:.4,hi:[150,"bread"],cond:.4,snd:"goo"}),q("bread","Ekmek","Bread",0,{rho:.42,vol:1.7,K:8e3,G:7e3,y:1900,relax:60,kind:O,col:"#c98a43",rough:.9,scat:.15,hi:[330,"charcoal"],cond:.25,snd:"soft"}),q("corn","M\u0131s\u0131r","Corn",2,{rho:1.2,K:19e3,G:14e3,fr:.6,flags:D,kind:ne,col:"#f2a71b",rough:.3,hi:[165,"popcorn"],cond:.5,snd:"grain",rad:1.15}),q("popcorn","Patlam\u0131\u015F m\u0131s\u0131r","Popcorn",0,{rho:.16,vol:4.2,K:9e3,G:6e3,y:60,fr:.6,flags:D,kind:ne,col:"#fff3d2",rough:.85,hi:[340,"charcoal"],cond:.12,snd:"pop",rad:1.08}),q("jelly","J\xF6le","Jelly",3,{sub:4,form:"cube",rho:1.03,K:2e4,G:4300,kind:K,col:"#f0246a",absb:[.02,.42,.2],scat:.07,rough:.05,melt:75,mr:14,nu:5,cond:.4,tough:1.5,snd:"goo"}),q("slime","Slime","Slime",3,{form:"ball",rho:1.08,K:19e3,G:3600,y:40,relax:2.4,kind:K,col:"#5fd21c",absb:[.32,.03,.6],scat:.16,rough:.06,cond:.35,tough:1.6,snd:"goo"}),q("soap","Deterjan","Dish soap",1,{rho:1.02,flags:J,nu:18,kind:K,col:"#2aa7e0",absb:[.4,.08,.02],scat:.06,rough:.03,cond:.5,snd:"liq"}),q("foam","K\xF6p\xFCk","Foam",0,{rho:.1,vol:3,K:7e3,G:2600,y:380,relax:12,kind:O,col:"#f2f7fb",rough:.55,scat:.5,hi:[115,"steam"],cond:.1,snd:"soft"}),q("soda","Karbonat","Baking soda",2,{rho:1.1,K:16e3,G:11e3,y:40,fr:.7,flags:D,kind:O,col:"#fdfdfd",rough:.95,cond:.4,snd:"soft"}),q("vinegar","Sirke","Vinegar",1,{flags:J,nu:1,kind:K,col:"#d9b46a",absb:[.05,.12,.3],rough:.04,hi:[102,"steam"],cond:.8,snd:"liq"}),q("acid","Lavabo a\xE7\u0131c\u0131","Drain opener",1,{rho:1.1,flags:J,nu:1.5,kind:K,col:"#c6ff1a",absb:[.16,.01,.5],scat:.05,rough:.04,em:.16,cond:.6,snd:"liq"}),q("gold","Alt\u0131n","Gold",4,{sub:4,form:"bar",rho:4.6,K:2e4,G:14e3,y:4600,relax:200,nu:4,melt:480,mr:40,kind:O,col:"#ffbe3d",rough:.2,metal:1,cond:1,cool:.002,snd:"metal"}),q("rubber","Lastik","Rubber",4,{sub:5,form:"ball",rho:1.05,K:21e3,G:1e4,kind:O,col:"#e2432a",rough:.5,tough:1.8,ign:360,burn:.006,bheat:26,ash:"smoke",cond:.15,snd:"rubber"}),q("powder","Barut","Gunpowder",2,{rho:1,K:17e3,G:12e3,fr:.7,flags:D,kind:ne,col:"#3a3a40",rough:.7,hi:[210,"blast"],cond:.5,snd:"grain",rad:.72}),q("blast","Patlama","Blast",0,{rho:.5,vol:5.5,K:21e3,flags:Nt,kind:O,col:"#ffcf6a",t0:900,em:1,cond:1,snd:"air"}),q("nitro","S\u0131v\u0131 azot","Liquid nitrogen",1,{rho:.8,flags:J,nu:.6,kind:K,col:"#dfeaff",absb:[.05,.03,.01],scat:.08,rough:.05,t0:-196,hi:[-120,"smokeless"],cool:.0012,cond:1,snd:"liq"}),q("smokeless","So\u011Fuk sis","Cold fog",0,{rho:.05,flags:Ne.GAS,kind:ke.GAS,col:"#dfeaf5",grav:.1,cool:.2,t0:-80,snd:"air"}),q("cement","\xC7imento","Cement",2,{rho:1.4,K:17e3,G:12e3,y:30,fr:.75,flags:D,kind:O,col:"#9a9d9b",rough:1,cond:.35,snd:"soft"}),q("candy","Patlayan \u015Feker","Popping candy",2,{rho:1.2,K:18e3,G:12e3,fr:.7,flags:D,kind:ne,col:"#c23bd6",rough:.2,hi:[140,"caramel"],cond:.4,snd:"pop",rad:.85}),q("ksand","Kinetik kum","Kinetic sand",3,{form:"cube",rho:1.4,K:19e3,G:13e3,y:1750,fr:.35,relax:120,kind:O,col:"#4f7fd9",rough:.95,hi:[820,"glass"],cond:.3,snd:"soft"}),q("salt","Tuz","Salt",2,{rho:1.5,K:19e3,G:13e3,fr:.8,flags:D,kind:ne,col:"#f0f3f5",rough:.3,cond:.4,snd:"grain",rad:.62}),q("monday","Pazartesi","Monday",5,{rho:3,K:17e3,G:6e3,y:700,relax:5,kind:O,col:"#5c6670",rough:.92,grav:1.3,cond:.1,snd:"goo"}),q("upjam","Yukar\u0131 Re\xE7eli","Up Jam",5,{rho:.9,flags:J,nu:40,kind:K,col:"#7a3cff",absb:[.22,.5,.03],scat:.08,rough:.05,grav:-.55,cond:.3,snd:"goo"}),q("midas","Midas Kremi","Midas Cream",5,{sub:4,form:"ball",rho:1.2,K:18e3,G:3e3,y:220,relax:20,kind:O,col:"#ffe9b0",rough:.25,metal:.35,scat:.3,cond:.4,snd:"goo"}),q("cat","S\u0131v\u0131 Kedi","Liquid Cat",5,{form:"ball",rho:1,K:17e3,G:1700,y:90,relax:3,nu:14,kind:O,flags:Et,col:"#ee8a2c",rough:1,t0:38,cool:.05,cond:.05,snd:"cat",tough:1.6}),q("gossip","Dedikodu","Gossip",5,{rho:1,flags:J,nu:3,kind:K,col:"#ff7bd0",absb:[.03,.3,.06],scat:.12,rough:.05,em:.1,cond:.3,snd:"liq"}),q("yester","D\xFCn","Yesterday",5,{rho:1,flags:J,nu:9,kind:K,col:"#b88a5a",absb:[.1,.2,.36],scat:.14,rough:.2,cond:.3,snd:"liq"}),q("silence","Sessizlik","Silence",5,{form:"cube",rho:.9,K:15e3,G:6e3,y:900,relax:8,kind:O,col:"#111319",rough:1,cond:.02,snd:"none"});const I=[],X={};function y(e,t,o,i,s,r){let l=X[e];l===void 0&&(l=X[e]=I.length,I.push({key:e,a:[].concat(t)[0],b:[].concat(o)[0],tr:s,en:r,pairs:[],phase:!1}));for(const d of[].concat(t))for(const p of[].concat(o))d!==p&&I[l].pairs.push({a:d,b:p,o:i})}const C0=["stone","glass","wood","ice","gold","rubber","bread","charcoal"],Ie=["water","vinegar"];y("obsid","lava","water",{A:"stone",pa:.1,B:"steam",pb:.3},"Lav suda ta\u015F kesildi, su buhar oldu.","Lava froze to stone. The water left as steam."),y("wetsand","sand","water",{wa:.35,B:0,pb:.05},"Islak kum: art\u0131k kale tutar.","Wet sand. It holds a castle now."),y("wetash",["ash","charcoal"],"water",{wa:.3,B:0,pb:.02},"K\xFCl suyu i\xE7ti, \xE7amura d\xF6nd\xFC.","The ash drank the water and turned to mud."),y("wetwood","wood","water",{wa:.05,B:0,pb:.002},"Odun \u0131sland\u0131. Kolay yanmaz.","Damp wood. It will not catch easily."),y("snowmelt","snow","water",{A:"water",pa:.006},"Kar suda eridi.","Snow melted into the water."),y("snowlava",["snow","ice"],"lava",{A:"steam",pa:.25,hb:-30},"Kar lav\u0131 g\xF6r\xFCnce suyu atlad\u0131, buhar oldu.","Snow met lava and skipped the water part."),y("saltice",["ice","snow"],"salt",{A:"water",pa:.05,B:0,pb:.02,ha:-1},"Tuz buzu \xE7\xF6zd\xFC. Belediye onayl\u0131 y\xF6ntem.","Salt ate the ice, as road crews know."),y("brine","salt",Ie,{A:0,pa:.035},"Tuz suda kayboldu.","The salt vanished into the water."),y("syrup","sugar",Ie,{A:0,pa:.02,B:"honey",pb:.006},"\u015Eekerli su koyula\u015Ft\u0131: \u015Ferbet.","Sugar water thickened into syrup."),y("sandglass",["sand","ksand"],"lava",{A:"glass",pa:.03,T:420},"Kum lavda cama d\xF6nd\xFC.","Sand turned to glass in the lava."),y("dough","flour","water",{A:"dough",pa:.12,B:0,pb:.05},"Un ve su: hamur tuttu.","Flour and water. You have dough."),y("knead","flour","dough",{A:"dough",pa:.006},"Hamur kalan unu toplad\u0131.","The dough picked up the loose flour."),y("roux","flour",["butter","oil"],{A:"dough",pa:.04,B:0,pb:.03},"Un ya\u011F\u0131 emdi, hamur oldu.","The flour soaked up the fat."),y("oobleck","flour","slime",{A:"dough",pa:.03},"Slime una buland\u0131.","The slime got floured."),y("foam","soap",Ie,{A:"foam",pa:.05,B:"foam",pb:.012},"Deterjan ve su: k\xF6p\xFCk da\u011F\u0131.","Soap plus water. A hill of foam."),y("degrease","soap",["oil","butter"],{A:"foam",pa:.05,B:"foam",pb:.05},"Deterjan ya\u011F\u0131 s\xF6kt\xFC.","The soap cut the grease."),y("defoam","foam",["salt","oil","acid"],{A:0,pa:.08},"K\xF6p\xFCk s\xF6nd\xFC.","The foam gave up."),y("volcano","soda","vinegar",{A:"foam",pa:.16,B:"foam",pb:.12,ka:60},"Karbonat ve sirke: okul yanarda\u011F\u0131.","Baking soda and vinegar. A school volcano."),y("neutral","soda","acid",{A:"foam",pa:.16,B:"water",pb:.14,ha:6},"Karbonat asidi susturdu.","Baking soda calmed the acid."),y("acidstone",["stone","cement"],"acid",{A:0,pa:.045,B:0,pb:.009,ha:2},"Asit ta\u015F\u0131 yedi.","Acid ate the stone."),y("acidwood",["wood","bread","dough","popcorn","corn","flour","sugar"],"acid",{A:"charcoal",pa:.03,B:0,pb:.012,ha:5},"Asit onu k\xF6m\xFCre \xE7evirdi.","Acid turned it to char."),y("acidsoft",["jelly","slime","butter","choco","rubber","caramel","honey","candy","ash","charcoal"],"acid",{A:0,pa:.035,B:0,pb:.012},"Asit eritti ge\xE7ti.","Dissolved without a word."),y("acidwater","acid","water",{A:"water",pa:.01,ha:14,hb:14},"Asit suland\u0131 ve \u0131s\u0131nd\u0131.","The acid got diluted, and hot."),y("acidglass","glass","acid",{ha:0,pa:0},"Asit cama hi\xE7bir \u015Fey yapamad\u0131. Bu y\xFCzden \u015Fi\u015Fesi cam.","Acid did nothing to glass. That is why the bottle is glass."),y("acidgold","gold","acid",{ha:0,pa:0},"Alt\u0131n asitten etkilenmedi.","Gold did not notice the acid."),y("oilwater","oil","water",{pa:0},"Ya\u011F suyun \xFCst\xFCnde kald\u0131.","Oil floats on water."),y("oilfire","water","oil",{A:"steam",pa:.5,T:90,ka:60},"Yanan ya\u011Fa su d\xF6kt\xFCn. Yapma demi\u015Flerdi.","Water on burning oil. You were warned."),y("oillava","oil","lava",{ha:60,pa:0},"Ya\u011F lavda parlad\u0131.","Oil flared up on the lava."),y("woodlava","wood","lava",{ha:34,pa:0},"Odun lavda tutu\u015Ftu.","Wood caught fire on the lava."),y("goldlava","gold","lava",{ha:14,pa:0},"Alt\u0131n lavda eridi.","Gold melted in the lava."),y("jellylava",["jelly","slime"],"lava",{A:"smoke",pa:.05,ha:8},"J\xF6le lavda c\u0131zlad\u0131.","Jelly sizzled on the lava."),y("icelava","lava",["ice","nitro"],{A:"stone",pa:.12},"Lav so\u011Fuktan ta\u015F kesildi.","The cold turned lava to stone."),y("honeywater","honey","water",{A:"water",pa:.004},"Bal suda yava\u015F yava\u015F \xE7\xF6z\xFCld\xFC.","Honey slowly gave in to the water."),y("honeyflour","flour","honey",{A:"dough",pa:.03,B:0,pb:.015},"Ball\u0131 hamur.","Honey dough."),y("chocomilk","choco","honey",{ha:.4,pa:0},"Ball\u0131 \xE7ikolata. Di\u015F\xE7i be\u011Fendi.","Honey chocolate. The dentist approves."),y("fondue","marsh","choco",{},"",""),y("caramelcorn","popcorn",["caramel","honey"],{wa:.5,pa:0},"Karamelli patlam\u0131\u015F m\u0131s\u0131r.","Caramel popcorn."),y("cement","cement","water",{A:"stone",pa:.01,B:0,pb:.03,wa:.3},"\xC7imento prizini ald\u0131: beton.","The cement set. That is concrete."),y("cementsand","sand","cement",{pa:0},"Kum ve \xE7imento: su bekliyor.","Sand and cement, waiting for water."),y("damp","powder",Ie,{wa:.4,B:0,pb:.01},"Islak barut. Patlamaz.","Wet gunpowder. No bang."),y("bang","powder","lava",{A:"blast",pa:.4},"Barut lava de\u011Fdi. BAM.","Gunpowder touched lava. BANG."),y("crackle","candy",["water","vinegar","honey","soap","jelly","slime"],{A:0,pa:.035,ka:130,kb:40},"Patlayan \u015Feker \xE7\u0131t\u0131rdad\u0131.","The popping candy crackled."),y("flash",["water","vinegar","soap"],"nitro",{A:"ice",pa:.1,B:"smokeless",pb:.06,ha:-20},"Azot suyu an\u0131nda dondurdu.","Nitrogen froze the water at once."),y("brittlefrost",["jelly","slime","rubber","butter","honey"],"nitro",{ha:-30,pa:0},"Azotta dondu, art\u0131k k\u0131r\u0131l\u0131r.","Frozen stiff. It will shatter now."),y("slimesand","sand",["slime","honey"],{A:"ksand",pa:.015,B:0,pb:.004},"Kum yap\u0131\u015Fkana buland\u0131: kinetik kum.","Sticky sand. That is kinetic sand."),y("slimesalt","slime",["salt","vinegar"],{A:"water",pa:.015},"Slime tuzu sevmedi, suyunu sald\u0131.","Slime hates salt. It let its water go."),y("goldice","ice","gold",{ha:.5,pa:0},"Alt\u0131n buzu el gibi \u0131s\u0131tt\u0131.","Gold warmed the ice like a hand.");const L0=e=>e!=="cat",Ce=P.slice(1).filter(e=>e.aisle<5&&!["steam","smoke","smokeless","blast"].includes(e.key)).map(e=>e.key);y("midas",Ce.filter(e=>e!=="gold"&&e!=="lava"),"midas",{A:"gold",pa:.09,B:0,pb:.003},"Midas dokundu, alt\u0131n oldu.","Midas touched it. Gold."),y("midaslava","lava","midas",{A:"gold",pa:.05,B:0,pb:.01},"Lav alt\u0131na d\xF6nd\xFC. H\xE2l\xE2 s\u0131cak.","The lava turned to gold. Still hot."),y("gossip","gossip",Ce,{A:"*",pa:.02},"Dedikodu duydu\u011Fu \u015Feye d\xF6n\xFC\u015Ft\xFC.","Gossip became what it heard."),y("gossipodd","gossip",["monday","upjam","midas"],{A:"*",pa:.01},"Dedikodu tuhaf reyona kar\u0131\u015Ft\u0131.","Gossip reached the odd aisle."),y("monday",Ce,"monday",{pa:0,fx:-1},"Pazartesi de\u011Fdi, her \u015Fey a\u011F\u0131rla\u015Ft\u0131.","Monday touched it. Everything got heavier."),y("upjam",Ce,"upjam",{pa:0,fx:1},"Yukar\u0131 Re\xE7eli s\xFCr\xFCld\xFC, yer \xE7ekimi vazge\xE7ti.","Up Jam applied. Gravity gave up."),y("truce","upjam","monday",{A:0,pa:.03,B:0,pb:.03},"Pazartesi ile Yukar\u0131 Re\xE7eli berabere kald\u0131.","Up Jam and Monday cancelled out."),y("catwater","cat",["water","vinegar","soap","nitro","acid"],{flee:1},"Kedi \u0131slanmay\u0131 reddetti.","The cat refused to get wet."),y("catlava","cat","lava",{flee:.6},"Kedi lava bak\u0131p uzakla\u015Ft\u0131.","The cat looked at the lava and left."),y("catmidas","midas","cat",{pa:0},"Kedi alt\u0131n olmaya tenezz\xFCl etmedi.","The cat declined to become gold."),y("catmonday","cat","monday",{pa:0},"Kedi i\xE7in her g\xFCn pazar.","For the cat every day is Sunday."),y("catgossip","gossip","cat",{A:"cat",pa:.02},"Dedikodu kediye d\xF6n\xFC\u015Ft\xFC. Art\u0131k iki kat kedi.","Gossip became cat. Now there is more cat."),y("catbutter","butter","cat",{A:0,pa:.004},"Kedi tereya\u011F\u0131n\u0131 yalad\u0131.","The cat licked the butter."),y("silence",Ce,"silence",{still:1},"Sessizlik de\u011Fdi, k\u0131p\u0131rt\u0131 kesildi.","Silence touched it. It went still."),y("catsilence","cat","silence",{pa:0},"Kedi sessizli\u011Fe m\u0131rlad\u0131.","The cat purred at the silence.");const vt={ash:"wood",charcoal:"wood",glass:"sand",bread:"dough",dough:"flour",popcorn:"corn",caramel:"sugar",ice:"water",foam:"soap",stone:"lava",gold:"midas",ksand:"sand"};for(const e in vt)y("back",e,"yester",{A:vt[e],pa:.05,B:0,pb:.012,cool:1},"D\xFCn de\u011Fdi, eski h\xE2line d\xF6nd\xFC.","Yesterday touched it. It went back.");y("backmonday","monday","yester",{A:"foam",pa:.16,B:0,pb:.004},"Pazartesinin d\xFCn\xFC pazard\u0131.","The day before Monday was Sunday."),y("gossipyester","gossip","yester",{A:0,pa:.04,B:0,pb:.04},"D\xFCnk\xFC dedikodu kimseyi ilgilendirmedi.","Nobody cares about old gossip."),I.splice(X.fondue,1),delete X.fondue,I.forEach((e,t)=>X[e.key]=t);const It=[["p_boil","water","steam","Su kaynad\u0131.","The water boiled."],["p_freeze","water","ice","Su dondu.","The water froze."],["p_melt","ice","water","Buz eridi.","The ice melted."],["p_snow","snow","water","Kar eridi.","The snow melted."],["p_glass","sand","glass","Kumu alevle cama \xE7evirdin.","You torched sand into glass."],["p_magma","stone","lava","Ta\u015F yeniden lav oldu.","Stone went back to lava."],["p_rock","lava","stone","Lav kendi kendine so\u011Fudu.","The lava cooled on its own."],["p_caramel","sugar","caramel","\u015Eeker karamelle\u015Fti.","Sugar caramelised."],["p_honey","honey","caramel","Bal karamelle\u015Fti.","Honey caramelised."],["p_bread","dough","bread","Hamur pi\u015Fti: ekmek.","The dough baked. Bread."],["p_pop","corn","popcorn","M\u0131s\u0131r patlad\u0131.","The corn popped."],["p_burnbread","bread","charcoal","Ekmek yand\u0131. Kapan\u0131\u015Fta olur b\xF6yle.","You burnt the bread."],["p_burnchoco","choco","charcoal","\xC7ikolata yand\u0131. Yaz\u0131k.","You burnt the chocolate. Shame."],["p_blast","powder","blast","Barut patlad\u0131.","The gunpowder went off."],["p_wood","wood","charcoal","Odun yand\u0131, k\xF6m\xFCr kald\u0131.","The wood burned down to charcoal."],["p_ash","charcoal","ash","K\xF6m\xFCr k\xFCle d\xF6nd\xFC.","Charcoal burned to ash."],["p_oil","oil","smoke","Ya\u011F yand\u0131, duman att\u0131.","The oil burned off in smoke."],["p_flour","flour","smoke","Un tozu parlad\u0131.","The flour dust flashed."],["p_rubber","rubber","smoke","Lastik yand\u0131. Cam\u0131 a\xE7.","Burning rubber. Open a window."],["p_rain","steam","water","Buhar yo\u011Fu\u015Fup geri ya\u011Fd\u0131.","The steam condensed and rained back."],["p_ksand","ksand","glass","Kinetik kum cam oldu.","Kinetic sand became glass."],["p_foam","foam","steam","K\xF6p\xFCk kurudu.","The foam dried out."],["p_butter","butter","smoke","Tereya\u011F\u0131 yand\u0131.","The butter burned."],["p_nitro","nitro","smokeless","Azot kaynay\u0131p sise d\xF6nd\xFC.","The nitrogen boiled off into fog."],["p_burncorn","popcorn","charcoal","Patlam\u0131\u015F m\u0131s\u0131r yand\u0131. B\xFCt\xFCn reyon kokacak.","Burnt popcorn. The whole aisle will know."],["p_candy","candy","caramel","Patlayan \u015Feker eridi.","The popping candy melted."],["p_burncaramel","caramel","charcoal","Karamel yand\u0131.","The caramel burned."]];for(const[e,t,o,i,s]of It)X[e]=I.length,I.push({key:e,a:t,b:null,to:o,tr:i,en:s,pairs:[],phase:!0});const ee=[{key:"bowl",tr:"Bowling topu",en:"Bowling ball",r:4.2,m:1400},{key:"duck",tr:"Lastik \xF6rdek",en:"Rubber duck",r:3.6,m:34},{key:"beach",tr:"Plaj topu",en:"Beach ball",r:5,m:40},{key:"hole",tr:"Kara delik",en:"Black hole",r:2.6,m:4e3},{key:"super",tr:"S\xFCper k\xFCtleli kara delik",en:"Supermassive black hole",r:9,m:1e6},{key:"pulsar",tr:"Pulsar",en:"Pulsar star",r:1.9,m:2500},{key:"nuke",tr:"Atom bombas\u0131",en:"Nuclear bomb",r:4.6,m:700},{key:"coughb",tr:"\xD6ks\xFCren bomba",en:"Coughing bomb",r:4.6,m:700},{key:"baby",tr:"\xD6ks\xFCren bebek",en:"Coughing baby",r:4.4,m:330},{key:"ant",tr:"\xD6lmekte olan kar\u0131nca",en:"Dying ant",r:2.4,m:60}],k={};ee.forEach((e,t)=>k[e.key]=t);const Kt=[["bheat","hole",null,"Kara delik malzemeyi yuttu ve b\xFCy\xFCd\xFC.","The black hole ate the stock and grew."],["bhtoy","hole","duck","Kara delik bir oyuncak yuttu.","The black hole ate a toy."],["bhbaby","hole","baby","Bebek \xF6ks\xFCrd\xFC, kara delik buharla\u015Ft\u0131.","The baby coughed. The black hole evaporated."],["merge","hole","super","B\xFCy\xFCk delik k\xFC\xE7\xFC\u011F\xFC yuttu. K\xFCtle\xE7ekim dalgas\u0131 ge\xE7ti.","The big hole ate the small one. A gravitational wave went by."],["burp","super",null,"S\xFCper k\xFCtleli kara delik reyonu bitirdi ve ge\u011Firdi.","The supermassive black hole finished the aisle and burped."],["pulse","pulsar",null,"Pulsar \u0131\u015F\u0131n\u0131 malzemeyi kavurdu.","The pulsar beam cooked something."],["nuked","nuke",null,"Atom bombas\u0131 patlad\u0131. Reyon yenilenecek.","The bomb went off. The aisle will be restocked."],["chain","nuke","lava","Bomba \u0131s\u0131dan kendi kendine kuruldu.","The heat armed the bomb by itself."],["bcough","coughb",null,"Bomba \xF6ks\xFCrd\xFC. O kadar.","The bomb coughed. That was all."],["babyc","baby",null,"Bebek \xF6ks\xFCrd\xFC.","The baby coughed."],["dusty","baby","flour","Toz ve duman bebe\u011Fi daha \xE7ok \xF6ks\xFCrtt\xFC.","Dust and smoke made the baby cough more."],["versus","baby","nuke","\xD6ks\xFCren bebek, atom bombas\u0131na kar\u015F\u0131: bebek kazand\u0131.","Coughing baby against nuclear bomb: the baby won."],["duet","baby","coughb","Bebek ve bomba s\u0131rayla \xF6ks\xFCrd\xFC.","The baby and the bomb coughed in turns."],["ant","ant",null,"Kar\u0131nca son s\xF6zlerini s\xF6yledi. Yine.","The ant said its last words. Again."],["antsugar","ant","sugar","Kar\u0131nca \u015Fekeri g\xF6r\xFCnce iyile\u015Fti.","The ant saw sugar and recovered."],["catbh","cat","hole","Kara delik kediyi denedi ve geri verdi.","The black hole tried the cat and gave it back."]];for(const[e,t,o,i,s]of Kt)X[e]=I.length,I.push({key:e,a:t,b:o,tr:i,en:s,pairs:[],toy:!0});function Rt(){const t=new Float32Array(se*36),o=(i,s)=>{const r=I.findIndex(l=>l.phase&&l.a===i&&l.to===s);return r<0?0:r+1};return P.forEach((i,s)=>{if(!i)return;const r=[1,3,5].map(d=>Math.pow(parseInt(i.col.substr(d,2),16)/255,2.2)),l=d=>d?w[d]+64*o(i.key,d):0;t.set([i.rho,i.vol,i.K,i.G,i.y,i.fr,i.nu,i.relax,i.melt,i.mr,i.cool,i.cond,i.lo?i.lo[0]:-1e5,i.lo?l(i.lo[1]):0,i.hi?i.hi[0]:1e5,i.hi?l(i.hi[1]):0,i.ign,i.burn,i.bheat,l(i.ash),i.grav,i.tough,i.t0,i.flags,...r,i.kind,i.rough,i.metal,i.scat,i.rad,...i.absb,i.em],s*36)}),t}function jt(){const e=new Float32Array(se*se*8),t=(o,i,s,r,l,d,p,n,f,c)=>{const h=(w[o]*se+w[i])*8;e.set([r===void 0?-1:r==="*"?-2:r===0?0:w[r],l||0,d===void 0?-1e5:d,p||0,s+1,n||0,f||0,c||0],h)};return I.forEach((o,i)=>{for(const{a:s,b:r,o:l}of o.pairs)t(s,r,i,l.A,l.pa,l.T,l.ha,l.wa,l.ka,(l.fx||0)+(l.flee?10:0)+(l.still?20:0)+(l.cool?30:0)),(l.B!==void 0||l.hb||l.wb||l.kb)&&t(r,s,i,l.B,l.pb,l.T,l.hb,l.wb,l.kb,0)}),e}const Qe=[],Ke=[],Re={fast:1,fine:1.25,finer:1.5,finest:1.75},et=Re[localStorage.getItem("mincik-q")]?localStorage.getItem("mincik-q"):"fast",U=Re[et],pe=U**3,je=52,Fe=48,He=40,tt=e=>Math.ceil(e*U/4)*4,De=tt(je),at=tt(Fe),Ue=tt(He),te=De*at*Ue,Ft=4,he=4,le={x0:4,x1:48,y0:he,y1:47,z0:4,z1:36},bt=Math.ceil(4096*pe/64)*64,Y=384,ce=6,G=10,B0=1/600,Ht=Math.round(65536*pe),gt=`
const NX=${De}; const NY=${at}; const NZ=${Ue}; const CELLS=${te}u; const GH=${U.toFixed(4)}; const WN=vec3f(${je}.0,${Fe}.0,${He}.0); const PPC=${Ft}.0; const NMAT=${se}u;
const LO=vec3f(4.0,4.0,4.0); const HI=vec3f(48.0,47.0,36.0);
struct P { x:vec3f, m:f32, v:vec3f, T:f32, c0:vec3f, J:f32, c1:vec3f, aux:f32, c2:vec3f, seed:f32, b0:vec4f, b1:vec4f }
struct Mat { rho:f32, vol:f32, K:f32, G:f32, y:f32, fr:f32, nu:f32, relax:f32, melt:f32, mr:f32, cool:f32, cond:f32,
  tlo:f32, mlo:f32, thi:f32, mhi:f32, ign:f32, burn:f32, bheat:f32, ash:f32, grav:f32, tough:f32, t0:f32, flags:f32,
  col:vec3f, kind:f32, rough:f32, metal:f32, scat:f32, rad:f32, absb:vec3f, em:f32 }
struct Col { p:vec4f, s:vec4f, v:vec4f, q:vec4f }   // pos,type | size,yaw | vel,spin | friction,active
struct U { a:vec4f, grav:vec4f, hand:vec4f, handv:vec4f, heat:vec4f, heatp:vec4f, vac:vec4f, n:vec4u, col:array<Col,${ce}>, bt:array<vec4f,${G}>, bs:array<vec4f,${G}>, bl0:vec4f, bl1:vec4f, ts:array<vec4f,${G}> }
struct Body { x:vec3f, r:f32, v:vec3f, m:f32, q:vec4f, w:vec3f, kind:f32 }
@group(0) @binding(0) var<uniform> u:U;
@group(0) @binding(5) var<uniform> mats:array<Mat,${se}>;
// particles are sorted by 4x4x4 cell blocks, so a workgroup's particles share one small node tile in p2g
fn ckey(c:vec3i)->u32 { let b=c/4; let l=c%4; return u32((b.x+${De/4}*(b.z+${Ue/4}*b.y))*64+l.x+4*(l.z+4*l.y)); }
fn cellOf(x:vec3f)->u32 { return ckey(clamp(vec3i(x*GH),vec3i(0),vec3i(NX-1,NY-1,NZ-1))); }
fn has(f:f32,b:u32)->bool { return (u32(f)&b)!=0u; }
fn softness(mt:Mat,T:f32)->f32 { return smoothstep(mt.melt-mt.mr,mt.melt+mt.mr,T); }
fn rotY(p:vec3f,a:f32)->vec3f { let c=cos(a); let s=sin(a); return vec3f(c*p.x+s*p.z,p.y,-s*p.x+c*p.z); }
fn sdBox(p:vec3f,b:vec3f,r:f32)->f32 { let q=abs(p)-b+r; return length(max(q,vec3f(0)))+min(max(q.x,max(q.y,q.z)),0.0)-r; }
fn pulsarAx(t:f32)->vec3f { return normalize(vec3f(0.92*cos(t*3.1),0.42*sin(t*0.7),0.92*sin(t*3.1))); }
fn sdCol(c:Col,x:vec3f)->f32 {
  let p=rotY(x-c.p.xyz,c.s.w); let t=c.p.w;
  if(t<1.5){ return sdBox(p,c.s.xyz,0.4); }
  if(t<2.5){ return length(p)-c.s.x; }
  if(t<3.5){ let d=vec2f(length(p.xz)-c.s.x,abs(p.y)-c.s.y); return min(max(d.x,d.y),0.0)+length(max(d,vec2f(0)))-0.2; }
  if(t<4.5){ let d=vec2f(length(p.xy)-c.s.x,abs(p.z)-c.s.z); return min(max(d.x,d.y),0.0)+length(max(d,vec2f(0)))-0.2; }
  // whisk: shaft with crossed paddles
  return min(sdBox(p-vec3f(0,c.s.y,0),vec3f(c.s.x,c.s.y,0.75),0.3),sdBox(p-vec3f(0,c.s.y,0),vec3f(0.75,c.s.y,c.s.x),0.3));
}
`,Dt=gt+`
struct R { to:f32, prob:f32, tmin:f32, heat:f32, id:f32, wet:f32, kick:f32, eff:f32 }
@group(0) @binding(1) var<storage,read_write> A:array<P>;
@group(0) @binding(2) var<storage,read_write> B:array<P>;
@group(0) @binding(3) var<storage,read_write> grid:array<atomic<i32>>;
@group(0) @binding(4) var<storage,read_write> gv:array<vec4f>;
@group(0) @binding(6) var<storage,read> reacts:array<R>;
@group(0) @binding(7) var<storage,read_write> cnt:array<atomic<u32>>;
@group(0) @binding(8) var<storage,read_write> start:array<u32>;
@group(0) @binding(9) var<storage,read_write> args:array<u32>;
@group(0) @binding(10) var<storage,read_write> stats:array<atomic<u32>>;
@group(0) @binding(11) var<storage,read> spawnBuf:array<vec4f>;
@group(0) @binding(12) var<storage,read_write> bodies:array<Body>;
@group(0) @binding(13) var<storage,read_write> imp:array<atomic<i32>>;
@group(0) @binding(14) var<storage,read_write> ind:array<u32>;
const FX=${Ht}.0;
@compute @workgroup_size(1) fn mkInd() { for(var i=0u;i<8u;i++){ ind[i]=args[i]; } }

var<private> rs:u32;
fn rnd()->f32 { rs=rs*747796405u+2891336453u; let w=((rs>>((rs>>28u)+4u))^rs)*277803737u; return f32(((w>>22u)^w)>>8u)/16777216.0; }

// ---- spawn
@compute @workgroup_size(64) fn spawn(@builtin(global_invocation_id) g:vec3u) {
  let i=g.x; if(i>=u.n.x){return;}
  let k=args[0]+i; if(k>=u.n.y){return;}
  let s=spawnBuf[i*2u]; let v=spawnBuf[i*2u+1u]; let mt=mats[u32(s.w)];
  rs=i*7919u+u.n.z*104729u; _=rnd();
  var p:P; p.x=clamp(s.xyz,LO+0.05,HI-0.05); p.m=s.w; p.v=v.xyz; p.T=mt.t0; p.J=1.0; p.seed=select(rnd(),v.w,v.w>0.0);
  p.b0=vec4f(1,1,1,0); p.b1=vec4f(0); A[k]=p;
}
@compute @workgroup_size(1) fn spawnArgs() {
  let n=min(u.n.y,args[0]+u.n.x); args[0]=n; args[1]=(n+63u)/64u; args[2]=1u; args[3]=1u;
}
// ---- counting sort by cell
@compute @workgroup_size(256) fn clearCnt(@builtin(global_invocation_id) g:vec3u) { if(g.x<CELLS*2u){ atomicStore(&cnt[g.x],0u); } }
@compute @workgroup_size(64) fn count(@builtin(global_invocation_id) g:vec3u) {
  if(g.x>=args[0]){return;} if(A[g.x].m<0.5){return;}
  atomicAdd(&cnt[cellOf(A[g.x].x)],1u);
}
@compute @workgroup_size(64) fn scan1(@builtin(global_invocation_id) g:vec3u) {
  let b=g.x*256u; if(b>=CELLS){return;} var s=0u;
  for(var i=b;i<min(b+256u,CELLS);i++){ start[i]=s; s+=atomicLoad(&cnt[i]); }
  start[CELLS+g.x]=s;
}
@compute @workgroup_size(1) fn scan2() {
  var s=0u; for(var b=0u;b<(CELLS+255u)/256u;b++){ let t=start[CELLS+b]; start[CELLS+b]=s; s+=t; }
  args[0]=s; args[1]=(s+63u)/64u; args[2]=1u; args[3]=1u; args[4]=24u; args[5]=s; args[6]=0u; args[7]=0u;
}
@compute @workgroup_size(256) fn scan3(@builtin(global_invocation_id) g:vec3u) { if(g.x<CELLS){ start[g.x]+=start[CELLS+g.x/256u]; } }
@compute @workgroup_size(64) fn scatter(@builtin(global_invocation_id) g:vec3u) {
  if(g.x>=u.n.w){return;}   // whole range: args[0] is already the new total
  let p=A[g.x]; if(p.m<0.5){return;}
  let c=cellOf(p.x); B[start[c]+atomicAdd(&cnt[CELLS+c],1u)]=p; A[g.x].m=0.0;
}
// ---- chemistry and heat, once per frame, B -> A
fn turnTo(q:P,m:f32)->P {
  var p=q; let o=mats[u32(p.m)]; let n=mats[u32(m)];
  p.J=clamp(p.J*o.vol/n.vol,0.26,1.0); p.m=m; p.b0=vec4f(1,1,1,0); p.b1=vec4f(0,0,0,p.b1.w); p.aux=0.0;
  if(has(o.flags,4u)){ p.J=1.0; p.c0=vec3f(0);p.c1=vec3f(0);p.c2=vec3f(0); }
  if(n.em>=1.0){ p.T=max(p.T,n.t0); }
  if(n.t0<0.0){ p.T=min(p.T,n.t0*0.4); } else if(n.tlo>-9e4&&n.em<1.0){ p.T=max(p.T,n.tlo+3.0); }
  if(n.thi<9e4){ p.T=min(p.T,n.thi-4.0); }
  return p;
}
fn hit(id:u32){ if(id>0u){ atomicAdd(&stats[143u+id],1u); } }
@compute @workgroup_size(64) fn react(@builtin(global_invocation_id) g:vec3u) {
  let i=g.x; if(i>=args[0]){return;}
  var p=B[i]; var mt=mats[u32(p.m)]; rs=i*1973u+u.n.z*9277u+u32(p.seed*65535.0); _=rnd();
  let ts=u.a.w; let c=clamp(vec3i(p.x*GH),vec3i(0),vec3i(NX-1,NY-1,NZ-1));
  var n=0.0; var nv=0.0;
  for(var y=-1;y<=1;y++){ for(var z=-1;z<=1;z++){ for(var x=-1;x<=1;x++){
    let d=c+vec3i(x,y,z); if(any(vec3f(d)<vec3f(4.0*GH))||f32(d.x)>=48.0*GH||f32(d.z)>=36.0*GH||d.y>=NY){continue;}
    n+=f32(atomicLoad(&cnt[ckey(d)])); nv+=1.0; } } }
  let dens=n/max(nv,1.0)/PPC;
  let gas=has(mt.flags,4u); let cat=has(mt.flags,16u);
  // keep volume honest: number density corrects drift of the tracked J
  if(has(mt.flags,9u)&&mt.vol<1.5){ p.J=mix(p.J,clamp(1.0/max(dens,0.5),0.55,1.0),0.08*ts); }
  let air=select(0.12,1.0,dens<0.85);

  for(var k=0;k<4;k++){
    var d=c; if(k>0){ d+=vec3i(floor(vec3f(rnd(),rnd(),rnd())*3.0))-1; }
    if(any(d<vec3i(0))||d.x>=NX||d.y>=NY||d.z>=NZ){continue;}
    let ci=ckey(d); let nc=atomicLoad(&cnt[ci]); if(nc==0u){continue;}
    let j=start[ci]+min(nc-1u,u32(rnd()*f32(nc))); if(j==i){continue;}
    let q=B[j]; let dx=p.x-q.x; if(dot(dx,dx)>2.0/(GH*GH)||q.m<0.5){continue;}
    let qt=mats[u32(q.m)];
    let kk=min(mt.cond,qt.cond)*0.42*qt.rho/(mt.rho+qt.rho);
    p.T+=(q.T-p.T)*kk*ts;
    if(q.b1.z>p.b1.z&&mt.kind>0.5&&mt.kind<1.5){ p.b1.z+=(q.b1.z-p.b1.z)*0.05*ts; }
    if(q.m==p.m){ p.b1.w+=(q.b1.w-p.b1.w)*select(0.02,0.30,abs(q.b1.w)>abs(p.b1.w))*ts; continue; }
    let r=reacts[u32(p.m)*NMAT+u32(q.m)]; if(r.id<0.5||max(p.T,q.T)<r.tmin){continue;}
    let id=u32(r.id);
    p.T+=r.heat*ts*(1.0-step(1200.0,p.T)); p.b1.z=min(1.0,p.b1.z+r.wet*ts);
    var eff=r.eff;
    if(eff>25.0){ eff=0.0; if(p.T>60.0){p.T=mix(p.T,20.0,0.2);} }
    else if(eff>15.0){ p.v*=0.55; p.c0*=0.5;p.c1*=0.5;p.c2*=0.5; p.b1.w*=0.8; }
    else if(eff>5.0){ p.v+=normalize(dx+vec3f(0.0,0.35,0.001))*26.0*ts; }
    else if(eff!=0.0){ p.b1.w=clamp(p.b1.w+eff*0.25*ts,-1.0,1.0); }
    if(r.prob<=0.0){ if(p.seed>0.8){hit(id);} continue; }
    if(rnd()<r.prob*ts){
      hit(id);
      if(r.kick>0.0){ p.v+=(vec3f(rnd(),rnd()*1.4+0.3,rnd())-vec3f(0.5,0.0,0.5))*r.kick; }
      if(r.to==0.0){ p.m=0.0; }
      else if(r.to<-1.5){ p=turnTo(p,q.m); p.T=q.T; }
      else if(r.to>0.5){ p=turnTo(p,r.to); }
      break;
    }
  }
  if(gas&&u.grav.w>0.5){ p.m=0.0; }
  if(p.m<0.5){ A[i]=p; return; }
  mt=mats[u32(p.m)];
  // tools
  let h=u.heat; if(h.w>0.0){ let d=length((p.x-h.xyz)*vec3f(1,0.8,1)); if(d<h.w){ p.T+=u.heatp.x*(1.0-d/h.w)*ts*(0.5+0.5*rnd()); if(u.heatp.x>0.0){p.b1.z=max(0.0,p.b1.z-0.05);} } }
  let vc=u.vac; if(vc.w>0.0){ if(length(p.x-vc.xyz)<vc.w){ p.m=0.0; A[i]=p; return; } }
  for(var k=3u;k<${G}u;k++){ let bo=bodies[k]; if(bo.kind<0.5){continue;} let l=length(p.x-bo.x);
    if(k<5u){ if(l<bo.r+0.5){ if(cat){ hit(${X.catbh+1}u); p.v=(p.x-bo.x)*60.0; } else { atomicAdd(&stats[260],1u); p.m=0.0; A[i]=p; return; } } }
    else if(k==5u){ let ax=pulsarAx(u.a.y); let d=p.x-bo.x; let s=dot(d,ax); if(length(d-ax*s)<1.4+abs(s)*0.10){ p.T+=60.0*ts; atomicAdd(&stats[265],1u); } if(l<bo.r+1.5){ p.T+=20.0*ts; } }
    else if(l<bo.r+1.6){
      if(k==6u&&p.T>280.0){ atomicAdd(&stats[263],1u); }
      if(k==8u&&(mt.kind<0.5||p.m==${w.flour}.0||p.m==${w.ash}.0||p.m==${w.cement}.0)){ atomicAdd(&stats[262],1u); }
      if(k==9u&&(p.m==${w.sugar}.0||p.m==${w.honey}.0||p.m==${w.caramel}.0||p.m==${w.candy}.0)){ atomicAdd(&stats[261],1u); } } }
  if(u.heatp.y>0.0&&u.bl0.w>0.0){ let f=1.0-length(p.x-u.bl0.xyz)/u.bl1.w; if(f>0.0){ p.T+=u.heatp.y*f*ts; p.b1.z=0.0; if(p.aux<0.5&&has(mt.flags,2u)){p.aux=2.0;} } }
  // burning needs air and a dry surface
  if(p.T>mt.ign&&p.b1.z<0.35&&dens<0.98){
    atomicAdd(&stats[259],1u);
    p.T=min(p.T+mt.bheat*ts,980.0);
    if(rnd()<mt.burn*ts){ let c2=u32(mt.ash); hit(c2/64u); p=turnTo(p,f32(c2%64u)); p.T=max(p.T,430.0*rnd()+150.0); mt=mats[u32(p.m)]; }
  }
  if(p.T>mt.thi){
    let c2=u32(mt.mhi); let ch=select(0.07,0.022,mt.vol<1.01&&p.m==${w.corn}.0);
    if(rnd()<ch*ts*(1.0+step(${w.powder}.0-0.5,p.m)*step(p.m,${w.powder}.5)*9.0)){ hit(c2/64u); let was=p.m; p=turnTo(p,f32(c2%64u));
      if(was==${w.corn}.0){ p.v+=vec3f(rnd()*70.0-35.0,55.0+rnd()*75.0,rnd()*70.0-35.0); } }
    else { p.T=min(p.T,mt.thi+22.0); }
  } else if(p.T<mt.tlo){
    let c2=u32(mt.mlo); if(rnd()<0.06*ts){ hit(c2/64u); p=turnTo(p,f32(c2%64u)); } else { p.T=max(p.T,mt.tlo-25.0); }
  }
  mt=mats[u32(p.m)];
  p.T+=(20.0-p.T)*mt.cool*0.22*air*ts;
  if(p.T>90.0){ p.b1.z=max(0.0,p.b1.z-0.02*ts); }
  p.b1.w*=pow(0.9982,ts);
  if(cat){ p.T=clamp(p.T,30.0,40.0); }
  if(has(mt.flags,4u)){
    p.aux+=ts/60.0;
    let old=p.aux>2.2+p.seed*4.0||(p.m==${w.steam}.0&&p.T<42.0);
    if(old){ if(p.m==${w.steam}.0&&p.seed<0.4){ hit(${I.findIndex(e=>e.key==="p_rain")+1}u); p=turnTo(p,${w.water}.0); p.T=40.0; } else { p.m=0.0; } }
  } else if(has(mt.flags,32u)){
    p.aux+=ts/60.0; if(p.aux>0.13){ if(p.seed<0.5){ p=turnTo(p,${w.smoke}.0); p.T=260.0; } else { p.m=0.0; } }
  } else if(p.aux>1.5){ p.aux=1.0; atomicAdd(&stats[320u+u32(p.m)],1u); }
  if(p.x.y<3.2||any(p.x!=p.x)||p.J!=p.J){ p.m=0.0; }
  let m=u32(p.m);
  if(m>0u){
    atomicAdd(&stats[m],1u); atomicAdd(&stats[48u+m],u32(max(p.T+273.0,0.0)*0.25)); atomicMax(&stats[96u+m],u32(p.x.y*16.0));
    atomicAdd(&stats[272u+m],u32(min(length(p.v),220.0)));
    if(!has(mt.flags,4u)){ atomicMax(&stats[96],u32(min(length(p.v),400.0)*16.0)); }   // fastest particle, for the time step
    if(m==${w.cat}u){ atomicAdd(&stats[256],u32(p.x.x*8.0)); atomicAdd(&stats[257],u32(p.x.y*8.0)); atomicAdd(&stats[258],u32(p.x.z*8.0)); }
  }
  A[i]=p;
}

// ---- substep
fn weights(fx:vec3f)->array<vec3f,3> { return array<vec3f,3>(0.5*(1.5-fx)*(1.5-fx),0.75-(fx-1.0)*(fx-1.0),0.5*(fx-0.5)*(fx-0.5)); }
// 7x7x7 nodes cover every stencil of a 4x4x4 cell block; strays fall back to global atomics
var<workgroup> tile:array<atomic<i32>,1372>;
var<workgroup> org:vec3i;
fn tileBegin(li:u32,wg:u32) {
  for(var k=li;k<1372u;k+=64u){ atomicStore(&tile[k],0); }
  if(li==0u){ let j=min(wg*64u+32u,max(args[0],1u)-1u); org=vec3i(floor(A[j].x*GH))/4*4-1; }
}
fn tileEnd(li:u32) {
  let o=org;
  for(var k=li;k<343u;k+=64u){
    let n=o+vec3i(i32(k%7u),i32(k/49u),i32((k/7u)%7u)); if(any(n<vec3i(0))||n.x>=NX||n.y>=NY||n.z>=NZ){continue;}
    let gi=u32(n.x+NX*(n.z+NZ*n.y))*4u;
    for(var c=0u;c<4u;c++){ let v=atomicLoad(&tile[k*4u+c]); if(v!=0){ atomicAdd(&grid[gi+c],v); } }
  }
}
fn put(n:vec3i,a:vec4i) {
  let t=n-org;
  if(all(t>=vec3i(0))&&all(t<vec3i(7))){ let k=u32(t.x+7*(t.z+7*t.y))*4u; atomicAdd(&tile[k],a.x); atomicAdd(&tile[k+1u],a.y); atomicAdd(&tile[k+2u],a.z); atomicAdd(&tile[k+3u],a.w); return; }
  let k=u32(n.x+NX*(n.z+NZ*n.y))*4u; atomicAdd(&grid[k],a.x); atomicAdd(&grid[k+1u],a.y); atomicAdd(&grid[k+2u],a.z); atomicAdd(&grid[k+3u],a.w);
}
@compute @workgroup_size(64) fn p2g(@builtin(global_invocation_id) g:vec3u,@builtin(local_invocation_index) li:u32,@builtin(workgroup_id) wg:vec3u) {
  tileBegin(li,wg.x); workgroupBarrier();
  if(g.x<args[0]){ deposit(A[g.x]); }
  workgroupBarrier(); tileEnd(li);
}
@compute @workgroup_size(64) fn g2p2g(@builtin(global_invocation_id) g:vec3u,@builtin(local_invocation_index) li:u32,@builtin(workgroup_id) wg:vec3u) {
  tileBegin(li,wg.x); workgroupBarrier();
  if(g.x<args[0]){ deposit(advect(g.x)); }
  workgroupBarrier(); tileEnd(li);
}
@compute @workgroup_size(64) fn g2p(@builtin(global_invocation_id) g:vec3u) { if(g.x<args[0]){ _=advect(g.x); } }
fn deposit(p:P) {
  if(p.m<0.5){return;}
  let mt=mats[u32(p.m)]; if(has(mt.flags,4u)){return;}
  let dt=u.a.x; let sf=1.0-softness(mt,p.T);
  let C=mat3x3f(p.c0,p.c1,p.c2);
  var G=mt.G*sf; if(p.T<-60.0){ G=min(G*3.0,17000.0); }
  let tr=(p.b0.x+p.b0.y+p.b0.z)/3.0;
  let pr=mt.K*(p.J-1.0)*p.J;
  var t=mat3x3f(vec3f(pr+G*(p.b0.x-tr),G*p.b0.w,G*p.b1.x),vec3f(G*p.b0.w,pr+G*(p.b0.y-tr),G*p.b1.y),vec3f(G*p.b1.x,G*p.b1.y,pr+G*(p.b0.z-tr)));
  let nu=select(mt.nu*mix(1.0,1.0-sf,step(1.0,mt.G)),70.0,mt.nu>70.0);
  // explicit viscosity is stable while dt*4*nu/dx^2 stays under ~1; past that, cap it instead of blowing up
  if(nu>0.0){ let d=(C[0][0]+C[1][1]+C[2][2])/3.0; var S=C+transpose(C); S[0][0]-=2.0*d;S[1][1]-=2.0*d;S[2][2]-=2.0*d; t=t+S*min(nu*select(1.0,1.6,p.T<mt.melt&&mt.em>=1.0),0.9/(dt*4.0*GH*GH)); }
  let V=mt.vol/PPC/(GH*GH*GH); let m=mt.rho*V;
  let Q=(t*(-dt*4.0*GH*GH*m)+C*m)*(1.0/GH);
  let xg=p.x*GH; let base=floor(xg-0.5); let fx=xg-base; let w=weights(fx); let b=vec3i(base);
  for(var y=0;y<3;y++){ for(var z=0;z<3;z++){ for(var x=0;x<3;x++){
    let ww=w[x].x*w[y].y*w[z].z; let d=vec3f(f32(x),f32(y),f32(z))-fx;
    let mo=ww*(m*p.v+Q*d); put(b+vec3i(x,y,z),vec4i(i32(ww*m*FX),i32(mo.x*FX),i32(mo.y*FX),i32(mo.z*FX)));
  } } }
}
fn slide(v:vec3f,vb:vec3f,n:vec3f,mu:f32)->vec3f {
  let r=v-vb; let vn=dot(r,n); if(vn>=0.0){return v;}
  let t=r-n*vn; let l=length(t); return vb+t*max(0.0,1.0+mu*vn/max(l,1e-4));
}
@compute @workgroup_size(256) fn gridUp(@builtin(global_invocation_id) g:vec3u) {
  let i=g.x; if(i>=CELLS){return;} let k=i*4u;
  let mi=atomicLoad(&grid[k]); if(mi==0){ gv[i]=vec4f(0); return; }
  let m=f32(mi)/FX;
  var v=vec3f(f32(atomicLoad(&grid[k+1u])),f32(atomicLoad(&grid[k+2u])),f32(atomicLoad(&grid[k+3u])))/FX/max(m,1e-4);
  atomicStore(&grid[k],0);atomicStore(&grid[k+1u],0);atomicStore(&grid[k+2u],0);atomicStore(&grid[k+3u],0);
  let c=vec3i(i32(i)%NX,i32(i)/(NX*NZ),(i32(i)/NX)%NZ); let x=vec3f(c)/GH;
  let h=u.hand; if(h.w>0.0){ let d=x-h.xyz; let l=length(d); if(l<h.w){ let f=(1.0-l/h.w); v=mix(v,u.handv.xyz-d*u.handv.w,clamp(f*0.22,0.0,1.0)); } }
  for(var q=0u;q<${ce}u;q++){ let co=u.col[q]; if(co.q.y<0.5){continue;}
    let d=sdCol(co,x); if(d>0.3){continue;} let e=0.05;
    let nn=normalize(vec3f(sdCol(co,x+vec3f(e,0,0))-d,sdCol(co,x+vec3f(0,e,0))-d,sdCol(co,x+vec3f(0,0,e))-d)+vec3f(0,1e-5,0));
    let rr=x-co.p.xyz; let vb=co.v.xyz+co.v.w*vec3f(rr.z,0.0,-rr.x);
    let o=v; v=slide(v,vb,nn,co.q.x); let dj=(o-v)*m*64.0;
    atomicAdd(&imp[q*3u],i32(dj.x));atomicAdd(&imp[q*3u+1u],i32(dj.y));atomicAdd(&imp[q*3u+2u],i32(dj.z));
  }
  for(var q=0u;q<${G}u;q++){ let bo=bodies[q]; if(bo.kind<0.5){continue;}
    if(q==3u||q==4u){continue;} let rr=x-bo.x; let l=length(rr); if(l>bo.r+0.2){continue;}
    let nn=rr/max(l,0.001); let o=v; v=slide(v,bo.v+cross(bo.w,rr),nn,0.35);
    let dj=(o-v)*m; let tq=cross(rr,dj); let s=32u+q*6u;
    atomicAdd(&imp[s],i32(dj.x*256.0));atomicAdd(&imp[s+1u],i32(dj.y*256.0));atomicAdd(&imp[s+2u],i32(dj.z*256.0));
    atomicAdd(&imp[s+3u],i32(tq.x*64.0));atomicAdd(&imp[s+4u],i32(tq.y*64.0));atomicAdd(&imp[s+5u],i32(tq.z*64.0));
  }
  let l=length(v); if(l>230.0){ v*=230.0/l; }
  if(x.x<=4.001){ v=slide(v,vec3f(0),vec3f(1,0,0),0.12); } if(x.x>=47.999){ v=slide(v,vec3f(0),vec3f(-1,0,0),0.12); }
  if(x.z<=4.001){ v=slide(v,vec3f(0),vec3f(0,0,1),0.12); } if(x.z>=35.999){ v=slide(v,vec3f(0),vec3f(0,0,-1),0.12); }
  if(x.y<=4.001&&u.grav.w<0.5){ v=slide(v,vec3f(0),vec3f(0,1,0),0.45); } if(x.y>=44.999){ v.y=min(v.y,0.0); }
  gv[i]=vec4f(v,m);
}
@compute @workgroup_size(1) fn bodyUp() {
  let dt=u.a.x;
  for(var q=0u;q<${G}u;q++){ var b=bodies[q]; let s=32u+q*6u;
    var j:array<f32,6>; for(var k=0u;k<6u;k++){ j[k]=f32(atomicExchange(&imp[s+k],0)); }
    let t=u.bt[q];
    if(t.w>1.5){ if(b.kind>0.5){ b.kind=0.0; } bodies[q]=b; continue; }           // removed
    if(t.w>0.5){ if(b.kind<0.5){ b.x=t.xyz; b.v=vec3f(0); b.w=vec3f(0); b.q=select(vec4f(0,0,0,1),vec4f(0,1,0,0),q>5u); b.kind=1.0; }
      let d=(t.xyz-b.x)*14.0; let l=length(d); b.v=mix(b.v,d*min(1.0,120.0/max(l,0.01)),0.12); b.w*=0.99; }
    if(b.kind<0.5){ continue; }
    b.v+=vec3f(j[0],j[1],j[2])/256.0/b.m; b.w+=vec3f(j[3],j[4],j[5])/64.0/(0.4*b.m*b.r*b.r);
    let space=q>2u&&q<6u; if(q==3u||q==4u){ b.r=max(u.bs[q].x,0.05); }
    if(t.w<0.5){ if(space){ b.v*=0.985; } else { b.v+=u.grav.xyz*dt; } }
    for(var o=3u;o<5u;o++){ let h=bodies[o]; if(o==q||h.kind<0.5||q==4u){continue;} let d=h.x-b.x; let l=max(length(d),0.1); b.v+=d/l*min(select(95000.0,190000.0,o==4u)/(l*l+20.0),1100.0)*dt*select(1.0,0.25,t.w>0.5);
      if(l<h.r+b.r*0.35&&q!=8u){ b.kind=0.0; } }
    if(b.kind<0.5){ bodies[q]=b; continue; }
    if(u.bl0.w>0.0&&length(u.bl1.xyz)<0.1){ let d=b.x-u.bl0.xyz; let l=max(length(d),0.5); if(l<u.bl1.w&&l>1.0){ b.v+=(d/l+vec3f(0,0.5,0))*u.bl0.w*0.5*dt; } }
    for(var o=0u;o<${G}u;o++){ if(o==q||bodies[o].kind<0.5||o==3u||o==4u||q==3u||q==4u){continue;} let d=b.x-bodies[o].x; let l=length(d); let ov=b.r+bodies[o].r-l;
      if(ov>0.0){ let n=d/max(l,0.01); let rv=dot(b.v-bodies[o].v,n); let share=bodies[o].m/(b.m+bodies[o].m); b.x+=n*ov*share*0.5; if(rv<0.0){ b.v-=n*rv*1.5*share; } } }
    b.x+=b.v*dt;
    let rest=select(0.25,0.65,b.m<120.0);
    for(var a=0;a<3;a++){ let lo=LO[a]+b.r; let hi=HI[a]-b.r;
      if(b.x[a]<lo&&!(a==1&&u.grav.w>0.5)){ b.x[a]=lo; if(b.v[a]<0.0){ b.v[a]*=-rest; if(abs(b.v[a])<6.0){b.v[a]=0.0;} }
        if(a==1){ let sl=vec3f(b.v.x+b.w.z*b.r,0.0,b.v.z-b.w.x*b.r); b.v-=sl*0.02; b.w+=vec3f(sl.z,0.0,-sl.x)*0.04/b.r; } }
      if(b.x[a]>hi){ b.x[a]=hi; b.v[a]=min(b.v[a],0.0); } }
    if(b.x.y<-6.0){ b.kind=0.0; }
    b.w*=0.9995; let wl=length(b.w); if(wl>20.0){ b.w*=20.0/wl; }
    let dq=vec4f(b.w*0.5*dt,0.0); let qv=b.q;
    if(q>5u){ b.w*=0.96; }
    b.q=normalize(select(qv,mix(qv*sign(qv.y+0.0001),vec4f(0,1,0,0),0.02),q>5u)+vec4f(dq.xyz*qv.w+cross(dq.xyz,qv.xyz),-dot(dq.xyz,qv.xyz)));
    let bl=length(b.v); if(bl>200.0){ b.v*=200.0/bl; }
    bodies[q]=b; }
}
fn pull(x:vec3f)->vec3f {
  var a=vec3f(0);
  for(var k=3u;k<6u;k++){ let b=bodies[k]; if(b.kind<0.5){continue;} let d=b.x-x; let l=max(length(d),0.3); let n=d/l;
    if(k==3u){ let f=min(95000.0/(l*l+20.0),1500.0)*b.r/3.0; a+=(n+cross(n,normalize(vec3f(0.25,1.0,0.1)))*0.5)*f; }
    else if(k==4u){ let f=min(15000.0/(l+4.0),1500.0)*b.r/9.0; a+=(n+cross(n,normalize(vec3f(0.15,1.0,0.2)))*0.35*(1.0-u.bs[4].y))*f; if(l<30.0){ a-=vec3f(0,-210.0,0)*u.bs[4].y; } }
    else { a+=n*min(9000.0/(l*l+9.0),260.0); let ax=pulsarAx(u.a.y); let s=dot(x-b.x,ax); let q=length(x-b.x-ax*s); if(q<1.2+abs(s)*0.10){ a+=ax*sign(s)*900.0; } } }
  if(u.bl0.w>0.0){ let d=x-u.bl0.xyz; let l=max(length(d),0.2); let f=1.0-l/u.bl1.w; if(f>0.0){ let dl=length(u.bl1.xyz); if(dl<0.1||dot(d/l,u.bl1.xyz)>0.5){ a+=(d/l+vec3f(0,0.3,0))*u.bl0.w*f; } } }
  return a; }
fn advect(i:u32)->P {
  var p=A[i]; if(p.m<0.5){return p;}
  let mt=mats[u32(p.m)]; let dt=u.a.x;
  let xg=p.x*GH; let base=floor(xg-0.5); let fx=xg-base; let w=weights(fx); let b=vec3i(base);
  var v=vec3f(0); var C=mat3x3f(vec3f(0),vec3f(0),vec3f(0)); var ms=0.0;
  for(var y=0;y<3;y++){ for(var z=0;z<3;z++){ for(var x=0;x<3;x++){
    let ww=w[x].x*w[y].y*w[z].z; let d=vec3f(f32(x),f32(y),f32(z))-fx;
    let n=gv[(b.x+x)+NX*((b.z+z)+NZ*(b.y+y))]; let q=n.xyz*ww; v+=q; ms+=ww*n.w;
    C[0]+=q*d.x*4.0*GH; C[1]+=q*d.y*4.0*GH; C[2]+=q*d.z*4.0*GH;
  } } }
  if(has(mt.flags,4u)){
    // gas: drifts through free air, gets pushed by whatever is moving
    let s=clamp(ms*0.8*GH*GH*GH,0.0,0.5); let q=p.x*0.32+vec3f(0,-u.a.y*2.2,p.seed*3.0);
    let cu=vec3f(sin(q.y*1.7+q.z)+cos(q.z*1.3),0.4*sin(q.x*1.9+q.z),sin(q.x*1.5+q.y)+cos(q.y*1.1))*34.0;
    p.v=mix(p.v*(1.0-2.2*dt)+(u.grav.xyz*mt.grav*(0.6+0.8*p.seed)+cu)*dt,v+vec3f(0,14,0),s)+pull(p.x)*dt*0.6; p.v*=min(1.0,200.0/max(length(p.v),1.0));
    p.x=clamp(p.x+p.v*dt,LO+0.1,HI-0.1); A[i]=p; return p;
  }
  p.x+=v*dt;
  let sf=1.0-softness(mt,p.T);
  let liq=has(mt.flags,1u)||mt.G*sf<1.0; let gran=has(mt.flags,8u);
  // the cleaver's edge parts what it passes through: touched particles stop holding on to their neighbours (stone, wood, glass and the cat are too hard or too loved)
var edge=99.0; if(!liq&&!gran&&p.m!=${w.cat}.0&&(mt.y*sf<5000.0||p.m==${w.choco}.0)){ for(var q=0u;q<${ce}u;q++){ let co=u.col[q]; if(co.q.y<0.5||abs(co.q.w-2.0)>0.5){continue;} edge=min(edge,sdCol(co,p.x)); } if(edge<0.45&&p.aux<0.5){ p.aux=2.0; } }
  let div=C[0][0]+C[1][1]+C[2][2];
  p.J=clamp(p.J*(1.0+dt*div),0.25,1.9);
  if(liq){ p.J=min(p.J,1.0); p.b0=vec4f(1,1,1,0); p.b1=vec4f(0,0,p.b1.zw); if(p.aux>0.5&&!has(mt.flags,32u)){p.aux=0.0;} }
  else {
    let f=mat3x3f(vec3f(1,0,0),vec3f(0,1,0),vec3f(0,0,1))+(C-mat3x3f(vec3f(div/3.0,0,0),vec3f(0,div/3.0,0),vec3f(0,0,div/3.0)))*dt;
    let bb=mat3x3f(vec3f(p.b0.x,p.b0.w,p.b1.x),vec3f(p.b0.w,p.b0.y,p.b1.y),vec3f(p.b1.x,p.b1.y,p.b0.z));
    var n=f*bb*transpose(f);
    n=n*pow(clamp(determinant(n),0.05,20.0),-1.0/3.0);
    let ie=(n[0][0]+n[1][1]+n[2][2])/3.0;
    var s=mat3x3f(n[0]-vec3f(ie,0,0),n[1]-vec3f(0,ie,0),n[2]-vec3f(0,0,ie));
    var G=mt.G*sf; let cold=p.T<-60.0; if(cold){ G=min(G*3.0,17000.0); }
    let sn=G*sqrt(dot(s[0],s[0])+dot(s[1],s[1])+dot(s[2],s[2]));
    let pr=max(mt.K*(1.0-p.J),0.0);
    let brit=has(mt.flags,2u)||(cold&&mt.G>0.0&&!gran); let hurt=p.aux>0.5;
    // spaghettification: close to a black hole the shape stops springing back, so the pull stretches it into a noodle that stays stretched
    var td=0.0; for(var k=3u;k<5u;k++){ let bo=bodies[k]; if(bo.kind<0.5){continue;} td=max(td,smoothstep(bo.r*select(2.3,6.5,k==3u),bo.r*1.3,length(p.x-bo.x))); }
    var y=mt.y*sf; var fr=mt.fr; var rel=mt.relax;
    if(gran){ y+=p.b1.z*900.0; }
    // a cut in something soft holds no pull, and closes again when the pieces are pressed together
    let cut=hurt&&!brit; if(cut){ y=min(y,mt.y*sf*0.2+30.0); fr=0.4; rel=1e4; if(p.J<0.97&&edge>3.0){ p.aux=min(p.aux,1.0)-0.2*dt; if(p.aux<0.5){ p.aux=0.0; } } }
    if(brit){ if(hurt){ y=20.0; fr=0.7; rel=1e4; }
      else { let ys=select(mt.y,2600.0,mt.y==0.0||(cold&&!has(mt.flags,2u)))*max(sf,0.05);
        // damage builds up with how far and how long the stress goes past the limit; it breaks at 0.5, so a short knock only chips the edges
        let over=select(0.0,max(sn/(ys+0.25*pr)-1.0,0.0),sf>0.9)+max((p.J-1.0)/(mt.tough-1.0)-1.6,0.0);
        p.aux+=over*40.0*dt*(1.0-td); if(p.aux>=0.5){ p.aux=2.0; } y=ys; fr=0.25; rel=300.0; } }
    if(mt.y>0.0||gran||brit||cut){ let sy=y+fr*pr; if(sn>sy){ let k=(sy+(sn-sy)*exp(-rel*dt))/sn; s=s*k; } }
    if((gran||(brit&&hurt)||cut)&&p.J>1.0){ p.J=1.0; let ke=clamp(p.b1.z*1.2,0.0,1.0)*step(0.5,f32(gran)); s=s*ke; }
    else if(p.J>mt.tough){ p.J=mix(p.J,1.0,0.02); s=s*0.98; }
    if(td>0.0){ s=s*exp(-td*90.0*dt); }
    p.b0=vec4f(ie+s[0][0],ie+s[1][1],ie+s[2][2],s[1][0]); p.b1=vec4f(s[2][0],s[2][1],p.b1.zw);
    let l2=ie; if(l2>4.0){ p.b0=vec4f(p.b0.xyz/l2,p.b0.w/l2); p.b1=vec4f(p.b1.xy/l2,p.b1.zw); }
  }
  let fxg=p.b1.w; var gs=mt.grav; if(!has(mt.flags,16u)){ gs+=select(0.8,1.9,fxg>0.0)*-fxg; }
  // solids fall in slower than loose matter, so the stretching has time to show
  v+=(u.grav.xyz*gs+pull(p.x)*select(0.55,1.0,liq||gran))*dt; if(fxg<-0.05){ v*=1.0+fxg*0.012; }
  p.v=v; p.c0=C[0]; p.c1=C[1]; p.c2=C[2];
  let lo=select(LO,vec3f(4.0,1.6,4.0),u.grav.w>0.5); p.x=clamp(p.x,lo+0.02+0.05*p.seed,HI-0.02-0.05*p.seed);
  A[i]=p; return p;
}
`;class Ut{constructor(t,o){this.dev=t,this.max=o,this.frame=0,this.time=0;const i=GPUBufferUsage,s=(n,f)=>t.createBuffer({size:n,usage:f}),r=i.STORAGE|i.COPY_DST|i.COPY_SRC;this.usize=128+ce*64+G*48+32,this.buf={0:s(this.usize,i.UNIFORM|i.COPY_DST),1:s(o*112,r),2:s(o*112,r),3:s(te*16,r),4:s(te*16,r),5:s(se*144,i.UNIFORM|i.COPY_DST),6:s(se*se*32,r),7:s(te*8,r),8:s((te+Math.ceil(te/256)+64)*4,r),9:s(32,r),10:s(Y*4,r),11:s(bt*32,r),12:s(G*64,r),13:s(512,r),14:s(32,r|i.INDIRECT)},t.queue.writeBuffer(this.buf[5],0,Rt()),t.queue.writeBuffer(this.buf[6],0,jt());const l=new Float32Array(G*16);ee.map(n=>[n.r,n.m]).forEach(([n,f],c)=>{l[c*16+3]=n,l[c*16+7]=f,l[c*16+11]=1,l[c*16+15]=0}),t.queue.writeBuffer(this.buf[12],0,l);const d=t.createShaderModule({code:Dt}),p={spawn:[0,1,5,9,11],spawnArgs:[0,9],mkInd:[9,14],clearCnt:[7],count:[1,7,9],scan1:[7,8],scan2:[8,9],scan3:[8],scatter:[0,1,2,7,8],react:[0,1,2,5,6,7,8,9,10,12],p2g:[0,1,3,5,9],gridUp:[0,3,4,12,13],bodyUp:[0,12,13],g2p:[0,1,4,5,9,12],g2p2g:[0,1,3,4,5,9,12]};this.k={};for(const n in p){const f=t.createComputePipeline({layout:"auto",compute:{module:d,entryPoint:n}});this.k[n]={pipe:f,bg:t.createBindGroup({layout:f.getBindGroupLayout(0),entries:p[n].map(c=>({binding:c,resource:{buffer:this.buf[c]}}))})}}this.ring=[0,1,2].map(()=>({busy:!1,b:s(Y*4+256+G*64+64,i.COPY_DST|i.MAP_READ)})),this.uf=new Float32Array(this.usize/4),this.uu=new Uint32Array(this.uf.buffer),this.queue=[],this.alive=0,this.upper=0,this.sent=0,this.stats=new Uint32Array(Y),this.imp=new Int32Array(64),this.bodies=new Float32Array(G*16),this.acc=new Uint32Array(Y),this.onStats=null,this.gravity=[0,-210,0],this.trap=0,this.hand=[0,0,0,0],this.handv=[0,0,0,0],this.heat=[0,0,0,0],this.heatd=0,this.vac=[0,0,0,0],this.cols=Array.from({length:ce},()=>({on:0,type:1,p:[0,0,0],s:[1,1,1],yaw:0,v:[0,0,0],spin:0,fr:.3})),this.bt=ee.map(()=>[0,0,0,2]),this.bs=ee.map(()=>[0,0,0,0]),this.bl0=[0,0,0,0],this.bl1=[0,0,0,0],this.ts=ee.map(()=>[0,1,0,1]),this.bheat=0}spawn(t){for(const o of t)this.queue.push(o)}step(t,o,i,s){const r=this.dev.queue,l=this.uf,d=o>0?this.queue.splice(0,bt):[];if(d.length){const h=new Float32Array(d.length*8);d.forEach((m,b)=>{h[b*8]=m[0],h[b*8+1]=m[1],h[b*8+2]=m[2],h[b*8+3]=m[3],h[b*8+4]=m[4]||0,h[b*8+5]=m[5]||0,h[b*8+6]=m[6]||0,h[b*8+7]=m[7]||0}),r.writeBuffer(this.buf[11],0,h)}this.frame++,this.time+=o*i,l.set([i,this.time,this.frame,o*i*60],0),l.set([...this.gravity,this.trap],4),l.set(this.hand,8),l.set(this.handv,12),l.set(this.heat,16),l.set([this.heatd,this.bheat,0,0],20),l.set(this.vac,24),this.uu.set([d.length,this.max,this.frame,this.max],28),this.cols.forEach((h,m)=>l.set([...h.p,h.type,...h.s,h.yaw,...h.v,h.spin,h.fr,h.on,h.on,h.look===void 0?0:h.look||1],32+m*16)),this.bt.forEach((h,m)=>l.set(h,32+ce*16+m*4));const p=32+ce*16+G*4;this.bs.forEach((h,m)=>l.set(h,p+m*4)),l.set(this.bl0,p+G*4),l.set(this.bl1,p+G*4+4),this.ts.forEach((h,m)=>l.set(h,p+G*4+8+m*4)),r.writeBuffer(this.buf[0],0,l),t.clearBuffer(this.buf[10]),t.clearBuffer(this.buf[13],0,128);const n=t.beginComputePass(s?{timestampWrites:s}:void 0),f=(h,m)=>{n.setPipeline(this.k[h].pipe),n.setBindGroup(0,this.k[h].bg),m?n.dispatchWorkgroups(m):n.dispatchWorkgroupsIndirect(this.buf[14],4)};if(o>0){d.length&&f("spawn",Math.ceil(d.length/64)),f("spawnArgs",1),f("mkInd",1),f("clearCnt",Math.ceil(te*2/256)),f("count"),f("scan1",Math.ceil(te/256/64)),f("scan2",1),f("mkInd",1),f("scan3",Math.ceil(te/256)),f("scatter",Math.ceil(Math.min(this.max,this.upper+d.length)/64)||1),f("react"),f("p2g");for(let h=0;h<o;h++)f("gridUp",Math.ceil(te/256)),f("bodyUp",1),f("g2p"),h<o-1&&f("p2g")}n.end(),this.upper=Math.min(this.max,this.upper+d.length),this.sent+=d.length;const c=o>0&&this.ring.find(h=>!h.busy);c&&(c.busy=!0,c.sent=this.sent,t.copyBufferToBuffer(this.buf[10],0,c.b,0,Y*4),t.copyBufferToBuffer(this.buf[13],0,c.b,Y*4,256),t.copyBufferToBuffer(this.buf[12],0,c.b,Y*4+256,G*64),t.copyBufferToBuffer(this.buf[9],0,c.b,Y*4+256+G*64,32),this.pending=c)}read(){const t=this.pending;t&&(this.pending=null,t.b.mapAsync(GPUMapMode.READ).then(()=>{const o=t.b.getMappedRange().slice(0);t.b.unmap(),t.busy=!1,this.stats=Float32Array.from(new Uint32Array(o,0,Y),(i,s)=>s>=96&&s<144?i:Math.round(i/pe)),this.imp=new Int32Array(o,Y*4,64),this.bodies=new Float32Array(o,Y*4+256,G*16),this.alive=new Uint32Array(o,Y*4+256+G*64,1)[0],this.upper=Math.min(this.max,this.alive+this.sent-t.sent),this.onStats&&this.onStats(this)},()=>{t.busy=!1}))}}const Le=gt+`
// ex: glass offset x, glass shown, glass offset y, - ; ar: arm x, arm tip y, arm shown, shard count; sb0/sb1: shard bounds; sh: shard position+size, rotation
struct W { eye:vec4f, r:vec4f, u:vec4f, f:vec4f, res:vec4f, cat:vec4f, misc:vec4f, cur:vec4f, curc:vec4f, ex:vec4f, ar:vec4f, sb0:vec4f, sb1:vec4f, sh:array<vec4f,72> }
@group(0) @binding(20) var<uniform> w:W;
@group(0) @binding(21) var smp:sampler;
const L=vec3f(0.262,0.904,0.338);
const PI=3.14159265;
fn h1(n:f32)->f32{ return fract(sin(n*127.1)*43758.5453); }
fn h2(p:vec2f)->f32{ return fract(sin(dot(p,vec2f(127.1,311.7)))*43758.5453); }
fn h3(p:vec3f)->f32{ return fract(sin(dot(p,vec3f(127.1,311.7,74.7)))*43758.5453); }
fn n3(p:vec3f)->f32{ let i=floor(p); var f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3f(1,0,0)),f.x),mix(h3(i+vec3f(0,1,0)),h3(i+vec3f(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3f(0,0,1)),h3(i+vec3f(1,0,1)),f.x),mix(h3(i+vec3f(0,1,1)),h3(i+vec3f(1,1,1)),f.x),f.y),f.z); }
fn rayDir(uv:vec2f)->vec3f { let n=vec2f(uv.x*2.0-1.0,1.0-uv.y*2.0); return w.f.xyz+w.r.xyz*n.x*w.r.w+w.u.xyz*n.y*w.u.w; } // z=1 along view axis
fn heatCol(T:f32)->vec3f { let x=clamp((T-440.0)/900.0,0.0,1.2); return vec3f(1.0,0.16+0.30*x*x,0.012+0.10*x*x*x)*x*x*3.0; }
struct VO { @builtin(position) p:vec4f, @location(0) uv:vec2f }
@vertex fn vsFull(@builtin(vertex_index) i:u32)->VO { let q=vec2f(f32((i<<1u)&2u),f32(i&2u)); var o:VO; o.p=vec4f(q.x*2.0-1.0,1.0-q.y*2.0,0,1); o.uv=q; return o; }
`,Yt=Le+`
@group(0) @binding(22) var<uniform> face:vec4f;
@group(0) @binding(23) var src:texture_2d_array<f32>;
fn boxHit(ro:vec3f,rd:vec3f,a:vec3f,b:vec3f)->vec2f { let i=1.0/rd; let t0=(a-ro)*i; let t1=(b-ro)*i; let mn=min(t0,t1); let mx=max(t0,t1); return vec2f(max(mn.x,max(mn.y,mn.z)),min(mx.x,min(mx.y,mx.z))); }
fn lampOn(c:vec2f)->f32 { if(abs(c.x)<0.6&&abs(c.y)<1.1){return 1.0;} return step(0.55,h2(c+3.0))*0.8; }
fn lamps(p:vec2f)->f32 { let g=vec2f(150.0,74.0); let c=round(p/g); let d=abs(p-c*g); return lampOn(c)*smoothstep(50.0,47.0,d.x)*smoothstep(7.5,5.5,d.y); }
fn pool(p:vec3f)->f32 { var s=0.34; for(var i=-3;i<=3;i++){ for(var j=-4;j<=4;j++){ let c=vec2f(f32(i),f32(j)); let q=vec3f(c.x*150.0,150.0,c.y*74.0)-p; s+=lampOn(c)*22000.0/(dot(q,q)+9000.0)*max(q.y,0.0)/length(q); } } return s; }
fn shelf(p:vec2f,seed:f32)->vec3f {
  let row=floor(p.y/23.0); let fy=fract(p.y/23.0); if(fy<0.09){ let tag=step(0.45,fract(p.x/11.0)); return mix(vec3f(0.55,0.57,0.56),vec3f(0.95,0.78,0.08),tag); }
  let grp=floor(p.x/44.0+h1(row+seed)*3.0); let wd=6.0+floor(h2(vec2f(grp,row+seed))*4.0)*2.5; let it=floor(p.x/wd); let fx=fract(p.x/wd);
  let k=h2(vec2f(grp*1.7,row*3.1+seed)); let ht=0.55+0.4*h2(vec2f(grp,row*7.0+seed));
  if(fy>0.09+ht*0.88||fx<0.06||h2(vec2f(it,row+seed*2.0))<0.07){ return vec3f(0.035,0.04,0.04); }
  var c=vec3f(0.80,0.12,0.09); if(k>0.18){c=vec3f(0.93,0.90,0.82);} if(k>0.36){c=vec3f(0.10,0.42,0.30);} if(k>0.52){c=vec3f(0.90,0.55,0.07);} if(k>0.68){c=vec3f(0.12,0.28,0.62);} if(k>0.84){c=vec3f(0.85,0.36,0.50);}
  let lab=step(0.3,fy)*step(fy,0.3+ht*0.32); let inv=select(vec3f(0.95),vec3f(0.15,0.16,0.2),k>0.18&&k<0.36);
  c=mix(c,inv,lab*step(0.18,fx)*step(fx,0.86)*0.8); return c*(0.72+0.28*sin(fx*PI));
}
fn shop(rd:vec3f)->vec3f {
  let ro=vec3f(0.0,0.0,0.0); let lo=vec3f(-520.0,-74.0,-560.0); let hi=vec3f(520.0,150.0,330.0);
  let e=boxHit(ro,rd,lo,hi); var t=e.y; var p=rd*t; var c=vec3f(0.0); var hit=0.0;
  if(p.y>149.0){ let g=fract(p.xz/37.0); c=vec3f(0.30,0.32,0.31)*(0.55+0.35*pool(p*vec3f(1,0.4,1)))*select(1.0,0.6,g.x<0.03||g.y<0.03); c+=vec3f(0.93,1.0,0.94)*lamps(p.xz)*13.0; }
  else if(p.y<-73.0){ let q=p.xz/30.0; let g=fract(q); let ch=h2(floor(q)); var a=mix(vec3f(0.52,0.55,0.50),vec3f(0.44,0.49,0.45),ch); a*=0.9+0.2*h2(floor(p.xz*0.9)); a*=select(1.0,0.55,g.x<0.02||g.y<0.02);
    c=a*(pool(p)*1.25+0.10); let m=p.xz+rd.xz/abs(rd.y)*224.0; c+=vec3f(0.9,1.0,0.93)*lamps(m)*1.5; }
  else if(p.z>329.0){ // street side: night glass, shutters half down
    let g=abs(fract(p.x/104.0)-0.5); c=mix(vec3f(0.006,0.012,0.035),vec3f(0.02,0.03,0.07),smoothstep(-70.0,90.0,p.y));
    let s=vec2f((fract(p.x/173.0+0.3)-0.5)*173.0,p.y-42.0); c+=vec3f(1.0,0.52,0.14)*5.0*exp(-dot(s,s)/60.0)+vec3f(1.0,0.5,0.15)*0.10*exp(-dot(s,s)/2600.0);
    if(p.y>70.0){ c=vec3f(0.33,0.35,0.35)*(0.6+0.4*sin(p.y*1.6))*0.5; } if(g>0.47){ c=vec3f(0.20,0.21,0.21); }
    if(abs(p.x+150.0)<26.0&&abs(p.y-58.0)<9.0){ c=vec3f(0.05,0.9,0.35)*2.4; } }
  else if(abs(p.x)>519.0){ c=shelf(vec2f(p.z,p.y+74.0),9.0)*pool(p)*0.7; if(p.y>40.0){ c=vec3f(0.33,0.36,0.34)*pool(p)*0.8; } }
  else { // fridge wall at the far end
    let g=fract(p.x/64.0); c=shelf(vec2f(p.x,p.y+74.0),4.0)*1.6*vec3f(0.85,1.0,1.08); if(g<0.05||p.y>60.0){ c=vec3f(0.42,0.46,0.47); } if(p.y>60.0&&p.y<74.0){ c=vec3f(0.75,0.95,1.0)*2.2; } }
  // aisles run away from the till
  for(var i=-4;i<=4;i++){ let x=f32(i)*112.0+56.0; let a=vec3f(x-15.0,-74.0,-520.0); let b=vec3f(x+15.0,30.0,-150.0); let h=boxHit(ro,rd,a,b);
    if(h.x<h.y&&h.x>0.0&&h.x<t){ t=h.x; p=rd*t; let end=p.z>-151.0;
      if(end){ c=shelf(vec2f(p.x-x+15.0,p.y+74.0),f32(i)*5.0+1.0); if(p.y>8.0){ c=vec3f(0.88,0.71,0.06); if(abs(p.y-19.0)<4.0&&abs(p.x-x)<9.0){ c=vec3f(0.12); } } }
      else if(p.y>29.0){ c=vec3f(0.3); } else { c=shelf(vec2f(p.z,p.y+74.0),f32(i)*3.0+step(x,p.x)); }
      c*=pool(p)*1.7+0.05; } }
  // neighbouring tills
  for(var i=0;i<4;i++){ let x=array<f32,4>(-330.0,-190.0,190.0,330.0)[i]; let h=boxHit(ro,rd,vec3f(x-26.0,-74.0,-60.0),vec3f(x+26.0,-14.0,90.0));
    if(h.x<h.y&&h.x>0.0&&h.x<t){ t=h.x; p=rd*t; c=select(vec3f(0.36,0.38,0.37),vec3f(0.035),p.y>-14.5)*pool(p)*0.7; if(p.y<-60.0){c*=0.3;} }
    let q=boxHit(ro,rd,vec3f(x-8.0,48.0,-46.0),vec3f(x+8.0,66.0,-38.0)); if(q.x<q.y&&q.x>0.0&&q.x<t){ t=q.x; c=select(vec3f(0.30,0.05,0.04),vec3f(0.1,1.6,0.5),i==1); } }
  return c;
}
fn dirOf(f:u32,uv:vec2f)->vec3f { let a=uv.x*2.0-1.0; let b=uv.y*2.0-1.0;
  switch(f){ case 0u:{return vec3f(1,-b,-a);} case 1u:{return vec3f(-1,-b,a);} case 2u:{return vec3f(a,1,b);} case 3u:{return vec3f(a,-1,-b);} case 4u:{return vec3f(a,-b,1);} default:{return vec3f(-a,-b,-1);} } }
@fragment fn bake(i:VO)->@location(0) vec4f {
  var c=vec3f(0); for(var y=0;y<3;y++){ for(var x=0;x<3;x++){ c+=min(shop(normalize(dirOf(u32(face.x),i.uv+(vec2f(f32(x),f32(y))-1.0)/3.0/512.0))),vec3f(14.0)); } } return vec4f(c/9.0,1); }
@fragment fn mip(i:VO)->@location(0) vec4f {
  var c=vec3f(0); let px=1.0/vec2f(textureDimensions(src)); for(var y=-1;y<=2;y++){ for(var x=-1;x<=2;x++){ c+=textureSampleLevel(src,smp,i.uv+(vec2f(f32(x),f32(y))-0.5)*px,u32(face.x),0.0).rgb; } } return vec4f(c/16.0,1); }
`,Wt=Le+`
@group(0) @binding(2) var<storage,read> B:array<P>;
@group(0) @binding(7) var<storage,read> cnt:array<u32>;
@group(0) @binding(8) var<storage,read> start:array<u32>;
@group(0) @binding(24) var volIn:texture_3d<f32>;
@group(0) @binding(25) var volOut:texture_storage_3d<rgba16float,write>;
@compute @workgroup_size(4,4,4) fn vol(@builtin(global_invocation_id) g:vec3u) {
  if(any(vec3f(g)>=WN)){return;}
  let ci=ckey(min(vec3i((vec3f(g)+0.5)*GH),vec3i(NX-1,NY-1,NZ-1))); let n=cnt[ci]; var d=0.0; var e=vec3f(0);
  let k=min(n,4u);
  for(var i=0u;i<k;i++){ let p=B[start[ci]+i]; let mt=mats[u32(p.m)]; d+=mt.vol*select(1.0,0.3,mt.kind>2.5)*select(1.0,0.03,mt.kind<0.5);
    e+=heatCol(p.T)*select(1.0,0.35,mt.metal>0.5); if(p.T>mt.ign){ e+=vec3f(3.0,1.1,0.22); } if(mt.em<0.9){ e+=mt.col*mt.em*0.8; } }
  if(k>0u){ d*=f32(n)/f32(k)/PPC; e/=f32(k); }
  let uv=(vec3f(g)+0.5)/WN; let o=2.4/WN;
  let c=textureSampleLevel(volIn,smp,uv,0.0);
  var s=c.rgb*0.5; s+=textureSampleLevel(volIn,smp,uv+vec3f(o.x,0,0),0.0).rgb; s+=textureSampleLevel(volIn,smp,uv-vec3f(o.x,0,0),0.0).rgb;
  s+=textureSampleLevel(volIn,smp,uv+vec3f(0,o.y,0),0.0).rgb; s+=textureSampleLevel(volIn,smp,uv-vec3f(0,o.y,0),0.0).rgb;
  s+=textureSampleLevel(volIn,smp,uv+vec3f(0,0,o.z),0.0).rgb; s+=textureSampleLevel(volIn,smp,uv-vec3f(0,0,o.z),0.0).rgb;
  textureStore(volOut,g,vec4f(s/6.5*0.965+e*0.05,mix(c.a,min(d,2.0),0.35)));
}
`,Vt=Le+`
@group(0) @binding(1) var<storage,read> A:array<P>;
@group(0) @binding(26) var zPrev:texture_2d<f32>;
@group(0) @binding(7) var<storage,read> cnt:array<u32>;
struct PO { @builtin(position) p:vec4f, @location(0) q:vec2f, @location(1) @interpolate(flat) c:vec4f, @location(2) @interpolate(flat) col:vec4f, @location(3) @interpolate(flat) id:vec4f, @location(4) @interpolate(flat) wd:vec4f }
const NEAR=2.0; const FAR=600.0;
fn proj(c:vec3f,q:vec2f,r:f32)->vec4f { let d=c-w.eye.xyz; let z=dot(d,w.f.xyz); return vec4f((dot(d,w.r.xyz)+q.x*r)/w.r.w,(dot(d,w.u.xyz)+q.y*r)/w.u.w,FAR/(FAR-NEAR)*(z-NEAR),z); }
fn tint(p:P,mt:Mat)->vec3f { var c=mt.col; let s=p.seed; let m=u32(p.m);
  if(m==${w.wood}u){ c=mix(c*0.55,c*1.25,s); } else if(m==${w.rubber}u){ c=select(c,vec3f(0.93,0.88,0.80),s>0.5); }
  else if(m==${w.cat}u){ c=select(c,c*vec3f(0.55,0.38,0.25),s<0.3); c=select(c,vec3f(1.0,0.86,0.70),s>0.93); }
  else if(m==${w.lava}u){ c*=0.7+0.8*s; } else if(m==${w.gold}u){ c*=0.94+0.08*s; } else if(m==${w.bread}u){ c=mix(c*0.7,c*1.5,s*s); }
  else if(m==${w.candy}u){ c=mix(vec3f(0.75,0.04,0.55),vec3f(0.10,0.55,0.95),step(0.5,s)); c=select(c,vec3f(0.98,0.75,0.05),s>0.8); }
  else if(mt.kind<1.5){ c*=0.68+0.62*s; } else if(mt.kind<2.5){ c*=0.96+0.08*s; }
  c*=1.0-0.42*clamp(p.b1.z,0.0,1.0)*step(mt.kind,2.5);
  c=mix(c,c*vec3f(0.55,0.60,0.70),clamp(-p.b1.w,0.0,1.0)*0.5*step(mt.kind,2.5));
  if(p.T<-40.0&&mt.t0>-40.0){ c=mix(c,vec3f(0.80,0.90,1.0),0.45); }
  return c; }
fn quad(v:u32)->vec2f { let k=v%6u; var i=k; if(k==3u){i=2u;} if(k==4u){i=1u;} if(k==5u){i=3u;} return vec2f(f32(i&1u)*2.0-1.0,f32(i>>1u)*2.0-1.0); }
fn base(vi:u32,ii:u32,clear:bool)->PO {
  var o:PO; o.p=vec4f(2,2,2,1); let p=A[ii]; if(p.m<0.5){return o;} let mt=mats[u32(p.m)];
  if(mt.kind<0.5||(mt.kind>2.5)!=clear||(has(mt.flags,32u)&&p.aux>0.1)){return o;}
  let hurt=p.aux>0.5&&has(mt.flags,2u); let grain=mt.kind<1.5||hurt;
  let vs=pow(mt.vol*max(p.J,0.4),0.3333);
  var r=select(0.92,0.58,grain)*mt.rad*vs/GH; if(grain){ r*=0.8+0.45*p.seed; } if(mt.vol>4.0){ r=mt.rad*(0.95+0.35*p.seed)/GH; } if(clear){ r*=mix(0.45,1.0,smoothstep(1.0,4.0,f32(cnt[cellOf(p.x)]))); }
  let q=quad(vi); let sub=vi/6u; var c=p.x; let fine=mt.kind<1.5&&!hurt&&mt.rad<0.9;
  if(sub>0u&&!fine){return o;} if(fine){ let s=p.seed*61.0+f32(sub)*7.3; r*=0.48; c+=(vec3f(h1(s),h1(s+1.7),h1(s+3.1))-0.5)*1.05/GH; }
  o.q=q; o.p=proj(c,q,r*1.02); o.c=vec4f(c,r); o.col=vec4f(tint(p,mt),p.T);
  o.id=vec4f(p.m,select(0.0,1.0,grain),p.seed,p.b1.z); o.wd=vec4f(select(0.0,1.0,hurt),mt.rough,0,0); return o; }
@vertex fn vsOp(@builtin(vertex_index) v:u32,@builtin(instance_index) i:u32)->PO { return base(v,i,false); }
@vertex fn vsCl(@builtin(vertex_index) v:u32,@builtin(instance_index) i:u32)->PO { return base(v,i,true); }
struct GO { @location(0) z:f32, @location(1) c:vec4f, @location(2) id:vec4f, @location(3) n:vec4f, @builtin(frag_depth) d:f32 }
fn surf(i:PO)->GO {
  var r2=dot(i.q,i.q); let m=u32(i.id.x+0.5); let g=i.id.y>0.5;
  var q=i.q; var lob=1.0;
  if(m==${w.popcorn}u){ let a=atan2(q.y,q.x)+i.id.z*20.0; lob=0.80+0.13*sin(a*3.0)+0.08*sin(a*5.0+2.0); }
  else if(i.wd.x>0.5){ let a=atan2(q.y,q.x)+i.id.z*20.0; let k=PI/(3.0+floor(i.id.z*2.9)); lob=cos(k)/cos((fract(a/(2.0*k))*2.0-1.0)*k); }
  if(r2>lob*lob){ discard; }
  let h=sqrt(max(0.0,1.0-r2)); var nv=vec3f(q,h);
  if(m==${w.popcorn}u){ let f=vec3f(q*2.6,h*2.6)+i.id.z*40.0; nv=normalize(nv+0.9*vec3f(n3(f)-0.5,n3(f+7.0)-0.5,0.2)); }
  else if(i.wd.x>0.5){ let s=i.id.z*50.0; nv=normalize(vec3f(h1(s)-0.5,h1(s+1.0)-0.5,0.55)+0.25*vec3f(sign(q.x+q.y*h1(s+2.0)),sign(q.y-q.x*h1(s+3.0)),0.0)); }
  let z=dot(i.c.xyz-w.eye.xyz,w.f.xyz)-h*i.c.w*0.9;
  var o:GO; o.z=z; var c=i.col.rgb;
  if(g&&m!=${w.popcorn}u&&i.wd.x<0.5&&m!=${w.corn}u){ let k=h3(floor(vec3f(q*3.2,h*3.2)+i.id.z*91.0)); c*=0.62+0.75*k; nv=normalize(nv+(vec3f(k,h1(k*9.0),h1(k*17.0))-0.5)*0.9); }
  if(m==${w.popcorn}u){ c*=mix(vec3f(0.72,0.45,0.14),vec3f(1.05),smoothstep(0.05,0.5,n3(vec3f(q*2.0,i.id.z*30.0)))); }
  let n=w.r.xyz*nv.x+w.u.xyz*nv.y-w.f.xyz*nv.z;
  o.c=vec4f(c,i.col.a); o.id=vec4f(i.id.x/255.0,i.id.y,i.id.z,i.id.w); o.n=vec4f(n,0);
  o.d=clamp(FAR/(FAR-NEAR)*(z-NEAR)/z,0.0,1.0); return o; }
@fragment fn fsOp(i:PO)->GO { return surf(i); }
@fragment fn fsCl(i:PO)->GO { let o=surf(i); let b=textureLoad(zPrev,vec2i(i.p.xy),0).r; if(o.z>b+0.15){ discard; } return o; }
// optical depth of clear matter: every particle carries its real volume
@vertex fn vsTh(@builtin(vertex_index) v:u32,@builtin(instance_index) i:u32)->PO { var o:PO; o.p=vec4f(2,2,2,1); if(v>5u){return o;} o=base(v,i,true); let p=A[i]; let mt=mats[u32(p.m)]; let r=1.1*pow(mt.vol,0.333)/GH; if(o.p.z<1.9||o.p.w>1.5){ o.p=proj(p.x,quad(v),r); o.wd=vec4f(mt.absb,mt.scat); o.c.w=mt.vol/PPC*0.6366/(r*r); } return o; }
@fragment fn fsTh(i:PO)->@location(0) vec4f { let r2=dot(i.q,i.q); if(r2>1.0){discard;} let b=textureLoad(zPrev,vec2i(i.p.xy*2.0),0).r; if(i.p.w>b){discard;} return i.wd*(i.c.w*(1.0-r2)*2.0); }
// flames, steam, smoke
struct SO { @builtin(position) p:vec4f, @location(0) q:vec2f, @location(1) @interpolate(flat) a:vec4f, @location(2) @interpolate(flat) b:vec4f }
@vertex fn vsSp(@builtin(vertex_index) v:u32,@builtin(instance_index) i:u32)->SO {
  var o:SO; o.p=vec4f(2,2,2,1); if(v>5u){return o;} let p=A[i]; if(p.m<0.5){return o;} let mt=mats[u32(p.m)]; let q=quad(v); o.q=q; let t=w.eye.w;
  if(mt.kind<0.5){ let age=p.aux; let r=1.3+age*0.75; let al=smoothstep(0.0,0.25,age)*smoothstep(6.0,1.5,age);
    let g=0.5+0.5*clamp(p.x.y/30.0,0.0,1.0); let den=select(0.075,0.12,u32(p.m)==${w.smoke}u); o.p=proj(p.x,q,r); o.a=vec4f(mt.col*g*0.8+heatCol(p.T)*1.6,al*den); o.b=vec4f(0,p.seed,o.p.w,0); return o; }
  if(has(mt.flags,32u)){ let k=clamp(p.aux/0.13,0.0,1.0); o.p=proj(p.x,q,1.6+3.0*k); o.a=vec4f(vec3f(5.0,2.2,0.6)*(1.0-k)*0.5,0.02); o.b=vec4f(1,p.seed,o.p.w,k); return o; }
  if(p.T>mt.ign&&p.seed>0.35&&p.b1.z<0.35){ let ph=fract(t*(0.9+0.7*p.seed)+p.seed*37.0); let sz=1.5*(1.0-ph)+0.35;
    let c=p.x+vec3f(sin(t*5.0+p.seed*60.0)*0.5*ph,0.4+ph*(4.0+3.5*p.seed),cos(t*4.3+p.seed*80.0)*0.5*ph);
    o.p=proj(c,q*vec2f(0.75,1.25),sz); o.a=vec4f(mix(vec3f(3.4,1.75,0.45),vec3f(2.2,0.32,0.03),ph)*(1.0-ph)*0.34,0.015); o.b=vec4f(1,p.seed,o.p.w,ph); return o; }
  // dust: chips knocked off brittle things and fast powder leave a faint cloud of their own colour
  let dm=u32(p.m); let sp=length(p.v);
  if(((has(mt.flags,2u)&&p.aux>0.5)||dm==${w.flour}u||dm==${w.cement}u||dm==${w.ash}u)&&sp>14.0&&fract(p.seed*173.0)>0.55){ let k=clamp((sp-14.0)/45.0,0.0,1.0);
    o.p=proj(p.x-p.v*0.02,q,0.9+2.2*k); o.a=vec4f(mt.col*0.75,0.22*k); o.b=vec4f(0,p.seed,o.p.w,0); return o; }
  if(p.T>780.0&&fract(p.seed*311.0)>0.975){ let ph=fract(t*0.5+p.seed*91.0); let c=p.x+vec3f(sin(ph*9.0+p.seed*50.0)*1.6*ph,ph*13.0,cos(ph*8.0+p.seed*70.0)*1.6*ph); o.p=proj(c,q,0.13); o.a=vec4f(vec3f(6.0,2.0,0.3)*(1.0-ph),0.0); o.b=vec4f(1,p.seed,o.p.w,0); }
  return o; }
@fragment fn fsSp(i:SO)->@location(0) vec4f { let r=length(i.q); if(r>1.0){discard;} let zb=textureLoad(zPrev,vec2i(i.p.xy),0).r; let sf=clamp((zb-i.b.z+1.2)/1.6,0.0,1.0); if(sf<=0.0){discard;}
  var k=(1.0-r*r); k*=k; if(i.b.x<0.5){ k*=0.55+0.9*n3(vec3f(i.q*1.6,i.b.y*40.0+w.eye.w*0.25)); let a=clamp(i.a.a*k*sf*1.6,0.0,1.0); return vec4f(i.a.rgb*a,a); }
  k*=0.6+0.8*n3(vec3f(i.q.x*2.0,i.q.y*2.0-w.eye.w*3.0,i.b.y*40.0)); return vec4f(i.a.rgb*k*sf,i.a.a*k*sf); }
`,Jt=Le+`
@group(0) @binding(26) var zT:texture_2d<f32>;
@group(0) @binding(27) var cT:texture_2d<f32>;
@group(0) @binding(28) var idT:texture_2d<f32>;
@group(0) @binding(22) var<uniform> dir:vec4f;
struct FO { @location(0) z:f32, @location(1) c:vec4f }
@fragment fn blur(i:VO)->FO {
  let px=vec2i(i.p.xy); let z0=textureLoad(zT,px,0).r; let c0=textureLoad(cT,px,0); var o:FO; o.z=z0; o.c=c0; if(z0>900.0){return o;}
  let id=textureLoad(idT,px,0); if(id.y>0.5){return o;}
  // narrow-range filter (Truong and Yuksel 2018): a sample far in front stops both sides, one far behind
  // (or empty) counts as sitting just behind this pixel, so drops keep round edges and nothing bleeds across
  let mt=mats[u32(id.x*255.0+0.5)]; let wr=select(select(1.55,2.1,mt.kind>2.5),0.72,mt.rough>0.86)*dir.z/sqrt(GH);
  let R=clamp(wr/(z0*w.u.w*2.0)*w.res.y,1.0,26.0); let st=max(1.0,R/6.0); let dd=vec2f(dir.xy);
  let thr=2.4/sqrt(GH); let mu=0.45/sqrt(GH);
  var sw=1.0; var sz=z0; var sc=c0; let hi=vec2i(w.res.xy)-1;
  var lo2=vec2f(z0-thr); var hi2=vec2f(z0+thr);
  for(var k=1;k<=6;k++){ let f=f32(k)*st; if(f>R*1.05){break;} let g=exp(-f*f/(R*R)*2.2);
    var zz=vec2f(0); var cc:array<vec4f,2>; var stop=false;
    for(var s=0;s<2;s++){ let q=clamp(px+vec2i(round(dd*f*f32(s*2-1))),vec2i(0),hi); var z=textureLoad(zT,q,0).r; var c=textureLoad(cT,q,0);
      if(z>900.0||textureLoad(idT,q,0).y>0.5){ z=1e4; }
      if(z<lo2[s]){ stop=true; }
      else if(z>hi2[s]){ z=z0+mu; c=c0; }
      else { lo2[s]=min(lo2[s],z-thr); hi2[s]=max(hi2[s],z+thr); }
      zz[s]=z; cc[s]=c; }
    if(stop){ break; }
    sw+=2.0*g; sz+=(zz.x+zz.y)*g; sc+=(cc[0]+cc[1])*g; }
  o.z=sz/sw; o.c=sc/sw; return o; }
`,it=Le+`
@group(0) @binding(12) var<storage,read> bodies:array<Body>;
@group(0) @binding(24) var volT:texture_3d<f32>;
@group(0) @binding(29) var env:texture_cube<f32>;
fn volAt(p:vec3f)->vec4f { let q=p/WN; let o=max(max(abs(q.x-0.5),abs(q.z-0.5))-0.46,0.0); return textureSampleLevel(volT,smp,clamp(q,vec3f(0.02),vec3f(0.98)),0.0)*vec4f(vec3f(1.0/(1.0+o*o*60.0)),step(o,0.001)); }
fn envAt(d:vec3f,l:f32)->vec3f { return textureSampleLevel(env,smp,d,l).rgb; }
fn shadow(p:vec3f)->f32 { var s=0.0; var t=1.6; for(var i=0;i<7;i++){ s+=volAt(p+L*t).a*(0.9+f32(i)*0.45); t+=1.1+f32(i)*0.55; } return exp(-s*0.34); }
fn ggx(n:vec3f,v:vec3f,l:vec3f,r:f32,f0:vec3f)->vec3f { let h=normalize(v+l); let a=max(r*r,0.004); let nh=max(dot(n,h),0.0); let d=nh*nh*(a*a-1.0)+1.0; let nl=max(dot(n,l),0.0); let nv=max(dot(n,v),0.05); let k=a*0.5; let g=1.0/((nl*(1.0-k)+k)*(nv*(1.0-k)+k)*4.0); return (f0+(1.0-f0)*pow(1.0-max(dot(v,h),0.0),5.0))*min(a*a/(PI*d*d),14.0)*g*nl; }
fn lit(p:vec3f,n:vec3f,v:vec3f,alb:vec3f,rough:f32,metal:f32,scat:f32)->vec3f {
  let sh=shadow(p+n*0.7); let a1=volAt(p+n*1.7).a; let a2=volAt(p+n*3.6+vec3f(0,0.8,0)).a; let ao=exp(-(a1*0.75+a2*0.4));
  let f0=mix(vec3f(0.04),alb,metal); let nv=max(dot(n,v),0.0); let fr=f0+(max(vec3f(1.0-rough),f0)-f0)*pow(1.0-nv,5.0);
  let nl=dot(n,L); let wrap=clamp((nl+scat*0.7)/(1.0+scat*0.7),0.0,1.0);
  let amb=envAt(n,6.0)*0.62+vec3f(0.055,0.062,0.06);
  let gl=volAt(p+n*1.4).rgb;
  let bn=mix(alb,sqrt(max(alb,vec3f(0)))*alb+alb*0.2,scat*0.5);
  var c=alb*(1.0-metal)*(amb*mix(ao,1.0,scat*0.35)+gl*1.3)+bn*(1.0-metal)*wrap*mix(sh,1.0,scat*0.18)*vec3f(0.98,1.02,0.95);
  c+=(envAt(reflect(-v,n),rough*6.0)*mix(ao,1.0,0.25)+gl*0.5)*fr+ggx(n,v,L,rough,f0)*sh*vec3f(2.2,2.3,2.1);
  return c; }
fn hash31(p:vec3f)->f32 { return h3(p); }
fn trayBox()->array<vec3f,2> { return array<vec3f,2>(vec3f(3.6,3.0,3.6),vec3f(48.4,27.5,36.4)); }
// the glass cover can be blown off and brought back on the belt
fn glassBox()->array<vec3f,2> { let o=vec3f(w.ex.x,w.ex.z,0.0); return array<vec3f,2>(vec3f(3.6,3.0,3.6)+o,vec3f(48.4,27.5,36.4)+o); }
fn slab(ro:vec3f,rd:vec3f,a:vec3f,b:vec3f)->vec2f { let i=1.0/rd; let t0=(a-ro)*i; let t1=(b-ro)*i; let mn=min(t0,t1); let mx=max(t0,t1); return vec2f(max(mn.x,max(mn.y,mn.z)),min(mx.x,min(mx.y,mx.z))); }
// one glass pane hit: rgb added light, a = how much passes through
fn pane(ro:vec3f,rd:vec3f,t:f32)->vec4f { let b=glassBox(); let p=ro+rd*t; if(p.y>b[1].y-0.01||p.y<b[0].y+0.01){return vec4f(0,0,0,1);}
  let e0=min(p-b[0],b[1]-p); var n=vec3f(0); let ax=min(abs(e0.x),abs(e0.z)); if(abs(e0.x)<abs(e0.z)){ n=vec3f(sign(p.x-26.0-w.ex.x),0,0);} else { n=vec3f(0,0,sign(p.z-20.0)); }
  let d=normalize(rd); let c=abs(dot(d,n)); let f=0.04+0.96*pow(1.0-c,5.0); let side=max(e0.x,e0.z);
  let edge=smoothstep(0.55,0.15,side)+smoothstep(0.45,0.1,b[1].y-p.y);
  let r=envAt(reflect(d,n),0.8)*max(f-0.03,0.0)*0.7; return vec4f(r+vec3f(0.16,0.42,0.34)*edge*0.7+vec3f(0.012,0.02,0.018),clamp(0.965-edge*0.45,0.0,1.0)); }
fn qrot(q:vec4f,v:vec3f)->vec3f { let t=2.0*cross(q.xyz,v); return v+q.w*t+cross(q.xyz,t); }
fn smin(a:f32,b:f32,k:f32)->f32 { let h=clamp(0.5+0.5*(b-a)/k,0.0,1.0); return mix(b,a,h)-k*h*(1.0-h); }
`,Xt=it+`
struct TO { @location(0) c:vec4f, @location(1) z:f32 }
fn ell(p:vec3f,r:vec3f)->f32 { let k0=length(p/r); let k1=length(p/(r*r)); return k0*(k0-1.0)/k1; }
fn seg(p:vec3f,a:vec3f,b:vec3f)->f32 { let pa=p-a; let ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
// returns distance, part id
// a stretched toy's point back in its unstretched shape
fn ust(i:u32,p:vec3f)->vec3f { let ts=u.ts[i]; if(ts.w<1.01){ return p; } let b=bodies[i]; let dd=p-b.x; let al=dot(dd,ts.xyz); return b.x+ts.xyz*(al/ts.w)+(dd-ts.xyz*al)*sqrt(ts.w); }
fn tool(p:vec3f)->vec2f {
  var d=vec2f(1e3,0.0);
  for(var i=0u;i<${ce}u;i++){ let c=u.col[i]; if(c.q.z<0.5){continue;} var e=sdCol(c,p); let t=c.p.w; var id=1.0+t; let q=rotY(p-c.p.xyz,c.s.w);
    if(t<1.5&&c.q.w>0.5&&c.q.w<1.5){ let rod=max(length(q.xz)-1.7,-q.y); let fl=max(length(q.xz)-3.6,abs(q.y-c.s.y-0.5)-0.6); if(min(rod,fl)<e){ e=min(rod,fl); id=20.0; } }
    if(c.q.w>1.5&&c.q.w<2.5){ let h=sdBox(q-vec3f(0,c.s.y+1.2,0),vec3f(c.s.x*0.98,1.6,0.85),0.7); let bl=max(e,0.0); if(h<bl){ e=h; id=21.0; } }
    if(t>4.5){ let rod=max(length(q.xz)-0.55,-q.y); if(rod<e){ e=rod; id=20.0; } }
    if(t>3.5&&t<4.5){ let ax=max(length(q.xy)-0.75,abs(q.z)-c.s.z-4.5); if(ax<e){ e=ax; id=21.0; } }
    if(e<d.x){ d=vec2f(e,id); } }
  for(var i=0u;i<${G}u;i++){ let b=bodies[i]; if(b.kind<0.5){continue;}
    // spaghettified toys: long along the pull, thin across it
    let ts=u.ts[i]; let pp=ust(i,p);
    let q=qrot(vec4f(-b.q.xyz,b.q.w),pp-b.x)/b.r; var e=length(q)-1.0; var id=30.0+f32(i);
    if(i==0u){ for(var k=0;k<3;k++){ let a=f32(k)*2.1; e=max(e,0.11-length(q-normalize(vec3f(0.22*cos(a),0.22*sin(a)+0.1,1.0)))); } }
    if(i==1u){ let bd=ell(q-vec3f(0,-0.25,-0.05),vec3f(0.78,0.58,0.95)); let tail=ell(q-vec3f(0,0.02,-0.85),vec3f(0.3,0.28,0.28)); let hd=length(q-vec3f(0,0.45,0.42))-0.46; e=smin(smin(bd,tail,0.2),hd,0.1);
      let bk=ell(q-vec3f(0,0.38,0.92),vec3f(0.24,0.07,0.2)); if(bk<e){ e=bk; id=33.0; } let ey=min(length(q-vec3f(0.2,0.58,0.79)),length(q-vec3f(-0.2,0.58,0.79)))-0.075; if(ey<e){ e=ey; id=34.0; } e*=0.8; }
    let an=u.bs[i];
    if(i==3u||i==4u){ continue; } if(i==5u){ id=35.5; }
    if(i==6u||i==7u){ let sq=1.0+an.x*0.22; let k=q*vec3f(1.0/sqrt(sq),1.0/sqrt(sq),1.0/sq)+vec3f(0,0.30,0); e=ell(k-vec3f(0.12,0,0),vec3f(0.86,0.60,0.60)); id=36.0;
      let band=max(abs(k.x-0.10)-0.055,length(k.yz)-0.615); if(band<e){ e=band; id=37.0; }
      let cone=max(length(k.yz)-mix(0.50,0.26,clamp((-k.x-0.25)*1.5,0.0,1.0)),max(k.x+0.2,-k.x-0.92)); if(cone<e){ e=smin(cone,e,0.06); id=36.0; }
      let fin=min(sdBox(k-vec3f(-0.98,0,0),vec3f(0.17,0.52,0.03),0.01),sdBox(k-vec3f(-0.98,0,0),vec3f(0.17,0.03,0.52),0.01)); let ring=max(abs(max(abs(k.y),abs(k.z))-0.44)-0.025,abs(k.x+1.04)-0.11); if(min(fin,ring)<e){ e=min(fin,ring); id=38.0; }
      let nose=length(k-vec3f(0.99,0,0))-0.075; if(nose<e){ e=nose; id=select(38.0,39.0,an.y>0.5); } e*=0.75; }
    if(i==8u){ let c=an.x; let hq=q-vec3f(0,0.30-0.10*c,0.05+0.16*c); let hd=ell(hq,vec3f(0.56,0.52,0.53)); e=hd; id=40.0;
      let ch=min(length(hq-vec3f(0.25,-0.16,0.33))-0.2,length(hq-vec3f(-0.25,-0.16,0.33))-0.2); e=smin(e,ch,0.08); e=min(e,min(length(hq-vec3f(0.56,-0.02,0)),length(hq+vec3f(0.56,0.02,0)))-0.11);
      let nose=length(hq-vec3f(0,-0.06,0.55))-0.065; e=smin(e,nose,0.03);
      let bd=ell(q-vec3f(0,-0.52,0),vec3f(0.44,0.46,0.38)); let lg=min(ell(q-vec3f(0.30,-0.84,0.28),vec3f(0.17,0.16,0.36)),ell(q-vec3f(-0.30,-0.84,0.28),vec3f(0.17,0.16,0.36))); let ay=-0.42+0.22*c; let am=min(ell(q-vec3f(0.48,ay,0.14),vec3f(0.14,0.15,0.30)),ell(q-vec3f(-0.48,ay,0.14),vec3f(0.14,0.15,0.30))); let cl=smin(smin(bd,lg,0.08),am,0.08); if(cl<e){ e=cl; id=41.0; }
      let hn=min(length(q-vec3f(0.48,ay+0.02,0.44)),length(q-vec3f(-0.48,ay+0.02,0.44)))-0.12; if(hn<e){ e=hn; id=40.0; }
      let mo=ell(hq-vec3f(0,-0.25,0.50),vec3f(0.07+0.09*c,0.02+0.13*c,0.07)); if(mo<e){ e=mo; id=42.0; }
      let ey=min(length((hq-vec3f(0.19,0.05,0.475))*vec3f(1.0,1.0/(1.02-c),1.0)),length((hq-vec3f(-0.19,0.05,0.475))*vec3f(1.0,1.0/(1.02-c),1.0)))-0.068; if(ey*0.3<e){ e=ey*0.3; id=34.0; }
      let cu=abs(length((hq-vec3f(0.0,0.56,0.12)).yz)-0.09)-0.025; let hr=max(cu,abs(hq.x)-0.03); if(hr<e){ e=hr; id=43.0; } e*=0.8; }
    if(i==9u){ let al=an.z; let k=vec3f(q.x,mix(-q.y-0.62,q.y+0.45,al),q.z); let br=0.03*sin(w.eye.w*2.0); e=ell(k-vec3f(0,0,-0.52),vec3f(0.30+br,0.27+br,0.42)); e=min(e,ell(k,vec3f(0.17,0.16,0.24))); e=min(e,ell(k-vec3f(0,0.05,0.40),vec3f(0.23,0.20,0.22))); id=44.0;
      for(var s=-1.0;s<2.0;s+=2.0){ for(var j=-1.0;j<2.0;j+=1.0){ let tw=sin(w.eye.w*(7.0+j*2.0+s)+j*3.0+s)*mix(0.10*step(0.55,fract(w.eye.w*0.37+j*0.2)),0.09,al); let a0=vec3f(s*0.10,-0.05,j*0.14); let a1=vec3f(s*(0.46+tw),mix(-0.42,0.12,al)+tw,j*0.36); let a2=vec3f(s*mix(0.30,0.72,al),mix(-0.62,-0.36,al)+tw*1.6,j*0.52);
          let g=min(seg(k,a0,a1),seg(k,a1,a2))-0.032; if(g<e){ e=g; } }
        let g=min(seg(k,vec3f(s*0.08,0.18,0.52),vec3f(s*0.2,0.42,0.68)),seg(k,vec3f(s*0.2,0.42,0.68),vec3f(s*0.26,0.34,0.92)))-0.022; if(g<e){ e=g; } let ey=length(k-vec3f(s*0.15,0.1,0.54))-0.055; if(ey<e){ e=ey; id=45.0; } } e*=0.7; }
    e*=b.r/sqrt(max(ts.w,1.0)); if(e<d.x){ d=vec2f(e,id); } }
  for(var k=0u;k<u32(w.ar.w);k++){ let a=w.sh[k*2u]; let qv=w.sh[k*2u+1u]; let q=qrot(vec4f(-qv.xyz,qv.w),p-a.xyz); let e=max(sdBox(q,vec3f(a.w,a.w*0.8,0.08),0.0),dot(q.xy,vec2f(0.6,0.8))-a.w*0.3); if(e<d.x){ d=vec2f(e,22.0); } }
  if(w.ar.z>0.5){ let o=vec3f(w.ar.x,w.ar.y,20.0); let q=p-o;
    let rod=max(length(q.xz)-0.9,max(-q.y-0.5,q.y-80.0)); if(rod<d.x){ d=vec2f(rod,24.0); }
    let bar=sdBox(q-vec3f(0,0.9,0),vec3f(1.4,0.9,19.4),0.3); let cl=sdBox(vec3f(q.x,q.y+1.6,abs(q.z)-18.9),vec3f(1.6,2.6,0.55),0.2); let hub=sdBox(q-vec3f(0,2.4,0),vec3f(2.2,1.2,2.2),0.4);
    let arm=min(min(bar,cl),hub); if(arm<d.x){ d=vec2f(arm,23.0); } }
  if(w.cat.w>250.0){ let s=clamp(pow(w.cat.w,0.3333)*0.10,0.7,2.2); for(var k=-1.0;k<2.0;k+=2.0){ let b=vec3f(w.cat.x,w.misc.x-0.3,w.cat.z)+w.r.xyz*k*1.35*s; let q=p-b; let y=q.y/(2.3*s); let e=(length(q-w.r.xyz*k*y*0.5*s)-1.15*s*(1.0-y))*0.6; let ee=max(e,-q.y-1.0); if(ee<d.x){ d=vec2f(ee,35.0); } } }
  return d; }
fn toolN(p:vec3f)->vec3f { let e=vec2f(0.03,-0.03); return normalize(e.xyy*tool(p+e.xyy).x+e.yyx*tool(p+e.yyx).x+e.yxy*tool(p+e.yxy).x+e.xxx*tool(p+e.xxx).x); }
@fragment fn scene(i:VO)->TO {
  let ro=w.eye.xyz; let rd=rayDir(i.uv); let v=-normalize(rd); var o:TO; o.z=1000.0; var c=envAt(-v,1.2);
  // counter: belt between two steel rails
  let tb=(2.6-ro.y)/rd.y;
  if(tb>0.0){ let p=ro+rd*tb; let zz=abs(p.z-20.0); if(zz<42.0&&abs(p.x-26.0)<90.0){ o.z=tb;
      if(zz<33.0){ let rib=smoothstep(0.42,0.47,abs(fract(p.x*0.22+w.misc.w)-0.5))*smoothstep(260.0,60.0,tb); let n=vec3f(0,1,0); let seam=step(abs(fract((p.x*0.5+w.misc.w)/90.0)-0.5),0.003);
        c=lit(p,n,v,mix(vec3f(0.036,0.039,0.040)*(1.0-0.5*rib),vec3f(0.4),seam),0.62,0.0,0.0); }
      else { let br=h2(vec2f(floor(p.z*14.0),floor(p.x*0.12))); c=lit(p,normalize(vec3f(0,1,select(0.0,sign(p.z-20.0)*1.4,zz>40.6))),v,vec3f(0.62,0.64,0.63)*(0.92+0.1*br),0.28+0.10*br,1.0,0.0); }
      // light that pooled on the belt around the tank
      let q=abs(p.xz-vec2f(26.0,20.0))-vec2f(22.0,16.0); let ds=length(max(q,vec2f(0))); c*=1.0-0.62*exp(-ds*0.42);
      c+=volAt(vec3f(clamp(p.x,5.0,47.0),5.0,clamp(p.z,5.0,35.0))).rgb*0.07/(1.0+ds*ds*0.05); } }
  // tray floor
  let bx=trayBox(); let t2=slab(ro,rd,bx[0],bx[1]); let hitBox=t2.x<t2.y&&t2.y>0.0;
  if(hitBox){ let tf=(4.0-ro.y)/rd.y; let p=ro+rd*tf;
    if(tf>0.0&&p.x>4.0&&p.x<48.0&&p.z>4.0&&p.z<36.0){
      let open=w.misc.y; let gap=open*17.0;
      if(abs(p.z-20.0)>gap){ let br=n3(vec3f(p.x*0.35,p.z*9.0,1.0)); let g=smoothstep(0.10,0.03,abs(p.z-20.0));
        c=lit(p,normalize(vec3f(0,1,(br-0.5)*0.05)),v,vec3f(0.36,0.38,0.38)*(0.93+0.1*br)*(1.0-0.7*g),0.36+0.08*br,0.6,0.0); o.z=tf; } else { c=vec3f(0.006); o.z=tf+4.0; } }
    else { let pf=ro+rd*t2.x; if(pf.y<4.0&&t2.x>0.0){ let n=select(vec3f(0,0,sign(pf.z-20.0)),vec3f(sign(pf.x-26.0),0,0),min(abs(pf.x-3.6),abs(pf.x-48.4))<min(abs(pf.z-3.6),abs(pf.z-36.4))); c=lit(pf,n,v,vec3f(0.6),0.3,1.0,0.0); o.z=t2.x; }
      } }
  if(w.ex.y>0.5){ let gb=glassBox(); let tg=slab(ro,rd,gb[0],gb[1]); if(tg.x<tg.y&&tg.y>0.0&&tg.y<o.z){ let pn=pane(ro,rd,tg.y); c=c*pn.a+pn.rgb; } }
  // tools and toys
  var any=w.cat.w>250.0; var a=vec3f(1e3); var b=vec3f(-1e3);
  if(any){ a=w.cat.xyz-vec3f(7,30,7); b=vec3f(w.cat.x+7.0,w.misc.x+6.0,w.cat.z+7.0); a.y=w.misc.x-2.0; }
  if(w.ar.w>0.5){ any=true; a=min(a,w.sb0.xyz); b=max(b,w.sb1.xyz); }
  if(w.ar.z>0.5){ any=true; a=min(a,vec3f(w.ar.x-3.0,w.ar.y-5.0,0.0)); b=max(b,vec3f(w.ar.x+3.0,90.0,40.0)); }
  for(var k=0u;k<${ce}u;k++){ let q=u.col[k]; if(q.q.z<0.5){continue;} any=true; let m=max(max(q.s.x,q.s.z),q.s.y)+5.0; let mm=vec3f(m); a=min(a,q.p.xyz-mm); b=max(b,q.p.xyz+mm+vec3f(0,select(4.0,40.0,q.q.w<1.5||q.p.w>4.5),0)); }
  for(var k=0u;k<${G}u;k++){ let q=bodies[k]; if(q.kind<0.5){continue;} any=true; if(k==3u||k==4u){continue;} let sr=q.r*1.4*max(u.ts[k].w,1.0); a=min(a,q.x-sr); b=max(b,q.x+sr); }
  if(any){ let h=slab(ro,rd,a,b); if(h.x<h.y&&h.y>0.0){ var t=max(h.x,0.0); let ld=length(rd); var id=0.0; for(var k=0;k<72;k++){ let r=tool(ro+rd*t); if(r.x<0.02){ id=r.y; break; } t+=r.x/ld; if(t>h.y||t>o.z){break;} }
      if(id>0.5&&t<o.z){ let p=ro+rd*t; let n=toolN(p); var al=vec3f(0.72,0.74,0.74); var ro2=0.22; var me=1.0; var sc=0.0;
        if(id==20.0){ al=vec3f(0.66,0.68,0.67); ro2=0.4; } else if(id==22.0){ al=vec3f(0.35,0.62,0.52); ro2=0.04; me=0.6; } else if(id==23.0){ al=vec3f(0.92,0.42,0.04); ro2=0.35; me=0.0; } else if(id==24.0){ al=vec3f(0.55,0.57,0.56); ro2=0.3; } else if(id==21.0){ al=vec3f(0.86,0.66,0.05); ro2=0.45; me=0.0; }
        else if(id==5.0){ al=vec3f(0.62,0.40,0.20)*(0.85+0.3*n3(p*vec3f(2.0,2.0,0.4))); ro2=0.5; me=0.0; }
        else if(id>=36.0){ me=0.0; let bi=select(select(8u,9u,id>43.5),select(6u,7u,(length(p-bodies[7].x)<length(p-bodies[6].x)&&bodies[7].kind>0.5)||bodies[6].kind<0.5),id<39.5); let b0=bodies[bi]; let q=qrot(vec4f(-b0.q.xyz,b0.q.w),ust(bi,p)-b0.x)/b0.r;
          if(id==36.0){ al=vec3f(0.10,0.13,0.055)*(0.85+0.3*n3(q*7.0)); ro2=0.42; let k=vec2f(q.x-0.52,q.y+0.30); let rr=length(k); if(abs(q.z)>0.2&&rr<0.235){ al=vec3f(0.95,0.72,0.02); let a3=fract(atan2(k.y,k.x)/(2.0*PI)*3.0+0.25); if(rr<0.045||(rr>0.07&&rr<0.2&&a3<0.5)){ al=vec3f(0.01); } } }
          else if(id==37.0){ al=vec3f(0.95,0.72,0.02); ro2=0.4; } else if(id==38.0){ al=vec3f(0.30,0.31,0.30); ro2=0.35; me=0.8; } else if(id==39.0){ al=vec3f(4.0,0.1,0.05); }
          else if(id==40.0){ al=vec3f(0.92,0.58,0.42); let f=vec2f(abs(q.x)-0.27,q.y-0.12); al=mix(al,vec3f(0.95,0.32,0.27),exp(-dot(f,f)*30.0)*step(0.0,q.z)*(0.4+0.6*u.bs[8].x)); ro2=0.55; sc=0.8; }
          else if(id==41.0){ al=select(vec3f(0.93,0.90,0.80),vec3f(0.10,0.50,0.36),fract(q.y*4.5)<0.5); ro2=0.9; sc=0.3; } else if(id==42.0){ al=vec3f(0.35,0.03,0.04); ro2=0.3; } else if(id==43.0){ al=vec3f(0.25,0.12,0.04); ro2=0.6; }
          else if(id==44.0){ al=vec3f(0.115,0.030,0.014); ro2=0.18; } else { al=vec3f(0.95); ro2=0.1; } }
        else if(id>=30.0&&id<36.0){ me=0.0; let bi=u32(min(id,33.0)-30.0); if(id==30.0){ let b0=bodies[0]; let q=qrot(vec4f(-b0.q.xyz,b0.q.w),ust(0u,p)-b0.x); al=mix(vec3f(0.05,0.10,0.30),vec3f(0.20,0.45,0.75),smoothstep(0.45,0.75,n3(q*0.9+n3(q*1.7)*2.0))); ro2=0.05; }
          else if(id==31.0){ al=vec3f(0.98,0.72,0.02); ro2=0.25; sc=0.5; } else if(id==33.0){ al=vec3f(0.95,0.28,0.02); ro2=0.3; } else if(id==34.0){ al=vec3f(0.01); ro2=0.05; }
          else if(id==35.0){ al=mix(vec3f(0.85,0.24,0.03),vec3f(0.95,0.5,0.42),step(0.35,dot(n,-w.f.xyz))*0.6); ro2=0.95; sc=0.5; }
          else if(id==35.0+0.5){ al=vec3f(1.0); } else { let b0=bodies[2]; let q=qrot(vec4f(-b0.q.xyz,b0.q.w),ust(2u,p)-b0.x); let s=floor((atan2(q.z,q.x)/PI*0.5+0.5)*6.0); al=select(vec3f(0.95),array<vec3f,3>(vec3f(0.85,0.05,0.05),vec3f(0.02,0.30,0.70),vec3f(0.98,0.62,0.02))[u32(s*0.5)%3u],s%2.0<0.5); if(abs(q.y)>b0.r*0.93){al=vec3f(0.95);} ro2=0.2; sc=0.4; } }
        c=lit(p,n,v,al,ro2,me,sc); if(id==35.5){ c=vec3f(3.0,5.0,9.0)*(0.6+0.8*n3(p*2.0+w.eye.w*4.0)); } if(id==39.0){ c+=vec3f(6.0,0.2,0.1); } o.z=t; } } }
  o.c=vec4f(c,1); return o; }
`,Zt=it+`
@group(0) @binding(26) var zT:texture_2d<f32>;
@group(0) @binding(27) var cT:texture_2d<f32>;
@group(0) @binding(28) var idT:texture_2d<f32>;
@group(0) @binding(30) var nT:texture_2d<f32>;
@group(0) @binding(31) var bgT:texture_2d<f32>;
@group(0) @binding(32) var zB:texture_2d<f32>;
@group(0) @binding(33) var thT:texture_2d<f32>;
struct TO { @location(0) c:vec4f, @location(1) z:f32 }
fn posAt(px:vec2i,z:f32)->vec3f { return w.eye.xyz+rayDir((vec2f(px)+0.5)*w.res.zw)*z; }
fn normalAt(px:vec2i,z:f32,p:vec3f)->vec4f { let hi=vec2i(w.res.xy)-1;
  let zl=textureLoad(zT,max(px-vec2i(1,0),vec2i(0)),0).r; let zr=textureLoad(zT,min(px+vec2i(1,0),hi),0).r; let zu=textureLoad(zT,max(px-vec2i(0,1),vec2i(0)),0).r; let zd=textureLoad(zT,min(px+vec2i(0,1),hi),0).r;
  var dx=posAt(px+vec2i(1,0),zr)-p; if(abs(zl-z)<abs(zr-z)){ dx=p-posAt(px-vec2i(1,0),zl); }
  var dy=posAt(px+vec2i(0,1),zd)-p; if(abs(zu-z)<abs(zd-z)){ dy=p-posAt(px-vec2i(0,1),zu); }
  let ex=smoothstep(0.35,1.1,max(min(abs(zl-z),abs(zr-z)),min(abs(zu-z),abs(zd-z))));
  let n0=normalize(cross(dy,dx)); let n1=normalize(textureLoad(nT,px,0).xyz*2.0-1.0); let n=normalize(mix(select(n0,-n0,dot(n0,rayDir((vec2f(px)+0.5)*w.res.zw))>0.0),n1,ex)); return vec4f(select(n,-n,dot(n,rayDir((vec2f(px)+0.5)*w.res.zw))>0.0),ex); }
@fragment fn opaque(i:VO)->TO {
  let px=vec2i(i.p.xy); let z=textureLoad(zT,px,0).r; let zb=textureLoad(zB,px,0).r; var o:TO; o.c=textureLoad(bgT,px,0); o.z=zb; if(z>=zb+0.05){return o;}
  let id=textureLoad(idT,px,0); let m=u32(id.x*255.0+0.5); let mt=mats[m]; let ct=textureLoad(cT,px,0); let p=posAt(px,z); let v=-normalize(rayDir(i.uv));
  let grain=id.y>0.5; let ne=normalAt(px,z,p); var n=select(ne.xyz,normalize(textureLoad(nT,px,0).xyz*2.0-1.0),grain);
  var a=ct.rgb; var ro=mt.rough; var me=mt.metal; let T=ct.a; let wet=id.w;
  if(!grain&&mt.rough>0.86){ let k=vec3f(n3(p*2.6+id.z)-0.5,n3(p*2.6+9.0)-0.5,n3(p*2.6+21.0)-0.5); n=normalize(n+k*0.32); a*=0.92+0.16*n3(p*5.0); }
  if(m==${w.cat}u){ let f=n3(vec3f(dot(p,w.r.xyz)*7.0,p.y*1.6,dot(p,w.f.xyz)*3.0)); a*=0.78+0.44*f; n=normalize(n+w.u.xyz*(f-0.5)*0.7); }
  if(m==${w.snow}u){ a+=vec3f(1.6)*step(0.985,h3(floor(p*9.0)))*step(0.4,n3(p*2.0+v*6.0)); }
  ro=mix(ro,0.16,clamp(wet,0.0,1.0)*0.75); if(grain){ ro=max(ro,0.5); } else { ro=max(ro,ne.w*0.9); }
  if(m==${w.silence}u){ o.c=vec4f(lit(p,n,v,vec3f(0.004),1.0,0.0,0.0)*0.35,1); o.z=z; return o; }
  var c=lit(p,n,v,a,ro,me,mt.scat);
  if(m==${w.gold}u&&T>650.0){ ro=0.1; }
  if(mt.em>=1.0&&!has(mt.flags,32u)){ let k=n3(p*vec3f(0.9,1.2,0.9)+vec3f(0,-w.eye.w*0.25,0))*0.6+n3(p*2.3+w.eye.w*0.1)*0.4; c=c*0.5+heatCol(T-620.0*smoothstep(0.40,0.66,k))*1.15; } else { c+=heatCol(T)*select(1.0,0.75,me>0.5); }
  if(T>mt.ign){ c+=vec3f(1.6,0.45,0.06)*(0.4+0.6*n3(p*1.4-vec3f(0,w.eye.w*2.0,0))); }
  if(has(mt.flags,32u)){ c+=vec3f(7.0,3.4,1.0); }
  if(m==${w.cat}u&&w.cat.w>250.0){ // face looks at you from wherever the middle of the cat is
    let s=clamp(pow(w.cat.w,0.3333)*0.10,0.7,2.2); let d=p-vec3f(w.cat.x,mix(w.cat.y,w.misc.x,0.45),w.cat.z); let q=vec2f(dot(d,w.r.xyz),dot(d,w.u.xyz))/s;
    let bl=step(0.03,fract(w.eye.w*0.21)); let e=vec2f(abs(q.x)-1.15,(q.y-0.2)/mix(0.12,1.0,bl)); let r=length(e*vec2f(1.0,1.15));
    if(r<0.72){ c=mix(vec3f(0.55,0.95,0.16),vec3f(0.9,0.85,0.1),r)*1.3; if(abs(e.x)<0.17*(1.0-r*0.8)){ c=vec3f(0.005); } if(length(e-vec2f(-0.2,0.28))<0.13){ c=vec3f(2.4); } if(r>0.62){ c=vec3f(0.02); } }
    let nn=vec2f(abs(q.x),q.y+0.75); if(nn.y<0.18&&nn.y>-0.16&&nn.x<0.12+nn.y*0.9){ c=vec3f(0.95,0.32,0.34); }
    let mo=abs(length(vec2f(abs(q.x)-0.28,q.y+1.0))-0.28); if(mo<0.055&&q.y< -1.0){ c=vec3f(0.05,0.01,0.01); }
    for(var k=-1;k<=1;k++){ let l=abs((q.y+0.85)-f32(k)*0.22*(abs(q.x)-0.4)*0.9-f32(k)*0.12); if(l<0.035&&abs(q.x)>0.75&&abs(q.x)<2.5){ c=vec3f(1.5); } } }
  o.c=vec4f(c,1); o.z=z; return o; }
@fragment fn clearIt(i:VO)->TO {
  let px=vec2i(i.p.xy); let z=textureLoad(zT,px,0).r; let zb=textureLoad(zB,px,0).r; var o:TO; o.c=textureLoad(bgT,px,0); o.z=zb; if(z>=zb+0.1){return o;}
  let id=textureLoad(idT,px,0); let mt=mats[u32(id.x*255.0+0.5)]; let ct=textureLoad(cT,px,0); let p=posAt(px,z); let v=-normalize(rayDir(i.uv)); let grain=id.y>0.5;
  let ne=normalAt(px,z,p); let rim=select(1.0-ne.w*0.92,1.0,grain); let n=select(ne.xyz,normalize(textureLoad(nT,px,0).xyz*2.0-1.0),grain); let th=max(textureSampleLevel(thT,smp,i.uv,0.0),vec4f(0)); let depth=max(zb-z,0.0);
  let nvx=vec2f(dot(n,w.r.xyz),-dot(n,w.u.xyz)); let vol0=(th.r+th.g+th.b+th.a)/max(mt.absb.r+mt.absb.g+mt.absb.b+mt.scat,0.01); var uv=i.uv-nvx*0.055*clamp(depth*0.35,0.15,1.6)*select(smoothstep(0.3,1.5,vol0),1.0,grain)*vec2f(w.res.y/w.res.x,1.0)*60.0/max(z,20.0);
  uv=clamp(uv,vec2f(0.002),vec2f(0.998)); if(textureLoad(zB,vec2i(uv*w.res.xy),0).r<z-0.2){ uv=i.uv; }
  let bg=textureSampleLevel(bgT,smp,uv,0.0).rgb; let tr=exp(-th.rgb); let sc=1.0-exp(-th.a*1.7);
  let sh=shadow(p+n*0.8); let nl=clamp((dot(n,L)+0.6)/1.6,0.0,1.0); let gl=volAt(p+n).rgb;
  let bc=mix(ct.rgb,exp(-th.rgb*0.7/max(1.0,0.35*max(th.r,max(th.g,th.b)))),0.65);
  let body=bc*(envAt(n,6.0)*0.6+vec3f(0.07)+vec3f(0.95,0.98,0.92)*nl*mix(sh,1.0,0.45)+gl);
  let thin=1.0-exp(-(th.r+th.g+th.b)*0.5);
  var c=bg*tr*(1.0-sc*0.8)+body*sc+body*thin*0.22; let nv=max(dot(n,v),0.0); let fr=0.03+0.97*pow(1.0-nv,5.0);
  let ro=select(mt.rough,0.12,grain); c+=min(envAt(reflect(-v,n),0.6+ro*5.0),vec3f(2.4))*min(fr,0.5)*rim+min(ggx(n,v,L,max(ro,0.16),vec3f(0.04))*sh*2.0,vec3f(1.6))*rim+gl*fr*rim;
  if(grain){ c+=ct.rgb*0.12*nl; }
  c+=heatCol(ct.a)*0.9+ct.rgb*step(mt.em,0.9)*mt.em*1.4; if(ct.a>mt.ign){ c+=vec3f(1.3,0.4,0.05); }
  if(ct.a<-60.0){ c=mix(c,vec3f(0.75,0.85,0.95)*(0.35+0.6*nl),0.35); }
  let vol=(th.r+th.g+th.b+th.a)/max(mt.absb.r+mt.absb.g+mt.absb.b+mt.scat,0.01); let cov=select(smoothstep(0.2,0.8,vol),1.0,grain);
  o.c=vec4f(mix(textureLoad(bgT,px,0).rgb,c,cov),1); o.z=select(zb,z,cov>0.3); return o; }
`,Qt=it+`
@group(0) @binding(31) var src:texture_2d<f32>;
@group(0) @binding(34) var bl:texture_2d<f32>;
@group(0) @binding(32) var zB:texture_2d<f32>;
@group(0) @binding(22) var<uniform> dir:vec4f;
@fragment fn bright(i:VO)->@location(0) vec4f { var c=vec3f(0); let px=w.res.zw; for(var y=0;y<2;y++){ for(var x=0;x<2;x++){ let s=min(textureSampleLevel(src,smp,i.uv+(vec2f(f32(x),f32(y))*2.0-1.0)*px,0.0).rgb,vec3f(9.0)); let l=max(s.r,max(s.g,s.b)); c+=s*smoothstep(1.3,3.2,l); } } return vec4f(c*0.25,1); }
@fragment fn gauss(i:VO)->@location(0) vec4f { var c=textureSampleLevel(src,smp,i.uv,0.0).rgb*0.14; let st=dir.xy/vec2f(textureDimensions(src)); for(var k=1;k<=9;k++){ let g=0.14*exp(-f32(k*k)/26.0)*1.0; let o=st*(f32(k)*1.6-0.4); c+=(textureSampleLevel(src,smp,i.uv+o,0.0).rgb+textureSampleLevel(src,smp,i.uv-o,0.0).rgb)*g; } return vec4f(c*0.93,1); }
fn tone(x:vec3f)->vec3f { let c=x*0.72; return clamp((c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14),vec3f(0),vec3f(1)); }
@fragment fn fin(i:VO)->@location(0) vec4f {
  let px=w.res.zw; var q=i.uv; let dn0=normalize(rayDir(q)); var holeC=vec4f(0,0,0,1);
  for(var k=3u;k<5u;k++){ let b=bodies[k]; if(b.kind<0.5||b.r<0.1){continue;} let ce=b.x-w.eye.xyz; let along=dot(ce,dn0); if(along<1.0){continue;}
    let zc=dot(ce,w.f.xyz); if(textureLoad(zB,min(vec2i(i.uv*w.res.xy),vec2i(w.res.xy)-1),0).r<zc-b.r*2.5){continue;}
    let off=dn0*along-ce; let bb=length(off); let rs=b.r; let sc=vec2f(dot(ce,w.r.xyz)/zc/w.r.w,dot(ce,w.u.xyz)/zc/w.u.w); let cen=vec2f(sc.x*0.5+0.5,0.5-sc.y*0.5);
    let reach=select(7.0,10.0,k==4u)*rs; if(bb<reach){ let f=rs*rs*1.7/max(bb*bb,rs*rs*0.6)*smoothstep(reach,rs*1.5,bb); q=clamp(q-(q-cen)*f*1.25,vec2f(0.001),vec2f(0.999)); }
    let hv=rs*1.0; holeC.a*=smoothstep(hv*0.97,hv*1.04,bb);
    // photon ring and the disc bent over the top
    let ring=exp(-pow((bb-hv*1.10)/(hv*0.045),2.0))*2.6+exp(-pow((bb-hv*1.42)/(hv*0.17),2.0))*0.55*(0.6+0.4*n3(vec3f(off*3.0/hv)+w.eye.w*2.0));
    let dopp=1.0+0.65*dot(off/max(bb,0.01),w.r.xyz); var add=vec3f(1.0,0.62,0.28)*ring*dopp;
    let nn=normalize(vec3f(0.18,1.0,0.12)); let dd=dot(dn0,nn); let td=dot(ce,nn)/select(dd,0.001,abs(dd)<0.001);
    if(td>0.0){ let hp=dn0*td-ce; let hr=length(hp)/hv; if(hr>1.35&&hr<3.6&&(td<length(ce)||bb>hv)){ let an=atan2(hp.z,hp.x); let sw=n3(vec3f(hr*7.0,cos(an+w.eye.w*5.0/hr)*3.0,sin(an+w.eye.w*5.0/hr)*3.0)); let ds=smoothstep(1.35,1.6,hr)*smoothstep(3.6,1.9,hr); add+=mix(vec3f(1.0,0.36,0.08),vec3f(1.0,0.86,0.66),smoothstep(2.8,1.4,hr))*ds*(0.35+1.5*sw*sw)*dopp*2.2; } }
    holeC=vec4f(holeC.rgb+add,holeC.a); }
  var c=textureSampleLevel(src,smp,q,0.0).rgb;
  // cheap edge smoothing on luminance steps
  let a=textureSampleLevel(src,smp,q+vec2f(px.x,0),0.0).rgb; let b=textureSampleLevel(src,smp,q-vec2f(px.x,0),0.0).rgb; let d=textureSampleLevel(src,smp,q+vec2f(0,px.y),0.0).rgb; let e=textureSampleLevel(src,smp,q-vec2f(0,px.y),0.0).rgb;
  let lw=vec3f(0.3,0.6,0.1); let l0=dot(tone(c),lw); let la=dot(tone(a),lw); let lb=dot(tone(b),lw); let ld=dot(tone(d),lw); let le=dot(tone(e),lw);
  let ct=max(max(abs(la-l0),abs(lb-l0)),max(abs(ld-l0),abs(le-l0))); c=mix(c,(min(a,vec3f(4.0))+min(b,vec3f(4.0))+min(d,vec3f(4.0))+min(e,vec3f(4.0)))*0.25,smoothstep(0.07,0.3,ct)*0.5);
  let ro=w.eye.xyz; let rd=rayDir(q); let z=textureLoad(zB,min(vec2i(q*w.res.xy),vec2i(w.res.xy)-1),0).r; let p=ro+rd*z;
  // where the tool will land
  if(w.cur.w>0.0&&p.y>3.5&&all(p.xz>vec2f(3.9))&&p.x<48.1&&p.z<36.1){ let r=abs(length(p.xz-w.cur.xz)-w.cur.w); let k=smoothstep(0.22,0.08,r)*step(0.35,fract(atan2(p.z-w.cur.z,p.x-w.cur.x)/PI*8.0+w.eye.w*0.15)); c=mix(c,w.curc.rgb*1.6,k*0.85); }
  if(w.curc.w>0.0){ let a=w.cur.xyz; let ax=normalize(vec3f(0.0,1.0,0.0)-w.f.xyz*0.35+w.r.xyz*0.35); let dn=normalize(rd); let ao=a-ro; let d1=dot(dn,ax); let den=max(1.0-d1*d1,0.02);
    let s=clamp((dot(ao,dn)*d1-dot(ao,ax))/den,0.0,16.0); let q3=a+ax*s; let u3=max(dot(q3-ro,dn),0.0); let dd=length(ro+dn*u3-q3); let wd=0.35+0.16*s*s/16.0+1.3*exp(-s*0.5); let tw=0.75+0.25*n3(vec3f(dd*2.0,s*1.2+w.eye.w*30.0,3.0));
    if(u3/length(rd)*1.0<z*length(rd)+3.0){ c+=w.curc.rgb*w.curc.w*tw*exp(-dd*dd/(wd*wd))*exp(-s*0.10)*1.5; } c+=w.curc.rgb*w.curc.w*0.5*exp(-dot(p-a,p-a)/14.0); }
  let g=glassBox(); let t=slab(ro,rd,g[0],g[1]); if(w.ex.y>0.5&&t.x<t.y&&t.x>0.0&&t.x<z){ let pn=pane(ro,rd,t.x); c=c*pn.a+pn.rgb; }
  if(bodies[5].kind>0.5){ let b=bodies[5]; let ax=pulsarAx(w.eye.w); let dn=normalize(rd); let ao=b.x-ro; let d1=dot(dn,ax); let den=max(1.0-d1*d1,0.02);
    let sg=(dot(ao,dn)*d1-dot(ao,ax))/den; let s=clamp(sg,-60.0,60.0); let q3=b.x+ax*s; let u3=dot(q3-ro,dn); let dd=length(ro+dn*u3-q3); let wd=0.45+abs(s)*0.075; let lz=z*length(rd);
    if(u3>0.0&&u3<lz+1.5){ c+=vec3f(0.35,0.62,1.5)*exp(-dd*dd/(wd*wd))*(0.25+1.6*exp(-abs(s)*0.09)); } let gl=length(cross(ao,dn)); c+=vec3f(0.5,0.8,1.6)*0.9*exp(-gl*0.55/b.r*2.0)*step(length(ao)-3.0,lz); }
  c=c*holeC.a+holeC.rgb; c+=textureSampleLevel(bl,smp,q,0.0).rgb*0.55*mix(1.0,holeC.a,0.8);
  c+=vec3f(1.0,0.93,0.80)*w.misc.z*14.0*(0.35+exp(-2.0*length(i.uv-0.5)));
  let vg=q-0.5; c*=1.0-dot(vg,vg)*0.42; c=tone(c); c=pow(c,vec3f(1.0/2.2)); c=mix(c,c*c*(3.0-2.0*c),0.22);
  return vec4f(c+(h2(q*w.res.xy+w.eye.w)-0.5)/255.0,1); }
`;class e0{constructor(t,o,i){this.dev=t,this.cv=o,this.sim=i,this.fmt=navigator.gpu.getPreferredCanvasFormat(),this.ctx=o.getContext("webgpu"),this.ctx.configure({device:t,format:this.fmt,alphaMode:"opaque"});const s=GPUBufferUsage;this.wb=t.createBuffer({size:1360,usage:s.UNIFORM|s.COPY_DST}),this.wf=new Float32Array(340),this.smp=t.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"});const r=g=>{const A=t.createBuffer({size:16,usage:s.UNIFORM|s.COPY_DST});return t.queue.writeBuffer(A,0,new Float32Array(g)),A};this.ub=r,this.dirs={h:r([1,0,1,0]),v:r([0,1,1,0]),h2:r([1,0,.55,0]),v2:r([0,1,.55,0])};const l={},d=(g,A)=>l[g]||(l[g]=t.createShaderModule({code:A})),p={env:Yt,vol:Wt,part:Vt,filter:Jt,scene:Xt,shade:Zt,final:Qt},n=(g,A,$,ie,Oe={})=>t.createRenderPipeline({layout:"auto",vertex:{module:d(g,p[g]),entryPoint:A},fragment:{module:d(g,p[g]),entryPoint:$,targets:ie.map(oe=>typeof oe=="string"?{format:oe}:oe)},primitive:{topology:Oe.strip?"triangle-strip":"triangle-list"},...Oe.depth?{depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"}}:{}}),f="rgba16float",c="r32float",h=[c,f,"rgba8unorm","rgba8unorm"],m={color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}},b={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one"}};this.p={bake:n("env","vsFull","bake",[f]),mip:n("env","vsFull","mip",[f]),vol:t.createComputePipeline({layout:"auto",compute:{module:d("vol",p.vol),entryPoint:"vol"}}),op:n("part","vsOp","fsOp",h,{depth:1}),cl:n("part","vsCl","fsCl",h,{depth:1}),th:n("part","vsTh","fsTh",[{format:f,blend:m}]),sp:n("part","vsSp","fsSp",[{format:f,blend:b}]),blur:n("filter","vsFull","blur",[c,f]),scene:n("scene","vsFull","scene",[f,c]),opaque:n("shade","vsFull","opaque",[f,c]),clearIt:n("shade","vsFull","clearIt",[f,c]),bright:n("final","vsFull","bright",[f]),gauss:n("final","vsFull","gauss",[f]),fin:n("final","vsFull","fin",[this.fmt])},this.vols=[0,1].map(()=>t.createTexture({size:[je,Fe,He],dimension:"3d",format:f,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}).createView()),this.vi=0,this.bgc=new Map,this.envBake(r),this.pick={busy:!1,b:t.createBuffer({size:256,usage:s.COPY_DST|s.MAP_READ}),x:.5,y:.5,z:1e3}}bg(t,o,i){const s=t+o;let r=this.bgc.get(s);return r||(r=this.dev.createBindGroup({layout:this.p[t].getBindGroupLayout(0),entries:Object.entries(i).map(([l,d])=>({binding:+l,resource:d instanceof GPUBuffer?{buffer:d}:d}))}),this.bgc.set(s,r)),r}envBake(t){const s=GPUTextureUsage,r=this.dev,l=r.createTexture({size:[512,512,6],format:"rgba16float",mipLevelCount:8,usage:s.TEXTURE_BINDING|s.RENDER_ATTACHMENT}),d=r.createCommandEncoder();for(let p=0;p<8;p++)for(let n=0;n<6;n++){const f=d.beginRenderPass({colorAttachments:[{view:l.createView({dimension:"2d",baseMipLevel:p,mipLevelCount:1,baseArrayLayer:n,arrayLayerCount:1}),loadOp:"clear",storeOp:"store"}]}),c=t([n,p,0,0]),h=p?this.p.mip:this.p.bake;f.setPipeline(h);const m=[{binding:22,resource:{buffer:c}}];p&&m.push({binding:21,resource:this.smp},{binding:23,resource:l.createView({dimension:"2d-array",baseMipLevel:p-1,mipLevelCount:1})}),f.setBindGroup(0,r.createBindGroup({layout:h.getBindGroupLayout(0),entries:m})),f.draw(3),f.end()}r.queue.submit([d.finish()]),this.env=l.createView({dimension:"cube"})}resize(t,o){if(this.W===t&&this.H===o)return;this.W=t,this.H=o,this.cv.width=t,this.cv.height=o,(this.tex||[]).forEach(n=>n.destroy()),this.tex=[],this.bgc.clear();const i=GPUTextureUsage,s=(n,f=t,c=o,h=0)=>{const m=this.dev.createTexture({size:[Math.max(1,f|0),Math.max(1,c|0)],format:n,usage:i.TEXTURE_BINDING|i.RENDER_ATTACHMENT|h});this.tex.push(m);const b=m.createView();return b.t=m,b},r="r32float",l="rgba16float",d="rgba8unorm",p=this.T={d:s("depth32float")};for(const n of["g","h"])Object.assign(p,{[n+"z"]:s(r),[n+"c"]:s(l),[n+"i"]:s(d),[n+"n"]:s(d)});Object.assign(p,{tz:s(r),tc:s(l),c0:s(l),z0:s(r),c1:s(l),z1:s(r),c2:s(l),z2:s(r,t,o,i.COPY_SRC),th:s(l,t/2,o/2),b0:s(l,t/4,o/4),b1:s(l,t/4,o/4)})}frame(t,o,i,s){const{T:r,sim:l}=this,d=l.buf,p=this.wf;p.set([...o.eye,i.time,...o.r,o.tx,...o.u,o.ty,...o.f,2,this.W,this.H,1/this.W,1/this.H,...i.cat,i.catTop,i.trap,i.flash||0,i.belt,...i.cur,...i.curc,...i.ex||[0,1,0,0],...i.ar||[0,0,0,0],...i.sb0||[0,0,0,0],...i.sb1||[0,0,0,0]]),i.sh&&p.set(i.sh,52),this.dev.queue.writeBuffer(this.wb,0,p);const n=this.vols[this.vi],f=this.vols[1-this.vi],c=this.vi;this.vi=1-this.vi;const h=s&&s.tw(2),m=t.beginComputePass(h?{timestampWrites:h}:void 0);m.setPipeline(this.p.vol),m.setBindGroup(0,this.bg("vol",c,{2:d[2],5:d[5],7:d[7],8:d[8],21:this.smp,24:n,25:f})),m.dispatchWorkgroups(je/4,Fe/4,He/4),m.end();const b=(re,Ze,ye,mt,we={})=>{const Ee=t.beginRenderPass({colorAttachments:re.map((A0,S0)=>({view:A0,loadOp:we.load?"load":"clear",storeOp:"store",clearValue:we.clr&&S0===0?[1e3,0,0,0]:[0,0,0,0]})),...we.tw?{timestampWrites:we.tw}:{},...we.depth?{depthStencilAttachment:{view:r.d,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"discard"}}:{}});Ee.setPipeline(this.p[Ze]),Ee.setBindGroup(0,this.bg(Ze,ye,mt)),we.inst?Ee.drawIndirect(d[14],16):Ee.draw(3),Ee.end()},g=this.wb,A=this.smp,$=this.env,ie=this.dirs;b([r.c0,r.z0],"scene",c,{0:d[0],12:d[12],20:g,21:A,24:f,29:$}),b([r.gz,r.gc,r.gi,r.gn],"op","",{1:d[1],5:d[5],7:d[7],20:g},{depth:1,clr:1,inst:1});const Oe=(re,Ze)=>{for(let ye=0;ye<Ze;ye++){const mt=ye?ie.h2:ie.h,we=ye?ie.v2:ie.v;b([r.tz,r.tc],"blur",re+ye+"h",{5:d[5],20:g,22:mt,26:r[re+"z"],27:r[re+"c"],28:r[re+"i"]}),b([r[re+"z"],r[re+"c"]],"blur",re+ye+"v",{5:d[5],20:g,22:we,26:r.tz,27:r.tc,28:r[re+"i"]})}};Oe("g",2),b([r.c1,r.z1],"opaque",c,{5:d[5],20:g,21:A,24:f,26:r.gz,27:r.gc,28:r.gi,29:$,30:r.gn,31:r.c0,32:r.z0}),b([r.hz,r.hc,r.hi,r.hn],"cl","",{1:d[1],5:d[5],7:d[7],20:g,26:r.z1},{depth:1,clr:1,inst:1}),Oe("h",3),b([r.th],"th","",{1:d[1],5:d[5],7:d[7],20:g,26:r.z1},{inst:1}),b([r.c2,r.z2],"clearIt",c,{5:d[5],20:g,21:A,24:f,26:r.hz,27:r.hc,28:r.hi,29:$,30:r.hn,31:r.c1,32:r.z1,33:r.th}),b([r.c2],"sp","",{1:d[1],5:d[5],20:g,26:r.z1},{inst:1,load:1}),b([r.b0],"bright","",{20:g,21:A,31:r.c2}),b([r.b1],"gauss","h",{21:A,22:ie.h,31:r.b0}),b([r.b0],"gauss","v",{21:A,22:ie.v,31:r.b1}),b([this.ctx.getCurrentTexture().createView()],"fin","",{20:g,21:A,12:d[12],29:$,31:r.c2,32:r.z2,34:r.b0},{tw:s&&s.tw(void 0,3)});const oe=this.pick;oe.busy||(oe.busy=!0,oe.go=!0,t.copyTextureToBuffer({texture:r.z2.t,origin:[Math.min(this.W-1,Math.max(0,oe.x*this.W|0)),Math.min(this.H-1,Math.max(0,oe.y*this.H|0))]},{buffer:oe.b,bytesPerRow:256},[1,1]))}after(){const t=this.pick;t.go&&(t.go=!1,t.b.mapAsync(GPUMapMode.READ,0,4).then(()=>{t.z=new Float32Array(t.b.getMappedRange(0,4))[0],t.b.unmap(),t.busy=!1},()=>{t.busy=!1}))}}class t0{constructor(){this.on=!0,this.music=!0,this.quiet=1,this.c=null}start(){if(this.c){this.c.resume();return}const t=this.c=new(window.AudioContext||window.webkitAudioContext);this.master=t.createGain(),this.master.gain.value=this.on?.8:0;const o=t.createDynamicsCompressor();o.threshold.value=-16,o.ratio.value=5,this.master.connect(o),o.connect(t.destination);const i=this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate),s=i.getChannelData(0);for(let h=0;h<s.length;h++)s[h]=Math.random()*2-1;const r=(h,m,b)=>{const g=t.createBufferSource();g.buffer=i,g.loop=!0,g.playbackRate.value=.8+Math.random()*.4;const A=t.createBiquadFilter();A.type=h,A.frequency.value=m,A.Q.value=b;const $=t.createGain();return $.gain.value=0,g.connect(A),A.connect($),$.connect(this.master),g.start(0,Math.random()),{b:A,g:$}};this.l={liq:r("bandpass",520,.8),grain:r("highpass",3800,.4),goo:r("lowpass",260,5),soft:r("bandpass",1300,.5),fire:r("bandpass",420,.6),hiss:r("highpass",5200,.3),wind:r("lowpass",180,1),vac:r("bandpass",900,2.2),torch:r("bandpass",700,.5)};const l=r("lowpass",240,2),d=t.createOscillator(),p=t.createGain();d.type="sawtooth",d.frequency.value=24,p.gain.value=0,d.connect(p),p.connect(l.g.gain),d.start(),this.purr={g:l.g,lg:p};const n=t.createOscillator(),f=t.createGain();n.frequency.value=100,f.gain.value=.01,n.connect(f),f.connect(this.master),n.start(),this.mg=t.createGain(),this.mg.gain.value=this.music?.5:0;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=950,c.Q.value=.5,this.mg.connect(c),c.connect(this.master),this.next=t.currentTime+.4,this.bar=0}set(t,o){t==="on"?(this.on=o,this.c&&this.master.gain.setTargetAtTime(o?.8*this.quiet:0,this.c.currentTime,.05)):(this.music=o,this.c&&this.mg.gain.setTargetAtTime(o?.5:0,this.c.currentTime,.1))}lv(t,o){this.l[t].g.gain.setTargetAtTime(Math.min(o,.5),this.c.currentTime,.06)}hit(t,o,i,s="bandpass",r=1){const l=this.c,d=l.currentTime+Math.random()*.03,p=l.createBufferSource(),n=l.createBiquadFilter(),f=l.createGain();p.buffer=this.noise,n.type=s,n.frequency.value=t,n.Q.value=r,f.gain.setValueAtTime(i,d),f.gain.exponentialRampToValueAtTime(4e-4,d+o),p.connect(n),n.connect(f),f.connect(this.master),p.start(d,Math.random()*1.5,o+.05)}tone(t,o,i,s,r="sine",l=0,d=this.master){const p=this.c,n=p.currentTime+l,f=p.createOscillator(),c=p.createGain();f.type=r,f.frequency.setValueAtTime(t,n),f.frequency.exponentialRampToValueAtTime(o,n+i),c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(s,n+.006),c.gain.exponentialRampToValueAtTime(4e-4,n+i),f.connect(c),c.connect(d),f.start(n),f.stop(n+i+.05)}ui(t){if(!(!this.c||!this.on)){if(t==="beep"&&this.tone(1870,1860,.09,.1,"square"),t==="tick"&&this.tone(900,700,.03,.05,"triangle"),t==="bell"&&(this.tone(2093,2090,1.1,.16),this.tone(4186,4180,.7,.07),this.tone(2093,2090,1.1,.12,"sine",.16)),t==="no"&&this.tone(190,120,.22,.16,"square"),t==="print")for(let o=0;o<5;o++)this.tone(1300+o%2*260,1200,.022,.035,"square",o*.035);t==="trap"&&(this.hit(140,.5,.7,"lowpass"),this.tone(90,38,.5,.4)),t==="chop"&&this.hit(900,.07,.5,"bandpass",2)}}impact(t,o){if(!this.c||!this.on||this.c.state!=="running")return;const i=this.c.currentTime;if(this.it||={},i-(this.it[t]||0)<.09)return;this.it[t]=i;const s=Math.random();t==="liq"?(o=Math.min(.55,o*1.8),this.hit(700+s*600,.28,o,"bandpass",.7),this.hit(2600+s*1500,.14,o*.45,"highpass",.5)):t==="grain"?this.hit(4200+s*1800,.22,o*.7,"highpass",.5):t==="crack"?(this.tone(150+s*40,55,.14,o*.9),this.hit(1600+s*900,.035,o*.55,"bandpass",3)):t==="wood"?(this.tone(330+s*60,190,.09,o*.8,"triangle"),this.hit(950,.05,o*.5,"bandpass",4)):t==="metal"?(this.tone(1350+s*500,1330,.7,o*.22),this.tone(2250+s*700,2230,.45,o*.12),this.tone(160,70,.12,o*.6)):t==="rubber"?this.tone(240+s*60,520,.09,o*.5,"triangle"):(this.tone(190+s*40,85,.14,o*.6),this.hit(320,.12,o*.45,"lowpass",2))}frame(t,o){if(!this.c||this.c.state!=="running")return;const i=(r,l)=>Math.min(.42,Math.pow(r,.75)*l);this.lv("liq",i(t.liq,135e-7*10)),this.l.liq.b.frequency.setTargetAtTime(380+Math.min(900,t.liqv*9),this.c.currentTime,.1),this.lv("grain",i(t.grain,9e-5)),this.lv("goo",i(t.goo,26e-5)),this.l.goo.b.frequency.setTargetAtTime(170+130*Math.random()+Math.min(300,t.goov*6),this.c.currentTime,.05),this.lv("soft",i(t.soft+t.wood*.4,7e-5)),this.lv("fire",Math.min(.3,o.burn*35e-5)*(.6+.8*Math.random())),this.lv("hiss",Math.min(.22,o.steam*.012+o.fizz*.006)),this.lv("vac",o.vac?.16:0),this.lv("torch",o.torch?.2:0),o.burn>5&&Math.random()<.25&&this.hit(1500+Math.random()*2500,.02,.22,"bandpass",4);for(let r=0;r<Math.min(4,o.pop);r++)this.hit(700+Math.random()*900,.05,.5,"bandpass",3),this.tone(520+Math.random()*300,160,.05,.16);for(let r=0;r<Math.min(3,o.crackle*.4);r++)this.hit(3500+Math.random()*4e3,.014,.3,"bandpass",6);if(o.crack>1){const r=Math.min(.6,.08+o.crack*.004);for(let l=0;l<Math.min(4,1+o.crack/30);l++)this.hit(o.glass?4200+Math.random()*4500:600+Math.random()*1900,o.glass?.11:.045,r,"bandpass",o.glass?9:2);o.glass&&o.crack>12&&this.tone(3e3+Math.random()*3500,2800,.25,.04)}if(o.blast>2){const r=Math.min(.9,.2+o.blast*.012);(!this.bt||this.c.currentTime-this.bt>.07)&&(this.bt=this.c.currentTime,this.hit(220,.6,r,"lowpass"),this.tone(110,28,.5,r*.8))}t.metal>6e3&&Math.random()<.12&&this.tone(700+Math.random()*900,650,.3,Math.min(.06,t.metal*2e-6));const s=Math.min(1,o.cat/1200)*(o.pet?.34:.1);if(this.purr.g.gain.setTargetAtTime(s,this.c.currentTime,.2),this.purr.lg.gain.setTargetAtTime(s*.9,this.c.currentTime,.2),this.quiet+=((o.silence>100?Math.max(.06,1-o.silence/2600):1)-this.quiet)*.05,this.on&&this.master.gain.setTargetAtTime(.8*this.quiet,this.c.currentTime,.1),this.music&&this.next<this.c.currentTime+.3){const r=.6521739130434783,l=[[57,60,64,67],[62,65,69,72],[55,59,62,65],[60,64,67,71],[53,57,60,64],[59,62,65,69],[52,56,59,62],[57,60,64,67]][this.bar%8],d=n=>440*Math.pow(2,(n-69)/12),p=Math.max(0,this.next-this.c.currentTime);for(const[n,f]of[[0,.5],[1.5,.4],[2.5,.6]])l.forEach(c=>this.tone(d(c),d(c),f*r*1.6,.035,"triangle",p+n*r,this.mg));if([[0,0],[1.5,7],[2,0],[3.5,7]].forEach(([n,f])=>this.tone(d(l[0]-12+f),d(l[0]-12+f),.4,.1,"sine",p+n*r,this.mg)),this.bar%2)for(let n=0;n<3;n++){const f=l[Math.random()*4|0]+12;this.tone(d(f),d(f),.5,.05,"sine",p+(n*1.25+.5)*r,this.mg)}this.bar++,this.next+=r*4}}}const a0={rgba16float:8,rgba32float:16,r32float:4,r16float:2,rgba8unorm:4,bgra8unorm:4,depth32float:4,r8unorm:1};class i0{constructor(t,o){this.dev=t,this.on=!1,this.bytes=0,this.cpu=0,this.sim=0,this.draw=0,this.name=[o.info?.vendor,o.info?.architecture].filter(Boolean).join(" ")||"GPU";const i=(l,d)=>{this.bytes+=d;const p=l.destroy.bind(l);return l.destroy=()=>{d&&(this.bytes-=d,d=0),p()},l},s=t.createBuffer.bind(t),r=t.createTexture.bind(t);t.createBuffer=l=>i(s(l),l.size),t.createTexture=l=>{const d=Array.isArray(l.size)?l.size:[l.size.width,l.size.height||1,l.size.depthOrArrayLayers||1];let p=0;for(let n=0;n<(l.mipLevelCount||1);n++)p+=Math.max(1,d[0]>>n)*Math.max(1,(d[1]||1)>>n)*(l.dimension==="3d"?Math.max(1,(d[2]||1)>>n):d[2]||1);return i(r(l),p*(a0[l.format]||4))},t.features.has("timestamp-query")&&(this.qs=t.createQuerySet({type:"timestamp",count:4}),this.res=t.createBuffer({size:32,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.ring=[0,1,2].map(()=>({busy:!1,b:t.createBuffer({size:32,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})})))}tw(t,o){if(!this.on||!this.qs)return;const i={querySet:this.qs};return t!==void 0&&(i.beginningOfPassWriteIndex=t),o!==void 0&&(i.endOfPassWriteIndex=o),i}resolve(t){if(!this.on||!this.qs)return;const o=this.ring.find(i=>!i.busy);o&&(t.resolveQuerySet(this.qs,0,4,this.res,0),t.copyBufferToBuffer(this.res,0,o.b,0,32),o.busy=!0,this.pending=o)}read(){const t=this.pending;t&&(this.pending=null,t.b.mapAsync(GPUMapMode.READ).then(()=>{const o=new BigUint64Array(t.b.getMappedRange().slice(0));t.b.unmap(),t.busy=!1;const i=(s,r)=>{const l=Number(o[r]-o[s])/1e6;return l>=0&&l<1e3?l:0};this.sim+=(i(0,1)-this.sim)*.1,this.draw+=(i(2,3)-this.draw)*.1},()=>{t.busy=!1}))}items(t){const o=r=>(r/1048576).toFixed(1)+" MB",i=r=>r.toFixed(2)+" ms",s=performance.memory?.usedJSHeapSize;return[["fps","FPS",t.fps.toFixed(0)],["cpu",t.L.cpu,i(this.cpu)],["gsim",t.L.gsim,this.qs?i(this.sim):t.L.na],["gdraw",t.L.gdraw,this.qs?i(this.draw):t.L.na],["parts",t.L.parts,`${t.alive.toLocaleString(t.lang)} / ${t.cap.toLocaleString(t.lang)}`],["steps",t.L.steps,`${t.sub} \xD7 ${(1e3/t.rate).toFixed(2)} ms`],["grid",t.L.grid,t.grid],["res",t.L.res,`${t.w}\xD7${t.h}`],["vram","VRAM",o(this.bytes)],["heap",t.L.heap,s?o(s):t.L.na],["gpu","GPU",this.name]]}}const x=e=>document.querySelector(e),M=(e,t={},...o)=>{const i=document.createElement(e);return Object.assign(i,t),i.append(...o),i},j=window.DEMO?new Set(window.DEMO):null,C=j?{}:JSON.parse(localStorage.getItem("mincik")||"{}");C.found||={},C.coins||=[],C.at||=0;const fe=()=>{if(!j)try{localStorage.setItem("mincik",JSON.stringify(C))}catch{}};let E=C.lang||{tr:"tr",en:"en"}[new URLSearchParams(location.search).get("lang")]||(navigator.language.startsWith("tr")?"tr":"en");const o0={tr:{tag:"Kapan\u0131\u015Fa az kald\u0131, kasa bo\u015F, reyon dolu. Tepsiye bir \u015Fey d\xF6k ve ne olaca\u011F\u0131n\u0131 g\xF6r.",free:"Sandbox",every:"Hepsi",made:"Tepkimeden \xE7\u0131kan",find:"Malzeme ara",full:"Tam oyun",locked:e=>`${e} tam oyunda. Demoda raf\u0131n bir k\u0131sm\u0131 a\xE7\u0131k.`,demo:e=>`Bu bir demo: ${e} \u015Fey a\xE7\u0131k, hi\xE7bir \u015Fey kaydedilmez. Tam oyunda 47 malzeme, 10 oyuncak ve be\u015F gecelik vardiya var.`,rel:(e,t)=>`Bu malzemenin ${t} tepkimesinden ${e} tanesi bulundu`,none:"Rafta b\xF6yle bir \u015Fey yok.",more:"Raf\u0131 a\xE7",less:"Raf\u0131 kapat",shift:"Gece vardiyas\u0131",cont:"Vardiyaya devam",keys:"Sol t\u0131k alet, sa\u011F t\u0131k \xE7evirme, tekerlek yak\u0131nl\u0131k. Dokunmatikte iki parmak \xE7evirir.",other:"English",home:"\xC7\u0131k\u0131\u015F",aisles:["","Islak","Kuru","Yumu\u015Fak","Sert","Tuhaf","Oyuncak ve felaket"],tools:{pour:"D\xF6k",hand:"El",press:"Pres",knife:"Sat\u0131r",roll:"Merdane",whisk:"\xC7\u0131rp\u0131c\u0131",torch:"\xDCfle\xE7",frost:"Dondur",vac:"S\xFCp\xFCrge",grav:"\xC7ekim"},shapes:{pour:"Ak\u0131t",cube:"K\xFCp",ball:"Top",bar:"Kal\u0131p",plank:"Kalas"},opts:{t:"Ayarlar",q:"Sim\xFClasyon kalitesi",qs:{fast:"H\u0131zl\u0131",fine:"\u0130nce",finer:"Daha ince",finest:"En ince"},qd:e=>`en \xE7ok ${e} par\xE7ac\u0131k`,reload:"Kalite de\u011Fi\u015Fince oyun yeniden a\xE7\u0131l\u0131r.",stats:"\u0130statistikleri g\xF6ster",bench:"H\u0131z testi",run:"Testi ba\u015Flat",running:"\xD6l\xE7\xFCl\xFCyor, 8 saniye\u2026",res:e=>`${e.fps} FPS, ${e.parts} par\xE7ac\u0131k, fizik ${e.sim}, \xE7izim ${e.draw}, karede ${e.sub} alt ad\u0131m`},meter:{cpu:"CPU",gsim:"GPU fizik",gdraw:"GPU \xE7izim",parts:"Par\xE7ac\u0131k",steps:"Alt ad\u0131m",grid:"Izgara",res:"\xC7\xF6z\xFCn\xFCrl\xFCk",heap:"JS bellek",na:"taray\u0131c\u0131 vermiyor"},sys:{opts:"Ayarlar",shake:"Salla",slow:"A\u011F\u0131r \xE7ekim",pause:"Dur",sound:"Ses",music:"Radyo",trap:"Tepsiyi bo\u015Falt"},receipt:"F\u0130\u015E",all:"B\xFCt\xFCn tepkimeler",close:"Kapat",deliver:"Teslim et",customer:"m\xFC\u015Fteri",night:"gece",done:"M\xFC\u015Fteri memnun",t:e=>`${e} saniyede haz\u0131rlad\u0131n.`,next:"S\u0131radaki m\xFC\u015Fteri",endt:"Kepenk indi",end:"Yirmi m\xFC\u015Fterinin hepsi gitti. Tepsi art\u0131k senin.",nogpu:"Bu oyun WebGPU istiyor. G\xFCncel Chrome, Edge veya Safari 26 ile a\xE7may\u0131 dene.",lost:"Ekran kart\u0131 ba\u011Flant\u0131s\u0131 koptu. Sayfay\u0131 yenile.",full:"Tepsi doldu. Biraz bo\u015Falt.",hold1:"Tepsinin \xFCst\xFCnde bas\u0131l\u0131 tut: malzeme akar. Oyuncaklara dokun ya da s\xFCr\xFCkle.",g:{have:(e,t)=>`${e} en az ${t}`,max:(e,t)=>`${e} en \xE7ok ${t}`,hot:(e,t)=>`${e} ${t}\xB0 \xFCst\xFC`,cold:(e,t)=>`${e} ${t}\xB0 alt\u0131`,did:e=>e,crack:e=>`${e} k\u0131r\u0131ls\u0131n`,tall:e=>`${e} tavana`,kinds:(e,t)=>`${e} \xE7e\u015Fit`},did:{wetsand:"Kum \u0131slans\u0131n",acidstone:"Ta\u015F erisin",p_blast:"Barut patlas\u0131n",crackle:"\u015Eeker \xE7\u0131t\u0131rdas\u0131n"},hold:"bekle",ant:["Krali\xE7eye s\xF6yleyin... denedim.","I\u015F\u0131\u011F\u0131 g\xF6r\xFCyorum. Buzdolab\u0131 \u0131\u015F\u0131\u011F\u0131.","Kendi a\u011F\u0131rl\u0131\u011F\u0131m\u0131n elli kat\u0131n\u0131 ta\u015F\u0131d\u0131m. \u015Eimdi beni kim ta\u015F\u0131yacak?","K\u0131r\u0131nt\u0131lar\u0131m\u0131 karde\u015Flerime b\u0131rak\u0131yorum. On iki bin ki\u015Filer.","\u015Eeker... biraz \u015Feker olsayd\u0131...","Durun, bitmedi. Bir de vasiyetim var."],antok:"\u015Eeker mi o? Tamam, iyiyim.",boom:"\xF6h\xF6."},en:{tag:"Almost closing time. The till is empty and the shelves are full. Pour something into the tray and see.",free:"Sandbox",every:"All",made:"Made by reactions",find:"Search materials",full:"Full game",locked:e=>`${e} is in the full game. The demo opens part of the shelf.`,demo:e=>`This is a demo: ${e} things to try, nothing is saved. The full game has 47 materials, 10 toys and a five-night shift.`,rel:(e,t)=>`Found ${e} of the ${t} reactions this takes part in`,none:"Nothing like that on the shelf.",more:"Open shelf",less:"Close shelf",shift:"Night shift",cont:"Continue the shift",keys:"Left click uses the tool, right drag turns, wheel zooms. On touch, two fingers turn.",other:"T\xFCrk\xE7e",home:"Exit",aisles:["","Wet","Dry","Soft","Hard","Odd","Toys and disasters"],tools:{pour:"Pour",hand:"Hand",press:"Press",knife:"Cleaver",roll:"Roller",whisk:"Whisk",torch:"Torch",frost:"Freeze",vac:"Vacuum",grav:"Gravity"},shapes:{pour:"Stream",cube:"Cube",ball:"Ball",bar:"Block",plank:"Plank"},opts:{t:"Settings",q:"Simulation quality",qs:{fast:"Fast",fine:"Fine",finer:"Finer",finest:"Finest"},qd:e=>`up to ${e} particles`,reload:"Changing quality reloads the game.",stats:"Show stats",bench:"Speed test",run:"Run the test",running:"Measuring, 8 seconds\u2026",res:e=>`${e.fps} FPS, ${e.parts} particles, physics ${e.sim}, drawing ${e.draw}, ${e.sub} substeps a frame`},meter:{cpu:"CPU",gsim:"GPU physics",gdraw:"GPU drawing",parts:"Particles",steps:"Substeps",grid:"Grid",res:"Resolution",heap:"JS heap",na:"not exposed"},sys:{opts:"Settings",shake:"Shake",slow:"Slow motion",pause:"Pause",sound:"Sound",music:"Radio",trap:"Empty the tray"},receipt:"RECEIPT",all:"All reactions",close:"Close",deliver:"Hand it over",customer:"customer",night:"night",done:"Happy customer",t:e=>`Ready in ${e} seconds.`,next:"Next customer",endt:"Shutters down",end:"All twenty customers are gone. The tray is yours now.",nogpu:"This game needs WebGPU. Try a current Chrome, Edge or Safari 26.",lost:"The graphics device was lost. Reload the page.",full:"The tray is full. Empty some of it.",hold1:"Hold over the tray to pour. Tap toys, or drag them.",g:{have:(e,t)=>`${e} at least ${t}`,max:(e,t)=>`${e} at most ${t}`,hot:(e,t)=>`${e} above ${t}\xB0`,cold:(e,t)=>`${e} below ${t}\xB0`,did:e=>e,crack:e=>`Break the ${e}`,tall:e=>`${e} to the ceiling`,kinds:e=>`${e} kinds`},did:{wetsand:"Wet the sand",acidstone:"Dissolve the stone",p_blast:"Set off gunpowder",crackle:"Crackle the candy"},hold:"hold",ant:["Tell the queen... I tried.","I see the light. It is the fridge light.","I carried fifty times my weight. Now who carries me?","I leave my crumbs to my siblings. All twelve thousand.","Sugar... if only there were sugar...","Wait, not yet. There is also my will."],antok:"Is that sugar? Fine, I am fine.",boom:"ahem."}},S=()=>o0[E],F=e=>e&&(P[w[e]]||ee[k[e]]||{})[E]||"",xt={pour:"M7 3h7v4l3 4v10H4V11l3-4zM20 5c2 3 2 5 0 5s-2-2 0-5",hand:"M7 12V6a1.5 1.5 0 0 1 3 0v4V4a1.5 1.5 0 0 1 3 0v6V5a1.5 1.5 0 0 1 3 0v7V8a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-12 5l-4-6a1.6 1.6 0 0 1 2.600-2z",press:"M12 2v8M9 2h6M4 10h16v4H4zM3 21h18M7 18h10",knife:"M3 5h13v9H6a3 3 0 0 1-3-3zM16 7h6v4h-6",roll:"M5 8h14v8H5zM1 12h4M19 12h4",whisk:"M12 2v8M8 10h8M12 10c-7 4-5 11 0 12 5-1 7-8 0-12M12 10v12",torch:"M12 22a6 6 0 0 0 6-6c0-5-4-6-5-13-3 4-7 8-7 13a6 6 0 0 0 6 6zM12 22c-4-2-2-6 0-8 2 2 4 6 0 8",frost:"M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 3l3 3 3-3M9 21l3-3 3 3",vac:"M4 21h8M8 21l3-11 7-7 3 3-6 5-3 10M4 21v-3h5",grav:"M12 3v14M7 12l5 6 5-6M4 21h16"},r0=Object.keys(xt);let v,H,z=new t0,me,N;const a={mode:"menu",tool:"pour",mat:"jelly",shape:"cube",aisle:"all",tall:!1,slow:!1,pause:!1,nmax:Math.round(12*U),sub:0,subdt:0,trap:0,score:0,yaw:Math.PI+.27,pitch:.25,dist:88,down:!1,px:innerWidth/2,py:innerHeight/2,cool:0,shake:0,flash:0,grav:0,time:0,cap:Math.round(44e3*pe),scale:1,sub:10};let de=innerWidth,ve=innerHeight,ot=0;const _={eye:[0,0,0],r:[1,0,0],u:[0,1,0],f:[0,0,1],tx:1,ty:1};function s0(e){const t=de,o=ve,i=t/o,s=t<821||o<561,r=Math.tan(.33),l=r*i;let d=a.dist*Math.max(1,(s?1.18:1.42)/i);a.mode==="menu"&&(a.yaw+=e*.05);const p=Math.cos(a.pitch),n=[-Math.sin(a.yaw)*p,-Math.sin(a.pitch),-Math.cos(a.yaw)*p],f=[Math.cos(a.yaw),0,-Math.sin(a.yaw)],c=[f[1]*n[2]-f[2]*n[1],f[2]*n[0]-f[0]*n[2],f[0]*n[1]-f[1]*n[0]],h=a.mode==="menu"&&!s?-20:0,m=[26+f[0]*h+(a.camx||0),a.mode==="menu"?14:10.5,20+f[2]*h];d*=1+.45*(a.far||0);const b=a.jolt>.01?a.jolt:0;if(a.jolt=(a.jolt||0)*Math.pow(.05,e),b)for(let g=0;g<3;g++)m[g]+=(Math.random()-.5)*b;Object.assign(_,{eye:m.map((g,A)=>g-n[A]*d),f:n,r:f,u:c,tx:l,ty:r})}const Be=(e=a.px,t=a.py)=>{const o=(e/de*2-1)*_.tx,i=(1-t/ve*2)*_.ty;return _.f.map((s,r)=>s+_.r[r]*o+_.u[r]*i)},B=(e,t,o)=>Math.min(o,Math.max(t,e));function qe(e,t=1){const o=Be(),i=o[1]<-.02?(e-_.eye[1])/o[1]:400,s=_.eye.map((r,l)=>r+o[l]*Math.min(i,400));return[B(s[0],le.x0+t,le.x1-t),e,B(s[2],le.z0+t,le.z1-t)]}function rt(){const e=Be(),t=_.eye.map((o,i)=>o+e[i]*H.pick.z);return H.pick.z>900||t[0]<3||t[0]>49||t[2]<3||t[2]>37||t[1]<3.4?qe(he+1):t}const n0=e=>{const t=e.map((s,r)=>s-_.eye[r]),o=s=>t[0]*s[0]+t[1]*s[1]+t[2]*s[2],i=o(_.f);return[(o(_.r)/i/_.tx*.5+.5)*de,(.5-o(_.u)/i/_.ty*.5)*ve,i]},Te=()=>(Math.random()-.5)*.18;function yt(e,t,o,i){return e==="wood"?B(.5+.5*Math.sin(o*3+Math.sin(t*.22)*1.2+i*.5),.01,.99):e==="rubber"?Math.sin(o*.95)>.2?.9:.1:e==="cat"?Math.sin(t*1.5+Math.sin(o))>.45?.1:.3+Math.random()*.69:0}function Ye(e,t,o,i=-8){const s=P[w[e]],r=.63*Math.cbrt(Math.max(1,s.vol))/U,l={cube:[9,9,9],ball:[11,11,11],bar:[15,4.6,7.5],plank:[24,2.8,5]}[t]||[9,9,9],d=[],p=t==="plank"&&Math.random()<.5,n=p?l[2]:l[0],f=p?l[0]:l[2],c=l[1],h=B(o[0],le.x0+n/2+.4,le.x1-n/2-.4),m=B(o[2],le.z0+f/2+.4,le.z1-f/2-.4),b=Math.min(o[1],le.y1-c/2-1);for(let g=-c/2+r/2;g<c/2;g+=r)for(let A=-f/2+r/2;A<f/2;A+=r)for(let $=-n/2+r/2;$<n/2;$+=r)t==="ball"&&$*$+g*g+A*A>c*c/4||d.push([h+$+Te(),b+g+Te(),m+A+Te(),w[e],0,i,0,yt(e,$,g,A)]);return d}let wt=0;function kt(e){return v.upper+v.queue.length+e<=a.cap?!0:(a.time-wt>3&&(wt=a.time,lt(S().full),z.ui("no")),!1)}function l0(){const e=v.stats;let t=3*U;for(let o=1;o<P.length;o++)e[o]>20&&(t=Math.max(t,(P[o].sub||3)*(P[o].nu>10?U*U:U)));return Math.min(16*U,Math.max(t,e[96]/16/60/.6*U))}function c0(e){let t=he;const o=v.stats;for(let i=1;i<P.length;i++)o[i]>30&&P[i].kind&&(t=Math.max(t,o[96+i]/16));return t}const u={on:ee.map(()=>0),hold:-1,eaten:0,sup:0,arm:0,cough:[],ant:{say:0,line:0,ok:0},babyNext:3,heat:0,dust:0,sweet:0,puls:0,empty:0,shrink:1,puff:0};function Ge(e){if(u.on[e]){v.bt[e][3]=2,u.on[e]=0,Z();return}const t=e>2&&e<6,o=t?26:12+Math.random()*28;u.on[e]=a.time,v.bt[e]=[o,t?23:30,t?20:11+Math.random()*12,1],u.free=u.free||{},u.free[e]=a.time+.15,e===k.hole&&(u.eaten=0,u.shrink=1),e===k.super&&(u.sup=a.time,u.empty=0),e===k.nuke&&(u.arm=0),e===k.ant&&(u.ant={say:a.time+1.5,line:0,ok:0}),e===k.baby&&(u.babyNext=a.time+2),Z(),z.ui("beep")}const ue=e=>[...v.bodies.subarray(e*16,e*16+3)],W=e=>u.on[e]&&v.bodies[e*16+15]>.5;function Me(e){u.cough.some(t=>t.i===e)||u.cough.push({i:e,t:0,n:0})}function f0(e){e===k.nuke?u.arm||(u.arm=a.time+3):e===k.coughb?(Me(e),R("bcough",9),W(k.baby)&&(setTimeout(()=>Me(k.baby),900),R("duet",9))):e===k.baby?Me(e):e===k.duck?z.c&&(z.tone(900,1500,.09,.2,"sawtooth"),z.tone(1500,700,.16,.2,"sawtooth",.1)):e===k.ant?u.ant.say=0:z.c&&z.tone(e===0?180:260,e===0?120:420,.16,.25)}function d0(e){if(!z.c)return;const t=e===k.baby;z.hit(t?1500:420,t?.16:.3,.8,"bandpass",1.6),z.hit(t?2900:900,t?.1:.2,.4,"bandpass",2.5),z.tone(t?620:150,t?340:70,t?.15:.28,.28,"sawtooth")}function u0(e){const t=v.stats,o=a.time;for(const i in u.free||{})o>u.free[i]&&u.hold!==+i&&(v.bt[i][3]===1&&(v.bt[i][3]=0),delete u.free[i]);for(let i=0;i<G;i++)u.on[i]&&o-u.on[i]>.6&&v.bodies[i*16+15]<.5&&(u.on[i]=0,v.bt[i][3]=2,u.hold===i&&(u.hold=-1),a.trap<=0&&(W(k.hole)||W(k.super))&&(R(i===k.hole?"merge":"bhtoy",9),i===k.hole&&(a.jolt=5),z.c&&z.tone(300,40,.5,.4)),Z());for(let i=0;i<G;i++){const s=v.ts[i];if(!W(i)||i===k.hole||i===k.super||i===k.pulsar||u.hold===i){(!u.on[i]||u.hold===i)&&(v.ts[i]=[0,1,0,1]);continue}const r=ue(i);for(const l of[k.hole,k.super]){if(!W(l))continue;const d=ue(l),p=d.map((g,A)=>g-r[A]),n=Math.hypot(...p),f=l===k.hole?v.bs[l][0]*6.5:9.5*2.3;if(n>f||n<.01)continue;const c=1-n/f,h=p.map(g=>g/n),m=Math.min(4,s[3]+e*10*c*s[3]);v.ts[i]=[...h.map((g,A)=>s[3]>1.02?s[A]*.8+g*.2:g),m];const b=Math.hypot(...v.ts[i].slice(0,3));for(let g=0;g<3;g++)v.ts[i][g]/=b}}if(u.on[k.hole]){if(u.eaten+=u.fresh.eat,u.eaten>200&&R("bheat",9),W(k.baby)&&W(k.hole)){const i=ue(k.baby),s=ue(k.hole);Math.hypot(i[0]-s[0],i[1]-s[1],i[2]-s[2])<12+v.bs[k.hole][0]?(u.near=(u.near||0)+e,u.near>1.2&&Me(k.baby),u.near>1.5&&(u.shrink-=e*.7)):u.near=0}u.shrink<=.03&&(Ge(k.hole),u.near=0,R("bhbaby",9)),v.bs[k.hole][0]=Math.min(6.2,2.4*Math.cbrt(1+u.eaten/2600))*Math.max(u.shrink,0)*Math.min(1,(o-u.on[k.hole])*2+.05)}if(u.on[k.super]){const i=o-u.on[k.super];v.bs[k.super][1]=B((i-3)/2,0,1),u.empty=i>3&&v.alive<150||i>13?u.empty+e:0;let s=9.5*Math.min(1,i/1.6);u.empty>1&&(s*=Math.max(0,1-(u.empty-1)*1.6)+.12*Math.sin(o*40),u.burp||(u.burp=1,z.c&&(z.tone(120,62,.9,.5,"sawtooth"),z.hit(300,.8,.5,"bandpass",2)),a.jolt=6,R("burp",9)),u.empty>1.65&&(u.burp=0,Ge(k.super))),v.bs[k.super][0]=Math.max(.05,s),a.jolt=Math.max(a.jolt||0,.22)}if(u.on[k.pulsar]){u.puls+=u.fresh.beam,u.puls>300&&R("pulse",9);const i=Math.floor(a.simt*3.1/Math.PI);i!==u.beat&&(u.beat=i,z.c&&!a.pause&&(z.tone(95,45,.16,.3),z.tone(1400,900,.05,.04)))}if(u.on[k.nuke]){if(u.heat+=u.fresh.hot,u.heat>60&&!u.arm&&(u.arm=o+3,R("chain",9)),u.arm){const i=u.arm-o,s=i>1.5?.5:i>.6?.25:.1,r=Math.floor(i/s);v.bs[k.nuke][1]=r%2?1:0,r!==u.bk&&(u.bk=r,z.ui("beep")),i<=0&&p0()}}else u.heat=0;if(u.boom>0&&(u.boom-=e,v.bl0[3]=9500*Math.max(0,u.boom/.28),u.boom<=0&&(v.bl0[3]=0,v.bheat=0)),W(k.baby)&&(u.dust+=u.fresh.dust,u.dust>80&&(u.dust=0,R("dusty",9),u.babyNext=Math.min(u.babyNext,o+.3)),o>u.babyNext&&(Me(k.baby),R("babyc",9),u.babyNext=o+3.5+Math.random()*4)),u.cough=u.cough.filter(i=>{i.t+=e;const s=Math.floor(i.t/.3),r=i.t%.3/.3;if(s>=i.n&&i.n<(i.i===k.baby?2:1)&&(i.n++,d0(i.i),W(i.i)&&!(u.boom>0))){const d=ue(i.i),p=i.i===k.baby;v.bl0=[d[0],d[1]+(p?1.5:2.5),d[2],p?1500:700],v.bl1=p?[0,.1,-1,17]:[0,1,0,10],u.puff=.13,p||v.spawn(Array.from({length:26},()=>[d[0]+3.5+Te()*8,d[1]+3+Te()*6,d[2]+Te()*8,w.smoke,5,24,-4])),st(i.i,p?null:S().boom,1.4)}const l=i.t<(i.i===k.baby?.6:.3);return v.bs[i.i][0]=l?Math.sin(Math.min(1,r*1.6)*Math.PI):0,l}),u.puff>0&&(u.puff-=e,u.puff<=0&&!(u.boom>0)&&(v.bl0[3]=0)),W(k.ant)){const i=u.ant;u.sweet+=u.fresh.sweet,u.sweet>40&&(u.sweet=0,i.ok<=0&&(st(k.ant,S().antok,3),R("antsugar",9)),i.ok=7,i.say=o+9),i.ok-=e;const s=v.bs[k.ant];s[2]+=((i.ok>0?1:0)-s[2])*Math.min(1,e*6),i.ok<=0&&o>i.say&&(st(k.ant,S().ant[i.line++%S().ant.length],4.2),i.say=o+7.5,i.line>1&&R("ant",9))}}function p0(){const e=ue(k.nuke),t=W(k.baby);!T.on&&T.glass&&v0(e),u.arm=0,u.heat=0,v.bs[k.nuke][1]=0,v.bt[k.nuke][3]=2,u.on[k.nuke]=0,v.bl0=[e[0],e[1]-1,e[2],9500],v.bl1=[0,0,0,46],v.bheat=190,u.boom=.28,u.puff=0,a.flash=1,a.jolt=16;const o=[];for(let i=0;i<1500*pe;i++){const s=Math.random()*6.28,r=Math.cbrt(Math.random())*5,l=Math.random()*2-1,d=Math.sqrt(1-l*l);o.push([e[0]+r*d*Math.cos(s),Math.max(4.2,e[1]+r*l),e[2]+r*d*Math.sin(s),i%3?w.blast:w.smoke,0,90,0])}v.spawn(o),z.c&&(z.hit(120,3.2,1,"lowpass"),z.hit(500,1.6,.7,"lowpass"),z.tone(70,22,2.6,.9)),R("nuked",9),t&&(R("versus",9),setTimeout(()=>Me(k.baby),2300)),Z()}const zt=[-64,116],T={on:0,glass:1,gx:0,gy:0,arm:0,ay:95,belt:0,camx:0,far:0},Pe=[];function $e(e){if(!(!z.c||!z.on)){for(let t=0;t<4;t++)z.hit(3500+Math.random()*5e3,.06+Math.random()*.22,e*(.4+Math.random()*.6),"bandpass",6);z.tone(2600+Math.random()*3e3,2300,.35,e*.07)}}const h0=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]];function m0(e){Pe.length=0;for(let t=0;t<36;t++){const o=t%4,i=Math.random;let s,r;o<2?(s=o?48.4:3.6,r=4+i()*32):(r=o===2?3.6:36.4,s=4+i()*44);const l=4+i()*23,d=[s-e[0],l-e[1]+6,r-e[2]],p=Math.hypot(...d)||1,n=30+i()*45,f=i()*6.28,c=[Math.sin(f)*.7,Math.cos(f)*.5,i()-.5,1],h=Math.hypot(...c);Pe.push({p:[s,l,r],v:d.map((m,b)=>m/p*n+(i()-.5)*12+(b===1?22:0)),q:c.map(m=>m/h),w:[i()*16-8,i()*16-8,i()*16-8],s:.9+i()*1.7})}T.glass=0,$e(1),setTimeout(()=>$e(.7),110),setTimeout(()=>$e(.5),260)}function v0(e){Object.assign(T,{on:1,t:0,ph:"blast",pt:0,gx:0,gy:0,arm:0,ay:95,belt:0,far:1,tx:0,clink:0}),m0(e)}function b0(e){if(!T.on){a.camx=(a.camx||0)*Math.pow(.02,e),a.far=(a.far||0)*Math.pow(.05,e);return}T.t+=e;const t=T.t-T.pt,o=T.ph,i=r=>{T.ph=r,T.pt=T.t};let s=0;T.clink-=e;for(const r of Pe){if(r.gone)continue;s++,r.v[1]-=170*e;for(let c=0;c<3;c++)r.p[c]+=r.v[c]*e;const l=r.p[0]>zt[0]&&r.p[0]<zt[1]&&Math.abs(r.p[2]-20)<40,d=r.p[0]>4&&r.p[0]<48&&r.p[2]>4&&r.p[2]<36?4.1:2.7;if(l&&r.p[1]<d&&r.p[1]>d-3){r.p[1]=d,r.v[1]<-12?(r.v[1]*=-.22,T.clink<=0&&(T.clink=.05,$e(.12))):r.v[1]=0;const c=Math.min(1,e*7);r.v[0]+=(T.belt-r.v[0])*c,r.v[2]*=1-c,r.w=r.w.map(h=>h*(1-c))}const p=[...r.w.map(c=>c*e*.5),0],n=h0(p,r.q);r.q=r.q.map((c,h)=>c+n[h]);const f=Math.hypot(...r.q);r.q=r.q.map(c=>c/f),r.p[1]<-22&&(r.gone=1,T.clink<=0&&(T.clink=.08,$e(.45)))}if(o==="blast"&&t>2.4&&i("out"),o==="out"&&(T.belt=Math.min(42,T.belt+e*30),T.tx=55,(!s||t>8)&&(Pe.length=0,T.belt=0,Object.assign(T,{gx:-64,gy:58,arm:1,ay:58+28.5,glass:1,tx:-64}),i("lower"))),o==="lower"){const r=Math.min(1,t/2.2),l=1-(1-r)**3;T.gy=58*(1-l),T.ay=T.gy+28.5,r>=1&&(z.c&&z.tone(140,90,.12,.2),i("lift"))}o==="lift"&&(T.ay=28.5+Math.min(1,t/1.2)**2*70,t>1.2&&(T.arm=0,i("in"))),o==="in"&&(T.belt=Math.min(30,T.belt+e*25),T.gx=Math.min(0,T.gx+T.belt*e),T.tx=T.gx,T.gx>=0&&(Object.assign(T,{on:0,belt:0,gx:0,tx:0}),z.c&&z.tone(180,120,.1,.2))),a.belt=(a.belt||0)-T.belt*.22*e,a.camx=(a.camx||0)+(T.tx-(a.camx||0))*Math.min(1,e*1.6),a.far=(a.far||0)+(T.far-(a.far||0))*Math.min(1,e*1.5)}function g0(){const e=Pe.filter(s=>!s.gone).slice(0,36),t=new Float32Array(288),o=[1e3,1e3,1e3],i=[-1e3,-1e3,-1e3];return e.forEach((s,r)=>{t.set([...s.p,s.s,...s.q],r*8);for(let l=0;l<3;l++)o[l]=Math.min(o[l],s.p[l]-s.s*1.5),i[l]=Math.max(i[l],s.p[l]+s.s*1.5)}),{ex:[T.gx,T.glass,T.gy,0],ar:[26+T.gx,T.ay,T.arm,e.length],sb0:[...o,0],sb1:[...i,0],sh:t,belt:a.belt||0}}let be={i:-1,t:0};function st(e,t,o){t&&(be={i:e,t:o},x("#bubble").textContent=t,x("#bubble").hidden=!1)}function x0(e){const t=v.cols,o=p=>{t[p].on=0,t[p].show=0},i=a.mode!=="menu"&&!T.on,s=a.down&&i&&u.hold<0;v.hand[3]=0,v.heat[3]=0,v.vac[3]=0,a.cur=[0,0,0,0],a.curc=[1,.85,.1,0],a.pet=!1,a.cool-=e;const r=Math.round(a.yaw/(Math.PI/2))*Math.PI/2,l=(p,n)=>p?n.map((f,c)=>B((f-p[c])/e,-90,90)):[0,0,0];if(a.tool!=="press"&&(o(0),a.py0=null),a.tool!=="knife"&&(o(1),a.ky=null),a.tool!=="roll"&&(o(2),a.ry=null),a.tool!=="whisk"&&(o(3),a.wp=null),!i)return;const d=(p,n)=>Object.assign(t[p],n,{on:1});if(a.tool==="pour"&&a.mat){const p=P[w[a.mat]],n=qe(he+5,2);if(a.cur=[n[0],0,n[2],a.shape==="pour"?2:4.5],s&&a.shape==="pour"){const f=Math.max(1,Math.round((a.flow=(a.flow||0)%1+e*1900*pe/p.vol)-.5));if(a.flow>=1&&!a.pause&&kt(f)){const c=[],h=1.55*Math.cbrt(p.vol);for(let m=0;m<f;m++){const b=Math.random()*6.28,g=Math.sqrt(Math.random())*h;c.push([n[0]+g*Math.cos(b),41+Math.random()*60*e,n[2]+g*Math.sin(b),w[a.mat],0,-60,0,yt(a.mat,n[0],Math.random()*20,0)])}v.spawn(c)}}if(s&&a.shape!=="pour"&&a.cool<=0){const f=Ye(a.mat,a.shape,[n[0],Math.min(39,c0(n)+8.5),n[2]]);a.cool=.6,kt(f.length)&&(v.spawn(f),z.ui("tick"))}}else if(a.tool==="hand"){const p=a.grab;if(s&&!p){const c=rt();a.grab={p:c,z:H.pick.z<900?H.pick.z:80}}else s||(a.grab=null);const n=a.grab?_.eye.map((c,h)=>c+Be()[h]*a.grab.z):rt(),f=[B(n[0],5,47),B(n[1],4,44),B(n[2],5,35)];if(a.grab){const c=l(a.hp,f);v.hand=[...f,6],v.handv=[...c,13];const h=v.stats[w.cat],m=a.cat;a.pet=h>200&&Math.hypot(f[0]-m[0],f[2]-m[2])<10}a.hp=f,a.cur=[f[0],0,f[2],3],a.curc=[.95,.95,.9,0]}else if(a.tool==="press"){const p=qe(he+6,9);a.pp||=p,s||(a.pp=p.map((h,m)=>a.pp[m]+(h-a.pp[m])*Math.min(1,e*10))),a.py0??=36;const n=Math.abs(v.imp[1])/64/Math.max(.004,a.simdt||.016);a.load=(a.load||0)*.7+n*.3;const f=1-a.load/5e6;let c=s?-26*B(f,-.15,1):44;s&&a.py0<=5.3&&(c=0),!s&&a.py0>=36&&(c=0),a.py0=B(a.py0+c*(a.simdt||0),5.2,36),d(0,{type:1,p:[a.pp[0],a.py0,a.pp[2]],s:[8.5,1,8.5],yaw:0,v:[0,c,0],spin:0,fr:.5,look:0}),a.cur=[a.pp[0],0,a.pp[2],8.5]}else if(a.tool==="knife"){const p=qe(he+5,2);a.ky??=30;const n=a.kp||p,f=p.map((b,g)=>n[g]+(b-n[g])*Math.min(1,e*14)),c=s?10.6:30,h=B((c-a.ky)*16,-120,90),m=a.ky;a.ky+=h*(a.simdt||0),s&&m>13&&a.ky<=13&&(z.ui("chop"),a.jolt=.5),d(1,{type:1,p:[f[0],a.ky,f[2]],s:[6.5,6.4,.42],yaw:a.yaw+Math.PI/2+(a.turn||0),v:[...l(a.kp,f)].map((b,g)=>g===1?h:s?B(b,-30,30):b),spin:0,fr:.02,look:2}),a.kp=f,a.cur=[f[0],0,f[2],1.2]}else if(a.tool==="roll"){const p=qe(he+4,4);a.ry??=26;const n=a.rp||p,f=p.map((h,m)=>n[m]+B(h-n[m],-40*e,40*e)),c=B(((s?10.6:26)-a.ry)*7,-34,50);a.ry+=c*(a.simdt||0),d(2,{type:4,p:[f[0],a.ry,f[2]],s:[3.6,0,9],yaw:a.yaw+Math.PI/2+(a.turn||0),v:l(a.rp,f).map((h,m)=>m===1?c:h),spin:0,fr:.12,look:0}),a.rp=f,a.cur=[f[0],0,f[2],2]}else if(a.tool==="whisk"){const p=qe(he+5,6.5);a.wy??=24;const n=a.wp||p,f=p.map((h,m)=>n[m]+B(h-n[m],-45*e,45*e)),c=B(((s?5.2:24)-a.wy)*7,-40,60);a.wy+=c*(a.simdt||0),a.wa=(a.wa||0)+(s?13:1.5)*(a.simdt||0),d(3,{type:5,p:[f[0],a.wy,f[2]],s:[5.2,4.6,5.2],yaw:a.wa,v:l(a.wp,f).map((h,m)=>m===1?c:h),spin:s?13:1.5,fr:.3,look:0}),a.wp=f,a.cur=[f[0],0,f[2],5.2]}else{const p=rt();a.sp=s&&a.sp?a.sp.map((f,c)=>f+(p[c]-f)*Math.min(1,e*9)):p;const n=a.sp;a.tool==="torch"&&(a.cur=[...n,2.6],a.curc=[1.5,.5,.12,s?1:0],s&&(v.heat=[...n,5],v.heatd=16)),a.tool==="frost"&&(a.cur=[...n,3],a.curc=[.45,.85,1.5,s?.9:0],s&&(v.heat=[...n,5.5],v.heatd=-24)),a.tool==="vac"&&(a.cur=[...n,2.6],a.curc=[.5,.55,.5,s?.5:0],s&&(v.vac=[...n,2.3],v.hand=[...n,7],v.handv=[0,0,0,22])),a.tool==="grav"&&(a.cur=[0,0,0,0])}}const We=new Map;function R(e,t=1){const o=X[e],i=a.did[e]=(a.did[e]||0)+t;We.set(e,a.time),!(C.found[e]||i<6||a.mode==="menu"||a.trap>0)&&(C.found[e]=1,fe(),y0(I[o]),Z())}const nt=e=>e.b?`${F(e.a)} + ${F(e.b)}`:e.to?`${F(e.a)} > ${F(e.to)}`:F(e.a);function y0(e){const t=x("#slip");for(t.prepend(M("li",{},M("b",{textContent:nt(e)}),e[E]));t.children.length>5;)t.lastChild.remove();z.ui("print"),Tt(),qt(M("b",{textContent:nt(e)}),e[E])}function qt(...e){const t=x("#toast");t.replaceChildren(...e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}function w0(e){lt(e),qt(e)}function lt(e){const t=x("#slip");for(t.prepend(M("li",{},e));t.children.length>5;)t.lastChild.remove()}const Tt=()=>{x("#book").replaceChildren(S().receipt,M("span",{textContent:`${Object.keys(C.found).filter(e=>e in X).length}/${I.length}`}))};a.did={},a.cat=[0,0,0,0],a.catTop=0,u.fresh={eat:0,sweet:0,dust:0,hot:0,beam:0},a.pe={},a.it={};function k0(){const e=v.stats,t=u.fresh;t.eat+=e[260],t.sweet+=e[261],t.dust+=e[262],t.hot+=e[263],t.beam+=e[265];const o={liq:0,liqv:0,grain:0,goo:0,goov:0,soft:0,wood:0,metal:0,cat:0,crack:0,rubber:0},i={};let s=0,r=0;for(let n=1;n<P.length;n++){const f=e[n];if(!f)continue;const c=P[n].snd,h=e[272+n];c in o&&(o[c]+=h,i[c]=(i[c]||0)+f),e[320+n]&&(s+=e[320+n],P[n].kind===ke.CLEAR&&(r+=e[320+n]),a.crack[P[n].key]=(a.crack[P[n].key]||0)+e[320+n])}for(const n in i)o[n]=Math.max(0,o[n]-i[n]*3);for(const n of["liq","grain","crack","wood","metal","goo","soft","rubber"]){const f=a.pe[n]||0,c=f-o[n],h=i[n]||0;if(a.pe[n]=Math.max(o[n],f*.97),h<30||f<h*15||c<f*(n==="liq"?.25:.35)||a.time-(a.it[n]||-9)<.5||a.trap>0||a.mode==="menu")continue;a.it[n]=a.time,a.pe[n]=o[n];const m=Math.min(.55,.1+c/h*.005);z.impact(n,m),(n==="crack"||n==="metal"||n==="wood")&&m>.25&&(a.jolt=Math.max(a.jolt||0,m*1.2))}o.liqv=o.liq/(i.liq||1),o.goov=(o.goo+o.cat)/((i.goo||0)+(i.cat||0)||1),o.goo+=o.cat;let l=0;I.forEach((n,f)=>{const c=e[144+f];c&&(l+=Math.min(c,60),R(n.key,c))});const d=n=>e[144+X[n]]||0;z.frame(o,{burn:e[259],steam:d("p_boil")+d("obsid")+d("oilfire")+d("snowlava"),fizz:d("volcano")+d("neutral")+d("foam"),pop:d("p_pop"),crackle:d("crackle"),crack:s,glass:r>s/2,blast:d("p_blast")+d("bang"),cat:e[w.cat],pet:a.pet,silence:e[w.silence],vac:a.tool==="vac"&&a.down,torch:a.tool==="torch"&&a.down});for(const[n,f]of We)a.time-f>7&&We.delete(n);a.mix=Math.max(1,We.size),a.mode!=="menu"&&(a.score+=(s*.05+l*.012+Math.min(4,(o.goo+o.soft)*1e-5))*a.mix);const p=e[w.cat];if(p){const n=a.cat[3]>1?.45:1,f=[e[256]/8/p,e[257]/8/p,e[258]/8/p];for(let c=0;c<3;c++)a.cat[c]+=(f[c]-a.cat[c])*n;a.catTop+=(Math.min(e[96+w.cat]/16,f[1]+9)-a.catTop)*n,a.cat[3]=p}else a.cat[3]=0}let L=null;function Mt(e){a.oi=e,L={...Ke[e],t:0,held:0},a.did={},a.crack={},ct(!0),C.at=Math.max(C.at,e),fe();const t=L.p||P.slice(1).filter(o=>o.aisle).map(o=>o.key);a.mat=t[0],a.shape=P[w[t[0]]].form,a.tool="pour",V(),x("#deliver").disabled=!0}function z0(e){if(!L||L.done||a.trap>0)return;if(L.pre){const[r,l]=L.pre,d=Math.round(l*pe),p=[];for(let n=0;p.length<d;n++)p.push(...Ye(r,"cube",[14+n*11,10,20],0));v.spawn(p.slice(0,d)),L.pre=null}L.t+=e;const t=v.stats,o=S().g;let i=L.t>2;const s=L.g.map(([r,l,d])=>{const p=w[l],n=p?t[p]:0,f=n>50?t[48+p]*4/n-273:null;let c,h,m,b;if(r==="have"&&(c=n,h=n>=d,b=n/d,m=o.have(F(l),d)),r==="max"&&(c=n,h=n<=d,b=h?1:d/n,m=o.max(F(l),d)),r==="hot"&&(c=f===null?"":Math.round(f)+"\xB0",h=f>d,b=(f||0)/d,m=o.hot(F(l),d)),r==="cold"&&(c=f===null?"":Math.round(f)+"\xB0",h=f!==null&&f<d,b=h?1:f?d/f:0,m=o.cold(F(l),d)),r==="did"&&(c=a.did[l]||0,h=c>=d,b=c/d,c=`${Math.min(c,d)}/${d}`,m=S().did[l]),r==="crack"&&(c=a.crack[l]||0,h=c>=d,b=c/d,c=`${Math.min(c,d)}/${d}`,m=o.crack(F(l))),r==="tall"&&(c=n?t[96+p]/16:0,h=c>=d&&n>400,b=c/d,c=Math.round(c-4)+"/"+(d-4),m=o.tall(F(l))),r==="kinds"){c=0;for(let g=1;g<P.length;g++)t[g]>=d&&c++;h=c>=l,b=c/l,c=`${c}/${l}`,m=o.kinds(l,d)}return i&&=h,[m,c,h,B(b||0,0,1)]});if(L.hold&&(L.held=i?L.held+e:0,s.push([S().hold,`${Math.min(L.hold,L.held).toFixed(1)}/${L.hold}`,L.held>=L.hold,L.held/L.hold]),i=L.held>=L.hold),a.time-(a.gt||0)>.15){a.gt=a.time;const r=x("#goals");for(;r.children.length<s.length;)r.append(M("li",{},M("span"),M("span")));for(;r.children.length>s.length;)r.lastChild.remove();s.forEach((l,d)=>{const p=r.children[d];p.className=l[2]?"ok":"",p.style.setProperty("--p",Math.min(100,l[3]*100)+"%"),p.children[0].textContent=l[0],p.children[1].textContent=l[1]}),x("#deliver").disabled=!i}}function q0(){if(!L||L.done)return;L.done=!0;const e=L.t<=L.par?3:L.t<=L.par*2?2:1,t=a.oi;C.coins[t]=Math.max(C.coins[t]||0,e),C.at=Math.max(C.at,Math.min(t+1,Ke.length-1)),fe(),z.ui("bell");const o=t===Ke.length-1,i=x("#done");i.querySelector("h2").textContent=o?S().endt:S().done,i.querySelector("p").textContent=S().t(Math.round(L.t))+(o?" "+S().end:""),i.querySelector(".coins").replaceChildren(...[1,2,3].map(r=>M("i",{className:r<=e?"":"off"})));const s=i.querySelector(".next");s.textContent=o?S().free:S().next,s.onclick=()=>{i.close(),o?Ae("free"):Mt(t+1)},i.oncancel=r=>{r.preventDefault(),s.click()},setTimeout(()=>{i.showModal(),s.focus()},700)}function ct(e){a.trap=1.5,e||z.ui("trap"),u.arm=0;for(const t of[3,4,5])u.on[t]&&Ge(t)}const ge=e=>e.toLocaleLowerCase("tr").replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,""),ft=[1,2,3,4,5,0,6],_e=[...P.map((e,t)=>e&&{key:e.key,n:t-1,aisle:e.aisle,d:e}).filter(Boolean),...ee.map((e,t)=>({key:e.key,n:P.length-1+t,aisle:6,d:e,toy:t}))],dt=e=>{!!a.tall!==e&&(a.tall=e,Z())};function At(e){if(j&&!j.has(e.key))return z.ui("tick"),w0(S().locked(e.d[E]));if(e.toy!==void 0){a.tall=!1,Ge(e.toy);return}a.mat=e.key,a.shape=e.d.form,a.tool="pour",a.tall=!1,V(),z.ui("beep")}const T0=e=>ge(e.d.tr+" "+e.d.en).split(/\s+/);function St(e){const t=_e.filter(o=>T0(o).some((i,s,r)=>r.slice(s).join(" ").startsWith(e))||e.length>2&&o.aisle&&ge(S().aisles[o.aisle]).startsWith(e));return t.length?t:_e.filter(o=>ge(o.d.tr+"|"+o.d.en).includes(e))}const Ct={};I.forEach(e=>new Set(e.phase?[e.a,e.to]:e.pairs.flatMap(t=>[t.a,t.b])).forEach(t=>(Ct[t]||=[]).push(e.key)));function Z(){const e=a.mode!=="shift",t=e?null:L&&L.p||_e.filter(c=>c.aisle&&c.aisle<6).map(c=>c.key),o=x("#goods"),i=e?ge(x("#find").value.trim()):"";x("#rail").hidden=!e;const s=e&&!!a.tall;x("#shelf").classList.toggle("tall",s),document.body.classList.toggle("tall",s),x("#tall").textContent=s?S().less:S().more,x("#tall").setAttribute("aria-expanded",s),x("#find").placeholder=S().find,x("#find").setAttribute("aria-label",S().find);const r=document.activeElement?.dataset?.k,l=o.scrollLeft,d=o.scrollTop,p=c=>c==="all"?S().every:c?S().aisles[c]:S().made;x("#tabs").replaceChildren(...["all",...ft].map(c=>{const h=M("button",{textContent:p(c),onclick:()=>{a.aisle=c,a.tall=c==="all",x("#find").value="",Z(),o.scrollTo(0,0),z.ui("tick")}});return h.dataset.k="tab"+c,h.setAttribute("role","tab"),h.setAttribute("aria-selected",!i&&c===a.aisle),h}));const n=t?_e.filter(c=>t.includes(c.key)):i?St(i):_e.filter(c=>a.aisle==="all"||c.aisle===a.aisle);j&&n.sort((c,h)=>j.has(h.key)-j.has(c.key));const f=c=>{const h=Ct[c.key]||[],m=h.filter(A=>C.found[A]).length,b=j&&!j.has(c.key),g=M("button",{className:b?"good locked":"good",onclick:()=>At(c)},M("i"),M("b",{},M("span",{textContent:c.d[E]})),...b?[M("em",{textContent:S().full})]:h.length?[M("em",{textContent:`${m}/${h.length}`,title:S().rel(m,h.length),className:m===h.length?"all":""})]:[]);return g.dataset.k=c.key,g.setAttribute("aria-pressed",c.toy!==void 0?!!u.on[c.toy]:a.tool==="pour"&&a.mat===c.key),g.firstChild.style.setProperty("--x",c.n%10/9*100+"%"),g.firstChild.style.setProperty("--y",Math.floor(c.n/10)/5*100+"%"),g};o.replaceChildren(...n.length?ft.flatMap(c=>{const h=n.filter(m=>m.aisle===c);return h.length?[M("h3",{textContent:p(c)}),...h.map(f)]:[]}):[M("p",{textContent:S().none})]),o.scrollLeft=l,o.scrollTop=d,r&&document.querySelector(`#shelf [data-k="${r}"]`)?.focus({preventScroll:!0})}x("#find").oninput=()=>{x("#goods").scrollTo(0,0),Z()},x("#find").onkeydown=e=>{if(e.key==="Enter"){const t=ge(e.target.value.trim()),o=t?St(t):[],i=o.find(s=>ge(s.d[E])===t)||o.find(s=>ge(s.d.tr)===t||ge(s.d.en)===t)||ft.flatMap(s=>o.filter(r=>r.aisle===s))[0];i&&(At(i),e.target.value="",Z(),x("#view").focus({preventScroll:!0}))}else e.key==="Escape"&&(e.target.value="",a.tall=!1,Z(),x("#view").focus({preventScroll:!0}))},x("#tall").onclick=()=>dt(!a.tall),x("#goods").addEventListener("scroll",e=>{const t=e.target;t.classList.toggle("end",t.scrollLeft+t.clientWidth>=t.scrollWidth-4)}),x("#goods").addEventListener("wheel",e=>{!a.tall&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&(e.preventDefault(),x("#goods").scrollLeft+=e.deltaY)},{passive:!1});function V(){const e=S();document.documentElement.lang=E,document.body.className=a.mode,x("#tag").textContent=j?e.demo(j.size):e.tag,x("#shift").hidden=x("#nights").hidden=!!j,x("#free").textContent=e.free,x("#shift").textContent=C.at?e.cont:e.shift,x("#keys").textContent=e.keys,x("#lang").textContent=e.other,x("#home").textContent=e.home,x("#deliver").textContent=e.deliver,x("#nights").replaceChildren(...C.at?Qe.map((o,i)=>{const s=C.coins.slice(i*4,i*4+4).reduce((l,d)=>l+(d||0),0);return M("button",{onclick:()=>Ae("shift",i*4),disabled:C.at<i*4},`${i+1}. ${o[E]}`,M("small",{textContent:`${s}/12`}))}):[]),x("#tools").replaceChildren(...r0.map((o,i)=>{const s=M("button",{onclick:()=>{o==="grav"?a.grav=(a.grav+1)%3:a.tool=o,V(),z.ui("tick")},title:`${e.tools[o]} (${(i+1)%10})`});return s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${xt[o]}"${o==="grav"&&a.grav?` transform="${a.grav===1?"rotate(90 12 12)":"rotate(180 12 12)"}"`:""}/></svg>`,s.append(e.tools[o]),s.setAttribute("aria-pressed",o==="grav"?a.grav>0:a.tool===o),s})),x("#shapes").hidden=a.tool!=="pour",x("#shapes").replaceChildren(...Object.keys(e.shapes).map(o=>{const i=M("button",{textContent:e.shapes[o],onclick:()=>{a.shape=o,V(),z.ui("tick")}});return i.setAttribute("aria-pressed",a.shape===o),i}));const t=(o,i,s,r)=>{const l=M("button",{textContent:e.sys[o],onclick:s,className:r||""});return i!==null&&l.setAttribute("aria-pressed",i),l};x("#sys").replaceChildren(t("opts",null,pt),t("shake",null,()=>{a.shake=1}),t("slow",a.slow,()=>{a.slow=!a.slow,V()}),t("pause",a.pause,()=>{a.pause=!a.pause,V()}),t("sound",z.on,()=>{z.set("on",!z.on),C.mute=!z.on,fe(),V()}),t("music",z.music,()=>{z.set("music",!z.music),C.radio=z.music,fe(),V()}),t("trap",null,()=>ct(),"trap")),x("#order").hidden=a.mode!=="shift",L&&(x("#who").textContent=`${Math.floor(a.oi/4)+1}. ${e.night} (${Qe[Math.floor(a.oi/4)][E]}), ${a.oi%4+1}. ${e.customer}`,E==="en"&&(x("#who").textContent=`Night ${Math.floor(a.oi/4)+1} (${Qe[Math.floor(a.oi/4)].en}), customer ${a.oi%4+1}`),x("#say").textContent=Ke[a.oi][E]),Tt(),Z()}const Lt=(e={})=>N.items({L:S().meter,lang:E,fps:0,sub:0,rate:1,...e,alive:v.alive,cap:a.cap,grid:`${De}\xD7${at}\xD7${Ue} (${et})`,w:H.W,h:H.H});function ut(e=a.mx||{}){if(a.mx=e,!N.on)return;const t=new Set(C.statHide||[]);x("#meter").replaceChildren(...Lt(e).filter(o=>!t.has(o[0])).map(([,o,i])=>M("span",{},M("b",{textContent:o}),i))),Bt()}function Ve(e){N.on=e,x("#meter").hidden=!e,e?ut():Bt()}function Bt(){const e=N.on?x("#meter").offsetHeight:0;e!==a.mb&&(a.mb=e,document.documentElement.style.setProperty("--mb",e+"px"),Xe())}function pt(){const e=S().opts,t=x("#opts"),o=t.querySelector(".opt"),i=t.querySelector(".x");t.querySelector("h2").textContent=e.t,i.textContent=S().close,i.onclick=()=>t.close();const s=M("fieldset",{},M("legend",{textContent:e.q}),...Object.keys(Re).map(f=>{const c=M("input",{type:"radio",name:"q",value:f,checked:f===et,onchange:()=>{localStorage.setItem("mincik-q",f),location.reload()}});return M("label",{},c,M("b",{textContent:e.qs[f]}),M("small",{textContent:e.qd(Math.round(44e3*Re[f]**3).toLocaleString(E))}))}),M("p",{textContent:e.reload})),r=M("label",{className:"tog"},M("input",{type:"checkbox",checked:N.on,onchange:f=>{C.stats=f.target.checked,fe(),Ve(C.stats),pt()}}),M("span",{textContent:e.stats})),l=new Set(C.statHide||[]),d=M("div",{className:"subs",hidden:!N.on},...Lt().map(([f,c])=>M("label",{className:"tog"},M("input",{type:"checkbox",checked:!l.has(f),onchange:h=>{const m=new Set(C.statHide||[]);h.target.checked?m.delete(f):m.add(f),C.statHide=[...m],fe(),ut()}}),M("span",{textContent:c})))),p=M("p",{className:"res",textContent:a.bench||""}),n=M("button",{className:"go",textContent:e.run,onclick:()=>M0(p,n)});o.replaceChildren(s,r,d,M("h3",{textContent:e.bench}),n,p),t.open||t.showModal()}async function M0(e,t){const o=S().opts,i=N.on;t.disabled=!0,e.textContent=o.running,a.mode==="menu"&&Ae("free"),ct(!0),Ve(!0),await new Promise(b=>setTimeout(b,900)),x("#opts").close();const s=[["water","cube",14,12],["water","cube",38,28],["sand","cube",26,20],["jelly","cube",14,28],["honey","ball",38,12],["sand","cube",26,10],["water","cube",26,30]];for(const[b,g,A,$]of s)v.spawn(Ye(b,g,[A,24,$])),await new Promise(ie=>setTimeout(ie,300));await new Promise(b=>setTimeout(b,1500));const r=a.frames,l=a.subs,d=performance.now(),p=[];let n=0,f=0,c=0;for(;performance.now()-d<6e3;)await new Promise(b=>setTimeout(b,200)),n+=N.sim,f+=N.draw,c++;const h=a.frames-r,m=b=>N.qs?(b/c).toFixed(1)+" ms":S().meter.na;a.bench=o.res({fps:Math.round(h/((performance.now()-d)/1e3)),parts:v.alive.toLocaleString(E),sim:m(n),draw:m(f),sub:((a.subs-l)/h).toFixed(1)}),Ve(i),t.disabled=!1,pt()}function Ae(e,t){z.start(),a.mode=e,a.crack={},a.did={},a.yaw=Math.PI+.27,a.pitch=.25,L=null,a.tall=!1,x("#find").value="",e==="shift"?(ee.forEach((o,i)=>u.on[i]&&Ge(i)),Mt(t??C.at)):(a.trap=1.2,V()),C.told||(C.told=1,fe(),lt(S().hold1)),x("#view").focus({preventScroll:!0})}x("#free").onclick=()=>Ae("free"),x("#shift").onclick=()=>Ae("shift"),x("#lang").onclick=()=>{E=C.lang=E==="tr"?"en":"tr",fe(),V()},x("#home").onclick=()=>{if(j&&parent!==window)return parent.postMessage({mincik:"close"},location.origin);a.mode="menu",L=null,a.down=!1,$t(),V()},x("#deliver").onclick=q0,x("#book").onclick=()=>{const e=x("#list");e.querySelector("h2").textContent=S().all;const t=e.querySelector(".x");t.textContent=S().close,t.onclick=()=>e.close(),e.querySelector(".rows").replaceChildren(...I.map(o=>C.found[o.key]?M("p",{},M("b",{textContent:nt(o)}),o[E]):M("p",{className:"no"},M("b",{textContent:o.b?`${F(o.a)} + ?`:"? "+(o.to?"> "+F(o.to):F(o.a))})))),e.showModal()};const Q=x("#view"),ae=new Map;Q.addEventListener("contextmenu",e=>e.preventDefault()),Q.addEventListener("pointerdown",e=>{if(Q.setPointerCapture(e.pointerId),ae.set(e.pointerId,[e.clientX,e.clientY]),a.mode!=="menu"){if(z.start(),e.button===2||e.button===1||ae.size>1){a.orbit=!0,a.down=!1,u.hold>=0&&ht();return}dt(!1),a.px=e.clientX,a.py=e.clientY-ot,Gt()}});function Gt(){a.sp=null,H.pick.x=a.px/de,H.pick.y=a.py/ve;const e=Be(),t=Math.hypot(...e);let o=-1,i=Math.min(H.pick.z*t,1e4)+9;for(let s=0;s<G;s++)if(W(s)){const r=ue(s),l=r.map((n,f)=>n-_.eye[f]),d=(l[0]*e[0]+l[1]*e[1]+l[2]*e[2])/t;Math.sqrt(Math.max(0,l[0]**2+l[1]**2+l[2]**2-d*d))<v.bodies[s*16+3]*1.05&&d<i&&(i=d,o=s)}if(o>=0){u.hold=o;const s=ue(o);u.hz=s.reduce((r,l,d)=>r+(l-_.eye[d])*_.f[d],0),u.from=[a.px,a.py,a.time],u.moved=!1;return}a.down=!0}function ht(){const e=u.hold;u.hold=-1,v.bt[e][3]===1&&(v.bt[e][3]=0),u.moved||f0(e)}Q.addEventListener("pointermove",e=>{const t=ae.get(e.pointerId);if(a.orbit&&t){const o=ae.size>1?.5:1;if(a.yaw-=(e.clientX-t[0])*.006*o,a.pitch=B(a.pitch+(e.clientY-t[1])*.005*o,.03,1.35),ae.size>1){const i=[...ae.entries()],s=i.find(d=>d[0]!==e.pointerId)[1],r=Math.hypot(t[0]-s[0],t[1]-s[1]),l=Math.hypot(e.clientX-s[0],e.clientY-s[1]);a.dist=B(a.dist*r/Math.max(l,1),45,150)}}else a.px=e.clientX,a.py=e.clientY-ot,u.hold>=0&&Math.hypot(a.px-u.from[0],a.py-u.from[1])>6&&(u.moved=!0);t&&ae.set(e.pointerId,[e.clientX,e.clientY])});const Pt=e=>{ae.delete(e.pointerId),ae.size||(a.orbit=!1),a.down=!1,u.hold>=0&&ht()};Q.addEventListener("pointerup",Pt),Q.addEventListener("pointercancel",Pt),Q.addEventListener("wheel",e=>{e.preventDefault(),e.shiftKey?a.turn=(a.turn||0)+Math.sign(e.deltaY||e.deltaX)*.13:a.dist=B(a.dist*Math.exp(e.deltaY*.0012),45,150)},{passive:!1});const xe={};addEventListener("keydown",e=>{if(a.mode==="menu"||e.target.closest("dialog, input")||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==="/"&&a.mode==="free"){e.preventDefault(),x("#find").focus();return}e.key==="Escape"&&dt(!1);const t="1234567890".indexOf(e.key);if(t>=0){x("#tools").children[t].click();return}e.target.closest("button")||(e.key.startsWith("Arrow")&&(xe[e.key]=1,e.preventDefault()),e.key===" "&&!e.repeat&&(e.preventDefault(),Gt()),(e.key==="q"||e.key==="e")&&(a.turn=(a.turn||0)+(e.key==="q"?-.15:.15)))}),addEventListener("keyup",e=>{delete xe[e.key],e.key===" "&&a.mode!=="menu"&&(a.down=!1,u.hold>=0&&ht())}),addEventListener("blur",()=>{a.down=!1,a.orbit=!1,ae.clear();for(const e in xe)delete xe[e]});function $t(){a.trap=1.3,clearTimeout(a.dm);let e=0;const t=[["jelly","cube"],["cat","ball"],["water","cube"],["slime","ball"],["gold","bar"],["sand","cube"],["lava","ball"]],o=()=>{if(a.mode!=="menu")return;if(e===t.length){a.trap=1.4,e=0,a.dm=setTimeout(o,2600);return}const i=t[e++];v.spawn(Ye(i[0],i[1],[10+Math.random()*32,38,9+Math.random()*22])),a.dm=setTimeout(o,e===t.length?7e3:1500)};a.dm=setTimeout(o,1500)}let _t=0,G0=0,Se=60,P0=0,Je=0;function Xe(){de=Q.clientWidth||innerWidth,ve=Q.clientHeight||innerHeight,ot=Q.getBoundingClientRect().top;const e=Math.min(devicePixelRatio||1,2),t=de*e,o=ve*e,i=Math.min(1,Math.sqrt(115e4/(t*o)))*a.scale;H.resize(Math.max(320,Math.round(t*i/2)*2),Math.max(200,Math.round(o*i/2)*2))}function Ot(e){const t=performance.now();requestAnimationFrame(Ot);let o=(e-_t)/1e3||.016;_t=e,o>.5&&(o=.016);const i=Math.min(o,.034);Se+=(1/Math.max(o,.004)-Se)*.04,++Je>240&&Je%90===0&&!document.hidden&&(Se<44&&a.scale>.56?(a.scale-=.1,Xe()):Se<38&&a.nmax>4*U?a.nmax--:Se>57&&a.nmax<12*U&&a.nmax++),a.time+=i;const s=(xe.ArrowRight?1:0)-(xe.ArrowLeft?1:0),r=(xe.ArrowDown?1:0)-(xe.ArrowUp?1:0);(s||r)&&(a.px=B(a.px+s*i*420,0,de),a.py=B(a.py+r*i*420,0,ve)),s0(i);const l=-210*[1,0,-.6][a.grav];a.shake=Math.max(0,a.shake-i*.9);const d=a.shake*520;v.gravity=[Math.sin(a.time*27)*d,l+Math.abs(Math.sin(a.time*31))*d*.7,Math.cos(a.time*23)*d*.6],a.shake>0&&(a.jolt=Math.max(a.jolt||0,a.shake*1.6)),a.trap=Math.max(0,a.trap-i),v.trap=a.trap>0?1:0,a.trap>0&&(v.gravity=[0,-330,0]),a.open=B((a.open||0)+(a.trap>.25?i*6:-i*5),0,1);const p=a.pause?0:a.slow?.22:1,n=l0();let f=i*p,c=Math.ceil(f*60*n-.05);if(c>a.nmax&&(c=a.nmax,f=c/60/n),a.subdt=c?f/c:0,a.sub=c,a.simdt=f,a.simt=(a.simt||0)+f,x0(i),u.hold>=0){const b=Be(),g=_.eye.map((A,$)=>A+b[$]*u.hz);(u.moved||a.time-u.from[2]>.3)&&(u.moved=!0,v.bt[u.hold]=[B(g[0],6,46),B(g[1],6,42),B(g[2],6,34),1])}b0(i),a.pause||u0(i),u.fresh={eat:0,sweet:0,dust:0,hot:0,beam:0},a.mode==="shift"&&!a.pause&&z0(i),a.flash=Math.max(0,a.flash-i*1.5);const h=H.pick;h.x=a.px/de,h.y=a.py/ve,v.cols.forEach(b=>b.act=b.on);const m=me.createCommandEncoder();if(v.step(m,c,a.subdt,N.tw(0,1)),H.frame(m,_,{time:v.time,cat:a.cat,catTop:a.catTop,trap:a.open,flash:a.flash**2,...g0(),cur:a.cur||[0,0,0,0],curc:a.curc||[1,1,1,0]},N),N.resolve(m),me.queue.submit([m.finish()]),v.read(),H.after(),N.read(),N.cpu+=(performance.now()-t-N.cpu)*.1,a.frames=(a.frames||0)+1,a.subs=(a.subs||0)+c,N.on&&Je%15===0&&ut({fps:Se,sub:c,rate:c/Math.max(a.simdt,1e-6)}),Je%6===0&&(x("#score").textContent=Math.floor(a.score).toLocaleString(E),x("#mix").textContent=a.mix>1?"x"+a.mix:"",x("#load").style.setProperty("--l",Math.min(100,v.alive/a.cap*100)+"%")),be.i>=0){be.t-=i;const b=x("#bubble");if(be.t<=0||!u.on[be.i])b.hidden=!0,be.i=-1;else{const g=ue(be.i);g[1]+=ee[be.i].r+1;const A=n0(g);b.style.left=B(A[0],120,de-120)+"px",b.style.top=Math.max(60,A[1])+"px"}}}(async()=>{C.mute&&(z.on=!1),C.radio===!1&&(z.music=!1),V();const e=o=>{x("#fail").textContent=o,x("#fail").hidden=!1},t=navigator.gpu&&await navigator.gpu.requestAdapter({powerPreference:"high-performance"}).catch(()=>null);if(!t)return e(S().nogpu);try{me=await t.requestDevice({requiredFeatures:t.features.has("timestamp-query")?["timestamp-query"]:[]})}catch{return e(S().nogpu)}me.lost.then(o=>o.reason!=="destroyed"&&e(S().lost)),me.addEventListener("uncapturederror",o=>console.error(o.error.message)),N=new i0(me,t),v=new Ut(me,Math.ceil(49152*pe/64)*64),v.onStats=k0,a.crack={},H=new e0(me,Q,v),Ve(!!C.stats),Xe(),addEventListener("resize",Xe),j?(Ae("free"),parent.postMessage({mincik:"ready"},location.origin)):$t(),requestAnimationFrame(Ot)})()})();
