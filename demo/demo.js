/* Mıncık Market web demo */window.DEMO=["water","lava","ice","sand","oil","honey","flour","corn","jelly","slime","soap","soda","vinegar","wood","stone","cat","hole","baby"];(()=>{const xe={GAS:0,GRAIN:1,SMOOTH:2,CLEAR:3},$e={LIQ:1,BRITTLE:2,GAS:4,GRAN:8,CAT:16,BLAST:32},B=[null],k={},ie=48;function q(e,a,i,r,n){const o={key:e,tr:a,en:i,aisle:r,form:"pour",rho:1,vol:1,K:24e3,G:0,y:0,fr:0,nu:0,relax:1e4,melt:1e5,mr:1,cool:.02,cond:.5,lo:null,hi:null,ign:1e5,burn:0,bheat:0,ash:null,grav:1,tough:1.25,flags:0,sub:3,col:"#ffffff",kind:xe.SMOOTH,rough:.5,metal:0,scat:0,rad:1,absb:[0,0,0],em:0,t0:20,snd:"goo",...n};k[e]=B.length,B.push(o)}const{LIQ:Y,BRITTLE:ye,GRAN:H,CAT:Mt,BLAST:At}=$e,{GRAIN:re,SMOOTH:_,CLEAR:I}=xe;q("water","Su","Water",1,{flags:Y,nu:1,kind:I,col:"#cfeef2",absb:[.085,.024,.016],rough:.04,lo:[-1,"ice"],hi:[100,"steam"],cond:.8,snd:"liq"}),q("ice","Buz","Ice",4,{form:"cube",rho:.92,K:18e3,G:15e3,y:5200,flags:ye,tough:1.12,kind:I,col:"#e4f6ff",absb:[.07,.025,.015],scat:.09,rough:.12,t0:-18,hi:[1,"water"],cond:.5,cool:.004,snd:"crack"}),q("snow","Kar","Snow",2,{rho:.45,K:9e3,G:7e3,y:420,fr:.75,flags:H,kind:_,col:"#f4f8ff",rough:.95,t0:-8,hi:[2,"water"],cool:.002,cond:.3,snd:"soft"}),q("steam","Buhar","Steam",0,{rho:.05,flags:$e.GAS,kind:xe.GAS,col:"#eef4f6",grav:-.5,cool:.25,t0:110,snd:"air"}),q("sand","Kum","Sand",2,{rho:1.5,K:2e4,G:15e3,y:0,fr:.85,flags:H,kind:re,col:"#d9a860",rough:.9,hi:[820,"glass"],cond:.35,snd:"grain",rad:.72}),q("glass","Cam","Glass",4,{form:"ball",rho:2.2,K:19e3,G:17e3,y:5200,flags:ye,tough:1.1,nu:40,melt:700,mr:90,kind:I,col:"#dff5ea",absb:[.075,.02,.045],rough:.02,cond:.35,snd:"crack"}),q("stone","Ta\u015F","Stone",4,{form:"cube",rho:2.4,K:19e3,G:18e3,y:8200,flags:ye,tough:1.12,kind:_,col:"#77787c",rough:.85,hi:[1050,"lava"],cond:.35,snd:"crack"}),q("lava","Lav","Lava",1,{sub:4,rho:2.3,K:19e3,flags:Y,nu:38,kind:_,col:"#2b1512",rough:.7,t0:1250,lo:[610,"stone"],cool:.0016,cond:.55,em:1,snd:"goo"}),q("wood","Odun","Wood",4,{form:"plank",rho:.62,K:19e3,G:17e3,y:9e3,flags:ye,tough:1.2,kind:_,col:"#a8703c",rough:.8,ign:290,burn:.01,bheat:26,ash:"charcoal",cond:.22,snd:"wood"}),q("charcoal","K\xF6m\xFCr","Charcoal",0,{rho:.5,K:15e3,G:12e3,y:700,fr:.7,flags:H,kind:re,col:"#1f1d1f",rough:.85,ign:420,burn:.004,bheat:18,ash:"ash",cond:.3,snd:"crack",rad:1}),q("ash","K\xFCl","Ash",0,{rho:.4,K:8e3,G:5e3,y:30,fr:.55,flags:H,kind:re,col:"#a5a19e",rough:1,snd:"soft",rad:.75}),q("smoke","Duman","Smoke",0,{rho:.05,flags:$e.GAS,kind:xe.GAS,col:"#4a4648",grav:-.42,cool:.2,t0:200,snd:"air"}),q("oil","Ya\u011F","Oil",1,{rho:.8,flags:Y,nu:6,kind:I,col:"#f5c531",absb:[.012,.07,.42],rough:.03,ign:330,burn:.012,bheat:34,ash:"smoke",cond:.4,snd:"liq"}),q("honey","Bal","Honey",1,{sub:5,rho:1.35,flags:Y,nu:70,kind:I,col:"#f0981a",absb:[.02,.17,.75],scat:.05,rough:.05,hi:[190,"caramel"],cond:.3,snd:"goo"}),q("butter","Tereya\u011F\u0131","Butter",3,{form:"cube",rho:.93,K:19e3,G:1e4,y:2500,relax:90,nu:5,melt:36,mr:7,kind:_,col:"#f7d766",rough:.38,scat:.5,t0:8,cool:.008,ign:420,burn:.008,bheat:24,ash:"smoke",cond:.5,snd:"goo"}),q("choco","\xC7ikolata","Chocolate",3,{form:"bar",rho:1.2,K:19e3,G:14e3,y:5600,flags:ye,tough:1.15,nu:26,melt:38,mr:6,kind:_,col:"#4a2413",rough:.26,scat:.15,t0:16,cool:.012,hi:[260,"charcoal"],cond:.5,snd:"crack"}),q("sugar","\u015Eeker","Sugar",2,{rho:1.3,K:19e3,G:13e3,fr:.8,flags:H,kind:re,col:"#fbf7f2",rough:.35,hi:[165,"caramel"],cond:.55,snd:"grain",rad:.7}),q("caramel","Karamel","Caramel",0,{rho:1.35,K:19e3,G:12e3,y:4700,flags:ye,tough:1.15,relax:20,nu:45,melt:90,mr:45,kind:I,col:"#c25a10",absb:[.07,.36,1.1],scat:.04,rough:.05,hi:[330,"charcoal"],cond:.4,snd:"goo"}),q("flour","Un","Flour",2,{rho:.7,K:12e3,G:8e3,y:120,fr:.7,flags:H,kind:_,col:"#f3ead9",rough:1,ign:380,burn:.09,bheat:45,ash:"smoke",cond:.3,snd:"soft"}),q("dough","Hamur","Dough",3,{form:"ball",rho:1.05,K:18e3,G:5200,y:1500,relax:14,kind:_,col:"#eed9ae",rough:.7,scat:.4,hi:[150,"bread"],cond:.4,snd:"goo"}),q("bread","Ekmek","Bread",0,{rho:.42,vol:1.7,K:8e3,G:7e3,y:1900,relax:60,kind:_,col:"#c98a43",rough:.9,scat:.15,hi:[330,"charcoal"],cond:.25,snd:"soft"}),q("corn","M\u0131s\u0131r","Corn",2,{rho:1.2,K:19e3,G:14e3,fr:.6,flags:H,kind:re,col:"#f2a71b",rough:.3,hi:[165,"popcorn"],cond:.5,snd:"grain",rad:1.15}),q("popcorn","Patlam\u0131\u015F m\u0131s\u0131r","Popcorn",0,{rho:.16,vol:4.2,K:9e3,G:6e3,y:60,fr:.6,flags:H,kind:re,col:"#fff3d2",rough:.85,hi:[340,"charcoal"],cond:.12,snd:"pop",rad:1.08}),q("jelly","J\xF6le","Jelly",3,{sub:4,form:"cube",rho:1.03,K:2e4,G:4300,kind:I,col:"#f0246a",absb:[.02,.42,.2],scat:.07,rough:.05,melt:75,mr:14,nu:5,cond:.4,tough:1.5,snd:"goo"}),q("slime","Slime","Slime",3,{form:"ball",rho:1.08,K:19e3,G:3600,y:40,relax:2.4,kind:I,col:"#5fd21c",absb:[.32,.03,.6],scat:.16,rough:.06,cond:.35,tough:1.6,snd:"goo"}),q("soap","Deterjan","Dish soap",1,{rho:1.02,flags:Y,nu:18,kind:I,col:"#2aa7e0",absb:[.4,.08,.02],scat:.06,rough:.03,cond:.5,snd:"liq"}),q("foam","K\xF6p\xFCk","Foam",0,{rho:.1,vol:3,K:7e3,G:2600,y:380,relax:12,kind:_,col:"#f2f7fb",rough:.55,scat:.5,hi:[115,"steam"],cond:.1,snd:"soft"}),q("soda","Karbonat","Baking soda",2,{rho:1.1,K:16e3,G:11e3,y:40,fr:.7,flags:H,kind:_,col:"#fdfdfd",rough:.95,cond:.4,snd:"soft"}),q("vinegar","Sirke","Vinegar",1,{flags:Y,nu:1,kind:I,col:"#d9b46a",absb:[.05,.12,.3],rough:.04,hi:[102,"steam"],cond:.8,snd:"liq"}),q("acid","Lavabo a\xE7\u0131c\u0131","Drain opener",1,{rho:1.1,flags:Y,nu:1.5,kind:I,col:"#c6ff1a",absb:[.16,.01,.5],scat:.05,rough:.04,em:.16,cond:.6,snd:"liq"}),q("gold","Alt\u0131n","Gold",4,{sub:4,form:"bar",rho:4.6,K:2e4,G:14e3,y:4600,relax:200,nu:4,melt:480,mr:40,kind:_,col:"#ffbe3d",rough:.2,metal:1,cond:1,cool:.002,snd:"metal"}),q("rubber","Lastik","Rubber",4,{sub:5,form:"ball",rho:1.05,K:21e3,G:1e4,kind:_,col:"#e2432a",rough:.5,tough:1.8,ign:360,burn:.006,bheat:26,ash:"smoke",cond:.15,snd:"rubber"}),q("powder","Barut","Gunpowder",2,{rho:1,K:17e3,G:12e3,fr:.7,flags:H,kind:re,col:"#3a3a40",rough:.7,hi:[210,"blast"],cond:.5,snd:"grain",rad:.72}),q("blast","Patlama","Blast",0,{rho:.5,vol:5.5,K:21e3,flags:At,kind:_,col:"#ffcf6a",t0:900,em:1,cond:1,snd:"air"}),q("nitro","S\u0131v\u0131 azot","Liquid nitrogen",1,{rho:.8,flags:Y,nu:.6,kind:I,col:"#dfeaff",absb:[.05,.03,.01],scat:.08,rough:.05,t0:-196,hi:[-120,"smokeless"],cool:.0012,cond:1,snd:"liq"}),q("smokeless","So\u011Fuk sis","Cold fog",0,{rho:.05,flags:$e.GAS,kind:xe.GAS,col:"#dfeaf5",grav:.1,cool:.2,t0:-80,snd:"air"}),q("cement","\xC7imento","Cement",2,{rho:1.4,K:17e3,G:12e3,y:30,fr:.75,flags:H,kind:_,col:"#9a9d9b",rough:1,cond:.35,snd:"soft"}),q("candy","Patlayan \u015Feker","Popping candy",2,{rho:1.2,K:18e3,G:12e3,fr:.7,flags:H,kind:re,col:"#c23bd6",rough:.2,hi:[140,"caramel"],cond:.4,snd:"pop",rad:.85}),q("ksand","Kinetik kum","Kinetic sand",3,{form:"cube",rho:1.4,K:19e3,G:13e3,y:1750,fr:.35,relax:120,kind:_,col:"#4f7fd9",rough:.95,hi:[820,"glass"],cond:.3,snd:"soft"}),q("salt","Tuz","Salt",2,{rho:1.5,K:19e3,G:13e3,fr:.8,flags:H,kind:re,col:"#f0f3f5",rough:.3,cond:.4,snd:"grain",rad:.62}),q("monday","Pazartesi","Monday",5,{rho:3,K:17e3,G:6e3,y:700,relax:5,kind:_,col:"#5c6670",rough:.92,grav:1.3,cond:.1,snd:"goo"}),q("upjam","Yukar\u0131 Re\xE7eli","Up Jam",5,{rho:.9,flags:Y,nu:40,kind:I,col:"#7a3cff",absb:[.22,.5,.03],scat:.08,rough:.05,grav:-.55,cond:.3,snd:"goo"}),q("midas","Midas Kremi","Midas Cream",5,{sub:4,form:"ball",rho:1.2,K:18e3,G:3e3,y:220,relax:20,kind:_,col:"#ffe9b0",rough:.25,metal:.35,scat:.3,cond:.4,snd:"goo"}),q("cat","S\u0131v\u0131 Kedi","Liquid Cat",5,{form:"ball",rho:1,K:17e3,G:1700,y:90,relax:3,nu:14,kind:_,flags:Mt,col:"#ee8a2c",rough:1,t0:38,cool:.05,cond:.05,snd:"cat",tough:1.6}),q("gossip","Dedikodu","Gossip",5,{rho:1,flags:Y,nu:3,kind:I,col:"#ff7bd0",absb:[.03,.3,.06],scat:.12,rough:.05,em:.1,cond:.3,snd:"liq"}),q("yester","D\xFCn","Yesterday",5,{rho:1,flags:Y,nu:9,kind:I,col:"#b88a5a",absb:[.1,.2,.36],scat:.14,rough:.2,cond:.3,snd:"liq"}),q("silence","Sessizlik","Silence",5,{form:"cube",rho:.9,K:15e3,G:6e3,y:900,relax:8,kind:_,col:"#111319",rough:1,cond:.02,snd:"none"});const N=[],V={};function y(e,a,i,r,n,o){let l=V[e];l===void 0&&(l=V[e]=N.length,N.push({key:e,a:[].concat(a)[0],b:[].concat(i)[0],tr:n,en:o,pairs:[],phase:!1}));for(const c of[].concat(a))for(const p of[].concat(i))c!==p&&N[l].pairs.push({a:c,b:p,o:r})}const p0=["stone","glass","wood","ice","gold","rubber","bread","charcoal"],Pe=["water","vinegar"];y("obsid","lava","water",{A:"stone",pa:.1,B:"steam",pb:.3},"Lav suda ta\u015F kesildi, su buhar oldu.","Lava froze to stone. The water left as steam."),y("wetsand","sand","water",{wa:.35,B:0,pb:.05},"Islak kum: art\u0131k kale tutar.","Wet sand. It holds a castle now."),y("wetash",["ash","charcoal"],"water",{wa:.3,B:0,pb:.02},"K\xFCl suyu i\xE7ti, \xE7amura d\xF6nd\xFC.","The ash drank the water and turned to mud."),y("wetwood","wood","water",{wa:.05,B:0,pb:.002},"Odun \u0131sland\u0131. Kolay yanmaz.","Damp wood. It will not catch easily."),y("snowmelt","snow","water",{A:"water",pa:.006},"Kar suda eridi.","Snow melted into the water."),y("snowlava",["snow","ice"],"lava",{A:"steam",pa:.25,hb:-30},"Kar lav\u0131 g\xF6r\xFCnce suyu atlad\u0131, buhar oldu.","Snow met lava and skipped the water part."),y("saltice",["ice","snow"],"salt",{A:"water",pa:.05,B:0,pb:.02,ha:-1},"Tuz buzu \xE7\xF6zd\xFC. Belediye onayl\u0131 y\xF6ntem.","Salt ate the ice, as road crews know."),y("brine","salt",Pe,{A:0,pa:.035},"Tuz suda kayboldu.","The salt vanished into the water."),y("syrup","sugar",Pe,{A:0,pa:.02,B:"honey",pb:.006},"\u015Eekerli su koyula\u015Ft\u0131: \u015Ferbet.","Sugar water thickened into syrup."),y("sandglass",["sand","ksand"],"lava",{A:"glass",pa:.03,T:420},"Kum lavda cama d\xF6nd\xFC.","Sand turned to glass in the lava."),y("dough","flour","water",{A:"dough",pa:.12,B:0,pb:.05},"Un ve su: hamur tuttu.","Flour and water. You have dough."),y("knead","flour","dough",{A:"dough",pa:.006},"Hamur kalan unu toplad\u0131.","The dough picked up the loose flour."),y("roux","flour",["butter","oil"],{A:"dough",pa:.04,B:0,pb:.03},"Un ya\u011F\u0131 emdi, hamur oldu.","The flour soaked up the fat."),y("oobleck","flour","slime",{A:"dough",pa:.03},"Slime una buland\u0131.","The slime got floured."),y("foam","soap",Pe,{A:"foam",pa:.05,B:"foam",pb:.012},"Deterjan ve su: k\xF6p\xFCk da\u011F\u0131.","Soap plus water. A hill of foam."),y("degrease","soap",["oil","butter"],{A:"foam",pa:.05,B:"foam",pb:.05},"Deterjan ya\u011F\u0131 s\xF6kt\xFC.","The soap cut the grease."),y("defoam","foam",["salt","oil","acid"],{A:0,pa:.08},"K\xF6p\xFCk s\xF6nd\xFC.","The foam gave up."),y("volcano","soda","vinegar",{A:"foam",pa:.16,B:"foam",pb:.12,ka:60},"Karbonat ve sirke: okul yanarda\u011F\u0131.","Baking soda and vinegar. A school volcano."),y("neutral","soda","acid",{A:"foam",pa:.16,B:"water",pb:.14,ha:6},"Karbonat asidi susturdu.","Baking soda calmed the acid."),y("acidstone",["stone","cement"],"acid",{A:0,pa:.045,B:0,pb:.009,ha:2},"Asit ta\u015F\u0131 yedi.","Acid ate the stone."),y("acidwood",["wood","bread","dough","popcorn","corn","flour","sugar"],"acid",{A:"charcoal",pa:.03,B:0,pb:.012,ha:5},"Asit onu k\xF6m\xFCre \xE7evirdi.","Acid turned it to char."),y("acidsoft",["jelly","slime","butter","choco","rubber","caramel","honey","candy","ash","charcoal"],"acid",{A:0,pa:.035,B:0,pb:.012},"Asit eritti ge\xE7ti.","Dissolved without a word."),y("acidwater","acid","water",{A:"water",pa:.01,ha:14,hb:14},"Asit suland\u0131 ve \u0131s\u0131nd\u0131.","The acid got diluted, and hot."),y("acidglass","glass","acid",{ha:0,pa:0},"Asit cama hi\xE7bir \u015Fey yapamad\u0131. Bu y\xFCzden \u015Fi\u015Fesi cam.","Acid did nothing to glass. That is why the bottle is glass."),y("acidgold","gold","acid",{ha:0,pa:0},"Alt\u0131n asitten etkilenmedi.","Gold did not notice the acid."),y("oilwater","oil","water",{pa:0},"Ya\u011F suyun \xFCst\xFCnde kald\u0131.","Oil floats on water."),y("oilfire","water","oil",{A:"steam",pa:.5,T:90,ka:60},"Yanan ya\u011Fa su d\xF6kt\xFCn. Yapma demi\u015Flerdi.","Water on burning oil. You were warned."),y("oillava","oil","lava",{ha:60,pa:0},"Ya\u011F lavda parlad\u0131.","Oil flared up on the lava."),y("woodlava","wood","lava",{ha:34,pa:0},"Odun lavda tutu\u015Ftu.","Wood caught fire on the lava."),y("goldlava","gold","lava",{ha:14,pa:0},"Alt\u0131n lavda eridi.","Gold melted in the lava."),y("jellylava",["jelly","slime"],"lava",{A:"smoke",pa:.05,ha:8},"J\xF6le lavda c\u0131zlad\u0131.","Jelly sizzled on the lava."),y("icelava","lava",["ice","nitro"],{A:"stone",pa:.12},"Lav so\u011Fuktan ta\u015F kesildi.","The cold turned lava to stone."),y("honeywater","honey","water",{A:"water",pa:.004},"Bal suda yava\u015F yava\u015F \xE7\xF6z\xFCld\xFC.","Honey slowly gave in to the water."),y("honeyflour","flour","honey",{A:"dough",pa:.03,B:0,pb:.015},"Ball\u0131 hamur.","Honey dough."),y("chocomilk","choco","honey",{ha:.4,pa:0},"Ball\u0131 \xE7ikolata. Di\u015F\xE7i be\u011Fendi.","Honey chocolate. The dentist approves."),y("fondue","marsh","choco",{},"",""),y("caramelcorn","popcorn",["caramel","honey"],{wa:.5,pa:0},"Karamelli patlam\u0131\u015F m\u0131s\u0131r.","Caramel popcorn."),y("cement","cement","water",{A:"stone",pa:.01,B:0,pb:.03,wa:.3},"\xC7imento prizini ald\u0131: beton.","The cement set. That is concrete."),y("cementsand","sand","cement",{pa:0},"Kum ve \xE7imento: su bekliyor.","Sand and cement, waiting for water."),y("damp","powder",Pe,{wa:.4,B:0,pb:.01},"Islak barut. Patlamaz.","Wet gunpowder. No bang."),y("bang","powder","lava",{A:"blast",pa:.4},"Barut lava de\u011Fdi. BAM.","Gunpowder touched lava. BANG."),y("crackle","candy",["water","vinegar","honey","soap","jelly","slime"],{A:0,pa:.035,ka:130,kb:40},"Patlayan \u015Feker \xE7\u0131t\u0131rdad\u0131.","The popping candy crackled."),y("flash",["water","vinegar","soap"],"nitro",{A:"ice",pa:.1,B:"smokeless",pb:.06,ha:-20},"Azot suyu an\u0131nda dondurdu.","Nitrogen froze the water at once."),y("brittlefrost",["jelly","slime","rubber","butter","honey"],"nitro",{ha:-30,pa:0},"Azotta dondu, art\u0131k k\u0131r\u0131l\u0131r.","Frozen stiff. It will shatter now."),y("slimesand","sand",["slime","honey"],{A:"ksand",pa:.015,B:0,pb:.004},"Kum yap\u0131\u015Fkana buland\u0131: kinetik kum.","Sticky sand. That is kinetic sand."),y("slimesalt","slime",["salt","vinegar"],{A:"water",pa:.015},"Slime tuzu sevmedi, suyunu sald\u0131.","Slime hates salt. It let its water go."),y("goldice","ice","gold",{ha:.5,pa:0},"Alt\u0131n buzu el gibi \u0131s\u0131tt\u0131.","Gold warmed the ice like a hand.");const h0=e=>e!=="cat",Me=B.slice(1).filter(e=>e.aisle<5&&!["steam","smoke","smokeless","blast"].includes(e.key)).map(e=>e.key);y("midas",Me.filter(e=>e!=="gold"&&e!=="lava"),"midas",{A:"gold",pa:.09,B:0,pb:.003},"Midas dokundu, alt\u0131n oldu.","Midas touched it. Gold."),y("midaslava","lava","midas",{A:"gold",pa:.05,B:0,pb:.01},"Lav alt\u0131na d\xF6nd\xFC. H\xE2l\xE2 s\u0131cak.","The lava turned to gold. Still hot."),y("gossip","gossip",Me,{A:"*",pa:.02},"Dedikodu duydu\u011Fu \u015Feye d\xF6n\xFC\u015Ft\xFC.","Gossip became what it heard."),y("gossipodd","gossip",["monday","upjam","midas"],{A:"*",pa:.01},"Dedikodu tuhaf reyona kar\u0131\u015Ft\u0131.","Gossip reached the odd aisle."),y("monday",Me,"monday",{pa:0,fx:-1},"Pazartesi de\u011Fdi, her \u015Fey a\u011F\u0131rla\u015Ft\u0131.","Monday touched it. Everything got heavier."),y("upjam",Me,"upjam",{pa:0,fx:1},"Yukar\u0131 Re\xE7eli s\xFCr\xFCld\xFC, yer \xE7ekimi vazge\xE7ti.","Up Jam applied. Gravity gave up."),y("truce","upjam","monday",{A:0,pa:.03,B:0,pb:.03},"Pazartesi ile Yukar\u0131 Re\xE7eli berabere kald\u0131.","Up Jam and Monday cancelled out."),y("catwater","cat",["water","vinegar","soap","nitro","acid"],{flee:1},"Kedi \u0131slanmay\u0131 reddetti.","The cat refused to get wet."),y("catlava","cat","lava",{flee:.6},"Kedi lava bak\u0131p uzakla\u015Ft\u0131.","The cat looked at the lava and left."),y("catmidas","midas","cat",{pa:0},"Kedi alt\u0131n olmaya tenezz\xFCl etmedi.","The cat declined to become gold."),y("catmonday","cat","monday",{pa:0},"Kedi i\xE7in her g\xFCn pazar.","For the cat every day is Sunday."),y("catgossip","gossip","cat",{A:"cat",pa:.02},"Dedikodu kediye d\xF6n\xFC\u015Ft\xFC. Art\u0131k iki kat kedi.","Gossip became cat. Now there is more cat."),y("catbutter","butter","cat",{A:0,pa:.004},"Kedi tereya\u011F\u0131n\u0131 yalad\u0131.","The cat licked the butter."),y("silence",Me,"silence",{still:1},"Sessizlik de\u011Fdi, k\u0131p\u0131rt\u0131 kesildi.","Silence touched it. It went still."),y("catsilence","cat","silence",{pa:0},"Kedi sessizli\u011Fe m\u0131rlad\u0131.","The cat purred at the silence.");const st={ash:"wood",charcoal:"wood",glass:"sand",bread:"dough",dough:"flour",popcorn:"corn",caramel:"sugar",ice:"water",foam:"soap",stone:"lava",gold:"midas",ksand:"sand"};for(const e in st)y("back",e,"yester",{A:st[e],pa:.05,B:0,pb:.012,cool:1},"D\xFCn de\u011Fdi, eski h\xE2line d\xF6nd\xFC.","Yesterday touched it. It went back.");y("backmonday","monday","yester",{A:"foam",pa:.16,B:0,pb:.004},"Pazartesinin d\xFCn\xFC pazard\u0131.","The day before Monday was Sunday."),y("gossipyester","gossip","yester",{A:0,pa:.04,B:0,pb:.04},"D\xFCnk\xFC dedikodu kimseyi ilgilendirmedi.","Nobody cares about old gossip."),N.splice(V.fondue,1),delete V.fondue,N.forEach((e,a)=>V[e.key]=a);const St=[["p_boil","water","steam","Su kaynad\u0131.","The water boiled."],["p_freeze","water","ice","Su dondu.","The water froze."],["p_melt","ice","water","Buz eridi.","The ice melted."],["p_snow","snow","water","Kar eridi.","The snow melted."],["p_glass","sand","glass","Kumu alevle cama \xE7evirdin.","You torched sand into glass."],["p_magma","stone","lava","Ta\u015F yeniden lav oldu.","Stone went back to lava."],["p_rock","lava","stone","Lav kendi kendine so\u011Fudu.","The lava cooled on its own."],["p_caramel","sugar","caramel","\u015Eeker karamelle\u015Fti.","Sugar caramelised."],["p_honey","honey","caramel","Bal karamelle\u015Fti.","Honey caramelised."],["p_bread","dough","bread","Hamur pi\u015Fti: ekmek.","The dough baked. Bread."],["p_pop","corn","popcorn","M\u0131s\u0131r patlad\u0131.","The corn popped."],["p_burnbread","bread","charcoal","Ekmek yand\u0131. Kapan\u0131\u015Fta olur b\xF6yle.","You burnt the bread."],["p_burnchoco","choco","charcoal","\xC7ikolata yand\u0131. Yaz\u0131k.","You burnt the chocolate. Shame."],["p_blast","powder","blast","Barut patlad\u0131.","The gunpowder went off."],["p_wood","wood","charcoal","Odun yand\u0131, k\xF6m\xFCr kald\u0131.","The wood burned down to charcoal."],["p_ash","charcoal","ash","K\xF6m\xFCr k\xFCle d\xF6nd\xFC.","Charcoal burned to ash."],["p_oil","oil","smoke","Ya\u011F yand\u0131, duman att\u0131.","The oil burned off in smoke."],["p_flour","flour","smoke","Un tozu parlad\u0131.","The flour dust flashed."],["p_rubber","rubber","smoke","Lastik yand\u0131. Cam\u0131 a\xE7.","Burning rubber. Open a window."],["p_rain","steam","water","Buhar yo\u011Fu\u015Fup geri ya\u011Fd\u0131.","The steam condensed and rained back."],["p_ksand","ksand","glass","Kinetik kum cam oldu.","Kinetic sand became glass."],["p_foam","foam","steam","K\xF6p\xFCk kurudu.","The foam dried out."],["p_butter","butter","smoke","Tereya\u011F\u0131 yand\u0131.","The butter burned."],["p_nitro","nitro","smokeless","Azot kaynay\u0131p sise d\xF6nd\xFC.","The nitrogen boiled off into fog."],["p_burncorn","popcorn","charcoal","Patlam\u0131\u015F m\u0131s\u0131r yand\u0131. B\xFCt\xFCn reyon kokacak.","Burnt popcorn. The whole aisle will know."],["p_candy","candy","caramel","Patlayan \u015Feker eridi.","The popping candy melted."],["p_burncaramel","caramel","charcoal","Karamel yand\u0131.","The caramel burned."]];for(const[e,a,i,r,n]of St)V[e]=N.length,N.push({key:e,a,b:null,to:i,tr:r,en:n,pairs:[],phase:!0});const oe=[{key:"bowl",tr:"Bowling topu",en:"Bowling ball",r:4.2,m:1400},{key:"duck",tr:"Lastik \xF6rdek",en:"Rubber duck",r:3.6,m:34},{key:"beach",tr:"Plaj topu",en:"Beach ball",r:5,m:40},{key:"hole",tr:"Kara delik",en:"Black hole",r:2.6,m:4e3},{key:"super",tr:"S\xFCper k\xFCtleli kara delik",en:"Supermassive black hole",r:9,m:1e6},{key:"pulsar",tr:"Pulsar",en:"Pulsar star",r:1.9,m:2500},{key:"nuke",tr:"Atom bombas\u0131",en:"Nuclear bomb",r:4.6,m:700},{key:"coughb",tr:"\xD6ks\xFCren bomba",en:"Coughing bomb",r:4.6,m:700},{key:"baby",tr:"\xD6ks\xFCren bebek",en:"Coughing baby",r:4.4,m:330},{key:"ant",tr:"\xD6lmekte olan kar\u0131nca",en:"Dying ant",r:2.4,m:60}],w={};oe.forEach((e,a)=>w[e.key]=a);const Ct=[["bheat","hole",null,"Kara delik malzemeyi yuttu ve b\xFCy\xFCd\xFC.","The black hole ate the stock and grew."],["bhtoy","hole","duck","Kara delik bir oyuncak yuttu.","The black hole ate a toy."],["bhbaby","hole","baby","Bebek \xF6ks\xFCrd\xFC, kara delik buharla\u015Ft\u0131.","The baby coughed. The black hole evaporated."],["merge","hole","super","B\xFCy\xFCk delik k\xFC\xE7\xFC\u011F\xFC yuttu. K\xFCtle\xE7ekim dalgas\u0131 ge\xE7ti.","The big hole ate the small one. A gravitational wave went by."],["burp","super",null,"S\xFCper k\xFCtleli kara delik reyonu bitirdi ve ge\u011Firdi.","The supermassive black hole finished the aisle and burped."],["pulse","pulsar",null,"Pulsar \u0131\u015F\u0131n\u0131 malzemeyi kavurdu.","The pulsar beam cooked something."],["nuked","nuke",null,"Atom bombas\u0131 patlad\u0131. Reyon yenilenecek.","The bomb went off. The aisle will be restocked."],["chain","nuke","lava","Bomba \u0131s\u0131dan kendi kendine kuruldu.","The heat armed the bomb by itself."],["bcough","coughb",null,"Bomba \xF6ks\xFCrd\xFC. O kadar.","The bomb coughed. That was all."],["babyc","baby",null,"Bebek \xF6ks\xFCrd\xFC.","The baby coughed."],["dusty","baby","flour","Toz ve duman bebe\u011Fi daha \xE7ok \xF6ks\xFCrtt\xFC.","Dust and smoke made the baby cough more."],["versus","baby","nuke","\xD6ks\xFCren bebek, atom bombas\u0131na kar\u015F\u0131: bebek kazand\u0131.","Coughing baby against nuclear bomb: the baby won."],["duet","baby","coughb","Bebek ve bomba s\u0131rayla \xF6ks\xFCrd\xFC.","The baby and the bomb coughed in turns."],["ant","ant",null,"Kar\u0131nca son s\xF6zlerini s\xF6yledi. Yine.","The ant said its last words. Again."],["antsugar","ant","sugar","Kar\u0131nca \u015Fekeri g\xF6r\xFCnce iyile\u015Fti.","The ant saw sugar and recovered."],["catbh","cat","hole","Kara delik kediyi denedi ve geri verdi.","The black hole tried the cat and gave it back."]];for(const[e,a,i,r,n]of Ct)V[e]=N.length,N.push({key:e,a,b:i,tr:r,en:n,pairs:[],toy:!0});function Lt(){const a=new Float32Array(ie*36),i=(r,n)=>{const o=N.findIndex(l=>l.phase&&l.a===r&&l.to===n);return o<0?0:o+1};return B.forEach((r,n)=>{if(!r)return;const o=[1,3,5].map(c=>Math.pow(parseInt(r.col.substr(c,2),16)/255,2.2)),l=c=>c?k[c]+64*i(r.key,c):0;a.set([r.rho,r.vol,r.K,r.G,r.y,r.fr,r.nu,r.relax,r.melt,r.mr,r.cool,r.cond,r.lo?r.lo[0]:-1e5,r.lo?l(r.lo[1]):0,r.hi?r.hi[0]:1e5,r.hi?l(r.hi[1]):0,r.ign,r.burn,r.bheat,l(r.ash),r.grav,r.tough,r.t0,r.flags,...o,r.kind,r.rough,r.metal,r.scat,r.rad,...r.absb,r.em],n*36)}),a}function Bt(){const e=new Float32Array(ie*ie*8),a=(i,r,n,o,l,c,p,s,d,f)=>{const h=(k[i]*ie+k[r])*8;e.set([o===void 0?-1:o==="*"?-2:o===0?0:k[o],l||0,c===void 0?-1e5:c,p||0,n+1,s||0,d||0,f||0],h)};return N.forEach((i,r)=>{for(const{a:n,b:o,o:l}of i.pairs)a(n,o,r,l.A,l.pa,l.T,l.ha,l.wa,l.ka,(l.fx||0)+(l.flee?10:0)+(l.still?20:0)+(l.cool?30:0)),(l.B!==void 0||l.hb||l.wb||l.kb)&&a(o,n,r,l.B,l.pb,l.T,l.hb,l.wb,l.kb,0)}),e}const Ue=[],_e=[],Oe={fast:1,fine:1.25,finer:1.5,finest:1.75},We=Oe[localStorage.getItem("mincik-q")]?localStorage.getItem("mincik-q"):"fast",D=Oe[We],se=D**3,Ee=52,Ne=48,Ie=40,Ye=e=>Math.ceil(e*D/4)*4,Ke=Ye(Ee),Ve=Ye(Ne),Re=Ye(Ie),X=Ke*Ve*Re,Gt=4,le=4,ne={x0:4,x1:48,y0:le,y1:47,z0:4,z1:36},lt=Math.ceil(4096*se/64)*64,U=384,ce=6,G=10,m0=1/600,$t=Math.round(65536*se),ct=`
const NX=${Ke}; const NY=${Ve}; const NZ=${Re}; const CELLS=${X}u; const GH=${D.toFixed(4)}; const WN=vec3f(${Ee}.0,${Ne}.0,${Ie}.0); const PPC=${Gt}.0; const NMAT=${ie}u;
const LO=vec3f(4.0,4.0,4.0); const HI=vec3f(48.0,47.0,36.0);
struct P { x:vec3f, m:f32, v:vec3f, T:f32, c0:vec3f, J:f32, c1:vec3f, aux:f32, c2:vec3f, seed:f32, b0:vec4f, b1:vec4f }
struct Mat { rho:f32, vol:f32, K:f32, G:f32, y:f32, fr:f32, nu:f32, relax:f32, melt:f32, mr:f32, cool:f32, cond:f32,
  tlo:f32, mlo:f32, thi:f32, mhi:f32, ign:f32, burn:f32, bheat:f32, ash:f32, grav:f32, tough:f32, t0:f32, flags:f32,
  col:vec3f, kind:f32, rough:f32, metal:f32, scat:f32, rad:f32, absb:vec3f, em:f32 }
struct Col { p:vec4f, s:vec4f, v:vec4f, q:vec4f }   // pos,type | size,yaw | vel,spin | friction,active
struct U { a:vec4f, grav:vec4f, hand:vec4f, handv:vec4f, heat:vec4f, heatp:vec4f, vac:vec4f, n:vec4u, col:array<Col,${ce}>, bt:array<vec4f,${G}>, bs:array<vec4f,${G}>, bl0:vec4f, bl1:vec4f }
struct Body { x:vec3f, r:f32, v:vec3f, m:f32, q:vec4f, w:vec3f, kind:f32 }
@group(0) @binding(0) var<uniform> u:U;
@group(0) @binding(5) var<uniform> mats:array<Mat,${ie}>;
// particles are sorted by 4x4x4 cell blocks, so a workgroup's particles share one small node tile in p2g
fn ckey(c:vec3i)->u32 { let b=c/4; let l=c%4; return u32((b.x+${Ke/4}*(b.z+${Re/4}*b.y))*64+l.x+4*(l.z+4*l.y)); }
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
`,Pt=ct+`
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
const FX=${$t}.0;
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
    if(k<5u){ if(l<bo.r+0.5){ if(cat){ hit(${V.catbh+1}u); p.v=(p.x-bo.x)*60.0; } else { atomicAdd(&stats[260],1u); p.m=0.0; A[i]=p; return; } } }
    else if(k==5u){ let ax=pulsarAx(u.a.y); let d=p.x-bo.x; let s=dot(d,ax); if(length(d-ax*s)<1.4+abs(s)*0.10){ p.T+=60.0*ts; atomicAdd(&stats[265],1u); } if(l<bo.r+1.5){ p.T+=20.0*ts; } }
    else if(l<bo.r+1.6){
      if(k==6u&&p.T>280.0){ atomicAdd(&stats[263],1u); }
      if(k==8u&&(mt.kind<0.5||p.m==${k.flour}.0||p.m==${k.ash}.0||p.m==${k.cement}.0)){ atomicAdd(&stats[262],1u); }
      if(k==9u&&(p.m==${k.sugar}.0||p.m==${k.honey}.0||p.m==${k.caramel}.0||p.m==${k.candy}.0)){ atomicAdd(&stats[261],1u); } } }
  if(u.heatp.y>0.0&&u.bl0.w>0.0){ let f=1.0-length(p.x-u.bl0.xyz)/u.bl1.w; if(f>0.0){ p.T+=u.heatp.y*f*ts; p.b1.z=0.0; if(p.aux<0.5&&has(mt.flags,2u)){p.aux=2.0;} } }
  // burning needs air and a dry surface
  if(p.T>mt.ign&&p.b1.z<0.35&&dens<0.98){
    atomicAdd(&stats[259],1u);
    p.T=min(p.T+mt.bheat*ts,980.0);
    if(rnd()<mt.burn*ts){ let c2=u32(mt.ash); hit(c2/64u); p=turnTo(p,f32(c2%64u)); p.T=max(p.T,430.0*rnd()+150.0); mt=mats[u32(p.m)]; }
  }
  if(p.T>mt.thi){
    let c2=u32(mt.mhi); let ch=select(0.07,0.022,mt.vol<1.01&&p.m==${k.corn}.0);
    if(rnd()<ch*ts*(1.0+step(${k.powder}.0-0.5,p.m)*step(p.m,${k.powder}.5)*9.0)){ hit(c2/64u); let was=p.m; p=turnTo(p,f32(c2%64u));
      if(was==${k.corn}.0){ p.v+=vec3f(rnd()*70.0-35.0,55.0+rnd()*75.0,rnd()*70.0-35.0); } }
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
    let old=p.aux>2.2+p.seed*4.0||(p.m==${k.steam}.0&&p.T<42.0);
    if(old){ if(p.m==${k.steam}.0&&p.seed<0.4){ hit(${N.findIndex(e=>e.key==="p_rain")+1}u); p=turnTo(p,${k.water}.0); p.T=40.0; } else { p.m=0.0; } }
  } else if(has(mt.flags,32u)){
    p.aux+=ts/60.0; if(p.aux>0.13){ if(p.seed<0.5){ p=turnTo(p,${k.smoke}.0); p.T=260.0; } else { p.m=0.0; } }
  } else if(p.aux>1.5){ p.aux=1.0; atomicAdd(&stats[320u+u32(p.m)],1u); }
  if(p.x.y<3.2||any(p.x!=p.x)||p.J!=p.J){ p.m=0.0; }
  let m=u32(p.m);
  if(m>0u){
    atomicAdd(&stats[m],1u); atomicAdd(&stats[48u+m],u32(max(p.T+273.0,0.0)*0.25)); atomicMax(&stats[96u+m],u32(p.x.y*16.0));
    atomicAdd(&stats[272u+m],u32(min(length(p.v),220.0)));
    if(!has(mt.flags,4u)){ atomicMax(&stats[96],u32(min(length(p.v),400.0)*16.0)); }   // fastest particle, for the time step
    if(m==${k.cat}u){ atomicAdd(&stats[256],u32(p.x.x*8.0)); atomicAdd(&stats[257],u32(p.x.y*8.0)); atomicAdd(&stats[258],u32(p.x.z*8.0)); }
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
    var y=mt.y*sf; var fr=mt.fr; var rel=mt.relax;
    if(gran){ y+=p.b1.z*900.0; }
    if(brit){ if(hurt){ y=20.0; fr=0.7; rel=1e4; }
      else { let ys=select(mt.y,2600.0,mt.y==0.0||(cold&&!has(mt.flags,2u)))*max(sf,0.05);
        // damage builds up with how far and how long the stress goes past the limit; it breaks at 0.5, so a short knock only chips the edges
        let over=select(0.0,max(sn/(ys+0.25*pr)-1.0,0.0),sf>0.9)+max((p.J-1.0)/(mt.tough-1.0)-1.6,0.0);
        p.aux+=over*40.0*dt; if(p.aux>=0.5){ p.aux=2.0; } y=ys; fr=0.25; rel=300.0; } }
    if(mt.y>0.0||gran||brit){ let sy=y+fr*pr; if(sn>sy){ let k=(sy+(sn-sy)*exp(-rel*dt))/sn; s=s*k; } }
    if((gran||(brit&&hurt))&&p.J>1.0){ p.J=1.0; let ke=clamp(p.b1.z*1.2,0.0,1.0)*step(0.5,f32(gran)); s=s*ke; }
    else if(p.J>mt.tough){ p.J=mix(p.J,1.0,0.02); s=s*0.98; }
    p.b0=vec4f(ie+s[0][0],ie+s[1][1],ie+s[2][2],s[1][0]); p.b1=vec4f(s[2][0],s[2][1],p.b1.zw);
    let l2=ie; if(l2>4.0){ p.b0=vec4f(p.b0.xyz/l2,p.b0.w/l2); p.b1=vec4f(p.b1.xy/l2,p.b1.zw); }
  }
  let fxg=p.b1.w; var gs=mt.grav; if(!has(mt.flags,16u)){ gs+=select(0.8,1.9,fxg>0.0)*-fxg; }
  v+=(u.grav.xyz*gs+pull(p.x))*dt; if(fxg<-0.05){ v*=1.0+fxg*0.012; }
  p.v=v; p.c0=C[0]; p.c1=C[1]; p.c2=C[2];
  let lo=select(LO,vec3f(4.0,1.6,4.0),u.grav.w>0.5); p.x=clamp(p.x,lo+0.02+0.05*p.seed,HI-0.02-0.05*p.seed);
  A[i]=p; return p;
}
`;class _t{constructor(a,i){this.dev=a,this.max=i,this.frame=0,this.time=0;const r=GPUBufferUsage,n=(s,d)=>a.createBuffer({size:s,usage:d}),o=r.STORAGE|r.COPY_DST|r.COPY_SRC;this.usize=128+ce*64+G*32+32,this.buf={0:n(this.usize,r.UNIFORM|r.COPY_DST),1:n(i*112,o),2:n(i*112,o),3:n(X*16,o),4:n(X*16,o),5:n(ie*144,r.UNIFORM|r.COPY_DST),6:n(ie*ie*32,o),7:n(X*8,o),8:n((X+Math.ceil(X/256)+64)*4,o),9:n(32,o),10:n(U*4,o),11:n(lt*32,o),12:n(G*64,o),13:n(512,o),14:n(32,o|r.INDIRECT)},a.queue.writeBuffer(this.buf[5],0,Lt()),a.queue.writeBuffer(this.buf[6],0,Bt());const l=new Float32Array(G*16);oe.map(s=>[s.r,s.m]).forEach(([s,d],f)=>{l[f*16+3]=s,l[f*16+7]=d,l[f*16+11]=1,l[f*16+15]=0}),a.queue.writeBuffer(this.buf[12],0,l);const c=a.createShaderModule({code:Pt}),p={spawn:[0,1,5,9,11],spawnArgs:[0,9],mkInd:[9,14],clearCnt:[7],count:[1,7,9],scan1:[7,8],scan2:[8,9],scan3:[8],scatter:[0,1,2,7,8],react:[0,1,2,5,6,7,8,9,10,12],p2g:[0,1,3,5,9],gridUp:[0,3,4,12,13],bodyUp:[0,12,13],g2p:[0,1,4,5,9,12],g2p2g:[0,1,3,4,5,9,12]};this.k={};for(const s in p){const d=a.createComputePipeline({layout:"auto",compute:{module:c,entryPoint:s}});this.k[s]={pipe:d,bg:a.createBindGroup({layout:d.getBindGroupLayout(0),entries:p[s].map(f=>({binding:f,resource:{buffer:this.buf[f]}}))})}}this.ring=[0,1,2].map(()=>({busy:!1,b:n(U*4+256+G*64+64,r.COPY_DST|r.MAP_READ)})),this.uf=new Float32Array(this.usize/4),this.uu=new Uint32Array(this.uf.buffer),this.queue=[],this.alive=0,this.upper=0,this.sent=0,this.stats=new Uint32Array(U),this.imp=new Int32Array(64),this.bodies=new Float32Array(G*16),this.acc=new Uint32Array(U),this.onStats=null,this.gravity=[0,-210,0],this.trap=0,this.hand=[0,0,0,0],this.handv=[0,0,0,0],this.heat=[0,0,0,0],this.heatd=0,this.vac=[0,0,0,0],this.cols=Array.from({length:ce},()=>({on:0,type:1,p:[0,0,0],s:[1,1,1],yaw:0,v:[0,0,0],spin:0,fr:.3})),this.bt=oe.map(()=>[0,0,0,2]),this.bs=oe.map(()=>[0,0,0,0]),this.bl0=[0,0,0,0],this.bl1=[0,0,0,0],this.bheat=0}spawn(a){for(const i of a)this.queue.push(i)}step(a,i,r,n){const o=this.dev.queue,l=this.uf,c=i>0?this.queue.splice(0,lt):[];if(c.length){const h=new Float32Array(c.length*8);c.forEach((m,v)=>{h[v*8]=m[0],h[v*8+1]=m[1],h[v*8+2]=m[2],h[v*8+3]=m[3],h[v*8+4]=m[4]||0,h[v*8+5]=m[5]||0,h[v*8+6]=m[6]||0,h[v*8+7]=m[7]||0}),o.writeBuffer(this.buf[11],0,h)}this.frame++,this.time+=i*r,l.set([r,this.time,this.frame,i*r*60],0),l.set([...this.gravity,this.trap],4),l.set(this.hand,8),l.set(this.handv,12),l.set(this.heat,16),l.set([this.heatd,this.bheat,0,0],20),l.set(this.vac,24),this.uu.set([c.length,this.max,this.frame,this.max],28),this.cols.forEach((h,m)=>l.set([...h.p,h.type,...h.s,h.yaw,...h.v,h.spin,h.fr,h.on,h.on,h.look===void 0?0:h.look||1],32+m*16)),this.bt.forEach((h,m)=>l.set(h,32+ce*16+m*4));const p=32+ce*16+G*4;this.bs.forEach((h,m)=>l.set(h,p+m*4)),l.set(this.bl0,p+G*4),l.set(this.bl1,p+G*4+4),o.writeBuffer(this.buf[0],0,l),a.clearBuffer(this.buf[10]),a.clearBuffer(this.buf[13],0,128);const s=a.beginComputePass(n?{timestampWrites:n}:void 0),d=(h,m)=>{s.setPipeline(this.k[h].pipe),s.setBindGroup(0,this.k[h].bg),m?s.dispatchWorkgroups(m):s.dispatchWorkgroupsIndirect(this.buf[14],4)};if(i>0){c.length&&d("spawn",Math.ceil(c.length/64)),d("spawnArgs",1),d("mkInd",1),d("clearCnt",Math.ceil(X*2/256)),d("count"),d("scan1",Math.ceil(X/256/64)),d("scan2",1),d("mkInd",1),d("scan3",Math.ceil(X/256)),d("scatter",Math.ceil(Math.min(this.max,this.upper+c.length)/64)||1),d("react"),d("p2g");for(let h=0;h<i;h++)d("gridUp",Math.ceil(X/256)),d("bodyUp",1),d("g2p"),h<i-1&&d("p2g")}s.end(),this.upper=Math.min(this.max,this.upper+c.length),this.sent+=c.length;const f=i>0&&this.ring.find(h=>!h.busy);f&&(f.busy=!0,f.sent=this.sent,a.copyBufferToBuffer(this.buf[10],0,f.b,0,U*4),a.copyBufferToBuffer(this.buf[13],0,f.b,U*4,256),a.copyBufferToBuffer(this.buf[12],0,f.b,U*4+256,G*64),a.copyBufferToBuffer(this.buf[9],0,f.b,U*4+256+G*64,32),this.pending=f)}read(){const a=this.pending;a&&(this.pending=null,a.b.mapAsync(GPUMapMode.READ).then(()=>{const i=a.b.getMappedRange().slice(0);a.b.unmap(),a.busy=!1,this.stats=Float32Array.from(new Uint32Array(i,0,U),(r,n)=>n>=96&&n<144?r:Math.round(r/se)),this.imp=new Int32Array(i,U*4,64),this.bodies=new Float32Array(i,U*4+256,G*16),this.alive=new Uint32Array(i,U*4+256+G*64,1)[0],this.upper=Math.min(this.max,this.alive+this.sent-a.sent),this.onStats&&this.onStats(this)},()=>{a.busy=!1}))}}const Ae=ct+`
struct W { eye:vec4f, r:vec4f, u:vec4f, f:vec4f, res:vec4f, cat:vec4f, misc:vec4f, cur:vec4f, curc:vec4f }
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
`,Ot=Ae+`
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
`,Et=Ae+`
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
`,Nt=Ae+`
@group(0) @binding(1) var<storage,read> A:array<P>;
@group(0) @binding(26) var zPrev:texture_2d<f32>;
@group(0) @binding(7) var<storage,read> cnt:array<u32>;
struct PO { @builtin(position) p:vec4f, @location(0) q:vec2f, @location(1) @interpolate(flat) c:vec4f, @location(2) @interpolate(flat) col:vec4f, @location(3) @interpolate(flat) id:vec4f, @location(4) @interpolate(flat) wd:vec4f }
const NEAR=2.0; const FAR=600.0;
fn proj(c:vec3f,q:vec2f,r:f32)->vec4f { let d=c-w.eye.xyz; let z=dot(d,w.f.xyz); return vec4f((dot(d,w.r.xyz)+q.x*r)/w.r.w,(dot(d,w.u.xyz)+q.y*r)/w.u.w,FAR/(FAR-NEAR)*(z-NEAR),z); }
fn tint(p:P,mt:Mat)->vec3f { var c=mt.col; let s=p.seed; let m=u32(p.m);
  if(m==${k.wood}u){ c=mix(c*0.55,c*1.25,s); } else if(m==${k.rubber}u){ c=select(c,vec3f(0.93,0.88,0.80),s>0.5); }
  else if(m==${k.cat}u){ c=select(c,c*vec3f(0.55,0.38,0.25),s<0.3); c=select(c,vec3f(1.0,0.86,0.70),s>0.93); }
  else if(m==${k.lava}u){ c*=0.7+0.8*s; } else if(m==${k.gold}u){ c*=0.94+0.08*s; } else if(m==${k.bread}u){ c=mix(c*0.7,c*1.5,s*s); }
  else if(m==${k.candy}u){ c=mix(vec3f(0.75,0.04,0.55),vec3f(0.10,0.55,0.95),step(0.5,s)); c=select(c,vec3f(0.98,0.75,0.05),s>0.8); }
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
  if(m==${k.popcorn}u){ let a=atan2(q.y,q.x)+i.id.z*20.0; lob=0.80+0.13*sin(a*3.0)+0.08*sin(a*5.0+2.0); }
  else if(i.wd.x>0.5){ let a=atan2(q.y,q.x)+i.id.z*20.0; let k=PI/(3.0+floor(i.id.z*2.9)); lob=cos(k)/cos((fract(a/(2.0*k))*2.0-1.0)*k); }
  if(r2>lob*lob){ discard; }
  let h=sqrt(max(0.0,1.0-r2)); var nv=vec3f(q,h);
  if(m==${k.popcorn}u){ let f=vec3f(q*2.6,h*2.6)+i.id.z*40.0; nv=normalize(nv+0.9*vec3f(n3(f)-0.5,n3(f+7.0)-0.5,0.2)); }
  else if(i.wd.x>0.5){ let s=i.id.z*50.0; nv=normalize(vec3f(h1(s)-0.5,h1(s+1.0)-0.5,0.55)+0.25*vec3f(sign(q.x+q.y*h1(s+2.0)),sign(q.y-q.x*h1(s+3.0)),0.0)); }
  let z=dot(i.c.xyz-w.eye.xyz,w.f.xyz)-h*i.c.w*0.9;
  var o:GO; o.z=z; var c=i.col.rgb;
  if(g&&m!=${k.popcorn}u&&i.wd.x<0.5&&m!=${k.corn}u){ let k=h3(floor(vec3f(q*3.2,h*3.2)+i.id.z*91.0)); c*=0.62+0.75*k; nv=normalize(nv+(vec3f(k,h1(k*9.0),h1(k*17.0))-0.5)*0.9); }
  if(m==${k.popcorn}u){ c*=mix(vec3f(0.72,0.45,0.14),vec3f(1.05),smoothstep(0.05,0.5,n3(vec3f(q*2.0,i.id.z*30.0)))); }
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
    let g=0.5+0.5*clamp(p.x.y/30.0,0.0,1.0); let den=select(0.075,0.12,u32(p.m)==${k.smoke}u); o.p=proj(p.x,q,r); o.a=vec4f(mt.col*g*0.8+heatCol(p.T)*1.6,al*den); o.b=vec4f(0,p.seed,o.p.w,0); return o; }
  if(has(mt.flags,32u)){ let k=clamp(p.aux/0.13,0.0,1.0); o.p=proj(p.x,q,1.6+3.0*k); o.a=vec4f(vec3f(5.0,2.2,0.6)*(1.0-k)*0.5,0.02); o.b=vec4f(1,p.seed,o.p.w,k); return o; }
  if(p.T>mt.ign&&p.seed>0.35&&p.b1.z<0.35){ let ph=fract(t*(0.9+0.7*p.seed)+p.seed*37.0); let sz=1.5*(1.0-ph)+0.35;
    let c=p.x+vec3f(sin(t*5.0+p.seed*60.0)*0.5*ph,0.4+ph*(4.0+3.5*p.seed),cos(t*4.3+p.seed*80.0)*0.5*ph);
    o.p=proj(c,q*vec2f(0.75,1.25),sz); o.a=vec4f(mix(vec3f(3.4,1.75,0.45),vec3f(2.2,0.32,0.03),ph)*(1.0-ph)*0.34,0.015); o.b=vec4f(1,p.seed,o.p.w,ph); return o; }
  // dust: chips knocked off brittle things and fast powder leave a faint cloud of their own colour
  let dm=u32(p.m); let sp=length(p.v);
  if(((has(mt.flags,2u)&&p.aux>0.5)||dm==${k.flour}u||dm==${k.cement}u||dm==${k.ash}u)&&sp>14.0&&fract(p.seed*173.0)>0.55){ let k=clamp((sp-14.0)/45.0,0.0,1.0);
    o.p=proj(p.x-p.v*0.02,q,0.9+2.2*k); o.a=vec4f(mt.col*0.75,0.22*k); o.b=vec4f(0,p.seed,o.p.w,0); return o; }
  if(p.T>780.0&&fract(p.seed*311.0)>0.975){ let ph=fract(t*0.5+p.seed*91.0); let c=p.x+vec3f(sin(ph*9.0+p.seed*50.0)*1.6*ph,ph*13.0,cos(ph*8.0+p.seed*70.0)*1.6*ph); o.p=proj(c,q,0.13); o.a=vec4f(vec3f(6.0,2.0,0.3)*(1.0-ph),0.0); o.b=vec4f(1,p.seed,o.p.w,0); }
  return o; }
@fragment fn fsSp(i:SO)->@location(0) vec4f { let r=length(i.q); if(r>1.0){discard;} let zb=textureLoad(zPrev,vec2i(i.p.xy),0).r; let sf=clamp((zb-i.b.z+1.2)/1.6,0.0,1.0); if(sf<=0.0){discard;}
  var k=(1.0-r*r); k*=k; if(i.b.x<0.5){ k*=0.55+0.9*n3(vec3f(i.q*1.6,i.b.y*40.0+w.eye.w*0.25)); let a=clamp(i.a.a*k*sf*1.6,0.0,1.0); return vec4f(i.a.rgb*a,a); }
  k*=0.6+0.8*n3(vec3f(i.q.x*2.0,i.q.y*2.0-w.eye.w*3.0,i.b.y*40.0)); return vec4f(i.a.rgb*k*sf,i.a.a*k*sf); }
`,It=Ae+`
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
`,Je=Ae+`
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
fn glassBox()->array<vec3f,2> { return array<vec3f,2>(vec3f(3.6,3.0,3.6),vec3f(48.4,27.5,36.4)); }
fn slab(ro:vec3f,rd:vec3f,a:vec3f,b:vec3f)->vec2f { let i=1.0/rd; let t0=(a-ro)*i; let t1=(b-ro)*i; let mn=min(t0,t1); let mx=max(t0,t1); return vec2f(max(mn.x,max(mn.y,mn.z)),min(mx.x,min(mx.y,mx.z))); }
// one glass pane hit: rgb added light, a = how much passes through
fn pane(ro:vec3f,rd:vec3f,t:f32)->vec4f { let b=glassBox(); let p=ro+rd*t; if(p.y>b[1].y-0.01||p.y<b[0].y+0.01){return vec4f(0,0,0,1);}
  let e0=min(p-b[0],b[1]-p); var n=vec3f(0); let ax=min(abs(e0.x),abs(e0.z)); if(abs(e0.x)<abs(e0.z)){ n=vec3f(sign(p.x-26.0),0,0);} else { n=vec3f(0,0,sign(p.z-20.0)); }
  let d=normalize(rd); let c=abs(dot(d,n)); let f=0.04+0.96*pow(1.0-c,5.0); let side=max(e0.x,e0.z);
  let edge=smoothstep(0.55,0.15,side)+smoothstep(0.45,0.1,b[1].y-p.y);
  let r=envAt(reflect(d,n),0.8)*max(f-0.03,0.0)*0.7; return vec4f(r+vec3f(0.16,0.42,0.34)*edge*0.7+vec3f(0.012,0.02,0.018),clamp(0.965-edge*0.45,0.0,1.0)); }
fn qrot(q:vec4f,v:vec3f)->vec3f { let t=2.0*cross(q.xyz,v); return v+q.w*t+cross(q.xyz,t); }
fn smin(a:f32,b:f32,k:f32)->f32 { let h=clamp(0.5+0.5*(b-a)/k,0.0,1.0); return mix(b,a,h)-k*h*(1.0-h); }
`,Kt=Je+`
struct TO { @location(0) c:vec4f, @location(1) z:f32 }
fn ell(p:vec3f,r:vec3f)->f32 { let k0=length(p/r); let k1=length(p/(r*r)); return k0*(k0-1.0)/k1; }
fn seg(p:vec3f,a:vec3f,b:vec3f)->f32 { let pa=p-a; let ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0)); }
// returns distance, part id
fn tool(p:vec3f)->vec2f {
  var d=vec2f(1e3,0.0);
  for(var i=0u;i<${ce}u;i++){ let c=u.col[i]; if(c.q.z<0.5){continue;} var e=sdCol(c,p); let t=c.p.w; var id=1.0+t; let q=rotY(p-c.p.xyz,c.s.w);
    if(t<1.5&&c.q.w>0.5&&c.q.w<1.5){ let rod=max(length(q.xz)-1.7,-q.y); let fl=max(length(q.xz)-3.6,abs(q.y-c.s.y-0.5)-0.6); if(min(rod,fl)<e){ e=min(rod,fl); id=20.0; } }
    if(c.q.w>1.5&&c.q.w<2.5){ let h=sdBox(q-vec3f(0,c.s.y+1.2,0),vec3f(c.s.x*0.98,1.6,0.85),0.7); let bl=max(e,0.0); if(h<bl){ e=h; id=21.0; } }
    if(t>4.5){ let rod=max(length(q.xz)-0.55,-q.y); if(rod<e){ e=rod; id=20.0; } }
    if(t>3.5&&t<4.5){ let ax=max(length(q.xy)-0.75,abs(q.z)-c.s.z-4.5); if(ax<e){ e=ax; id=21.0; } }
    if(e<d.x){ d=vec2f(e,id); } }
  for(var i=0u;i<${G}u;i++){ let b=bodies[i]; if(b.kind<0.5){continue;} let q=qrot(vec4f(-b.q.xyz,b.q.w),p-b.x)/b.r; var e=length(q)-1.0; var id=30.0+f32(i);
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
    e*=b.r; if(e<d.x){ d=vec2f(e,id); } }
  if(w.cat.w>250.0){ let s=clamp(pow(w.cat.w,0.3333)*0.10,0.7,2.2); for(var k=-1.0;k<2.0;k+=2.0){ let b=vec3f(w.cat.x,w.misc.x-0.3,w.cat.z)+w.r.xyz*k*1.35*s; let q=p-b; let y=q.y/(2.3*s); let e=(length(q-w.r.xyz*k*y*0.5*s)-1.15*s*(1.0-y))*0.6; let ee=max(e,-q.y-1.0); if(ee<d.x){ d=vec2f(ee,35.0); } } }
  return d; }
fn toolN(p:vec3f)->vec3f { let e=vec2f(0.03,-0.03); return normalize(e.xyy*tool(p+e.xyy).x+e.yyx*tool(p+e.yyx).x+e.yxy*tool(p+e.yxy).x+e.xxx*tool(p+e.xxx).x); }
@fragment fn scene(i:VO)->TO {
  let ro=w.eye.xyz; let rd=rayDir(i.uv); let v=-normalize(rd); var o:TO; o.z=1000.0; var c=envAt(-v,1.2);
  // counter: belt between two steel rails
  let tb=(2.6-ro.y)/rd.y;
  if(tb>0.0){ let p=ro+rd*tb; let zz=abs(p.z-20.0); if(zz<42.0&&abs(p.x-26.0)<150.0){ o.z=tb;
      if(zz<33.0){ let rib=smoothstep(0.42,0.47,abs(fract(p.x*0.22+w.misc.w)-0.5))*smoothstep(260.0,60.0,tb); let n=vec3f(0,1,0); let seam=step(abs(fract((p.x*0.5+w.misc.w)/90.0)-0.5),0.003);
        c=lit(p,n,v,mix(vec3f(0.036,0.039,0.040)*(1.0-0.5*rib),vec3f(0.4),seam),0.62,0.0,0.0); }
      else { let br=h2(vec2f(floor(p.z*14.0),floor(p.x*0.12))); c=lit(p,normalize(vec3f(0,1,select(0.0,sign(p.z-20.0)*1.4,zz>40.6))),v,vec3f(0.62,0.64,0.63)*(0.92+0.1*br),0.28+0.10*br,1.0,0.0); }
      // light that pooled on the belt around the tank
      let q=abs(p.xz-vec2f(26.0,20.0))-vec2f(22.0,16.0); let ds=length(max(q,vec2f(0))); c*=1.0-0.62*exp(-ds*0.42);
      c+=volAt(vec3f(clamp(p.x,5.0,47.0),5.0,clamp(p.z,5.0,35.0))).rgb*0.07/(1.0+ds*ds*0.05); } }
  // tray floor
  let bx=glassBox(); let t2=slab(ro,rd,bx[0],bx[1]); let hitBox=t2.x<t2.y&&t2.y>0.0;
  if(hitBox){ let tf=(4.0-ro.y)/rd.y; let p=ro+rd*tf;
    if(tf>0.0&&p.x>4.0&&p.x<48.0&&p.z>4.0&&p.z<36.0){
      let open=w.misc.y; let gap=open*17.0;
      if(abs(p.z-20.0)>gap){ let br=n3(vec3f(p.x*0.35,p.z*9.0,1.0)); let g=smoothstep(0.10,0.03,abs(p.z-20.0));
        c=lit(p,normalize(vec3f(0,1,(br-0.5)*0.05)),v,vec3f(0.36,0.38,0.38)*(0.93+0.1*br)*(1.0-0.7*g),0.36+0.08*br,0.6,0.0); o.z=tf; } else { c=vec3f(0.006); o.z=tf+4.0; } }
    else { let pf=ro+rd*t2.x; if(pf.y<4.0&&t2.x>0.0){ let n=select(vec3f(0,0,sign(pf.z-20.0)),vec3f(sign(pf.x-26.0),0,0),min(abs(pf.x-3.6),abs(pf.x-48.4))<min(abs(pf.z-3.6),abs(pf.z-36.4))); c=lit(pf,n,v,vec3f(0.6),0.3,1.0,0.0); o.z=t2.x; }
      else { let pn=pane(ro,rd,t2.y); c=c*pn.a+pn.rgb; } } }
  // tools and toys
  var any=w.cat.w>250.0; var a=vec3f(1e3); var b=vec3f(-1e3);
  if(any){ a=w.cat.xyz-vec3f(7,30,7); b=vec3f(w.cat.x+7.0,w.misc.x+6.0,w.cat.z+7.0); a.y=w.misc.x-2.0; }
  for(var k=0u;k<${ce}u;k++){ let q=u.col[k]; if(q.q.z<0.5){continue;} any=true; let m=max(max(q.s.x,q.s.z),q.s.y)+5.0; let mm=vec3f(m); a=min(a,q.p.xyz-mm); b=max(b,q.p.xyz+mm+vec3f(0,select(4.0,40.0,q.q.w<1.5||q.p.w>4.5),0)); }
  for(var k=0u;k<${G}u;k++){ let q=bodies[k]; if(q.kind<0.5){continue;} any=true; if(k==3u||k==4u){continue;} a=min(a,q.x-q.r*1.4); b=max(b,q.x+q.r*1.4); }
  if(any){ let h=slab(ro,rd,a,b); if(h.x<h.y&&h.y>0.0){ var t=max(h.x,0.0); let ld=length(rd); var id=0.0; for(var k=0;k<72;k++){ let r=tool(ro+rd*t); if(r.x<0.02){ id=r.y; break; } t+=r.x/ld; if(t>h.y||t>o.z){break;} }
      if(id>0.5&&t<o.z){ let p=ro+rd*t; let n=toolN(p); var al=vec3f(0.72,0.74,0.74); var ro2=0.22; var me=1.0; var sc=0.0;
        if(id==20.0){ al=vec3f(0.66,0.68,0.67); ro2=0.4; } else if(id==21.0){ al=vec3f(0.86,0.66,0.05); ro2=0.45; me=0.0; }
        else if(id==5.0){ al=vec3f(0.62,0.40,0.20)*(0.85+0.3*n3(p*vec3f(2.0,2.0,0.4))); ro2=0.5; me=0.0; }
        else if(id>=36.0){ me=0.0; let bi=select(select(8u,9u,id>43.5),select(6u,7u,(length(p-bodies[7].x)<length(p-bodies[6].x)&&bodies[7].kind>0.5)||bodies[6].kind<0.5),id<39.5); let b0=bodies[bi]; let q=qrot(vec4f(-b0.q.xyz,b0.q.w),p-b0.x)/b0.r;
          if(id==36.0){ al=vec3f(0.10,0.13,0.055)*(0.85+0.3*n3(q*7.0)); ro2=0.42; let k=vec2f(q.x-0.52,q.y+0.30); let rr=length(k); if(abs(q.z)>0.2&&rr<0.235){ al=vec3f(0.95,0.72,0.02); let a3=fract(atan2(k.y,k.x)/(2.0*PI)*3.0+0.25); if(rr<0.045||(rr>0.07&&rr<0.2&&a3<0.5)){ al=vec3f(0.01); } } }
          else if(id==37.0){ al=vec3f(0.95,0.72,0.02); ro2=0.4; } else if(id==38.0){ al=vec3f(0.30,0.31,0.30); ro2=0.35; me=0.8; } else if(id==39.0){ al=vec3f(4.0,0.1,0.05); }
          else if(id==40.0){ al=vec3f(0.92,0.58,0.42); let f=vec2f(abs(q.x)-0.27,q.y-0.12); al=mix(al,vec3f(0.95,0.32,0.27),exp(-dot(f,f)*30.0)*step(0.0,q.z)*(0.4+0.6*u.bs[8].x)); ro2=0.55; sc=0.8; }
          else if(id==41.0){ al=select(vec3f(0.93,0.90,0.80),vec3f(0.10,0.50,0.36),fract(q.y*4.5)<0.5); ro2=0.9; sc=0.3; } else if(id==42.0){ al=vec3f(0.35,0.03,0.04); ro2=0.3; } else if(id==43.0){ al=vec3f(0.25,0.12,0.04); ro2=0.6; }
          else if(id==44.0){ al=vec3f(0.115,0.030,0.014); ro2=0.18; } else { al=vec3f(0.95); ro2=0.1; } }
        else if(id>=30.0&&id<36.0){ me=0.0; let bi=u32(min(id,33.0)-30.0); if(id==30.0){ let b0=bodies[0]; let q=qrot(vec4f(-b0.q.xyz,b0.q.w),p-b0.x); al=mix(vec3f(0.05,0.10,0.30),vec3f(0.20,0.45,0.75),smoothstep(0.45,0.75,n3(q*0.9+n3(q*1.7)*2.0))); ro2=0.05; }
          else if(id==31.0){ al=vec3f(0.98,0.72,0.02); ro2=0.25; sc=0.5; } else if(id==33.0){ al=vec3f(0.95,0.28,0.02); ro2=0.3; } else if(id==34.0){ al=vec3f(0.01); ro2=0.05; }
          else if(id==35.0){ al=mix(vec3f(0.85,0.24,0.03),vec3f(0.95,0.5,0.42),step(0.35,dot(n,-w.f.xyz))*0.6); ro2=0.95; sc=0.5; }
          else if(id==35.0+0.5){ al=vec3f(1.0); } else { let b0=bodies[2]; let q=qrot(vec4f(-b0.q.xyz,b0.q.w),p-b0.x); let s=floor((atan2(q.z,q.x)/PI*0.5+0.5)*6.0); al=select(vec3f(0.95),array<vec3f,3>(vec3f(0.85,0.05,0.05),vec3f(0.02,0.30,0.70),vec3f(0.98,0.62,0.02))[u32(s*0.5)%3u],s%2.0<0.5); if(abs(q.y)>b0.r*0.93){al=vec3f(0.95);} ro2=0.2; sc=0.4; } }
        c=lit(p,n,v,al,ro2,me,sc); if(id==35.5){ c=vec3f(3.0,5.0,9.0)*(0.6+0.8*n3(p*2.0+w.eye.w*4.0)); } if(id==39.0){ c+=vec3f(6.0,0.2,0.1); } o.z=t; } } }
  o.c=vec4f(c,1); return o; }
`,Rt=Je+`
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
  if(m==${k.cat}u){ let f=n3(vec3f(dot(p,w.r.xyz)*7.0,p.y*1.6,dot(p,w.f.xyz)*3.0)); a*=0.78+0.44*f; n=normalize(n+w.u.xyz*(f-0.5)*0.7); }
  if(m==${k.snow}u){ a+=vec3f(1.6)*step(0.985,h3(floor(p*9.0)))*step(0.4,n3(p*2.0+v*6.0)); }
  ro=mix(ro,0.16,clamp(wet,0.0,1.0)*0.75); if(grain){ ro=max(ro,0.5); } else { ro=max(ro,ne.w*0.9); }
  if(m==${k.silence}u){ o.c=vec4f(lit(p,n,v,vec3f(0.004),1.0,0.0,0.0)*0.35,1); o.z=z; return o; }
  var c=lit(p,n,v,a,ro,me,mt.scat);
  if(m==${k.gold}u&&T>650.0){ ro=0.1; }
  if(mt.em>=1.0&&!has(mt.flags,32u)){ let k=n3(p*vec3f(0.9,1.2,0.9)+vec3f(0,-w.eye.w*0.25,0))*0.6+n3(p*2.3+w.eye.w*0.1)*0.4; c=c*0.5+heatCol(T-620.0*smoothstep(0.40,0.66,k))*1.15; } else { c+=heatCol(T)*select(1.0,0.75,me>0.5); }
  if(T>mt.ign){ c+=vec3f(1.6,0.45,0.06)*(0.4+0.6*n3(p*1.4-vec3f(0,w.eye.w*2.0,0))); }
  if(has(mt.flags,32u)){ c+=vec3f(7.0,3.4,1.0); }
  if(m==${k.cat}u&&w.cat.w>250.0){ // face looks at you from wherever the middle of the cat is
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
`,jt=Je+`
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
  let g=glassBox(); let t=slab(ro,rd,g[0],g[1]); if(t.x<t.y&&t.x>0.0&&t.x<z){ let pn=pane(ro,rd,t.x); c=c*pn.a+pn.rgb; }
  if(bodies[5].kind>0.5){ let b=bodies[5]; let ax=pulsarAx(w.eye.w); let dn=normalize(rd); let ao=b.x-ro; let d1=dot(dn,ax); let den=max(1.0-d1*d1,0.02);
    let sg=(dot(ao,dn)*d1-dot(ao,ax))/den; let s=clamp(sg,-60.0,60.0); let q3=b.x+ax*s; let u3=dot(q3-ro,dn); let dd=length(ro+dn*u3-q3); let wd=0.45+abs(s)*0.075; let lz=z*length(rd);
    if(u3>0.0&&u3<lz+1.5){ c+=vec3f(0.35,0.62,1.5)*exp(-dd*dd/(wd*wd))*(0.25+1.6*exp(-abs(s)*0.09)); } let gl=length(cross(ao,dn)); c+=vec3f(0.5,0.8,1.6)*0.9*exp(-gl*0.55/b.r*2.0)*step(length(ao)-3.0,lz); }
  c=c*holeC.a+holeC.rgb; c+=textureSampleLevel(bl,smp,q,0.0).rgb*0.55*mix(1.0,holeC.a,0.8);
  c+=vec3f(1.0,0.93,0.80)*w.misc.z*14.0*(0.35+exp(-2.0*length(i.uv-0.5)));
  let vg=q-0.5; c*=1.0-dot(vg,vg)*0.42; c=tone(c); c=pow(c,vec3f(1.0/2.2)); c=mix(c,c*c*(3.0-2.0*c),0.22);
  return vec4f(c+(h2(q*w.res.xy+w.eye.w)-0.5)/255.0,1); }
`;class Ft{constructor(a,i,r){this.dev=a,this.cv=i,this.sim=r,this.fmt=navigator.gpu.getPreferredCanvasFormat(),this.ctx=i.getContext("webgpu"),this.ctx.configure({device:a,format:this.fmt,alphaMode:"opaque"});const n=GPUBufferUsage;this.wb=a.createBuffer({size:144,usage:n.UNIFORM|n.COPY_DST}),this.wf=new Float32Array(36),this.smp=a.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"});const o=x=>{const A=a.createBuffer({size:16,usage:n.UNIFORM|n.COPY_DST});return a.queue.writeBuffer(A,0,new Float32Array(x)),A};this.ub=o,this.dirs={h:o([1,0,1,0]),v:o([0,1,1,0]),h2:o([1,0,.55,0]),v2:o([0,1,.55,0])};const l={},c=(x,A)=>l[x]||(l[x]=a.createShaderModule({code:A})),p={env:Ot,vol:Et,part:Nt,filter:It,scene:Kt,shade:Rt,final:jt},s=(x,A,$,ee,Be={})=>a.createRenderPipeline({layout:"auto",vertex:{module:c(x,p[x]),entryPoint:A},fragment:{module:c(x,p[x]),entryPoint:$,targets:ee.map(te=>typeof te=="string"?{format:te}:te)},primitive:{topology:Be.strip?"triangle-strip":"triangle-list"},...Be.depth?{depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"}}:{}}),d="rgba16float",f="r32float",h=[f,d,"rgba8unorm","rgba8unorm"],m={color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}},v={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one"}};this.p={bake:s("env","vsFull","bake",[d]),mip:s("env","vsFull","mip",[d]),vol:a.createComputePipeline({layout:"auto",compute:{module:c("vol",p.vol),entryPoint:"vol"}}),op:s("part","vsOp","fsOp",h,{depth:1}),cl:s("part","vsCl","fsCl",h,{depth:1}),th:s("part","vsTh","fsTh",[{format:d,blend:m}]),sp:s("part","vsSp","fsSp",[{format:d,blend:v}]),blur:s("filter","vsFull","blur",[f,d]),scene:s("scene","vsFull","scene",[d,f]),opaque:s("shade","vsFull","opaque",[d,f]),clearIt:s("shade","vsFull","clearIt",[d,f]),bright:s("final","vsFull","bright",[d]),gauss:s("final","vsFull","gauss",[d]),fin:s("final","vsFull","fin",[this.fmt])},this.vols=[0,1].map(()=>a.createTexture({size:[Ee,Ne,Ie],dimension:"3d",format:d,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}).createView()),this.vi=0,this.bgc=new Map,this.envBake(o),this.pick={busy:!1,b:a.createBuffer({size:256,usage:n.COPY_DST|n.MAP_READ}),x:.5,y:.5,z:1e3}}bg(a,i,r){const n=a+i;let o=this.bgc.get(n);return o||(o=this.dev.createBindGroup({layout:this.p[a].getBindGroupLayout(0),entries:Object.entries(r).map(([l,c])=>({binding:+l,resource:c instanceof GPUBuffer?{buffer:c}:c}))}),this.bgc.set(n,o)),o}envBake(a){const n=GPUTextureUsage,o=this.dev,l=o.createTexture({size:[512,512,6],format:"rgba16float",mipLevelCount:8,usage:n.TEXTURE_BINDING|n.RENDER_ATTACHMENT}),c=o.createCommandEncoder();for(let p=0;p<8;p++)for(let s=0;s<6;s++){const d=c.beginRenderPass({colorAttachments:[{view:l.createView({dimension:"2d",baseMipLevel:p,mipLevelCount:1,baseArrayLayer:s,arrayLayerCount:1}),loadOp:"clear",storeOp:"store"}]}),f=a([s,p,0,0]),h=p?this.p.mip:this.p.bake;d.setPipeline(h);const m=[{binding:22,resource:{buffer:f}}];p&&m.push({binding:21,resource:this.smp},{binding:23,resource:l.createView({dimension:"2d-array",baseMipLevel:p-1,mipLevelCount:1})}),d.setBindGroup(0,o.createBindGroup({layout:h.getBindGroupLayout(0),entries:m})),d.draw(3),d.end()}o.queue.submit([c.finish()]),this.env=l.createView({dimension:"cube"})}resize(a,i){if(this.W===a&&this.H===i)return;this.W=a,this.H=i,this.cv.width=a,this.cv.height=i,(this.tex||[]).forEach(s=>s.destroy()),this.tex=[],this.bgc.clear();const r=GPUTextureUsage,n=(s,d=a,f=i,h=0)=>{const m=this.dev.createTexture({size:[Math.max(1,d|0),Math.max(1,f|0)],format:s,usage:r.TEXTURE_BINDING|r.RENDER_ATTACHMENT|h});this.tex.push(m);const v=m.createView();return v.t=m,v},o="r32float",l="rgba16float",c="rgba8unorm",p=this.T={d:n("depth32float")};for(const s of["g","h"])Object.assign(p,{[s+"z"]:n(o),[s+"c"]:n(l),[s+"i"]:n(c),[s+"n"]:n(c)});Object.assign(p,{tz:n(o),tc:n(l),c0:n(l),z0:n(o),c1:n(l),z1:n(o),c2:n(l),z2:n(o,a,i,r.COPY_SRC),th:n(l,a/2,i/2),b0:n(l,a/4,i/4),b1:n(l,a/4,i/4)})}frame(a,i,r,n){const{T:o,sim:l}=this,c=l.buf,p=this.wf;p.set([...i.eye,r.time,...i.r,i.tx,...i.u,i.ty,...i.f,2,this.W,this.H,1/this.W,1/this.H,...r.cat,r.catTop,r.trap,r.flash||0,r.belt,...r.cur,...r.curc]),this.dev.queue.writeBuffer(this.wb,0,p);const s=this.vols[this.vi],d=this.vols[1-this.vi],f=this.vi;this.vi=1-this.vi;const h=n&&n.tw(2),m=a.beginComputePass(h?{timestampWrites:h}:void 0);m.setPipeline(this.p.vol),m.setBindGroup(0,this.bg("vol",f,{2:c[2],5:c[5],7:c[7],8:c[8],21:this.smp,24:s,25:d})),m.dispatchWorkgroups(Ee/4,Ne/4,Ie/4),m.end();const v=(ae,De,ve,nt,be={})=>{const Ge=a.beginRenderPass({colorAttachments:ae.map((d0,u0)=>({view:d0,loadOp:be.load?"load":"clear",storeOp:"store",clearValue:be.clr&&u0===0?[1e3,0,0,0]:[0,0,0,0]})),...be.tw?{timestampWrites:be.tw}:{},...be.depth?{depthStencilAttachment:{view:o.d,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"discard"}}:{}});Ge.setPipeline(this.p[De]),Ge.setBindGroup(0,this.bg(De,ve,nt)),be.inst?Ge.drawIndirect(c[14],16):Ge.draw(3),Ge.end()},x=this.wb,A=this.smp,$=this.env,ee=this.dirs;v([o.c0,o.z0],"scene",f,{0:c[0],12:c[12],20:x,21:A,24:d,29:$}),v([o.gz,o.gc,o.gi,o.gn],"op","",{1:c[1],5:c[5],7:c[7],20:x},{depth:1,clr:1,inst:1});const Be=(ae,De)=>{for(let ve=0;ve<De;ve++){const nt=ve?ee.h2:ee.h,be=ve?ee.v2:ee.v;v([o.tz,o.tc],"blur",ae+ve+"h",{5:c[5],20:x,22:nt,26:o[ae+"z"],27:o[ae+"c"],28:o[ae+"i"]}),v([o[ae+"z"],o[ae+"c"]],"blur",ae+ve+"v",{5:c[5],20:x,22:be,26:o.tz,27:o.tc,28:o[ae+"i"]})}};Be("g",2),v([o.c1,o.z1],"opaque",f,{5:c[5],20:x,21:A,24:d,26:o.gz,27:o.gc,28:o.gi,29:$,30:o.gn,31:o.c0,32:o.z0}),v([o.hz,o.hc,o.hi,o.hn],"cl","",{1:c[1],5:c[5],7:c[7],20:x,26:o.z1},{depth:1,clr:1,inst:1}),Be("h",3),v([o.th],"th","",{1:c[1],5:c[5],7:c[7],20:x,26:o.z1},{inst:1}),v([o.c2,o.z2],"clearIt",f,{5:c[5],20:x,21:A,24:d,26:o.hz,27:o.hc,28:o.hi,29:$,30:o.hn,31:o.c1,32:o.z1,33:o.th}),v([o.c2],"sp","",{1:c[1],5:c[5],20:x,26:o.z1},{inst:1,load:1}),v([o.b0],"bright","",{20:x,21:A,31:o.c2}),v([o.b1],"gauss","h",{21:A,22:ee.h,31:o.b0}),v([o.b0],"gauss","v",{21:A,22:ee.v,31:o.b1}),v([this.ctx.getCurrentTexture().createView()],"fin","",{20:x,21:A,12:c[12],29:$,31:o.c2,32:o.z2,34:o.b0},{tw:n&&n.tw(void 0,3)});const te=this.pick;te.busy||(te.busy=!0,te.go=!0,a.copyTextureToBuffer({texture:o.z2.t,origin:[Math.min(this.W-1,Math.max(0,te.x*this.W|0)),Math.min(this.H-1,Math.max(0,te.y*this.H|0))]},{buffer:te.b,bytesPerRow:256},[1,1]))}after(){const a=this.pick;a.go&&(a.go=!1,a.b.mapAsync(GPUMapMode.READ,0,4).then(()=>{a.z=new Float32Array(a.b.getMappedRange(0,4))[0],a.b.unmap(),a.busy=!1},()=>{a.busy=!1}))}}class Ht{constructor(){this.on=!0,this.music=!0,this.quiet=1,this.c=null}start(){if(this.c){this.c.resume();return}const a=this.c=new(window.AudioContext||window.webkitAudioContext);this.master=a.createGain(),this.master.gain.value=this.on?.8:0;const i=a.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5,this.master.connect(i),i.connect(a.destination);const r=this.noise=a.createBuffer(1,a.sampleRate*2,a.sampleRate),n=r.getChannelData(0);for(let h=0;h<n.length;h++)n[h]=Math.random()*2-1;const o=(h,m,v)=>{const x=a.createBufferSource();x.buffer=r,x.loop=!0,x.playbackRate.value=.8+Math.random()*.4;const A=a.createBiquadFilter();A.type=h,A.frequency.value=m,A.Q.value=v;const $=a.createGain();return $.gain.value=0,x.connect(A),A.connect($),$.connect(this.master),x.start(0,Math.random()),{b:A,g:$}};this.l={liq:o("bandpass",520,.8),grain:o("highpass",3800,.4),goo:o("lowpass",260,5),soft:o("bandpass",1300,.5),fire:o("bandpass",420,.6),hiss:o("highpass",5200,.3),wind:o("lowpass",180,1),vac:o("bandpass",900,2.2),torch:o("bandpass",700,.5)};const l=o("lowpass",240,2),c=a.createOscillator(),p=a.createGain();c.type="sawtooth",c.frequency.value=24,p.gain.value=0,c.connect(p),p.connect(l.g.gain),c.start(),this.purr={g:l.g,lg:p};const s=a.createOscillator(),d=a.createGain();s.frequency.value=100,d.gain.value=.01,s.connect(d),d.connect(this.master),s.start(),this.mg=a.createGain(),this.mg.gain.value=this.music?.5:0;const f=a.createBiquadFilter();f.type="bandpass",f.frequency.value=950,f.Q.value=.5,this.mg.connect(f),f.connect(this.master),this.next=a.currentTime+.4,this.bar=0}set(a,i){a==="on"?(this.on=i,this.c&&this.master.gain.setTargetAtTime(i?.8*this.quiet:0,this.c.currentTime,.05)):(this.music=i,this.c&&this.mg.gain.setTargetAtTime(i?.5:0,this.c.currentTime,.1))}lv(a,i){this.l[a].g.gain.setTargetAtTime(Math.min(i,.5),this.c.currentTime,.06)}hit(a,i,r,n="bandpass",o=1){const l=this.c,c=l.currentTime+Math.random()*.03,p=l.createBufferSource(),s=l.createBiquadFilter(),d=l.createGain();p.buffer=this.noise,s.type=n,s.frequency.value=a,s.Q.value=o,d.gain.setValueAtTime(r,c),d.gain.exponentialRampToValueAtTime(4e-4,c+i),p.connect(s),s.connect(d),d.connect(this.master),p.start(c,Math.random()*1.5,i+.05)}tone(a,i,r,n,o="sine",l=0,c=this.master){const p=this.c,s=p.currentTime+l,d=p.createOscillator(),f=p.createGain();d.type=o,d.frequency.setValueAtTime(a,s),d.frequency.exponentialRampToValueAtTime(i,s+r),f.gain.setValueAtTime(1e-4,s),f.gain.linearRampToValueAtTime(n,s+.006),f.gain.exponentialRampToValueAtTime(4e-4,s+r),d.connect(f),f.connect(c),d.start(s),d.stop(s+r+.05)}ui(a){if(!(!this.c||!this.on)){if(a==="beep"&&this.tone(1870,1860,.09,.1,"square"),a==="tick"&&this.tone(900,700,.03,.05,"triangle"),a==="bell"&&(this.tone(2093,2090,1.1,.16),this.tone(4186,4180,.7,.07),this.tone(2093,2090,1.1,.12,"sine",.16)),a==="no"&&this.tone(190,120,.22,.16,"square"),a==="print")for(let i=0;i<5;i++)this.tone(1300+i%2*260,1200,.022,.035,"square",i*.035);a==="trap"&&(this.hit(140,.5,.7,"lowpass"),this.tone(90,38,.5,.4)),a==="chop"&&this.hit(900,.07,.5,"bandpass",2)}}impact(a,i){if(!this.c||!this.on||this.c.state!=="running")return;const r=this.c.currentTime;if(this.it||={},r-(this.it[a]||0)<.09)return;this.it[a]=r;const n=Math.random();a==="liq"?(i=Math.min(.55,i*1.8),this.hit(700+n*600,.28,i,"bandpass",.7),this.hit(2600+n*1500,.14,i*.45,"highpass",.5)):a==="grain"?this.hit(4200+n*1800,.22,i*.7,"highpass",.5):a==="crack"?(this.tone(150+n*40,55,.14,i*.9),this.hit(1600+n*900,.035,i*.55,"bandpass",3)):a==="wood"?(this.tone(330+n*60,190,.09,i*.8,"triangle"),this.hit(950,.05,i*.5,"bandpass",4)):a==="metal"?(this.tone(1350+n*500,1330,.7,i*.22),this.tone(2250+n*700,2230,.45,i*.12),this.tone(160,70,.12,i*.6)):a==="rubber"?this.tone(240+n*60,520,.09,i*.5,"triangle"):(this.tone(190+n*40,85,.14,i*.6),this.hit(320,.12,i*.45,"lowpass",2))}frame(a,i){if(!this.c||this.c.state!=="running")return;const r=(o,l)=>Math.min(.42,Math.pow(o,.75)*l);this.lv("liq",r(a.liq,135e-7*10)),this.l.liq.b.frequency.setTargetAtTime(380+Math.min(900,a.liqv*9),this.c.currentTime,.1),this.lv("grain",r(a.grain,9e-5)),this.lv("goo",r(a.goo,26e-5)),this.l.goo.b.frequency.setTargetAtTime(170+130*Math.random()+Math.min(300,a.goov*6),this.c.currentTime,.05),this.lv("soft",r(a.soft+a.wood*.4,7e-5)),this.lv("fire",Math.min(.3,i.burn*35e-5)*(.6+.8*Math.random())),this.lv("hiss",Math.min(.22,i.steam*.012+i.fizz*.006)),this.lv("vac",i.vac?.16:0),this.lv("torch",i.torch?.2:0),i.burn>5&&Math.random()<.25&&this.hit(1500+Math.random()*2500,.02,.22,"bandpass",4);for(let o=0;o<Math.min(4,i.pop);o++)this.hit(700+Math.random()*900,.05,.5,"bandpass",3),this.tone(520+Math.random()*300,160,.05,.16);for(let o=0;o<Math.min(3,i.crackle*.4);o++)this.hit(3500+Math.random()*4e3,.014,.3,"bandpass",6);if(i.crack>1){const o=Math.min(.6,.08+i.crack*.004);for(let l=0;l<Math.min(4,1+i.crack/30);l++)this.hit(i.glass?4200+Math.random()*4500:600+Math.random()*1900,i.glass?.11:.045,o,"bandpass",i.glass?9:2);i.glass&&i.crack>12&&this.tone(3e3+Math.random()*3500,2800,.25,.04)}if(i.blast>2){const o=Math.min(.9,.2+i.blast*.012);(!this.bt||this.c.currentTime-this.bt>.07)&&(this.bt=this.c.currentTime,this.hit(220,.6,o,"lowpass"),this.tone(110,28,.5,o*.8))}a.metal>6e3&&Math.random()<.12&&this.tone(700+Math.random()*900,650,.3,Math.min(.06,a.metal*2e-6));const n=Math.min(1,i.cat/1200)*(i.pet?.34:.1);if(this.purr.g.gain.setTargetAtTime(n,this.c.currentTime,.2),this.purr.lg.gain.setTargetAtTime(n*.9,this.c.currentTime,.2),this.quiet+=((i.silence>100?Math.max(.06,1-i.silence/2600):1)-this.quiet)*.05,this.on&&this.master.gain.setTargetAtTime(.8*this.quiet,this.c.currentTime,.1),this.music&&this.next<this.c.currentTime+.3){const o=.6521739130434783,l=[[57,60,64,67],[62,65,69,72],[55,59,62,65],[60,64,67,71],[53,57,60,64],[59,62,65,69],[52,56,59,62],[57,60,64,67]][this.bar%8],c=s=>440*Math.pow(2,(s-69)/12),p=Math.max(0,this.next-this.c.currentTime);for(const[s,d]of[[0,.5],[1.5,.4],[2.5,.6]])l.forEach(f=>this.tone(c(f),c(f),d*o*1.6,.035,"triangle",p+s*o,this.mg));if([[0,0],[1.5,7],[2,0],[3.5,7]].forEach(([s,d])=>this.tone(c(l[0]-12+d),c(l[0]-12+d),.4,.1,"sine",p+s*o,this.mg)),this.bar%2)for(let s=0;s<3;s++){const d=l[Math.random()*4|0]+12;this.tone(c(d),c(d),.5,.05,"sine",p+(s*1.25+.5)*o,this.mg)}this.bar++,this.next+=o*4}}}const Dt={rgba16float:8,rgba32float:16,r32float:4,r16float:2,rgba8unorm:4,bgra8unorm:4,depth32float:4,r8unorm:1};class Ut{constructor(a,i){this.dev=a,this.on=!1,this.bytes=0,this.cpu=0,this.sim=0,this.draw=0,this.name=[i.info?.vendor,i.info?.architecture].filter(Boolean).join(" ")||"GPU";const r=(l,c)=>{this.bytes+=c;const p=l.destroy.bind(l);return l.destroy=()=>{c&&(this.bytes-=c,c=0),p()},l},n=a.createBuffer.bind(a),o=a.createTexture.bind(a);a.createBuffer=l=>r(n(l),l.size),a.createTexture=l=>{const c=Array.isArray(l.size)?l.size:[l.size.width,l.size.height||1,l.size.depthOrArrayLayers||1];let p=0;for(let s=0;s<(l.mipLevelCount||1);s++)p+=Math.max(1,c[0]>>s)*Math.max(1,(c[1]||1)>>s)*(l.dimension==="3d"?Math.max(1,(c[2]||1)>>s):c[2]||1);return r(o(l),p*(Dt[l.format]||4))},a.features.has("timestamp-query")&&(this.qs=a.createQuerySet({type:"timestamp",count:4}),this.res=a.createBuffer({size:32,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.ring=[0,1,2].map(()=>({busy:!1,b:a.createBuffer({size:32,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})})))}tw(a,i){if(!this.on||!this.qs)return;const r={querySet:this.qs};return a!==void 0&&(r.beginningOfPassWriteIndex=a),i!==void 0&&(r.endOfPassWriteIndex=i),r}resolve(a){if(!this.on||!this.qs)return;const i=this.ring.find(r=>!r.busy);i&&(a.resolveQuerySet(this.qs,0,4,this.res,0),a.copyBufferToBuffer(this.res,0,i.b,0,32),i.busy=!0,this.pending=i)}read(){const a=this.pending;a&&(this.pending=null,a.b.mapAsync(GPUMapMode.READ).then(()=>{const i=new BigUint64Array(a.b.getMappedRange().slice(0));a.b.unmap(),a.busy=!1;const r=(n,o)=>{const l=Number(i[o]-i[n])/1e6;return l>=0&&l<1e3?l:0};this.sim+=(r(0,1)-this.sim)*.1,this.draw+=(r(2,3)-this.draw)*.1},()=>{a.busy=!1}))}text(a){const i=o=>(o/1048576).toFixed(1)+" MB",r=o=>o.toFixed(2)+" ms",n=performance.memory?.usedJSHeapSize;return[`FPS        ${a.fps.toFixed(0)}`,`${a.L.cpu.padEnd(10)} ${r(this.cpu)}`,this.qs?`${a.L.gsim.padEnd(10)} ${r(this.sim)}`:`${a.L.gsim.padEnd(10)} ${a.L.na}`,this.qs?`${a.L.gdraw.padEnd(10)} ${r(this.draw)}`:"",`${a.L.parts.padEnd(10)} ${a.alive.toLocaleString(a.lang)} / ${a.cap.toLocaleString(a.lang)}`,`${a.L.steps.padEnd(10)} ${a.sub} \xD7 ${(1e3/a.rate).toFixed(2)} ms`,`${a.L.grid.padEnd(10)} ${a.grid}`,`${a.L.res.padEnd(10)} ${a.w}\xD7${a.h}`,`VRAM       ${i(this.bytes)}`,n?`${a.L.heap.padEnd(10)} ${i(n)}`:"",this.name].filter(Boolean).join(`
`)}}const g=e=>document.querySelector(e),T=(e,a={},...i)=>{const r=document.createElement(e);return Object.assign(r,a),r.append(...i),r},R=window.DEMO?new Set(window.DEMO):null,C=R?{}:JSON.parse(localStorage.getItem("mincik")||"{}");C.found||={},C.coins||=[],C.at||=0;const fe=()=>{if(!R)try{localStorage.setItem("mincik",JSON.stringify(C))}catch{}};let E=C.lang||{tr:"tr",en:"en"}[new URLSearchParams(location.search).get("lang")]||(navigator.language.startsWith("tr")?"tr":"en");const Wt={tr:{tag:"Kapan\u0131\u015Fa az kald\u0131, kasa bo\u015F, reyon dolu. Tepsiye bir \u015Fey d\xF6k ve ne olaca\u011F\u0131n\u0131 g\xF6r.",free:"Sandbox",every:"Hepsi",made:"Tepkimeden \xE7\u0131kan",find:"Malzeme ara",full:"Tam oyun",locked:e=>`${e} tam oyunda. Demoda raf\u0131n bir k\u0131sm\u0131 a\xE7\u0131k.`,demo:e=>`Bu bir demo: ${e} \u015Fey a\xE7\u0131k, hi\xE7bir \u015Fey kaydedilmez. Tam oyunda 47 malzeme, 10 oyuncak ve be\u015F gecelik vardiya var.`,rel:(e,a)=>`Bu malzemenin ${a} tepkimesinden ${e} tanesi bulundu`,none:"Rafta b\xF6yle bir \u015Fey yok.",more:"Raf\u0131 a\xE7",less:"Raf\u0131 kapat",shift:"Gece vardiyas\u0131",cont:"Vardiyaya devam",keys:"Sol t\u0131k alet, sa\u011F t\u0131k \xE7evirme, tekerlek yak\u0131nl\u0131k. Dokunmatikte iki parmak \xE7evirir.",other:"English",home:"\xC7\u0131k\u0131\u015F",aisles:["","Islak","Kuru","Yumu\u015Fak","Sert","Tuhaf","Oyuncak ve felaket"],tools:{pour:"D\xF6k",hand:"El",press:"Pres",knife:"Sat\u0131r",roll:"Merdane",whisk:"\xC7\u0131rp\u0131c\u0131",torch:"\xDCfle\xE7",frost:"Dondur",vac:"S\xFCp\xFCrge",grav:"\xC7ekim"},shapes:{pour:"Ak\u0131t",cube:"K\xFCp",ball:"Top",bar:"Kal\u0131p",plank:"Kalas"},opts:{t:"Ayarlar",q:"Sim\xFClasyon kalitesi",qs:{fast:"H\u0131zl\u0131",fine:"\u0130nce",finer:"Daha ince",finest:"En ince"},qd:e=>`en \xE7ok ${e} par\xE7ac\u0131k`,reload:"Kalite de\u011Fi\u015Fince oyun yeniden a\xE7\u0131l\u0131r.",stats:"\u0130statistikleri g\xF6ster",bench:"H\u0131z testi",run:"Testi ba\u015Flat",running:"\xD6l\xE7\xFCl\xFCyor, 8 saniye\u2026",res:e=>`${e.fps} FPS, ${e.parts} par\xE7ac\u0131k, fizik ${e.sim}, \xE7izim ${e.draw}, karede ${e.sub} alt ad\u0131m`},meter:{cpu:"CPU",gsim:"GPU fizik",gdraw:"GPU \xE7izim",parts:"Par\xE7ac\u0131k",steps:"Alt ad\u0131m",grid:"Izgara",res:"\xC7\xF6z\xFCn\xFCrl\xFCk",heap:"JS bellek",na:"taray\u0131c\u0131 vermiyor"},sys:{opts:"Ayarlar",shake:"Salla",slow:"A\u011F\u0131r \xE7ekim",pause:"Dur",sound:"Ses",music:"Radyo",trap:"Tepsiyi bo\u015Falt"},receipt:"F\u0130\u015E",all:"B\xFCt\xFCn tepkimeler",close:"Kapat",deliver:"Teslim et",customer:"m\xFC\u015Fteri",night:"gece",done:"M\xFC\u015Fteri memnun",t:e=>`${e} saniyede haz\u0131rlad\u0131n.`,next:"S\u0131radaki m\xFC\u015Fteri",endt:"Kepenk indi",end:"Yirmi m\xFC\u015Fterinin hepsi gitti. Tepsi art\u0131k senin.",nogpu:"Bu oyun WebGPU istiyor. G\xFCncel Chrome, Edge veya Safari 26 ile a\xE7may\u0131 dene.",lost:"Ekran kart\u0131 ba\u011Flant\u0131s\u0131 koptu. Sayfay\u0131 yenile.",full:"Tepsi doldu. Biraz bo\u015Falt.",hold1:"Tepsinin \xFCst\xFCnde bas\u0131l\u0131 tut: malzeme akar. Oyuncaklara dokun ya da s\xFCr\xFCkle.",g:{have:(e,a)=>`${e} en az ${a}`,max:(e,a)=>`${e} en \xE7ok ${a}`,hot:(e,a)=>`${e} ${a}\xB0 \xFCst\xFC`,cold:(e,a)=>`${e} ${a}\xB0 alt\u0131`,did:e=>e,crack:e=>`${e} k\u0131r\u0131ls\u0131n`,tall:e=>`${e} tavana`,kinds:(e,a)=>`${e} \xE7e\u015Fit`},did:{wetsand:"Kum \u0131slans\u0131n",acidstone:"Ta\u015F erisin",p_blast:"Barut patlas\u0131n",crackle:"\u015Eeker \xE7\u0131t\u0131rdas\u0131n"},hold:"bekle",ant:["Krali\xE7eye s\xF6yleyin... denedim.","I\u015F\u0131\u011F\u0131 g\xF6r\xFCyorum. Buzdolab\u0131 \u0131\u015F\u0131\u011F\u0131.","Kendi a\u011F\u0131rl\u0131\u011F\u0131m\u0131n elli kat\u0131n\u0131 ta\u015F\u0131d\u0131m. \u015Eimdi beni kim ta\u015F\u0131yacak?","K\u0131r\u0131nt\u0131lar\u0131m\u0131 karde\u015Flerime b\u0131rak\u0131yorum. On iki bin ki\u015Filer.","\u015Eeker... biraz \u015Feker olsayd\u0131...","Durun, bitmedi. Bir de vasiyetim var."],antok:"\u015Eeker mi o? Tamam, iyiyim.",boom:"\xF6h\xF6."},en:{tag:"Almost closing time. The till is empty and the shelves are full. Pour something into the tray and see.",free:"Sandbox",every:"All",made:"Made by reactions",find:"Search materials",full:"Full game",locked:e=>`${e} is in the full game. The demo opens part of the shelf.`,demo:e=>`This is a demo: ${e} things to try, nothing is saved. The full game has 47 materials, 10 toys and a five-night shift.`,rel:(e,a)=>`Found ${e} of the ${a} reactions this takes part in`,none:"Nothing like that on the shelf.",more:"Open shelf",less:"Close shelf",shift:"Night shift",cont:"Continue the shift",keys:"Left click uses the tool, right drag turns, wheel zooms. On touch, two fingers turn.",other:"T\xFCrk\xE7e",home:"Exit",aisles:["","Wet","Dry","Soft","Hard","Odd","Toys and disasters"],tools:{pour:"Pour",hand:"Hand",press:"Press",knife:"Cleaver",roll:"Roller",whisk:"Whisk",torch:"Torch",frost:"Freeze",vac:"Vacuum",grav:"Gravity"},shapes:{pour:"Stream",cube:"Cube",ball:"Ball",bar:"Block",plank:"Plank"},opts:{t:"Settings",q:"Simulation quality",qs:{fast:"Fast",fine:"Fine",finer:"Finer",finest:"Finest"},qd:e=>`up to ${e} particles`,reload:"Changing quality reloads the game.",stats:"Show stats",bench:"Speed test",run:"Run the test",running:"Measuring, 8 seconds\u2026",res:e=>`${e.fps} FPS, ${e.parts} particles, physics ${e.sim}, drawing ${e.draw}, ${e.sub} substeps a frame`},meter:{cpu:"CPU",gsim:"GPU physics",gdraw:"GPU drawing",parts:"Particles",steps:"Substeps",grid:"Grid",res:"Resolution",heap:"JS heap",na:"not exposed"},sys:{opts:"Settings",shake:"Shake",slow:"Slow motion",pause:"Pause",sound:"Sound",music:"Radio",trap:"Empty the tray"},receipt:"RECEIPT",all:"All reactions",close:"Close",deliver:"Hand it over",customer:"customer",night:"night",done:"Happy customer",t:e=>`Ready in ${e} seconds.`,next:"Next customer",endt:"Shutters down",end:"All twenty customers are gone. The tray is yours now.",nogpu:"This game needs WebGPU. Try a current Chrome, Edge or Safari 26.",lost:"The graphics device was lost. Reload the page.",full:"The tray is full. Empty some of it.",hold1:"Hold over the tray to pour. Tap toys, or drag them.",g:{have:(e,a)=>`${e} at least ${a}`,max:(e,a)=>`${e} at most ${a}`,hot:(e,a)=>`${e} above ${a}\xB0`,cold:(e,a)=>`${e} below ${a}\xB0`,did:e=>e,crack:e=>`Break the ${e}`,tall:e=>`${e} to the ceiling`,kinds:e=>`${e} kinds`},did:{wetsand:"Wet the sand",acidstone:"Dissolve the stone",p_blast:"Set off gunpowder",crackle:"Crackle the candy"},hold:"hold",ant:["Tell the queen... I tried.","I see the light. It is the fridge light.","I carried fifty times my weight. Now who carries me?","I leave my crumbs to my siblings. All twelve thousand.","Sugar... if only there were sugar...","Wait, not yet. There is also my will."],antok:"Is that sugar? Fine, I am fine.",boom:"ahem."}},M=()=>Wt[E],j=e=>e&&(B[k[e]]||oe[w[e]]||{})[E]||"",ft={pour:"M7 3h7v4l3 4v10H4V11l3-4zM20 5c2 3 2 5 0 5s-2-2 0-5",hand:"M7 12V6a1.5 1.5 0 0 1 3 0v4V4a1.5 1.5 0 0 1 3 0v6V5a1.5 1.5 0 0 1 3 0v7V8a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-12 5l-4-6a1.6 1.6 0 0 1 2.600-2z",press:"M12 2v8M9 2h6M4 10h16v4H4zM3 21h18M7 18h10",knife:"M3 5h13v9H6a3 3 0 0 1-3-3zM16 7h6v4h-6",roll:"M5 8h14v8H5zM1 12h4M19 12h4",whisk:"M12 2v8M8 10h8M12 10c-7 4-5 11 0 12 5-1 7-8 0-12M12 10v12",torch:"M12 22a6 6 0 0 0 6-6c0-5-4-6-5-13-3 4-7 8-7 13a6 6 0 0 0 6 6zM12 22c-4-2-2-6 0-8 2 2 4 6 0 8",frost:"M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 3l3 3 3-3M9 21l3-3 3 3",vac:"M4 21h8M8 21l3-11 7-7 3 3-6 5-3 10M4 21v-3h5",grav:"M12 3v14M7 12l5 6 5-6M4 21h16"},Yt=Object.keys(ft);let b,F,z=new Ht,de,O;const t={mode:"menu",tool:"pour",mat:"jelly",shape:"cube",aisle:"all",tall:!1,slow:!1,pause:!1,nmax:Math.round(12*D),sub:0,subdt:0,trap:0,score:0,yaw:Math.PI+.27,pitch:.25,dist:88,down:!1,px:innerWidth/2,py:innerHeight/2,cool:0,shake:0,flash:0,grav:0,time:0,cap:Math.round(44e3*se),scale:1,sub:10},P={eye:[0,0,0],r:[1,0,0],u:[0,1,0],f:[0,0,1],tx:1,ty:1};function Vt(e){const a=innerWidth,i=innerHeight,r=a/i,n=a<821||i<561,o=Math.tan(.33),l=o*r;let c=t.dist*Math.max(1,(n?1.18:1.42)/r);t.mode==="menu"&&(t.yaw+=e*.05);const p=Math.cos(t.pitch),s=[-Math.sin(t.yaw)*p,-Math.sin(t.pitch),-Math.cos(t.yaw)*p],d=[Math.cos(t.yaw),0,-Math.sin(t.yaw)],f=[d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]],h=t.mode==="menu"&&!n?-20:0,m=[26+d[0]*h,t.mode==="menu"?14:10.5,20+d[2]*h],v=t.jolt>.01?t.jolt:0;if(t.jolt=(t.jolt||0)*Math.pow(.05,e),v)for(let x=0;x<3;x++)m[x]+=(Math.random()-.5)*v;Object.assign(P,{eye:m.map((x,A)=>x-s[A]*c),f:s,r:d,u:f,tx:l,ty:o})}const Se=(e=t.px,a=t.py)=>{const i=(e/innerWidth*2-1)*P.tx,r=(1-a/innerHeight*2)*P.ty;return P.f.map((n,o)=>n+P.r[o]*i+P.u[o]*r)},L=(e,a,i)=>Math.min(i,Math.max(a,e));function ke(e,a=1){const i=Se(),r=i[1]<-.02?(e-P.eye[1])/i[1]:400,n=P.eye.map((o,l)=>o+i[l]*Math.min(r,400));return[L(n[0],ne.x0+a,ne.x1-a),e,L(n[2],ne.z0+a,ne.z1-a)]}function Xe(){const e=Se(),a=P.eye.map((i,r)=>i+e[r]*F.pick.z);return F.pick.z>900||a[0]<3||a[0]>49||a[2]<3||a[2]>37||a[1]<3.4?ke(le+1):a}const Jt=e=>{const a=e.map((n,o)=>n-P.eye[o]),i=n=>a[0]*n[0]+a[1]*n[1]+a[2]*n[2],r=i(P.f);return[(i(P.r)/r/P.tx*.5+.5)*innerWidth,(.5-i(P.u)/r/P.ty*.5)*innerHeight,r]},we=()=>(Math.random()-.5)*.18;function dt(e,a,i,r){return e==="wood"?L(.5+.5*Math.sin(i*3+Math.sin(a*.22)*1.2+r*.5),.01,.99):e==="rubber"?Math.sin(i*.95)>.2?.9:.1:e==="cat"?Math.sin(a*1.5+Math.sin(i))>.45?.1:.3+Math.random()*.69:0}function je(e,a,i,r=-8){const n=B[k[e]],o=.63*Math.cbrt(Math.max(1,n.vol))/D,l={cube:[9,9,9],ball:[11,11,11],bar:[15,4.6,7.5],plank:[24,2.8,5]}[a]||[9,9,9],c=[],p=a==="plank"&&Math.random()<.5,s=p?l[2]:l[0],d=p?l[0]:l[2],f=l[1],h=L(i[0],ne.x0+s/2+.4,ne.x1-s/2-.4),m=L(i[2],ne.z0+d/2+.4,ne.z1-d/2-.4),v=Math.min(i[1],ne.y1-f/2-1);for(let x=-f/2+o/2;x<f/2;x+=o)for(let A=-d/2+o/2;A<d/2;A+=o)for(let $=-s/2+o/2;$<s/2;$+=o)a==="ball"&&$*$+x*x+A*A>f*f/4||c.push([h+$+we(),v+x+we(),m+A+we(),k[e],0,r,0,dt(e,$,x,A)]);return c}let ut=0;function pt(e){return b.upper+b.queue.length+e<=t.cap?!0:(t.time-ut>3&&(ut=t.time,et(M().full),z.ui("no")),!1)}function Xt(){const e=b.stats;let a=3*D;for(let i=1;i<B.length;i++)e[i]>20&&(a=Math.max(a,(B[i].sub||3)*(B[i].nu>10?D*D:D)));return Math.min(16*D,Math.max(a,e[96]/16/60/.6*D))}function Zt(e){let a=le;const i=b.stats;for(let r=1;r<B.length;r++)i[r]>30&&B[r].kind&&(a=Math.max(a,i[96+r]/16));return a}const u={on:oe.map(()=>0),hold:-1,eaten:0,sup:0,arm:0,cough:[],ant:{say:0,line:0,ok:0},babyNext:3,heat:0,dust:0,sweet:0,puls:0,empty:0,shrink:1,puff:0};function Ce(e){if(u.on[e]){b.bt[e][3]=2,u.on[e]=0,J();return}const a=e>2&&e<6,i=a?26:12+Math.random()*28;u.on[e]=t.time,b.bt[e]=[i,a?23:30,a?20:11+Math.random()*12,1],u.free=u.free||{},u.free[e]=t.time+.15,e===w.hole&&(u.eaten=0,u.shrink=1),e===w.super&&(u.sup=t.time,u.empty=0),e===w.nuke&&(u.arm=0),e===w.ant&&(u.ant={say:t.time+1.5,line:0,ok:0}),e===w.baby&&(u.babyNext=t.time+2),J(),z.ui("beep")}const ge=e=>[...b.bodies.subarray(e*16,e*16+3)],Z=e=>u.on[e]&&b.bodies[e*16+15]>.5;function ze(e){u.cough.some(a=>a.i===e)||u.cough.push({i:e,t:0,n:0})}function Qt(e){e===w.nuke?u.arm||(u.arm=t.time+3):e===w.coughb?(ze(e),K("bcough",9),Z(w.baby)&&(setTimeout(()=>ze(w.baby),900),K("duet",9))):e===w.baby?ze(e):e===w.duck?z.c&&(z.tone(900,1500,.09,.2,"sawtooth"),z.tone(1500,700,.16,.2,"sawtooth",.1)):e===w.ant?u.ant.say=0:z.c&&z.tone(e===0?180:260,e===0?120:420,.16,.25)}function e0(e){if(!z.c)return;const a=e===w.baby;z.hit(a?1500:420,a?.16:.3,.8,"bandpass",1.6),z.hit(a?2900:900,a?.1:.2,.4,"bandpass",2.5),z.tone(a?620:150,a?340:70,a?.15:.28,.28,"sawtooth")}function t0(e){const a=b.stats,i=t.time;for(const r in u.free||{})i>u.free[r]&&u.hold!==+r&&(b.bt[r][3]===1&&(b.bt[r][3]=0),delete u.free[r]);for(let r=0;r<G;r++)u.on[r]&&i-u.on[r]>.6&&b.bodies[r*16+15]<.5&&(u.on[r]=0,b.bt[r][3]=2,u.hold===r&&(u.hold=-1),t.trap<=0&&(Z(w.hole)||Z(w.super))&&(K(r===w.hole?"merge":"bhtoy",9),r===w.hole&&(t.jolt=5),z.c&&z.tone(300,40,.5,.4)),J());if(u.on[w.hole]){if(u.eaten+=u.fresh.eat,u.eaten>200&&K("bheat",9),Z(w.baby)&&Z(w.hole)){const r=ge(w.baby),n=ge(w.hole);Math.hypot(r[0]-n[0],r[1]-n[1],r[2]-n[2])<12+b.bs[w.hole][0]?(u.near=(u.near||0)+e,u.near>1.2&&ze(w.baby),u.near>1.5&&(u.shrink-=e*.7)):u.near=0}u.shrink<=.03&&(Ce(w.hole),u.near=0,K("bhbaby",9)),b.bs[w.hole][0]=Math.min(6.2,2.4*Math.cbrt(1+u.eaten/2600))*Math.max(u.shrink,0)*Math.min(1,(i-u.on[w.hole])*2+.05)}if(u.on[w.super]){const r=i-u.on[w.super];b.bs[w.super][1]=L((r-3)/2,0,1),u.empty=r>3&&b.alive<150||r>13?u.empty+e:0;let n=9.5*Math.min(1,r/1.6);u.empty>1&&(n*=Math.max(0,1-(u.empty-1)*1.6)+.12*Math.sin(i*40),u.burp||(u.burp=1,z.c&&(z.tone(120,62,.9,.5,"sawtooth"),z.hit(300,.8,.5,"bandpass",2)),t.jolt=6,K("burp",9)),u.empty>1.65&&(u.burp=0,Ce(w.super))),b.bs[w.super][0]=Math.max(.05,n),t.jolt=Math.max(t.jolt||0,.22)}if(u.on[w.pulsar]){u.puls+=u.fresh.beam,u.puls>300&&K("pulse",9);const r=Math.floor(t.simt*3.1/Math.PI);r!==u.beat&&(u.beat=r,z.c&&!t.pause&&(z.tone(95,45,.16,.3),z.tone(1400,900,.05,.04)))}if(u.on[w.nuke]){if(u.heat+=u.fresh.hot,u.heat>60&&!u.arm&&(u.arm=i+3,K("chain",9)),u.arm){const r=u.arm-i,n=r>1.5?.5:r>.6?.25:.1,o=Math.floor(r/n);b.bs[w.nuke][1]=o%2?1:0,o!==u.bk&&(u.bk=o,z.ui("beep")),r<=0&&a0()}}else u.heat=0;if(u.boom>0&&(u.boom-=e,b.bl0[3]=9500*Math.max(0,u.boom/.28),u.boom<=0&&(b.bl0[3]=0,b.bheat=0)),Z(w.baby)&&(u.dust+=u.fresh.dust,u.dust>80&&(u.dust=0,K("dusty",9),u.babyNext=Math.min(u.babyNext,i+.3)),i>u.babyNext&&(ze(w.baby),K("babyc",9),u.babyNext=i+3.5+Math.random()*4)),u.cough=u.cough.filter(r=>{r.t+=e;const n=Math.floor(r.t/.3),o=r.t%.3/.3;if(n>=r.n&&r.n<(r.i===w.baby?2:1)&&(r.n++,e0(r.i),Z(r.i)&&!(u.boom>0))){const c=ge(r.i),p=r.i===w.baby;b.bl0=[c[0],c[1]+(p?1.5:2.5),c[2],p?1500:700],b.bl1=p?[0,.1,-1,17]:[0,1,0,10],u.puff=.13,p||b.spawn(Array.from({length:26},()=>[c[0]+3.5+we()*8,c[1]+3+we()*6,c[2]+we()*8,k.smoke,5,24,-4])),Ze(r.i,p?null:M().boom,1.4)}const l=r.t<(r.i===w.baby?.6:.3);return b.bs[r.i][0]=l?Math.sin(Math.min(1,o*1.6)*Math.PI):0,l}),u.puff>0&&(u.puff-=e,u.puff<=0&&!(u.boom>0)&&(b.bl0[3]=0)),Z(w.ant)){const r=u.ant;u.sweet+=u.fresh.sweet,u.sweet>40&&(u.sweet=0,r.ok<=0&&(Ze(w.ant,M().antok,3),K("antsugar",9)),r.ok=7,r.say=i+9),r.ok-=e;const n=b.bs[w.ant];n[2]+=((r.ok>0?1:0)-n[2])*Math.min(1,e*6),r.ok<=0&&i>r.say&&(Ze(w.ant,M().ant[r.line++%M().ant.length],4.2),r.say=i+7.5,r.line>1&&K("ant",9))}}function a0(){const e=ge(w.nuke),a=Z(w.baby);u.arm=0,u.heat=0,b.bs[w.nuke][1]=0,b.bt[w.nuke][3]=2,u.on[w.nuke]=0,b.bl0=[e[0],e[1]-1,e[2],9500],b.bl1=[0,0,0,46],b.bheat=190,u.boom=.28,u.puff=0,t.flash=1,t.jolt=16;const i=[];for(let r=0;r<1500*se;r++){const n=Math.random()*6.28,o=Math.cbrt(Math.random())*5,l=Math.random()*2-1,c=Math.sqrt(1-l*l);i.push([e[0]+o*c*Math.cos(n),Math.max(4.2,e[1]+o*l),e[2]+o*c*Math.sin(n),r%3?k.blast:k.smoke,0,90,0])}b.spawn(i),z.c&&(z.hit(120,3.2,1,"lowpass"),z.hit(500,1.6,.7,"lowpass"),z.tone(70,22,2.6,.9)),K("nuked",9),a&&(K("versus",9),setTimeout(()=>ze(w.baby),2300)),J()}let ue={i:-1,t:0};function Ze(e,a,i){a&&(ue={i:e,t:i},g("#bubble").textContent=a,g("#bubble").hidden=!1)}function i0(e){const a=b.cols,i=p=>{a[p].on=0,a[p].show=0},r=t.mode!=="menu",n=t.down&&r&&u.hold<0;b.hand[3]=0,b.heat[3]=0,b.vac[3]=0,t.cur=[0,0,0,0],t.curc=[1,.85,.1,0],t.pet=!1,t.cool-=e;const o=Math.round(t.yaw/(Math.PI/2))*Math.PI/2,l=(p,s)=>p?s.map((d,f)=>L((d-p[f])/e,-90,90)):[0,0,0];if(t.tool!=="press"&&(i(0),t.py0=null),t.tool!=="knife"&&(i(1),t.ky=null),t.tool!=="roll"&&(i(2),t.ry=null),t.tool!=="whisk"&&(i(3),t.wp=null),!r)return;const c=(p,s)=>Object.assign(a[p],s,{on:1});if(t.tool==="pour"&&t.mat){const p=B[k[t.mat]],s=ke(le+5,2);if(t.cur=[s[0],0,s[2],t.shape==="pour"?2:4.5],n&&t.shape==="pour"){const d=Math.max(1,Math.round((t.flow=(t.flow||0)%1+e*1900*se/p.vol)-.5));if(t.flow>=1&&!t.pause&&pt(d)){const f=[],h=1.55*Math.cbrt(p.vol);for(let m=0;m<d;m++){const v=Math.random()*6.28,x=Math.sqrt(Math.random())*h;f.push([s[0]+x*Math.cos(v),41+Math.random()*60*e,s[2]+x*Math.sin(v),k[t.mat],0,-60,0,dt(t.mat,s[0],Math.random()*20,0)])}b.spawn(f)}}if(n&&t.shape!=="pour"&&t.cool<=0){const d=je(t.mat,t.shape,[s[0],Math.min(39,Zt(s)+8.5),s[2]]);t.cool=.6,pt(d.length)&&(b.spawn(d),z.ui("tick"))}}else if(t.tool==="hand"){const p=t.grab;if(n&&!p){const f=Xe();t.grab={p:f,z:F.pick.z<900?F.pick.z:80}}else n||(t.grab=null);const s=t.grab?P.eye.map((f,h)=>f+Se()[h]*t.grab.z):Xe(),d=[L(s[0],5,47),L(s[1],4,44),L(s[2],5,35)];if(t.grab){const f=l(t.hp,d);b.hand=[...d,6],b.handv=[...f,13];const h=b.stats[k.cat],m=t.cat;t.pet=h>200&&Math.hypot(d[0]-m[0],d[2]-m[2])<10}t.hp=d,t.cur=[d[0],0,d[2],3],t.curc=[.95,.95,.9,0]}else if(t.tool==="press"){const p=ke(le+6,9);t.pp||=p,n||(t.pp=p.map((h,m)=>t.pp[m]+(h-t.pp[m])*Math.min(1,e*10))),t.py0??=36;const s=Math.abs(b.imp[1])/64/Math.max(.004,t.simdt||.016);t.load=(t.load||0)*.7+s*.3;const d=1-t.load/5e6;let f=n?-26*L(d,-.15,1):44;n&&t.py0<=5.3&&(f=0),!n&&t.py0>=36&&(f=0),t.py0=L(t.py0+f*(t.simdt||0),5.2,36),c(0,{type:1,p:[t.pp[0],t.py0,t.pp[2]],s:[8.5,1,8.5],yaw:0,v:[0,f,0],spin:0,fr:.5,look:0}),t.cur=[t.pp[0],0,t.pp[2],8.5]}else if(t.tool==="knife"){const p=ke(le+5,2);t.ky??=30;const s=t.kp||p,d=p.map((v,x)=>s[x]+(v-s[x])*Math.min(1,e*14)),f=n?10.6:30,h=L((f-t.ky)*16,-120,90),m=t.ky;t.ky+=h*(t.simdt||0),n&&m>13&&t.ky<=13&&(z.ui("chop"),t.jolt=.5),c(1,{type:1,p:[d[0],t.ky,d[2]],s:[6.5,6.4,.42],yaw:t.yaw+Math.PI/2+(t.turn||0),v:[...l(t.kp,d)].map((v,x)=>x===1?h:n?L(v,-30,30):v),spin:0,fr:.02,look:2}),t.kp=d,t.cur=[d[0],0,d[2],1.2]}else if(t.tool==="roll"){const p=ke(le+4,4);t.ry??=26;const s=t.rp||p,d=p.map((h,m)=>s[m]+L(h-s[m],-40*e,40*e)),f=L(((n?10.6:26)-t.ry)*7,-34,50);t.ry+=f*(t.simdt||0),c(2,{type:4,p:[d[0],t.ry,d[2]],s:[3.6,0,9],yaw:t.yaw+Math.PI/2+(t.turn||0),v:l(t.rp,d).map((h,m)=>m===1?f:h),spin:0,fr:.12,look:0}),t.rp=d,t.cur=[d[0],0,d[2],2]}else if(t.tool==="whisk"){const p=ke(le+5,6.5);t.wy??=24;const s=t.wp||p,d=p.map((h,m)=>s[m]+L(h-s[m],-45*e,45*e)),f=L(((n?5.2:24)-t.wy)*7,-40,60);t.wy+=f*(t.simdt||0),t.wa=(t.wa||0)+(n?13:1.5)*(t.simdt||0),c(3,{type:5,p:[d[0],t.wy,d[2]],s:[5.2,4.6,5.2],yaw:t.wa,v:l(t.wp,d).map((h,m)=>m===1?f:h),spin:n?13:1.5,fr:.3,look:0}),t.wp=d,t.cur=[d[0],0,d[2],5.2]}else{const p=Xe();t.sp=n&&t.sp?t.sp.map((d,f)=>d+(p[f]-d)*Math.min(1,e*9)):p;const s=t.sp;t.tool==="torch"&&(t.cur=[...s,2.6],t.curc=[1.5,.5,.12,n?1:0],n&&(b.heat=[...s,5],b.heatd=16)),t.tool==="frost"&&(t.cur=[...s,3],t.curc=[.45,.85,1.5,n?.9:0],n&&(b.heat=[...s,5.5],b.heatd=-24)),t.tool==="vac"&&(t.cur=[...s,2.6],t.curc=[.5,.55,.5,n?.5:0],n&&(b.vac=[...s,2.3],b.hand=[...s,7],b.handv=[0,0,0,22])),t.tool==="grav"&&(t.cur=[0,0,0,0])}}const Fe=new Map;function K(e,a=1){const i=V[e],r=t.did[e]=(t.did[e]||0)+a;Fe.set(e,t.time),!(C.found[e]||r<6||t.mode==="menu"||t.trap>0)&&(C.found[e]=1,fe(),r0(N[i]),J())}const Qe=e=>e.b?`${j(e.a)} + ${j(e.b)}`:e.to?`${j(e.a)} > ${j(e.to)}`:j(e.a);function r0(e){const a=g("#slip");for(a.prepend(T("li",{},T("b",{textContent:Qe(e)}),e[E]));a.children.length>5;)a.lastChild.remove();z.ui("print"),mt(),ht(T("b",{textContent:Qe(e)}),e[E])}function ht(...e){const a=g("#toast");a.replaceChildren(...e),a.classList.remove("on"),a.offsetWidth,a.classList.add("on")}function o0(e){et(e),ht(e)}function et(e){const a=g("#slip");for(a.prepend(T("li",{},e));a.children.length>5;)a.lastChild.remove()}const mt=()=>{g("#book").replaceChildren(M().receipt,T("span",{textContent:`${Object.keys(C.found).filter(e=>e in V).length}/${N.length}`}))};t.did={},t.cat=[0,0,0,0],t.catTop=0,u.fresh={eat:0,sweet:0,dust:0,hot:0,beam:0},t.pe={},t.it={};function n0(){const e=b.stats,a=u.fresh;a.eat+=e[260],a.sweet+=e[261],a.dust+=e[262],a.hot+=e[263],a.beam+=e[265];const i={liq:0,liqv:0,grain:0,goo:0,goov:0,soft:0,wood:0,metal:0,cat:0,crack:0,rubber:0},r={};let n=0,o=0;for(let s=1;s<B.length;s++){const d=e[s];if(!d)continue;const f=B[s].snd,h=e[272+s];f in i&&(i[f]+=h,r[f]=(r[f]||0)+d),e[320+s]&&(n+=e[320+s],B[s].kind===xe.CLEAR&&(o+=e[320+s]),t.crack[B[s].key]=(t.crack[B[s].key]||0)+e[320+s])}for(const s in r)i[s]=Math.max(0,i[s]-r[s]*3);for(const s of["liq","grain","crack","wood","metal","goo","soft","rubber"]){const d=t.pe[s]||0,f=d-i[s],h=r[s]||0;if(t.pe[s]=Math.max(i[s],d*.97),h<30||d<h*15||f<d*(s==="liq"?.25:.35)||t.time-(t.it[s]||-9)<.5||t.trap>0||t.mode==="menu")continue;t.it[s]=t.time,t.pe[s]=i[s];const m=Math.min(.55,.1+f/h*.005);z.impact(s,m),(s==="crack"||s==="metal"||s==="wood")&&m>.25&&(t.jolt=Math.max(t.jolt||0,m*1.2))}i.liqv=i.liq/(r.liq||1),i.goov=(i.goo+i.cat)/((r.goo||0)+(r.cat||0)||1),i.goo+=i.cat;let l=0;N.forEach((s,d)=>{const f=e[144+d];f&&(l+=Math.min(f,60),K(s.key,f))});const c=s=>e[144+V[s]]||0;z.frame(i,{burn:e[259],steam:c("p_boil")+c("obsid")+c("oilfire")+c("snowlava"),fizz:c("volcano")+c("neutral")+c("foam"),pop:c("p_pop"),crackle:c("crackle"),crack:n,glass:o>n/2,blast:c("p_blast")+c("bang"),cat:e[k.cat],pet:t.pet,silence:e[k.silence],vac:t.tool==="vac"&&t.down,torch:t.tool==="torch"&&t.down});for(const[s,d]of Fe)t.time-d>7&&Fe.delete(s);t.mix=Math.max(1,Fe.size),t.mode!=="menu"&&(t.score+=(n*.05+l*.012+Math.min(4,(i.goo+i.soft)*1e-5))*t.mix);const p=e[k.cat];if(p){const s=t.cat[3]>1?.45:1,d=[e[256]/8/p,e[257]/8/p,e[258]/8/p];for(let f=0;f<3;f++)t.cat[f]+=(d[f]-t.cat[f])*s;t.catTop+=(Math.min(e[96+k.cat]/16,d[1]+9)-t.catTop)*s,t.cat[3]=p}else t.cat[3]=0}let S=null;function vt(e){t.oi=e,S={..._e[e],t:0,held:0},t.did={},t.crack={},tt(!0),C.at=Math.max(C.at,e),fe();const a=S.p||B.slice(1).filter(i=>i.aisle).map(i=>i.key);t.mat=a[0],t.shape=B[k[a[0]]].form,t.tool="pour",W(),g("#deliver").disabled=!0}function s0(e){if(!S||S.done||t.trap>0)return;if(S.pre){const[o,l]=S.pre,c=Math.round(l*se),p=[];for(let s=0;p.length<c;s++)p.push(...je(o,"cube",[14+s*11,10,20],0));b.spawn(p.slice(0,c)),S.pre=null}S.t+=e;const a=b.stats,i=M().g;let r=S.t>2;const n=S.g.map(([o,l,c])=>{const p=k[l],s=p?a[p]:0,d=s>50?a[48+p]*4/s-273:null;let f,h,m,v;if(o==="have"&&(f=s,h=s>=c,v=s/c,m=i.have(j(l),c)),o==="max"&&(f=s,h=s<=c,v=h?1:c/s,m=i.max(j(l),c)),o==="hot"&&(f=d===null?"":Math.round(d)+"\xB0",h=d>c,v=(d||0)/c,m=i.hot(j(l),c)),o==="cold"&&(f=d===null?"":Math.round(d)+"\xB0",h=d!==null&&d<c,v=h?1:d?c/d:0,m=i.cold(j(l),c)),o==="did"&&(f=t.did[l]||0,h=f>=c,v=f/c,f=`${Math.min(f,c)}/${c}`,m=M().did[l]),o==="crack"&&(f=t.crack[l]||0,h=f>=c,v=f/c,f=`${Math.min(f,c)}/${c}`,m=i.crack(j(l))),o==="tall"&&(f=s?a[96+p]/16:0,h=f>=c&&s>400,v=f/c,f=Math.round(f-4)+"/"+(c-4),m=i.tall(j(l))),o==="kinds"){f=0;for(let x=1;x<B.length;x++)a[x]>=c&&f++;h=f>=l,v=f/l,f=`${f}/${l}`,m=i.kinds(l,c)}return r&&=h,[m,f,h,L(v||0,0,1)]});if(S.hold&&(S.held=r?S.held+e:0,n.push([M().hold,`${Math.min(S.hold,S.held).toFixed(1)}/${S.hold}`,S.held>=S.hold,S.held/S.hold]),r=S.held>=S.hold),t.time-(t.gt||0)>.15){t.gt=t.time;const o=g("#goals");for(;o.children.length<n.length;)o.append(T("li",{},T("span"),T("span")));for(;o.children.length>n.length;)o.lastChild.remove();n.forEach((l,c)=>{const p=o.children[c];p.className=l[2]?"ok":"",p.style.setProperty("--p",Math.min(100,l[3]*100)+"%"),p.children[0].textContent=l[0],p.children[1].textContent=l[1]}),g("#deliver").disabled=!r}}function l0(){if(!S||S.done)return;S.done=!0;const e=S.t<=S.par?3:S.t<=S.par*2?2:1,a=t.oi;C.coins[a]=Math.max(C.coins[a]||0,e),C.at=Math.max(C.at,Math.min(a+1,_e.length-1)),fe(),z.ui("bell");const i=a===_e.length-1,r=g("#done");r.querySelector("h2").textContent=i?M().endt:M().done,r.querySelector("p").textContent=M().t(Math.round(S.t))+(i?" "+M().end:""),r.querySelector(".coins").replaceChildren(...[1,2,3].map(o=>T("i",{className:o<=e?"":"off"})));const n=r.querySelector(".next");n.textContent=i?M().free:M().next,n.onclick=()=>{r.close(),i?qe("free"):vt(a+1)},r.oncancel=o=>{o.preventDefault(),n.click()},setTimeout(()=>{r.showModal(),n.focus()},700)}function tt(e){t.trap=1.5,e||z.ui("trap"),u.arm=0;for(const a of[3,4,5])u.on[a]&&Ce(a)}const pe=e=>e.toLocaleLowerCase("tr").replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,""),at=[1,2,3,4,5,0,6],Le=[...B.map((e,a)=>e&&{key:e.key,n:a-1,aisle:e.aisle,d:e}).filter(Boolean),...oe.map((e,a)=>({key:e.key,n:B.length-1+a,aisle:6,d:e,toy:a}))],it=e=>{!!t.tall!==e&&(t.tall=e,J())};function bt(e){if(R&&!R.has(e.key))return z.ui("tick"),o0(M().locked(e.d[E]));if(e.toy!==void 0){t.tall=!1,Ce(e.toy);return}t.mat=e.key,t.shape=e.d.form,t.tool="pour",t.tall=!1,W(),z.ui("beep")}const c0=e=>pe(e.d.tr+" "+e.d.en).split(/\s+/);function gt(e){const a=Le.filter(i=>c0(i).some((r,n,o)=>o.slice(n).join(" ").startsWith(e))||e.length>2&&i.aisle&&pe(M().aisles[i.aisle]).startsWith(e));return a.length?a:Le.filter(i=>pe(i.d.tr+"|"+i.d.en).includes(e))}const xt={};N.forEach(e=>new Set(e.phase?[e.a,e.to]:e.pairs.flatMap(a=>[a.a,a.b])).forEach(a=>(xt[a]||=[]).push(e.key)));function J(){const e=t.mode!=="shift",a=e?null:S&&S.p||Le.filter(f=>f.aisle&&f.aisle<6).map(f=>f.key),i=g("#goods"),r=e?pe(g("#find").value.trim()):"";g("#rail").hidden=!e;const n=e&&!!t.tall;g("#shelf").classList.toggle("tall",n),document.body.classList.toggle("tall",n),g("#tall").textContent=n?M().less:M().more,g("#tall").setAttribute("aria-expanded",n),g("#find").placeholder=M().find,g("#find").setAttribute("aria-label",M().find);const o=document.activeElement?.dataset?.k,l=i.scrollLeft,c=i.scrollTop,p=f=>f==="all"?M().every:f?M().aisles[f]:M().made;g("#tabs").replaceChildren(...["all",...at].map(f=>{const h=T("button",{textContent:p(f),onclick:()=>{t.aisle=f,t.tall=f==="all",g("#find").value="",J(),i.scrollTo(0,0),z.ui("tick")}});return h.dataset.k="tab"+f,h.setAttribute("role","tab"),h.setAttribute("aria-selected",!r&&f===t.aisle),h}));const s=a?Le.filter(f=>a.includes(f.key)):r?gt(r):Le.filter(f=>t.aisle==="all"||f.aisle===t.aisle);R&&s.sort((f,h)=>R.has(h.key)-R.has(f.key));const d=f=>{const h=xt[f.key]||[],m=h.filter(A=>C.found[A]).length,v=R&&!R.has(f.key),x=T("button",{className:v?"good locked":"good",onclick:()=>bt(f)},T("i"),T("b",{},T("span",{textContent:f.d[E]})),...v?[T("em",{textContent:M().full})]:h.length?[T("em",{textContent:`${m}/${h.length}`,title:M().rel(m,h.length),className:m===h.length?"all":""})]:[]);return x.dataset.k=f.key,x.setAttribute("aria-pressed",f.toy!==void 0?!!u.on[f.toy]:t.tool==="pour"&&t.mat===f.key),x.firstChild.style.setProperty("--x",f.n%10/9*100+"%"),x.firstChild.style.setProperty("--y",Math.floor(f.n/10)/5*100+"%"),x};i.replaceChildren(...s.length?at.flatMap(f=>{const h=s.filter(m=>m.aisle===f);return h.length?[T("h3",{textContent:p(f)}),...h.map(d)]:[]}):[T("p",{textContent:M().none})]),i.scrollLeft=l,i.scrollTop=c,o&&document.querySelector(`#shelf [data-k="${o}"]`)?.focus({preventScroll:!0})}g("#find").oninput=()=>{g("#goods").scrollTo(0,0),J()},g("#find").onkeydown=e=>{if(e.key==="Enter"){const a=pe(e.target.value.trim()),i=a?gt(a):[],r=i.find(n=>pe(n.d[E])===a)||i.find(n=>pe(n.d.tr)===a||pe(n.d.en)===a)||at.flatMap(n=>i.filter(o=>o.aisle===n))[0];r&&(bt(r),e.target.value="",J(),g("#view").focus({preventScroll:!0}))}else e.key==="Escape"&&(e.target.value="",t.tall=!1,J(),g("#view").focus({preventScroll:!0}))},g("#tall").onclick=()=>it(!t.tall),g("#goods").addEventListener("scroll",e=>{const a=e.target;a.classList.toggle("end",a.scrollLeft+a.clientWidth>=a.scrollWidth-4)}),g("#goods").addEventListener("wheel",e=>{!t.tall&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&(e.preventDefault(),g("#goods").scrollLeft+=e.deltaY)},{passive:!1});function W(){const e=M();document.documentElement.lang=E,document.body.className=t.mode,g("#tag").textContent=R?e.demo(R.size):e.tag,g("#shift").hidden=g("#nights").hidden=!!R,g("#free").textContent=e.free,g("#shift").textContent=C.at?e.cont:e.shift,g("#keys").textContent=e.keys,g("#lang").textContent=e.other,g("#home").textContent=e.home,g("#deliver").textContent=e.deliver,g("#nights").replaceChildren(...C.at?Ue.map((i,r)=>{const n=C.coins.slice(r*4,r*4+4).reduce((l,c)=>l+(c||0),0);return T("button",{onclick:()=>qe("shift",r*4),disabled:C.at<r*4},`${r+1}. ${i[E]}`,T("small",{textContent:`${n}/12`}))}):[]),g("#tools").replaceChildren(...Yt.map((i,r)=>{const n=T("button",{onclick:()=>{i==="grav"?t.grav=(t.grav+1)%3:t.tool=i,W(),z.ui("tick")},title:`${e.tools[i]} (${(r+1)%10})`});return n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ft[i]}"${i==="grav"&&t.grav?` transform="${t.grav===1?"rotate(90 12 12)":"rotate(180 12 12)"}"`:""}/></svg>`,n.append(e.tools[i]),n.setAttribute("aria-pressed",i==="grav"?t.grav>0:t.tool===i),n})),g("#shapes").hidden=t.tool!=="pour",g("#shapes").replaceChildren(...Object.keys(e.shapes).map(i=>{const r=T("button",{textContent:e.shapes[i],onclick:()=>{t.shape=i,W(),z.ui("tick")}});return r.setAttribute("aria-pressed",t.shape===i),r}));const a=(i,r,n,o)=>{const l=T("button",{textContent:e.sys[i],onclick:n,className:o||""});return r!==null&&l.setAttribute("aria-pressed",r),l};g("#sys").replaceChildren(a("opts",null,yt),a("shake",null,()=>{t.shake=1}),a("slow",t.slow,()=>{t.slow=!t.slow,W()}),a("pause",t.pause,()=>{t.pause=!t.pause,W()}),a("sound",z.on,()=>{z.set("on",!z.on),C.mute=!z.on,fe(),W()}),a("music",z.music,()=>{z.set("music",!z.music),C.radio=z.music,fe(),W()}),a("trap",null,()=>tt(),"trap")),g("#order").hidden=t.mode!=="shift",S&&(g("#who").textContent=`${Math.floor(t.oi/4)+1}. ${e.night} (${Ue[Math.floor(t.oi/4)][E]}), ${t.oi%4+1}. ${e.customer}`,E==="en"&&(g("#who").textContent=`Night ${Math.floor(t.oi/4)+1} (${Ue[Math.floor(t.oi/4)].en}), customer ${t.oi%4+1}`),g("#say").textContent=_e[t.oi][E]),mt(),J()}function yt(){const e=M().opts,a=g("#opts"),i=a.querySelector(".opt"),r=a.querySelector(".x");a.querySelector("h2").textContent=e.t,r.textContent=M().close,r.onclick=()=>a.close();const n=T("fieldset",{},T("legend",{textContent:e.q}),...Object.keys(Oe).map(p=>{const s=T("input",{type:"radio",name:"q",value:p,checked:p===We,onchange:()=>{localStorage.setItem("mincik-q",p),location.reload()}});return T("label",{},s,T("b",{textContent:e.qs[p]}),T("small",{textContent:e.qd(Math.round(44e3*Oe[p]**3).toLocaleString(E))}))}),T("p",{textContent:e.reload})),o=T("label",{className:"tog"},T("input",{type:"checkbox",checked:O.on,onchange:p=>{O.on=C.stats=p.target.checked,fe(),g("#meter").hidden=!O.on}}),T("span",{textContent:e.stats})),l=T("p",{className:"res",textContent:t.bench||""}),c=T("button",{className:"go",textContent:e.run,onclick:()=>f0(l,c)});i.replaceChildren(n,o,T("h3",{textContent:e.bench}),c,l),a.showModal()}async function f0(e,a){const i=M().opts,r=O.on;a.disabled=!0,e.textContent=i.running,t.mode==="menu"&&qe("free"),tt(!0),O.on=!0,await new Promise(v=>setTimeout(v,900)),g("#opts").close();const n=[["water","cube",14,12],["water","cube",38,28],["sand","cube",26,20],["jelly","cube",14,28],["honey","ball",38,12],["sand","cube",26,10],["water","cube",26,30]];for(const[v,x,A,$]of n)b.spawn(je(v,x,[A,24,$])),await new Promise(ee=>setTimeout(ee,300));await new Promise(v=>setTimeout(v,1500));const o=t.frames,l=t.subs,c=performance.now(),p=[];let s=0,d=0,f=0;for(;performance.now()-c<6e3;)await new Promise(v=>setTimeout(v,200)),s+=O.sim,d+=O.draw,f++;const h=t.frames-o,m=v=>O.qs?(v/f).toFixed(1)+" ms":M().meter.na;t.bench=i.res({fps:Math.round(h/((performance.now()-c)/1e3)),parts:b.alive.toLocaleString(E),sim:m(s),draw:m(d),sub:((t.subs-l)/h).toFixed(1)}),O.on=r,g("#meter").hidden=!r,a.disabled=!1,yt()}function qe(e,a){z.start(),t.mode=e,t.crack={},t.did={},t.yaw=Math.PI+.27,t.pitch=.25,S=null,t.tall=!1,g("#find").value="",e==="shift"?(oe.forEach((i,r)=>u.on[r]&&Ce(r)),vt(a??C.at)):(t.trap=1.2,W()),C.told||(C.told=1,fe(),et(M().hold1)),g("#view").focus({preventScroll:!0})}g("#free").onclick=()=>qe("free"),g("#shift").onclick=()=>qe("shift"),g("#lang").onclick=()=>{E=C.lang=E==="tr"?"en":"tr",fe(),W()},g("#home").onclick=()=>{if(R&&parent!==window)return parent.postMessage({mincik:"close"},location.origin);t.mode="menu",S=null,t.down=!1,zt(),W()},g("#deliver").onclick=l0,g("#book").onclick=()=>{const e=g("#list");e.querySelector("h2").textContent=M().all;const a=e.querySelector(".x");a.textContent=M().close,a.onclick=()=>e.close(),e.querySelector(".rows").replaceChildren(...N.map(i=>C.found[i.key]?T("p",{},T("b",{textContent:Qe(i)}),i[E]):T("p",{className:"no"},T("b",{textContent:i.b?`${j(i.a)} + ?`:"? "+(i.to?"> "+j(i.to):j(i.a))})))),e.showModal()};const he=g("#view"),Q=new Map;he.addEventListener("contextmenu",e=>e.preventDefault()),he.addEventListener("pointerdown",e=>{if(he.setPointerCapture(e.pointerId),Q.set(e.pointerId,[e.clientX,e.clientY]),t.mode!=="menu"){if(z.start(),e.button===2||e.button===1||Q.size>1){t.orbit=!0,t.down=!1,u.hold>=0&&rt();return}it(!1),t.px=e.clientX,t.py=e.clientY,kt()}});function kt(){t.sp=null,F.pick.x=t.px/innerWidth,F.pick.y=t.py/innerHeight;const e=Se(),a=Math.hypot(...e);let i=-1,r=Math.min(F.pick.z*a,1e4)+9;for(let n=0;n<G;n++)if(Z(n)){const o=ge(n),l=o.map((s,d)=>s-P.eye[d]),c=(l[0]*e[0]+l[1]*e[1]+l[2]*e[2])/a;Math.sqrt(Math.max(0,l[0]**2+l[1]**2+l[2]**2-c*c))<b.bodies[n*16+3]*1.05&&c<r&&(r=c,i=n)}if(i>=0){u.hold=i;const n=ge(i);u.hz=n.reduce((o,l,c)=>o+(l-P.eye[c])*P.f[c],0),u.from=[t.px,t.py,t.time],u.moved=!1;return}t.down=!0}function rt(){const e=u.hold;u.hold=-1,b.bt[e][3]===1&&(b.bt[e][3]=0),u.moved||Qt(e)}he.addEventListener("pointermove",e=>{const a=Q.get(e.pointerId);if(t.orbit&&a){const i=Q.size>1?.5:1;if(t.yaw-=(e.clientX-a[0])*.006*i,t.pitch=L(t.pitch+(e.clientY-a[1])*.005*i,.03,1.35),Q.size>1){const r=[...Q.entries()],n=r.find(c=>c[0]!==e.pointerId)[1],o=Math.hypot(a[0]-n[0],a[1]-n[1]),l=Math.hypot(e.clientX-n[0],e.clientY-n[1]);t.dist=L(t.dist*o/Math.max(l,1),45,150)}}else t.px=e.clientX,t.py=e.clientY,u.hold>=0&&Math.hypot(t.px-u.from[0],t.py-u.from[1])>6&&(u.moved=!0);a&&Q.set(e.pointerId,[e.clientX,e.clientY])});const wt=e=>{Q.delete(e.pointerId),Q.size||(t.orbit=!1),t.down=!1,u.hold>=0&&rt()};he.addEventListener("pointerup",wt),he.addEventListener("pointercancel",wt),he.addEventListener("wheel",e=>{e.preventDefault(),e.shiftKey?t.turn=(t.turn||0)+Math.sign(e.deltaY||e.deltaX)*.13:t.dist=L(t.dist*Math.exp(e.deltaY*.0012),45,150)},{passive:!1});const me={};addEventListener("keydown",e=>{if(t.mode==="menu"||e.target.closest("dialog, input")||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==="/"&&t.mode==="free"){e.preventDefault(),g("#find").focus();return}e.key==="Escape"&&it(!1);const a="1234567890".indexOf(e.key);if(a>=0){g("#tools").children[a].click();return}e.target.closest("button")||(e.key.startsWith("Arrow")&&(me[e.key]=1,e.preventDefault()),e.key===" "&&!e.repeat&&(e.preventDefault(),kt()),(e.key==="q"||e.key==="e")&&(t.turn=(t.turn||0)+(e.key==="q"?-.15:.15)))}),addEventListener("keyup",e=>{delete me[e.key],e.key===" "&&t.mode!=="menu"&&(t.down=!1,u.hold>=0&&rt())}),addEventListener("blur",()=>{t.down=!1,t.orbit=!1,Q.clear();for(const e in me)delete me[e]});function zt(){t.trap=1.3,clearTimeout(t.dm);let e=0;const a=[["jelly","cube"],["cat","ball"],["water","cube"],["slime","ball"],["gold","bar"],["sand","cube"],["lava","ball"]],i=()=>{if(t.mode!=="menu")return;if(e===a.length){t.trap=1.4,e=0,t.dm=setTimeout(i,2600);return}const r=a[e++];b.spawn(je(r[0],r[1],[10+Math.random()*32,38,9+Math.random()*22])),t.dm=setTimeout(i,e===a.length?7e3:1500)};t.dm=setTimeout(i,1500)}let qt=0,v0=0,Te=60,b0=0,He=0;function ot(){const e=Math.min(devicePixelRatio||1,2),a=innerWidth*e,i=innerHeight*e,r=Math.min(1,Math.sqrt(115e4/(a*i)))*t.scale;F.resize(Math.max(320,Math.round(a*r/2)*2),Math.max(200,Math.round(i*r/2)*2))}function Tt(e){const a=performance.now();requestAnimationFrame(Tt);let i=(e-qt)/1e3||.016;qt=e,i>.5&&(i=.016);const r=Math.min(i,.034);Te+=(1/Math.max(i,.004)-Te)*.04,++He>240&&He%90===0&&!document.hidden&&(Te<44&&t.scale>.56?(t.scale-=.1,ot()):Te<38&&t.nmax>4*D?t.nmax--:Te>57&&t.nmax<12*D&&t.nmax++),t.time+=r;const n=(me.ArrowRight?1:0)-(me.ArrowLeft?1:0),o=(me.ArrowDown?1:0)-(me.ArrowUp?1:0);(n||o)&&(t.px=L(t.px+n*r*420,0,innerWidth),t.py=L(t.py+o*r*420,0,innerHeight)),Vt(r);const l=-210*[1,0,-.6][t.grav];t.shake=Math.max(0,t.shake-r*.9);const c=t.shake*520;b.gravity=[Math.sin(t.time*27)*c,l+Math.abs(Math.sin(t.time*31))*c*.7,Math.cos(t.time*23)*c*.6],t.shake>0&&(t.jolt=Math.max(t.jolt||0,t.shake*1.6)),t.trap=Math.max(0,t.trap-r),b.trap=t.trap>0?1:0,t.trap>0&&(b.gravity=[0,-330,0]),t.open=L((t.open||0)+(t.trap>.25?r*6:-r*5),0,1);const p=t.pause?0:t.slow?.22:1,s=Xt();let d=r*p,f=Math.ceil(d*60*s-.05);if(f>t.nmax&&(f=t.nmax,d=f/60/s),t.subdt=f?d/f:0,t.sub=f,t.simdt=d,t.simt=(t.simt||0)+d,i0(r),u.hold>=0){const v=Se(),x=P.eye.map((A,$)=>A+v[$]*u.hz);(u.moved||t.time-u.from[2]>.3)&&(u.moved=!0,b.bt[u.hold]=[L(x[0],6,46),L(x[1],6,42),L(x[2],6,34),1])}t.pause||t0(r),u.fresh={eat:0,sweet:0,dust:0,hot:0,beam:0},t.mode==="shift"&&!t.pause&&s0(r),t.flash=Math.max(0,t.flash-r*1.5);const h=F.pick;h.x=t.px/innerWidth,h.y=t.py/innerHeight,b.cols.forEach(v=>v.act=v.on);const m=de.createCommandEncoder();if(b.step(m,f,t.subdt,O.tw(0,1)),F.frame(m,P,{time:b.time,cat:t.cat,catTop:t.catTop,trap:t.open,flash:t.flash**2,belt:0,cur:t.cur||[0,0,0,0],curc:t.curc||[1,1,1,0]},O),O.resolve(m),de.queue.submit([m.finish()]),b.read(),F.after(),O.read(),O.cpu+=(performance.now()-a-O.cpu)*.1,t.frames=(t.frames||0)+1,t.subs=(t.subs||0)+f,O.on&&He%15===0&&(g("#meter").textContent=O.text({L:M().meter,lang:E,fps:Te,alive:b.alive,cap:t.cap,sub:f,rate:f/Math.max(t.simdt,1e-6),grid:`${Ke}\xD7${Ve}\xD7${Re} (${We})`,w:F.W,h:F.H})),He%6===0&&(g("#score").textContent=Math.floor(t.score).toLocaleString(E),g("#mix").textContent=t.mix>1?"x"+t.mix:"",g("#load").style.setProperty("--l",Math.min(100,b.alive/t.cap*100)+"%")),ue.i>=0){ue.t-=r;const v=g("#bubble");if(ue.t<=0||!u.on[ue.i])v.hidden=!0,ue.i=-1;else{const x=ge(ue.i);x[1]+=oe[ue.i].r+1;const A=Jt(x);v.style.left=L(A[0],120,innerWidth-120)+"px",v.style.top=Math.max(60,A[1])+"px"}}}(async()=>{C.mute&&(z.on=!1),C.radio===!1&&(z.music=!1),W();const e=i=>{g("#fail").textContent=i,g("#fail").hidden=!1},a=navigator.gpu&&await navigator.gpu.requestAdapter({powerPreference:"high-performance"}).catch(()=>null);if(!a)return e(M().nogpu);try{de=await a.requestDevice({requiredFeatures:a.features.has("timestamp-query")?["timestamp-query"]:[]})}catch{return e(M().nogpu)}de.lost.then(i=>i.reason!=="destroyed"&&e(M().lost)),de.addEventListener("uncapturederror",i=>console.error(i.error.message)),O=new Ut(de,a),O.on=!!C.stats,g("#meter").hidden=!O.on,b=new _t(de,Math.ceil(49152*se/64)*64),b.onStats=n0,t.crack={},F=new Ft(de,he,b),ot(),addEventListener("resize",ot),R?(qe("free"),parent.postMessage({mincik:"ready"},location.origin)):zt(),requestAnimationFrame(Tt)})()})();
