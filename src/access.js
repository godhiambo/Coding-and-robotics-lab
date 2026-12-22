// ===== Access: what is free, what needs Plus (parent code) or a school plan =====
// Free for everyone: the first 3 missions, the Free Lab, the first lesson and first coding step of each Academy group, 3 Mila helps a day.
// Unlocked by a paid school class (checked on the server from the learner's class token) or by a personal Plus code (bought with M-PESA).
// The server decides who is paid; this file only shows locks and the upgrade screen. The 3-asks-a-day Mila limit is enforced on the server.
(function(){
var KEY="mm_ac",CK="mm_acs",FREE_MISSIONS=3,CACHE_MS=14*86400000,listeners=[];
var st={paid:false,via:"none",until:0,code:""};
function get(k){try{return localStorage.getItem(k)||"";}catch(e){return "";}}
function put(k,v){try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k);}catch(e){}}
// Android app mode (Play Store build): no prices, no M-PESA, no buy buttons. Detected from the app launch (referrer android-app://) or ?android=1, then remembered.
var ANDROID=(function(){try{var q=location.search;if(/[?&]android=0\b/.test(q)){localStorage.removeItem("mm_android");return false;}
 if(/[?&]android=1\b/.test(q)||/[?&]source=android\b/.test(q)||(document.referrer||"").indexOf("android-app://")===0)localStorage.setItem("mm_android","1");
 return localStorage.getItem("mm_android")==="1";}catch(e){return /android-app:\/\//.test(document.referrer||"");}})();
function enforced(){return /^https?:$/.test(location.protocol);}
function fire(){listeners.forEach(function(f){try{f(st);}catch(e){}});}
function load(){st.code=get(KEY);try{var c=JSON.parse(get(CK)||"null");if(c&&c.paid&&Date.now()-c.ts<CACHE_MS&&(!c.until||c.until>Date.now())){st.paid=true;st.via=c.via;st.until=c.until||0;}}catch(e){}}
function refresh(){
 if(!enforced())return Promise.resolve(st);
 var lt="";try{lt=window.MM_lt?window.MM_lt():"";}catch(e){}
 return fetch("/api/access/status",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(Object.assign({ac:st.code,lt:lt},window.MM_teacher?MM_teacher():{}))}).then(function(r){return r.json();}).then(function(j){
  if(j&&typeof j.paid==="boolean"){var was=st.paid;st.paid=j.paid;st.via=j.via||"none";st.until=j.until||0;put(CK,j.paid?JSON.stringify({paid:true,via:st.via,until:st.until,ts:Date.now()}):"");if(was!==st.paid)fire();}
  return st;}).catch(function(){return st;});}
function paid(){return !enforced()||st.paid;}
function lockedLevel(i){var l=window.Core&&Core.LEVELS[i];return !paid()&&i>=FREE_MISSIONS&&!!l&&l.id!=="sandbox";}
// Academy: the first lesson of each age group is free (the order they appear in the list)
function lockedLesson(l){if(paid()||!window.LESSONS||!l)return false;var first=LESSONS.filter(function(x){return x.age===l.age;})[0];return !first||first.id!==l.id;}
function lockedStep(i){return !paid()&&i>=1;}
function onChange(f){listeners.push(f);}
function setCode(c,quiet){put(KEY,c);st.code=c;return refresh().then(function(s){if(!quiet)fire();return s;});}
// ---------- upgrade screen ----------
var box=null;
function el(t,css,txt){var e=document.createElement(t);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e;}
function close(){if(box&&box.parentNode)box.parentNode.removeChild(box);box=null;}
function androidCard(card,reason){
 var why={mission:"This mission is locked.",lesson:"This lesson is locked.",step:"This coding step is locked.",mila:"You have used your free Mila helps for today. Come back tomorrow."}[reason]||"";
 card.appendChild(el("h2","margin:0 0 4px","🔒 Locked"));
 if(why)card.appendChild(el("p","margin:0 0 8px;color:#fbbf24;font-weight:600",why));
 card.appendChild(el("p","margin:0 0 10px;color:#94a3b8;font-size:14px","Free for everyone: the first 3 missions, the Free Lab, the first lesson and coding step of each Academy group, and 3 Mila helps a day."));
 var msg=el("div","min-height:20px;margin:6px 0;font-size:14px");
 function say(t,c){msg.textContent=t;msg.style.color=c==="err"?"#f87171":c==="ok"?"#4ade80":"#94a3b8";}
 card.appendChild(el("div","font-weight:600;margin-bottom:4px","Have an access code?"));
 var row=el("div","display:flex;gap:8px"),ci=el("input","flex:1;padding:9px;border-radius:10px;border:1px solid #243049;background:#0b1220;color:#e5e7eb;text-transform:uppercase");ci.placeholder="XXXXX-XXXXX";ci.maxLength=14;
 var cb=el("button","padding:9px 14px;border-radius:10px;border:1px solid #243049;background:#111c33;color:#e5e7eb;cursor:pointer","Unlock");
 cb.onclick=function(){var v=ci.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^(.{5})(.{5}).*$/,"$1-$2");if(!v)return;say("Checking…");setCode(v,true).then(function(s){if(s.paid&&s.via==="code"){fire();say("Unlocked. Enjoy!","ok");setTimeout(close,900);}else{put(KEY,"");st.code="";say("That code was not recognised.","err");}});};
 row.appendChild(ci);row.appendChild(cb);card.appendChild(row);card.appendChild(msg);
 var x=el("button","margin-top:6px;padding:8px 12px;border-radius:10px;border:1px solid #243049;background:transparent;color:#94a3b8;cursor:pointer","Close");x.onclick=close;card.appendChild(x);}
function upsell(reason){
 close();
 var why={mission:"Missions 4 and up need Plus or a school plan.",lesson:"This lesson needs Plus or a school plan.",step:"This coding step needs Plus or a school plan.",mila:"You have used your free Mila helps for today."}[reason]||"";
 box=el("div","position:fixed;inset:0;background:rgba(2,6,23,.78);z-index:9999;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:16px");
 var card=el("div","background:#0f172a;border:1px solid #243049;border-radius:14px;max-width:440px;width:100%;padding:16px;color:#e5e7eb;margin:auto");
 box.appendChild(card);box.onclick=function(e){if(e.target===box)close();};
 if(ANDROID){androidCard(card,reason);document.body.appendChild(box);return;}
 var h=el("h2","margin:0 0 4px","⭐ Unlock with Plus");card.appendChild(h);
 if(why)card.appendChild(el("p","margin:0 0 8px;color:#fbbf24;font-weight:600",why));
 var p1=el("p","margin:0 0 8px;color:#94a3b8;font-size:14px","Free for everyone: the first 3 missions, the Free Lab, the first lesson and coding step of each Academy group, and 3 Mila helps a day.");card.appendChild(p1);
 card.appendChild(el("p","margin:0 0 10px;font-size:14px","Plus unlocks all missions, the whole Academy and Mila's help on any device."));
 var msg=el("div","min-height:20px;margin:6px 0;font-size:14px");
 // pay
 var plans=[["plus_term","1 term (90 days)",500],["plus_year","1 year",1500]],sel="plus_term",pb=el("div","display:flex;gap:8px;margin:6px 0");
 var btns=plans.map(function(p){var b=el("button","flex:1;padding:8px;border-radius:10px;border:1px solid #243049;background:#111c33;color:#e5e7eb;cursor:pointer",p[1]+"\nKES "+p[2].toLocaleString());b.style.whiteSpace="pre-line";b.onclick=function(){sel=p[0];paint();};pb.appendChild(b);return b;});
 function paint(){btns.forEach(function(b,i){var on=plans[i][0]===sel;b.style.borderColor=on?"#22c55e":"#243049";b.style.background=on?"#14532d":"#111c33";});}paint();
 card.appendChild(pb);
 var ph=el("input","width:100%;padding:9px;border-radius:10px;border:1px solid #243049;background:#0b1220;color:#e5e7eb;box-sizing:border-box;margin:4px 0");ph.placeholder="M-PESA phone, e.g. 0712345678";ph.type="tel";ph.inputMode="tel";card.appendChild(ph);
 var go=el("button","width:100%;padding:10px;border-radius:10px;border:0;background:#22c55e;color:#04210f;font-weight:700;cursor:pointer;margin:4px 0","Pay with M-PESA");card.appendChild(go);
 card.appendChild(msg);
 var polling=0;
 function say(t,c){msg.textContent=t;msg.style.color=c==="err"?"#f87171":c==="ok"?"#4ade80":"#94a3b8";}
 function unlocked(code){card.innerHTML="";card.appendChild(el("h2","margin:0 0 6px","✅ Plus is on"));card.appendChild(el("p","color:#94a3b8;font-size:14px","Your access code is below. Write it down: you can type it on any phone or computer to unlock Plus there too."));
  card.appendChild(el("div","font-size:26px;font-weight:800;letter-spacing:2px;text-align:center;padding:12px;background:#0b1220;border-radius:10px;margin:8px 0",code));
  var c=el("button","width:100%;padding:10px;border-radius:10px;border:0;background:#38bdf8;color:#031b2a;font-weight:700;cursor:pointer","Start learning");c.onclick=close;card.appendChild(c);}
 function poll(id,n){if(!box)return;if(n>30){say("We did not get the payment yet. If money was taken, wait a minute and press Pay again or contact Milestone Minds with your M-PESA message.","err");go.disabled=false;return;}
  fetch("/api/pay/pstatus",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({id:id})}).then(function(r){return r.json();}).then(function(j){
   if(j.status==="paid"&&j.code){setCode(j.code,true).then(function(){fire();unlocked(j.code);});return;}
   if(j.status==="failed"){say("The payment was cancelled or failed"+(j.note?" ("+j.note+")":"")+". You can try again.","err");go.disabled=false;return;}
   if(j.status==="mismatch"){say("The amount did not match. Please contact Milestone Minds with your M-PESA message.","err");go.disabled=false;return;}
   polling=setTimeout(function(){poll(id,n+1);},4000);}).catch(function(){polling=setTimeout(function(){poll(id,n+1);},5000);});}
 go.onclick=function(){go.disabled=true;say("Sending the request to your phone…");
  fetch("/api/pay/personal",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({plan:sel,phone:ph.value})}).then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});}).then(function(x){
   if(!x.ok||x.j.error){say(x.j.error||"Payment could not start.","err");go.disabled=false;return;}
   say("Check your phone and enter your M-PESA PIN. Waiting for the payment…");poll(x.j.id,0);}).catch(function(){say("No internet connection. Try again when you are online.","err");go.disabled=false;});};
 // have a code
 card.appendChild(el("hr","border:0;border-top:1px solid #243049;margin:12px 0"));
 card.appendChild(el("div","font-weight:600;margin-bottom:4px","Already have a code?"));
 var row=el("div","display:flex;gap:8px"),ci=el("input","flex:1;padding:9px;border-radius:10px;border:1px solid #243049;background:#0b1220;color:#e5e7eb;text-transform:uppercase");ci.placeholder="XXXXX-XXXXX";ci.maxLength=14;
 var cb=el("button","padding:9px 14px;border-radius:10px;border:1px solid #243049;background:#111c33;color:#e5e7eb;cursor:pointer","Unlock");
 cb.onclick=function(){var v=ci.value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^(.{5})(.{5}).*$/,"$1-$2");if(!v)return;say("Checking…");setCode(v,true).then(function(s){if(s.paid&&s.via==="code"){fire();unlocked(st.code);}else{put(KEY,"");st.code="";say("That code was not recognised or has expired.","err");}});};
 row.appendChild(ci);row.appendChild(cb);card.appendChild(row);
 card.appendChild(el("p","color:#94a3b8;font-size:13px;margin:12px 0 4px","Teachers and schools: join a class plan in the Class tab. Every learner in a paid class is unlocked automatically."));
 // admin: unlock this device with the admin key (the key is sent once and never stored)
 var ad=el("div","margin-top:10px"),al=el("a","color:#64748b;font-size:12px;cursor:pointer;text-decoration:underline","Admin");ad.appendChild(al);
 var ap=el("div","display:none;margin-top:6px"),ak=el("input","width:100%;padding:9px;border-radius:10px;border:1px solid #243049;background:#0b1220;color:#e5e7eb;box-sizing:border-box");ak.type="password";ak.placeholder="Admin key";ak.autocomplete="off";
 var ab=el("button","width:100%;margin-top:6px;padding:9px;border-radius:10px;border:0;background:#a78bfa;color:#1e1b4b;font-weight:700;cursor:pointer","Unlock this device (admin)");
 ap.appendChild(ak);ap.appendChild(ab);ad.appendChild(ap);al.onclick=function(){ap.style.display=ap.style.display==="none"?"block":"none";if(ap.style.display==="block")ak.focus();};
 ab.onclick=function(){var k=ak.value.trim();if(!k)return;ab.disabled=true;say("Checking the admin key…");
  fetch("/api/admin/access",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({adminKey:k,days:1500,note:"admin device"})}).then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});}).then(function(x){
   ak.value="";if(!x.ok||!x.j.code){say(x.j.error||"That admin key was not accepted.","err");ab.disabled=false;return;}
   setCode(x.j.code,true).then(function(){fire();unlocked(x.j.code);});}).catch(function(){say("No internet connection.","err");ab.disabled=false;});};
 card.appendChild(ad);
 var x=el("button","margin-top:6px;padding:8px 12px;border-radius:10px;border:1px solid #243049;background:transparent;color:#94a3b8;cursor:pointer","Not now");x.onclick=function(){if(polling)clearTimeout(polling);close();};card.appendChild(x);
 document.body.appendChild(box);}
load();
window.MM_access={android:ANDROID,lockLabel:function(pre){pre=pre||"";return pre+(ANDROID?"Locked":"Unlock with Plus");},clean:function(m){return ANDROID&&/plus|plan|pay|m-pesa|kes|ksh/i.test(m||"")?"You have used your free Mila helps for today. Come back tomorrow.":m;},paid:paid,state:function(){return st;},refresh:refresh,lockedLevel:lockedLevel,lockedLesson:lockedLesson,lockedStep:lockedStep,upsell:upsell,onChange:onChange,setCode:setCode,code:function(){return st.code;}};
setTimeout(refresh,800);
if(!ANDROID&&/#admin\b/.test(location.hash))setTimeout(function(){upsell("");var l=box&&[].filter.call(box.querySelectorAll("a"),function(x){return x.textContent==="Admin";})[0];if(l)l.click();},1200);
})();
