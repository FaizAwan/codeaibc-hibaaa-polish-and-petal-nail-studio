
var WA_NUMBER="923000000000"; /* replace with the salon's real WhatsApp number */
var WA_DISPLAY="+92 300 0000000";
var $=function(s){return document.querySelector(s)};
var fmt=function(n){return "PKR "+n.toLocaleString("en-PK")};
document.getElementById("yr").textContent=new Date().getFullYear();
$("#phoneText").textContent=WA_DISPLAY;
$("#waFloat").href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent("Assalam o Alaikum! I want to book a nail appointment at Polish & Petal.");
var words=["Gel Nails","Chrome","French Tips","Nail Art","Bridal Sets","Spa Pedicure","Acrylic Extensions","Aura Nails"];
var seq=words.map(function(w){return "<span>✿ "+w+"</span>"}).join("");
$("#marq").innerHTML=seq+seq;

var SERVICES=[
{name:"Gel Nails",img:"gel",price:3000,time:"60 mins",tag:"Most loved",color:"#ec4899",desc:"Glossy, chip-free colour that stays shiny for up to three weeks."},
{name:"Acrylic Extensions",img:"acrylic",price:5500,time:"90 mins",tag:"Length",color:"#a78bfa",desc:"Sculpted length in almond, coffin or stiletto — strong and elegant."},
{name:"Hand-Painted Nail Art",img:"nailart",price:4500,time:"75 mins",tag:"Art",color:"#fb923c",desc:"Florals, swirls, tiny hearts — painted freehand, one nail at a time."},
{name:"Classic Manicure",img:"manicure",price:1800,time:"45 mins",tag:"Care",color:"#0d9488",desc:"Soak, shape, cuticle care, massage and your choice of polish."},
{name:"Spa Pedicure",img:"pedicure",price:2500,time:"60 mins",tag:"Relax",color:"#0284c7",desc:"Warm soak, scrub, massage and polish — feet that feel brand new."},
{name:"French Tips",img:"french",price:3500,time:"60 mins",tag:"Timeless",color:"#b45309",desc:"Clean white tips on a blush base, with a colourful twist if you like."},
{name:"Chrome Nails",img:"chrome",price:4000,time:"60 mins",tag:"Trending",color:"#9333ea",desc:"Mirror-shine glazed finish over pink, lavender or pearl bases."},
{name:"Bridal Nails",img:"bridal",price:8000,time:"2 hours",tag:"Bridal",color:"#db2777",desc:"Pearls, soft shimmer and delicate detail for your big day."}];
$("#serviceGrid").innerHTML=SERVICES.map(function(s){
return '<article class="card reveal"><div class="imgwrap"><img src="'+NAIL_IMAGES[s.img]+'" alt="'+s.name+'" loading="lazy"><span class="tag" style="background:'+s.color+'">'+s.tag+'</span></div>'+
'<div class="body"><h3>'+s.name+'</h3><p>'+s.desc+'</p><div class="meta"><span class="price">'+fmt(s.price)+'</span><span class="time">'+s.time+'</span></div>'+
'<button class="btn small book-service" data-service="'+s.name+' ('+fmt(s.price)+')" style="width:100%;margin-top:14px">Book '+s.name+'</button></div></article>'}).join("");

var COLOURS=[["Bubblegum Pink","#ec4899"],["Hot Coral","#fb7185"],["Peach Sorbet","#fdba74"],["Sunshine","#facc15"],["Mint Fresh","#34d399"],["Sky Blue","#38bdf8"],["Lavender","#a78bfa"],["Lilac Mist","#c4b5fd"],["Rose Red","#dc2626"],["Berry Wine","#9d174d"],["Nude Blush","#e7b8a2"],["Pearl White","#f1e8dc"]];
var SHAPES=[["Almond",0],["Oval",0],["Square",0],["Coffin",500],["Stiletto",700]];
var FINISHES=[["Glossy",0],["Matte",300],["Chrome",800],["Glitter",600]];
var pick={colour:COLOURS[0],shape:SHAPES[0],finish:FINISHES[0]},BASE=3000;
$("#bottles").innerHTML=COLOURS.map(function(c,i){
return '<button type="button" class="bottle'+(i===0?" on":"")+'" data-i="'+i+'"><span class="cap"></span><span class="glass" style="background:'+c[1]+'"></span>'+c[0]+'</button>'}).join("");
function chips(el,items,key){
 el.innerHTML=items.map(function(it,i){return '<button type="button" class="chip'+(i===0?" on":"")+'" data-i="'+i+'">'+it[0]+(it[1]?" +"+it[1]:"")+'</button>'}).join("");
 el.addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;
  el.querySelectorAll(".chip").forEach(function(c){c.classList.remove("on")});b.classList.add("on");
  pick[key]=items[+b.dataset.i];renderPick();});}
