// ===== Game blocks (Code tab): snap game blocks together; they compile to the same JavaScript the sandbox runs =====
(function(){
var KEY="mm_gb";
var KEYS=[["ArrowLeft","left arrow"],["ArrowRight","right arrow"],["ArrowUp","up arrow"],["ArrowDown","down arrow"]];
var COLORS={green:"#22c55e",blue:"#38bdf8",red:"#f87171",yellow:"#facc15",white:"#ffffff",purple:"#a78bfa"};
var DIRS=["left","right","up","down"],OBJ3=["player","target","enemy"],OBJ2=["target","enemy"],OBJ2B=["enemy","target"];
// each block: label parts (strings) and fields {k,sel|num}
var OPS={
 move:{p:["move player",{k:"d",sel:DIRS,v:"right"},"by",{k:"n",v:5}]},
 sadd:{p:["change score by",{k:"n",v:1}]},
 sset:{p:["set score to",{k:"n",v:0}]},
 ladd:{p:["change lives by",{k:"n",v:-1}]},
 lset:{p:["set lives to",{k:"n",v:3}]},
 resp:{p:["move",{k:"o",sel:OBJ2,v:"target"},"to a random spot"]},
 fall:{p:["make",{k:"o",sel:OBJ2B,v:"enemy"},"fall down by",{k:"n",v:3}]},
 chase:{p:["make the enemy chase the player at speed",{k:"n",v:1}]},
 color:{p:["colour of",{k:"o",sel:OBJ3,v:"player"},"is",{k:"c",sel:Object.keys(COLORS),v:"green"}]},
 win:{p:["if score is at least",{k:"n",v:10},"then you win"]},
 lose:{p:["if lives are 0 or less then game over"]}
};
var OPORDER=["move","sadd","sset","ladd","lset","resp","fall","chase","color","win","lose"];
var EVS={
 start:{p:["when the game starts"],ops:["sset","lset","color","resp"]},
 tick:{p:["forever (every moment)"],ops:["fall","chase","win","lose","sadd","ladd","resp","move","color"]},
 key:{p:["while key",{k:"a",sel:KEYS,v:"ArrowLeft"},"is held"],ops:["move","sadd","ladd","resp","color"]},
 touch:{p:["when the player touches the",{k:"a",sel:OBJ2,v:"target"}],ops:["sadd","ladd","sset","lset","resp","fall","win","lose","color"]}
};
var ORDER=["start","tick","key","touch"];
var EX={
 stars:{name:"Catch the falling stars",m:[
  {t:"start",b:[{o:"sset",n:0}]},
  {t:"tick",b:[{o:"fall",ob:"target",n:3},{o:"win",n:10}]},
  {t:"key",a:"ArrowLeft",b:[{o:"move",d:"left",n:6}]},
  {t:"key",a:"ArrowRight",b:[{o:"move",d:"right",n:6}]},
  {t:"touch",a:"target",b:[{o:"sadd",n:1},{o:"resp",ob:"target"}]}]},
 dodge:{name:"Dodge the falling blocks",m:[
  {t:"start",b:[{o:"lset",n:3}]},
  {t:"tick",b:[{o:"fall",ob:"enemy",n:4},{o:"lose"}]},
  {t:"key",a:"ArrowLeft",b:[{o:"move",d:"left",n:6}]},
  {t:"key",a:"ArrowRight",b:[{o:"move",d:"right",n:6}]},
  {t:"touch",a:"enemy",b:[{o:"ladd",n:-1},{o:"resp",ob:"enemy"}]}]},
 chase:{name:"Collect stars, escape the chaser",m:[
  {t:"start",b:[{o:"lset",n:3},{o:"sset",n:0}]},
  {t:"tick",b:[{o:"chase",n:1},{o:"win",n:5},{o:"lose"}]},
  {t:"key",a:"ArrowLeft",b:[{o:"move",d:"left",n:4}]},
  {t:"key",a:"ArrowRight",b:[{o:"move",d:"right",n:4}]},
  {t:"key",a:"ArrowUp",b:[{o:"move",d:"up",n:4}]},
  {t:"key",a:"ArrowDown",b:[{o:"move",d:"down",n:4}]},
  {t:"touch",a:"target",b:[{o:"sadd",n:1},{o:"resp",ob:"target"}]},
  {t:"touch",a:"enemy",b:[{o:"ladd",n:-1},{o:"resp",ob:"enemy"}]}]}
};
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v===null?d:v;}catch(e){return d;}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function num(v,d){v=Number(v);if(!isFinite(v))return d;return Math.max(-500,Math.min(500,Math.round(v*100)/100));}
function pick(v,list,d){return list.indexOf(v)>=0?v:d;}
function keyVals(){return KEYS.map(function(k){return k[0];});}
// make a stored/loaded model safe: only known blocks and known options survive
function clean(m){var out=[];if(!Array.isArray(m))return out;
 m.slice(0,16).forEach(function(e){if(!e||!EVS[e.t])return;
  var ne={t:e.t,b:[]};if(e.t==="key")ne.a=pick(e.a,keyVals(),"ArrowLeft");if(e.t==="touch")ne.a=pick(e.a,OBJ2,"target");
  (Array.isArray(e.b)?e.b:[]).slice(0,20).forEach(function(o){if(!o||!OPS[o.o])return;var no={o:o.o};
   OPS[o.o].p.forEach(function(f){if(typeof f==="string")return;
    if(f.k==="n")no.n=num(o.n,f.v);else if(f.k==="d")no.d=pick(o.d,DIRS,f.v);else if(f.k==="o")no.ob=pick(o.ob,f.sel,f.v);else if(f.k==="c")no.c=pick(o.c,f.sel,f.v);});
   ne.b.push(no);});
  out.push(ne);});
 return out;}
function stmt(o){var n=num(o.n,0);
 switch(o.o){
  case "move":
   if(o.d==="left")return "player.x = Math.max(0, player.x - "+n+");";
   if(o.d==="right")return "player.x = Math.min(W - player.w, player.x + "+n+");";
   if(o.d==="up")return "player.y = Math.max(0, player.y - "+n+");";
   return "player.y = Math.min(H - player.h, player.y + "+n+");";
  case "sadd":return "score = score + "+n+";";
  case "sset":return "score = "+n+";";
  case "ladd":return "lives = lives + "+n+";";
  case "lset":return "lives = "+n+";";
  case "resp":return "respawn("+o.ob+");";
  case "fall":return o.ob+".y = "+o.ob+".y + "+n+";\n    if ("+o.ob+".y > H) respawn("+o.ob+", true);";
  case "chase":return "if (enemy.x < player.x) enemy.x = enemy.x + "+n+"; else enemy.x = enemy.x - "+n+";\n    if (enemy.y < player.y) enemy.y = enemy.y + "+n+"; else enemy.y = enemy.y - "+n+";";
  case "color":return o.ob+".color = \""+COLORS[o.c]+"\";";
  case "win":return "if (score >= "+n+") stopGame(\"You win!\");";
  case "lose":return "if (lives <= 0) stopGame(\"Game over\");";}
 return "";}
function bodyJs(list,ind){return list.map(function(o){return ind+stmt(o).replace(/\n    /g,"\n"+ind);}).join("\n");}
function compile(model){var m=clean(model);
 var starts=m.filter(function(e){return e.t==="start";}),ticks=m.filter(function(e){return e.t==="tick";});
 var keysE=m.filter(function(e){return e.t==="key";}),touches=m.filter(function(e){return e.t==="touch";});
 var s="";
 starts.forEach(function(e){s+=bodyJs(e.b,"")+"\n";});
 var u="";
 ticks.forEach(function(e){u+="  // forever\n"+bodyJs(e.b,"  ")+"\n";});
 keysE.forEach(function(e){var kn=(KEYS.filter(function(k){return k[0]===e.a;})[0]||[0,e.a])[1];u+="  if (keys[\""+e.a+"\"]) {  // "+kn+" held\n"+bodyJs(e.b,"    ")+"\n  }\n";});
 touches.forEach(function(e){u+="  if (hit(player, "+e.a+")) {  // player touches the "+e.a+"\n"+bodyJs(e.b,"    ")+"\n  }\n";});
 return "<canvas id=\"c\" width=\"300\" height=\"200\" tabindex=\"0\" style=\"background:#0b1220;display:block;max-width:100%\"></canvas>\n"+
 "<div id=\"pad\" style=\"margin-top:6px\"><button data-k=\"ArrowLeft\">&#9664;</button> <button data-k=\"ArrowUp\">&#9650;</button> <button data-k=\"ArrowDown\">&#9660;</button> <button data-k=\"ArrowRight\">&#9654;</button></div>\n"+
 "<style>#pad button{font-size:22px;padding:8px 14px;touch-action:none}</style>\n"+
 "<script>\n"+
 "var c = document.getElementById(\"c\"), g = c.getContext(\"2d\");\n"+
 "var W = 300, H = 200;\n"+
 "var player = {x: 140, y: 170, w: 20, h: 20, color: \"#38bdf8\"};\n"+
 "var target = {x: 60, y: 20, w: 18, h: 18, color: \"#facc15\"};\n"+
 "var enemy = {x: 220, y: 20, w: 20, h: 20, color: \"#f87171\"};\n"+
 "var score = 0, lives = 3, over = false, message = \"\", keys = {};\n\n"+
 "function hit(a, b) {\n  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;\n}\n"+
 "function respawn(o, top) {\n  o.x = Math.random() * (W - o.w);\n  o.y = top ? 0 : Math.random() * (H - o.h - 40);\n}\n"+
 "function stopGame(text) {\n  message = text; over = true; console.log(text, \"score\", score);\n}\n\n"+
 "// ---- your blocks: when the game starts ----\n"+s+"\n"+
 "function update() {\n"+(u||"  // add a block to make something happen\n")+"}\n\n"+
 "function draw() {\n"+
 "  g.clearRect(0, 0, W, H);\n"+
 "  g.fillStyle = target.color; g.beginPath(); g.arc(target.x + 9, target.y + 9, 9, 0, 7); g.fill();\n"+
 "  g.fillStyle = enemy.color; g.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);\n"+
 "  g.fillStyle = player.color; g.fillRect(player.x, player.y, player.w, player.h);\n"+
 "  g.fillStyle = \"#fff\"; g.font = \"13px sans-serif\";\n"+
 "  g.fillText(\"Score \" + score + \"   Lives \" + lives, 8, 16);\n"+
 "  if (over) { g.font = \"24px sans-serif\"; g.fillText(message, 90, 100); }\n"+
 "}\n\n"+
 "// ---- keys and on-screen buttons ----\n"+
 "window.onkeydown = function(e) { keys[e.key] = true; if (e.key.indexOf(\"Arrow\") === 0) e.preventDefault(); };\n"+
 "window.onkeyup = function(e) { keys[e.key] = false; };\n"+
 "Array.prototype.forEach.call(document.querySelectorAll(\"#pad button\"), function(b) {\n"+
 "  b.onpointerdown = function() { keys[b.dataset.k] = true; };\n"+
 "  b.onpointerup = b.onpointerleave = function() { keys[b.dataset.k] = false; };\n"+
 "});\n\n"+
 "setInterval(function() {\n  if (!over) update();\n  draw();\n}, 40);\n"+
 "<\/script>\n";}
function mount(){
 var host=$("codetab");if(!host||$("gbCard"))return;
 var model=clean(jget(KEY,null));if(!model.length)model=clean(EX.stars.m);
 var d=document.createElement("div");d.className="card";d.id="gbCard";
 var exOpts=Object.keys(EX).map(function(k){return "<option value=\""+k+"\">"+esc(EX[k].name)+"</option>";}).join("");
 var addEv=ORDER.map(function(k){return "<option value=\""+k+"\">"+esc(EVS[k].p.filter(function(x){return typeof x==="string";}).join(" "))+"</option>";}).join("");
 d.innerHTML="<h2>🎮 Game blocks</h2><p class=\"sub\">Build a game by snapping blocks together. The blocks turn into real JavaScript that you can read and edit in the Web and game sandbox below. Move the player with the arrow keys or the buttons under the game.</p>"+
  "<div class=\"row\"><select id=\"gbEx\">"+exOpts+"</select><button id=\"gbLoad\">↺ Load example</button><button id=\"gbRun\" class=\"p\">▶ Run game</button></div>"+
  "<div class=\"sbx-split\"><div class=\"sbx-ed\"><div id=\"gbList\"></div>"+
  "<div class=\"row\" style=\"margin-top:8px\"><select id=\"gbAddEv\">"+addEv+"</select><button id=\"gbAddEvBtn\">＋ Add event</button></div></div>"+
  "<div class=\"sbx-out\"><div class=\"sub\"><b>Game</b></div><iframe id=\"gbFrame\" title=\"Game output\" sandbox=\"allow-scripts\" style=\"width:100%;height:330px;border:1px solid #243049;border-radius:8px;background:#fff;display:block\"></iframe>"+
  "<div class=\"sub\" style=\"margin-top:8px\"><b>Console</b></div><pre id=\"gbOut\" style=\"height:70px;box-sizing:border-box;overflow:auto;white-space:pre-wrap;margin:4px 0 0;padding:8px;background:#0b1220;border:1px solid #243049;border-radius:8px;font-size:12.5px;color:#cbd5e1\"></pre></div></div>"+
  "<details style=\"margin-top:10px\"><summary><b>Show the JavaScript my blocks make</b></summary><pre id=\"gbCode\" style=\"max-height:320px;overflow:auto;white-space:pre;font-size:12.5px;margin:6px 0\"></pre>"+
  "<div class=\"row2\"><button id=\"gbToSbx\">➡ Open in the sandbox editor</button><button id=\"gbCopy\">📋 Copy code</button></div></details><div id=\"gbMsg\" class=\"sub\"></div>";
 var sb=$("sbxCard");if(sb&&sb.parentNode===host)host.insertBefore(d,sb);else host.appendChild(d);
 var st=document.createElement("style");st.textContent=".gb-ev{border:1px solid #243049;border-radius:10px;padding:8px;margin:0 0 8px;background:rgba(56,189,248,.06)}.gb-h{font-weight:700;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.gb-op{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0 0 10px;padding:5px 8px;border-radius:8px;background:rgba(34,197,94,.10);border:1px solid rgba(34,197,94,.35)}.gb-op input[type=number]{width:64px}.gb-x{margin-left:auto;display:inline-flex;gap:4px}.gb-x button,.gb-h button{padding:2px 8px}.gb-ev select,.gb-ev input{font-size:14px}";document.head.appendChild(st);
 function say(t){$("gbMsg").textContent=t;}
 function field(f,val,ei,oi){
  if(f.k==="n")return "<input type=\"number\" data-f=\"n\" data-e=\""+ei+"\" data-o=\""+oi+"\" value=\""+num(val,f.v)+"\" step=\"1\">";
  var cur=f.k==="d"?val.d:f.k==="o"?val.ob:val.c;
  var opts=(f.sel||[]).map(function(x){var v=Array.isArray(x)?x[0]:x,l=Array.isArray(x)?x[1]:x;return "<option value=\""+esc(v)+"\""+(v===cur?" selected":"")+">"+esc(l)+"</option>";}).join("");
  return "<select data-f=\""+f.k+"\" data-e=\""+ei+"\" data-o=\""+oi+"\">"+opts+"</select>";}
 function render(){var h="";
  model.forEach(function(e,ei){
   var hd=EVS[e.t].p.map(function(f){if(typeof f==="string")return esc(f);
    var opts=f.sel.map(function(x){var v=Array.isArray(x)?x[0]:x,l=Array.isArray(x)?x[1]:x;return "<option value=\""+esc(v)+"\""+(v===e.a?" selected":"")+">"+esc(l)+"</option>";}).join("");
    return "<select data-ea=\""+ei+"\">"+opts+"</select>";}).join(" ");
   h+="<div class=\"gb-ev\"><div class=\"gb-h\">🟦 "+hd+"<span class=\"gb-x\"><button data-act=\"evup\" data-e=\""+ei+"\" title=\"Move up\">↑</button><button data-act=\"evdn\" data-e=\""+ei+"\" title=\"Move down\">↓</button><button data-act=\"evdel\" data-e=\""+ei+"\" title=\"Delete this event\">✕</button></span></div>";
   e.b.forEach(function(o,oi){
    var parts=OPS[o.o].p.map(function(f){return typeof f==="string"?esc(f):field(f,o,ei,oi);}).join(" ");
    h+="<div class=\"gb-op\">"+parts+"<span class=\"gb-x\"><button data-act=\"opup\" data-e=\""+ei+"\" data-o=\""+oi+"\" title=\"Move up\">↑</button><button data-act=\"opdn\" data-e=\""+ei+"\" data-o=\""+oi+"\" title=\"Move down\">↓</button><button data-act=\"opdel\" data-e=\""+ei+"\" data-o=\""+oi+"\" title=\"Delete this block\">✕</button></span></div>";});
   var add=EVS[e.t].ops.map(function(k){return "<option value=\""+k+"\">"+esc(OPS[k].p.filter(function(x){return typeof x==="string";}).join(" ")+" …")+"</option>";}).join("");
   h+="<div class=\"row\" style=\"margin:8px 0 0 10px\"><select data-addop=\""+ei+"\">"+add+"</select><button data-act=\"opadd\" data-e=\""+ei+"\">＋ Add block</button></div></div>";});
  if(!model.length)h="<p class=\"sub\">No blocks yet. Add an event below, or load an example.</p>";
  $("gbList").innerHTML=h;refreshCode();}
 function refreshCode(){var code=compile(model);var pre=$("gbCode");pre.className="pyhl-pre";pre.innerHTML=window.PYHL?PYHL.web(code):esc(code);pre.dataset.raw=code;jset(KEY,model);}
 function run(){var code=compile(model);$("gbOut").textContent="";$("gbFrame").srcdoc=window.MM_sbx?MM_sbx.doc(code):code;say("Running. Click the game, then use the arrow keys, or press the buttons.");
  var f=$("gbFrame");f.onload=function(){try{f.focus();}catch(e){}};}
 function move(a,i,dir){var j=i+dir;if(j<0||j>=a.length)return;var t=a[i];a[i]=a[j];a[j]=t;}
 $("gbList").addEventListener("click",function(ev){var b=ev.target.closest("button[data-act]");if(!b)return;
  var ei=+b.dataset.e,oi=+b.dataset.o,act=b.dataset.act;
  if(act==="evup")move(model,ei,-1);else if(act==="evdn")move(model,ei,1);else if(act==="evdel")model.splice(ei,1);
  else if(act==="opup")move(model[ei].b,oi,-1);else if(act==="opdn")move(model[ei].b,oi,1);else if(act==="opdel")model[ei].b.splice(oi,1);
  else if(act==="opadd"){var sel=$("gbList").querySelector("select[data-addop=\""+ei+"\"]"),k=sel.value;
   if(model[ei].b.length>=20){say("That event is full (20 blocks). Start a new event.");return;}
   var o={o:k};OPS[k].p.forEach(function(f){if(typeof f==="string")return;if(f.k==="n")o.n=f.v;else if(f.k==="d")o.d=f.v;else if(f.k==="o")o.ob=f.v;else if(f.k==="c")o.c=f.v;});model[ei].b.push(o);}
  render();});
 $("gbList").addEventListener("change",function(ev){var t=ev.target;
  if(t.dataset.ea!==undefined){model[+t.dataset.ea].a=t.value;refreshCode();return;}
  if(t.dataset.f!==undefined){var o=model[+t.dataset.e].b[+t.dataset.o],f=t.dataset.f;
   if(f==="n")o.n=num(t.value,0),t.value=o.n;else if(f==="d")o.d=t.value;else if(f==="o")o.ob=t.value;else if(f==="c")o.c=t.value;refreshCode();}});
 $("gbAddEvBtn").onclick=function(){if(model.length>=16){say("That is plenty of events (16). Delete one first.");return;}var k=$("gbAddEv").value,e={t:k,b:[]};if(k==="key")e.a="ArrowLeft";if(k==="touch")e.a="target";model.push(e);render();};
 $("gbLoad").onclick=function(){model=clean(EX[$("gbEx").value].m);render();$("gbOut").textContent="";$("gbFrame").srcdoc="";say("Example loaded. Press Run game.");};
 $("gbRun").onclick=run;
 $("gbCopy").onclick=function(){var code=compile(model);try{navigator.clipboard.writeText(code).then(function(){say("Copied.");},function(){say("Copy did not work. Select the text and copy it.");});}catch(e){say("Copy did not work. Select the text and copy it.");}};
 $("gbToSbx").onclick=function(){var ta=$("sbxCode");if(!ta){say("The sandbox is not on this page.");return;}ta.value=compile(model);try{ta.dispatchEvent(new Event("input",{bubbles:true}));}catch(e){}
  var sel=$("sbxSel");if(sel)sel.value="click";var m=$("sbxMsg");if(m)m.textContent="Your game blocks are now JavaScript in this editor. Change anything, then press Run.";
  var c=$("sbxCard");if(c&&c.scrollIntoView)c.scrollIntoView({behavior:"smooth",block:"start"});};
 window.addEventListener("message",function(e){var f=$("gbFrame");if(!f||e.source!==f.contentWindow)return;var m=e.data;if(!m||m.mmsbx!==1)return;
  var o=$("gbOut");o.textContent+=(m.t==="err"?"⚠ ":"")+String(m.m).slice(0,300)+"\n";if(o.textContent.length>4000)o.textContent=o.textContent.slice(-4000);o.scrollTop=o.scrollHeight;});
 render();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
window.MM_gb={compile:compile,examples:EX,clean:clean};
})();
