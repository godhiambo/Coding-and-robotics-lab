// ===== Web and game sandbox (Code tab): learners write HTML, CSS and JavaScript and run it in an isolated frame =====
(function(){
var KEY="mm_sbx",MAX=20000;
var T={
web:{name:"Web page: a click counter",code:
"<h1 id=\"title\">My first web page</h1>\n<p>You clicked <b id=\"n\">0</b> times.</p>\n<button id=\"btn\">Click me</button>\n<style>\n  body{font-family:sans-serif;padding:16px;background:#f0fdf4}\n  button{font-size:18px;padding:8px 16px}\n</style>\n<script>\nvar count = 0;\ndocument.getElementById(\"btn\").onclick = function(){\n  count = count + 1;\n  document.getElementById(\"n\").textContent = count;\n  console.log(\"count is\", count);\n};\n<\/script>\n"},
click:{name:"Game: click the target",code:
"<canvas id=\"c\" width=\"300\" height=\"200\" style=\"background:#0b1220;display:block\"></canvas>\n<p id=\"s\" style=\"font-family:sans-serif\">Score: 0</p>\n<script>\nvar c = document.getElementById(\"c\"), g = c.getContext(\"2d\");\nvar x = 150, y = 100, r = 20, score = 0;\nfunction draw(){\n  g.clearRect(0, 0, 300, 200);\n  g.fillStyle = \"#22c55e\";\n  g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();\n}\nc.onclick = function(e){\n  var b = c.getBoundingClientRect();\n  var dx = e.clientX - b.left - x, dy = e.clientY - b.top - y;\n  if (dx*dx + dy*dy <= r*r){\n    score = score + 1;\n    x = 20 + Math.random()*260; y = 20 + Math.random()*160;\n    document.getElementById(\"s\").textContent = \"Score: \" + score;\n    console.log(\"hit! score\", score);\n    draw();\n  }\n};\ndraw();\n<\/script>\n"},
dodge:{name:"Game: dodge with the arrow keys",code:
"<canvas id=\"c\" width=\"300\" height=\"200\" tabindex=\"0\" style=\"background:#0b1220;display:block\"></canvas>\n<p style=\"font-family:sans-serif\">Click the game, then use the left and right arrow keys.</p>\n<script>\nvar c = document.getElementById(\"c\"), g = c.getContext(\"2d\");\nvar px = 140, bx = 100, by = 0, score = 0, over = false;\nc.onkeydown = function(e){\n  if (e.key === \"ArrowLeft\")  px = Math.max(0, px - 15);\n  if (e.key === \"ArrowRight\") px = Math.min(280, px + 15);\n};\nsetInterval(function(){\n  if (over) return;\n  by = by + 6;\n  if (by > 200){ by = 0; bx = Math.random()*280; score = score + 1; }\n  if (by > 170 && bx + 20 > px && bx < px + 20){ over = true; console.log(\"game over, score\", score); }\n  g.clearRect(0, 0, 300, 200);\n  g.fillStyle = \"#38bdf8\"; g.fillRect(px, 180, 20, 12);\n  g.fillStyle = \"#f87171\"; g.fillRect(bx, by, 20, 20);\n  g.fillStyle = \"#fff\"; g.fillText(\"Score \" + score, 8, 14);\n}, 50);\n<\/script>\n"}};
function $(id){return document.getElementById(id);}
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v===null?d:v;}catch(e){return d;}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
var HOOK="(function(){function s(t,m){try{parent.postMessage({mmsbx:1,t:t,m:m},'*');}catch(e){}}"+
 "function f(a){return Array.prototype.map.call(a,function(x){try{return typeof x==='object'?JSON.stringify(x):String(x);}catch(e){return String(x);}}).join(' ');}"+
 "console.log=function(){s('log',f(arguments));};console.error=function(){s('err',f(arguments));};"+
 "window.onerror=function(m,u,l){s('err','Error: '+m+(l?' (line '+l+')':''));return true;};})();";
var CSP="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; media-src data:";
function doc(code){return "<!DOCTYPE html><html><head><meta charset=\"utf-8\"><meta http-equiv=\"Content-Security-Policy\" content=\""+CSP+"\"><script>"+HOOK+"<\/script></head><body>"+code+"</body></html>";}
function mount(){
  var host=$("codetab");if(!host||$("sbxCard"))return;
  var d=document.createElement("div");d.className="card";d.id="sbxCard";
  var opts=Object.keys(T).map(function(k){return "<option value=\""+k+"\">"+esc(T[k].name)+"</option>";}).join("");
  d.innerHTML="<h2>🌐 Web and game sandbox</h2><p class=\"sub\">Write HTML, CSS and JavaScript in the box and press Run. Your page runs in a safe frame that cannot reach the internet or the rest of this site. Pick an example to start.</p>"+
   "<div class=\"row\"><select id=\"sbxSel\">"+opts+"</select><button id=\"sbxRun\" class=\"p\">▶ Run</button><button id=\"sbxReset\">↺ Reset example</button></div>"+
   "<div class=\"sbx-split\"><div class=\"sbx-ed\"><div class=\"sub\"><b>Code</b></div>"+
   "<textarea id=\"sbxCode\" rows=\"14\" spellcheck=\"false\" style=\"width:100%;font-family:monospace;font-size:13px\"></textarea>"+
   "<div class=\"row2\"><button id=\"sbxSave\">💾 Save</button><button id=\"sbxCopy\">📋 Copy code</button></div>"+
   "</div><div class=\"sbx-out\"><div class=\"sub\"><b>Output</b></div><iframe id=\"sbxFrame\" title=\"Sandbox output\" sandbox=\"allow-scripts\"></iframe>"+
   "<div class=\"sub\" style=\"margin-top:8px\"><b>Console</b></div><pre id=\"sbxOut\"></pre></div></div><div id=\"sbxMsg\" class=\"sub\"></div>";
  var st=document.createElement("style");st.textContent=".sbx-split{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px;align-items:flex-start}.sbx-ed{flex:1 1 340px;min-width:0}.sbx-out{flex:1 1 340px;min-width:0}#sbxFrame{width:100%;height:260px;border:1px solid #243049;border-radius:8px;background:#fff;margin-top:4px;display:block}#sbxOut{height:120px;box-sizing:border-box;overflow:auto;white-space:pre-wrap;margin:4px 0 0;padding:8px;background:#0b1220;border:1px solid #243049;border-radius:8px;font-size:12.5px;color:#cbd5e1}.sbx-ed .pyhl-box{margin-top:4px}";document.head.appendChild(st);
  host.appendChild(d);
  if(window.PYHL)PYHL.editor($("sbxCode"),PYHL.web);
  var saved=jget(KEY,null),cur=saved&&T[saved.k]?saved.k:"web";
  $("sbxSel").value=cur;$("sbxCode").value=saved&&typeof saved.code==="string"?saved.code:T[cur].code;
  function say(t){$("sbxMsg").textContent=t;}
  function run(){var code=$("sbxCode").value;if(code.length>MAX){say("That is too long. Keep it under "+MAX+" characters.");return;}
    $("sbxOut").textContent="";$("sbxFrame").srcdoc=doc(code);say("Running.");}
  $("sbxRun").onclick=run;
  $("sbxSel").onchange=function(){cur=this.value;$("sbxCode").value=T[cur].code;$("sbxOut").textContent="";$("sbxFrame").srcdoc="";say("Example loaded. Press Run.");};
  $("sbxReset").onclick=function(){$("sbxCode").value=T[cur].code;say("Example reset.");};
  $("sbxSave").onclick=function(){say(jset(KEY,{k:cur,code:$("sbxCode").value})?"Saved on this device.":"Could not save here.");};
  $("sbxCopy").onclick=function(){try{navigator.clipboard.writeText($("sbxCode").value).then(function(){say("Copied.");},function(){say("Copy did not work. Select the text and copy it.");});}catch(e){say("Copy did not work. Select the text and copy it.");}};
  window.addEventListener("message",function(e){var f=$("sbxFrame");if(!f||e.source!==f.contentWindow)return;var m=e.data;if(!m||m.mmsbx!==1)return;
    var o=$("sbxOut");o.textContent+=(m.t==="err"?"⚠ ":"")+String(m.m).slice(0,500)+"\n";if(o.textContent.length>6000)o.textContent=o.textContent.slice(-6000);o.scrollTop=o.scrollHeight;});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
window.MM_sbx={doc:doc,templates:T};
})();