chips($("#shapes"),SHAPES,"shape");chips($("#finishes"),FINISHES,"finish");
$("#bottles").addEventListener("click",function(e){var b=e.target.closest(".bottle");if(!b)return;
 document.querySelectorAll(".bottle").forEach(function(c){c.classList.remove("on")});b.classList.add("on");
 pick.colour=COLOURS[+b.dataset.i];renderPick();});
$("#hand").innerHTML=[150,190,205,185,140].map(function(h){return '<div class="finger" style="height:'+h+'px"><span class="nail"></span></div>'}).join("");
function pickTotal(){return BASE+pick.shape[1]+pick.finish[1]}
function renderPick(){var hand=$("#hand");
 hand.className="hand shape-"+pick.shape[0].toLowerCase()+" finish-"+pick.finish[0].toLowerCase();
 hand.style.setProperty("--nail",pick.colour[1]);
 hand.querySelectorAll(".nail").forEach(function(n){n.style.backgroundColor=pick.colour[1]});
 $("#pickName").textContent=pick.colour[0];
 $("#pickSub").textContent=pick.shape[0]+" shape · "+pick.finish[0]+" finish";
 $("#pickPrice").textContent=fmt(pickTotal());}
renderPick();

var GAL=[["g1","Floral French","Elegant","White tips with a hand-painted pink flower"],
["g2","Lavender Haze","Pastel","Soft purple almond set"],
["g3","Mint Fresh","Pastel","Cool mint square nails"],
["g4","Classic Red","Bold","Glossy red, always in style"],
["g5","Baby Boomer Ombré","Elegant","Pink-to-white gradient"],
["g6","Golden Glitter","Glitter","Full gold sparkle set"],
["g7","Sky Blue Almond","Pastel","Powder blue with art accents"],
["g8","Coral Pop","Bold","Bright coral summer set"]];
var CATS=["All","Pastel","Bold","Elegant","Glitter"];
$("#filters").innerHTML=CATS.map(function(c,i){return '<button type="button" class="chip'+(i===0?" on":"")+'" data-cat="'+c+'">'+c+'</button>'}).join("");
$("#gal").innerHTML=GAL.map(function(g,i){
return '<figure data-cat="'+g[2]+'" data-i="'+i+'" tabindex="0"><img src="'+NAIL_IMAGES[g[0]]+'" alt="'+g[1]+' nail design" loading="lazy"><figcaption>'+g[1]+'<small>'+g[3]+'</small></figcaption></figure>'}).join("");
$("#filters").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;
 document.querySelectorAll("#filters .chip").forEach(function(c){c.classList.remove("on")});b.classList.add("on");
 document.querySelectorAll("#gal figure").forEach(function(f){f.classList.toggle("hide",b.dataset.cat!=="All"&&f.dataset.cat!==b.dataset.cat)});});
var lb=$("#lightbox"),lbI=0;
function showLb(i){lbI=(i+GAL.length)%GAL.length;$("#lbImg").src=NAIL_IMAGES[GAL[lbI][0]];$("#lbImg").alt=GAL[lbI][1];
 $("#lbCap").textContent=GAL[lbI][1]+" — "+GAL[lbI][3];lb.classList.add("open")}
$("#gal").addEventListener("click",function(e){var f=e.target.closest("figure");if(f)showLb(+f.dataset.i)});
$("#lbClose").onclick=function(){lb.classList.remove("open")};
$("#lbPrev").onclick=function(){showLb(lbI-1)};$("#lbNext").onclick=function(){showLb(lbI+1)};
lb.addEventListener("click",function(e){if(e.target===lb)lb.classList.remove("open")});
document.addEventListener("keydown",function(e){if(!lb.classList.contains("open"))return;
 if(e.key==="Escape")lb.classList.remove("open");if(e.key==="ArrowLeft")showLb(lbI-1);if(e.key==="ArrowRight")showLb(lbI+1)});

var PACKS=[
{name:"Glow-Up Day",price:4200,hot:false,items:["Classic manicure","Spa pedicure","Any polish colour","Hand massage"]},
{name:"Bestie Date",price:7500,hot:true,items:["Gel set for two","Matching or mix-and-match shades","Nail art on 2 nails each","Complimentary chai"]},
{name:"Bridal Dream",price:12000,hot:false,items:["Bridal gel set with pearls","Spa mani + pedi","Trial shade session","Touch-up within 7 days"]}];
$("#packGrid").innerHTML=PACKS.map(function(p){
return '<div class="pkg reveal'+(p.hot?" hot":"")+'">'+(p.hot?'<span class="badge">Most Booked</span>':"")+
'<h3>'+p.name+'</h3><div class="amt">'+fmt(p.price)+'</div><ul>'+p.items.map(function(i){return "<li>"+i+"</li>"}).join("")+"</ul>"+
'<button class="btn book-service" data-service="Package: '+p.name+' ('+fmt(p.price)+')">Book '+p.name+'</button></div>'}).join("");

