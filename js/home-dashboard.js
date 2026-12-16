(function(){
"use strict";
function d(){try{return JSON.parse(localStorage.getItem('oge_fun_v1')||'{}');}catch(e){return {};}}
function $(id){return document.getElementById(id);}
function stripes(id,pct){var b=$(id);if(!b)return;var h='';for(var i=0;i<40;i++)h+='<i'+(i<Math.round(pct*0.4)?' class="on"':'')+'></i>';b.innerHTML=h;}
var S=[['russian','📖'],['math','🔢'],['history','🏛️'],['biology','🧬'],['physics','⚛️'],['english','🇬🇧'],['geography','🌍'],['social','⚖️'],['informatics','💻'],['literature','📕'],['chemistry','⚗️']];
function render(){
  var data=d(),subj=data.subj||{},sum=0,started=0;
  var chart=$('chart');
  if(chart){
    var h='<div class="ylines"><div><span>100</span></div><div><span>75</span></div><div><span>50</span></div><div><span>25</span></div><div><span>0</span></div></div>';
    S.forEach(function(s){var v=Math.min(100,subj[s[0]]||0);sum+=v;if(v)started++;
      h+='<a class="bar" href="'+s[0]+'/index.html"><span class="tip">'+v+'%</span><span class="stack"><span class="cap" style="height:'+(100-v)*0.6+'%"></span><span class="fill" style="height:'+Math.max(v,3)+'%"></span></span><span class="x">'+s[1]+'</span></a>';});
    chart.innerHTML=h;
  }
  if($('avgDone'))$('avgDone').textContent=Math.round(sum/S.length)+'%';
  if($('startedVal'))$('startedVal').textContent=(started<10?'0':'')+started;
  if($('heroSub'))$('heroSub').textContent='Продолжай учиться и получи 15 XP сегодня. Твоя серия: '+(data.streak||0)+' дн.';
  var mp=data.missionDone===new Date().toDateString()?100:0;
  stripes('missionStripes',mp);if($('missionPct'))$('missionPct').textContent=mp+'%';
  var qp=(data.quizBest||0)*20;stripes('quizStripes',qp);if($('quizPct'))$('quizPct').textContent=qp+'%';
}
var name=localStorage.getItem('oge_name')||'друг';
function setName(n){if($('heroName'))$('heroName').textContent=n;if($('profileName'))$('profileName').textContent=n==='друг'?'Ученик':n;if($('avaLetter'))$('avaLetter').textContent=(n==='друг'?'У':n[0]).toUpperCase();}
setName(name);
if($('profileBtn'))$('profileBtn').onclick=function(){var n=prompt('Как тебя зовут?',name==='друг'?'':name);if(n&&n.trim()){name=n.trim().slice(0,20);localStorage.setItem('oge_name',name);setName(name);}};
if($('searchBtn'))$('searchBtn').onclick=function(){var b=$('searchBar');b.classList.toggle('open');if(b.classList.contains('open'))$('searchInput').focus();};
if($('searchInput'))$('searchInput').oninput=function(){var q=this.value.toLowerCase();document.querySelectorAll('#subjectCards .card').forEach(function(c){c.classList.toggle('hide',q&&c.textContent.toLowerCase().indexOf(q)<0);});if(q)$('subjects').scrollIntoView({behavior:'smooth'});};
if($('bellBtn'))$('bellBtn').onclick=function(){$('appPanel').scrollIntoView({behavior:'smooth'});};
try{var n=window.OgeApp&&OgeApp.getNotify&&OgeApp.getNotify();if(n){if(!n.enabled)$('bellDot').classList.add('on');$('upTime').textContent=String(n.hour).padStart(2,'0')+':'+String(n.minute).padStart(2,'0');}}catch(e){}
if($('upDate'))$('upDate').textContent=new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
var mt=$('missionTitle');if(mt&&$('upTitle'))new MutationObserver(function(){$('upTitle').textContent=mt.textContent;}).observe(mt,{childList:true,characterData:true,subtree:true});
if(mt&&$('upTitle'))$('upTitle').textContent=mt.textContent;
/* calendar */
var cur=new Date();cur.setDate(1);
function cal(){var g=$('calGrid');if(!g)return;var visits=(d().visits)||{};var h='';['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].forEach(function(w){h+='<div class="wd">'+w+'</div>';});
  var off=(cur.getDay()+6)%7,days=new Date(cur.getFullYear(),cur.getMonth()+1,0).getDate(),t=new Date();
  for(var i=0;i<off;i++)h+='<div class="d e"></div>';
  for(var k=1;k<=days;k++){var dt=new Date(cur.getFullYear(),cur.getMonth(),k);var c=dt.toDateString()===t.toDateString()?' t':(visits[dt.toDateString()]?' v':'');h+='<div class="d'+c+'">'+k+'</div>';}
  g.innerHTML=h;$('calMonth').textContent=cur.toLocaleDateString('ru-RU',{month:'long',year:'numeric'});}
if($('calPrev'))$('calPrev').onclick=function(){cur.setMonth(cur.getMonth()-1);cal();};
if($('calNext'))$('calNext').onclick=function(){cur.setMonth(cur.getMonth()+1);cal();};
cal();render();
document.addEventListener('click',function(){setTimeout(render,50);});
})();
