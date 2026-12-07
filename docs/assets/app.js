var WA="77079669902",S=SND;
window.ambient=function(A,out){var o=A.createOscillator(),o2=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter();o.type="sawtooth";o2.type="sawtooth";o.frequency.value=55;o2.frequency.value=55.4;f.type="lowpass";f.frequency.value=300;g.gain.value=.03;o.connect(f);o2.connect(f);f.connect(g);g.connect(out);o.start();o2.start();
 var l=A.createOscillator(),lg=A.createGain();l.frequency.value=.08;lg.gain.value=200;l.connect(lg);lg.connect(f.frequency);l.start()};
var items=[["🧟","Зомби","Зомби"],["👻","Хоррор","Хоррор"],["🔫","Шутер","Шутер"],["⚔️","Сражения","Шайқас"],["👾","Детские","Балаларға"],["🎰","Zombie Vegas","Zombie Vegas"],["🤝","Командная","Командалық"]];
for(var r=0;r<3;r++){var ul=$("#r"+r),h="";for(var k=0;k<24;k++){var it=items[(k+r*2)%items.length];h+='<li>'+it[0]+'<small>'+T(it[1],it[2])+'</small></li>'}ul.innerHTML=h}
var spinning=false;
$("#spin").onclick=function(){if(spinning)return;spinning=true;var res=[];
 for(var r=0;r<3;r++)(function(r){var ul=$("#r"+r),stop=8+Math.floor(Math.random()*12)+r*3,y=0,start=performance.now(),dur=1200+r*500;
  ul.style.transition="none";ul.style.transform="translateY(0)";void ul.offsetWidth;ul.style.transition="transform "+dur+"ms cubic-bezier(.15,.7,.2,1)";ul.style.transform="translateY(-"+(stop*170)+"px)";res[r]=items[(stop+r*2)%items.length];
  var tk=setInterval(function(){S.tone(1200+r*200,.03,"square",.04)},70);setTimeout(function(){clearInterval(tk);S.tone(500+r*100,.12,"square",.08)},dur)})(r);
 setTimeout(function(){spinning=false;var main=res[1],win=res[0][1]==res[1][1]&&res[1][1]==res[2][1];$("#res").innerHTML=(win?"🎉 JACKPOT! ":"")+T("Твоя игра: ","Сенің ойының: ")+"<b>"+T(main[1],main[2])+"</b>"+T(" — бронируй ниже ↓"," — төменде брондау ↓");$("#g").value=main[1];
  [0,4,7,12].forEach(function(n,i){S.tone(523*Math.pow(2,n/12),.3,"square",.06,i*.08)})},2300)};
$$(".fl").forEach(function(b){b.onclick=function(){$$(".fl").forEach(function(x){x.classList.remove("on")});b.classList.add("on");var f=b.dataset.f;$("#fd").textContent=T("Этаж "+f+" из 4 — свой дизайн, противники, боссы и механики.",f+"-қабат (4-тен) — өз дизайны, жаулары, боссы және механикасы.");S.tone(880,.15,"sine",.08);S.tone(660,.25,"sine",.07,.15);if(S.on){S.tone(90,.6,"sawtooth",.06,.2,60)}}});
$("#d").valueAsDate=new Date();
$("#book").onclick=function(){book(WA,["Здравствуйте! Хотим записаться в ARENA-X 🎮","Игра: "+$("#g").value,"Человек: "+$("#n").value,"Дата: "+($("#d").value||"—")]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