var FAQ=[
["How long do gel nails last?","With normal care, a gel set stays glossy for about 2–3 weeks. Wear gloves for washing up and use cuticle oil daily to keep them looking fresh."],
["Do I need an appointment, or can I walk in?","Walk-ins are welcome when a chair is free, but booking on WhatsApp guarantees your slot, your technician and your shade."],
["Can I bring a design photo?","Yes, please do! Save any design from our gallery or your own screenshot and show us — we will match the colour and art as closely as we can."],
["How do I remove acrylic or gel safely?","Book a removal with us (PKR 800) instead of peeling at home. We soak and lift gently so your natural nails stay strong."],
["Do you take group or bridal bookings?","Yes — bridal parties and bestie dates are our favourite. Reserve 3–5 days ahead so we can keep chairs together for your group."]];
$("#faqList").innerHTML=FAQ.map(function(f){return "<details><summary>"+f[0]+"</summary><p>"+f[1]+"</p></details>"}).join("");

var sel=$("#fService");
var opts=SERVICES.map(function(s){return s.name+" ("+fmt(s.price)+")"})
 .concat(PACKS.map(function(p){return "Package: "+p.name+" ("+fmt(p.price)+")"}))
 .concat(["Design of the Week — Pink Aura (PKR 3,500)","Gel Removal (PKR 800)","Not sure — help me choose"]);
sel.innerHTML=opts.map(function(o){return "<option>"+o+"</option>"}).join("");
var TIMES=["11:00 AM","12:30 PM","2:00 PM","3:30 PM","5:00 PM","6:30 PM","8:00 PM"],selTime=TIMES[2];
$("#times").innerHTML=TIMES.map(function(t){return '<button type="button" class="chip'+(t===selTime?" on":"")+'" data-t="'+t+'">'+t+"</button>"}).join("");
$("#times").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;
 document.querySelectorAll("#times .chip").forEach(function(c){c.classList.remove("on")});b.classList.add("on");selTime=b.dataset.t;summary();});
var dateEl=$("#fDate"),today=new Date();
dateEl.min=today.toISOString().slice(0,10);
dateEl.value=new Date(today.getTime()+864e5).toISOString().slice(0,10);
function niceDate(v){if(!v)return "—";return new Date(v+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
function bookingText(){
 var note=$("#fNote").value.trim();
 return "Assalam o Alaikum Polish & Petal! I want to book an appointment.\nName: "+($("#fName").value.trim()||"—")+
 "\nPhone: "+($("#fPhone").value.trim()||"—")+"\nService: "+sel.value+
 "\nDate: "+niceDate(dateEl.value)+"\nTime: "+selTime+(note?"\nNote: "+note:"")+"\nPlease confirm my slot. Shukriya!";}
function summary(){$("#summary").textContent="Your booking message:\n"+bookingText()}
["fName","fPhone","fNote"].forEach(function(id){document.getElementById(id).addEventListener("input",summary)});
sel.addEventListener("change",summary);dateEl.addEventListener("change",summary);summary();
function goBook(service,note){
 if(service){for(var i=0;i<sel.options.length;i++){if(sel.options[i].text===service){sel.selectedIndex=i;break}}}
 if(note)$("#fNote").value=note;
 summary();document.getElementById("book").scrollIntoView({behavior:"smooth"});}
document.addEventListener("click",function(e){var b=e.target.closest(".book-service");if(b)goBook(b.dataset.service)});
$("#useLook").onclick=function(){goBook("Gel Nails (PKR 3,000)",
 "Colour Studio look: "+pick.colour[0]+", "+pick.shape[0]+" shape, "+pick.finish[0]+" finish (est. "+fmt(pickTotal())+")");};
$("#bookForm").addEventListener("submit",function(e){e.preventDefault();var ok=true;
 function check(err,valid){document.getElementById(err).style.display=valid?"none":"block";if(!valid)ok=false}
 check("eName",$("#fName").value.trim().length>=2);
 check("ePhone",$("#fPhone").value.replace(/\D/g,"").length>=10);
 check("eDate",!!dateEl.value);
 if(!ok){$("#copyMsg").textContent="Please fill the highlighted fields first.";return}
 window.open("https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(bookingText()),"_blank");
 $("#copyMsg").textContent="Opening WhatsApp with your booking message — just press send there.";});
$("#copyBtn").onclick=function(){
 var done=function(){$("#copyMsg").textContent="Booking details copied — paste them anywhere."};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(bookingText()).then(done,done)}else done();};
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{threshold:.1});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});
