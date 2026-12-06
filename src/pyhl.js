// ===== Python syntax colours in the style of PyCharm's dark theme (Darcula) =====
var PYHL=(function(){
var KW={};"False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ").forEach(function(w){KW[w]=1;});
var BI={};"abs all any bool dict enumerate float input int len list map max min open print range round set sorted str sum tuple type zip".split(" ").forEach(function(w){BI[w]=1;});
var RE=/(#[^\n]*)|("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|(?:[rRbBfFuU]{1,2})?"(?:\\.|[^"\\\n])*"?|(?:[rRbBfFuU]{1,2})?'(?:\\.|[^'\\\n])*'?)|(@[A-Za-z_][\w.]*)|(\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?\b|\.\d+)|([A-Za-z_]\w*)/g;
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function html(code){var out="",last=0,prev="",m;RE.lastIndex=0;
  while((m=RE.exec(code))){out+=esc(code.slice(last,m.index));var t=m[0],c=null;
    if(m[1])c="c";else if(m[2])c="s";else if(m[3])c="d";else if(m[4])c="n";
    else{if(prev==="def"||prev==="class")c="f";else if(KW[t])c="k";else if(t==="self"||t==="cls")c="y";else if(BI[t])c="b";}
    out+=c?"<span class=\"pyhl-"+c+"\">"+esc(t)+"</span>":esc(t);last=m.index+t.length;if(m[5])prev=t;else if(!/^\s+$/.test(t))prev="";}
  return out+esc(code.slice(last));}

var JK={};"break case catch class const continue default delete do else export extends false finally for function if import in instanceof let new null return super switch this throw true try typeof undefined var void while with yield async await of".split(" ").forEach(function(w){JK[w]=1;});
var JRE=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?\b)|([A-Za-z_$][\w$]*)/g;
function js(code){var out="",last=0,prev="",m;JRE.lastIndex=0;
  while((m=JRE.exec(code))){out+=esc(code.slice(last,m.index));var t=m[0],c=null;
    if(m[1])c="c";else if(m[2])c="s";else if(m[3])c="n";
    else{if(prev==="function"||prev==="class")c="f";else if(JK[t])c="k";}
    out+=c?"<span class=\"pyhl-"+c+"\">"+esc(t)+"</span>":esc(t);last=m.index+t.length;if(m[4])prev=t;else prev="";}
  return out+esc(code.slice(last));}
function cssBody(t){var out="",last=0,re=/("[^"]*"|'[^']*')|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|em|rem|%|vh|vw|s|ms|deg)?)|([A-Za-z-]+)(?=\s*:)/g,m;
  while((m=re.exec(t))){out+=esc(t.slice(last,m.index));var c=m[1]?"s":m[2]?"n":"p";out+="<span class=\"pyhl-"+c+"\">"+esc(m[0])+"</span>";last=m.index+m[0].length;if(m[0].length===0)re.lastIndex++;}
  return out+esc(t.slice(last));}
function css(code){var out="",depth=0,re=/(\/\*[\s\S]*?(?:\*\/|$))|([{}])|([^{}\/]+|\/)/g,m;
  while((m=re.exec(code))){var t=m[0];
    if(m[1])out+="<span class=\"pyhl-c\">"+esc(t)+"</span>";
    else if(m[2]){depth+=t==="{"?1:-1;if(depth<0)depth=0;out+=esc(t);}
    else if(depth===0)out+="<span class=\"pyhl-t\">"+esc(t)+"</span>";
    else out+=cssBody(t);}
  return out;}
function tag(t){var m=/^(<\/?)([A-Za-z][\w-]*)([\s\S]*?)(\/?>?)$/.exec(t);if(!m)return esc(t);
  var attrs=esc(m[3]).replace(/([\w:-]+)(\s*=\s*)(&quot;[^&]*&quot;|"[^"]*"|'[^']*'|[^\s&]+)/g,function(a,n,eq,v){return "<span class=\"pyhl-a\">"+n+"</span>"+eq+"<span class=\"pyhl-v\">"+v+"</span>";});
  return esc(m[1])+"<span class=\"pyhl-t\">"+esc(m[2])+"</span>"+attrs+esc(m[4]);}
var WRE=/(<!--[\s\S]*?(?:-->|$))|(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\3\s*>|$)|(<\/?[A-Za-z][^>]*>?)/gi;
function web(code){var out="",last=0,m;WRE.lastIndex=0;
  while((m=WRE.exec(code))){out+=esc(code.slice(last,m.index));
    if(m[1])out+="<span class=\"pyhl-c\">"+esc(m[1])+"</span>";
    else if(m[2])out+=tag(m[2])+(m[3].toLowerCase()==="script"?js(m[4]):css(m[4]))+(m[5]?tag(m[5]):"");
    else out+=tag(m[6]);
    last=m.index+m[0].length;if(m[0].length===0)WRE.lastIndex++;}
  return out+esc(code.slice(last));}
var CODEISH=/^(\s{2,}\S|(bot|arm|drone|mission|time)\.|print\(|def |class |import |from \S+ import|for \S+ in |while |if .*:|elif |else:|return|#|[A-Za-z_][\w.]*\s*=[^=]|[A-Za-z_][\w.]*\()/;
function lines(text){return String(text).split("\n").map(function(l){return CODEISH.test(l)?html(l):esc(l);}).join("\n");}
var sheet=document.createElement("style");sheet.textContent=
".pyhl-k{color:#cc7832}.pyhl-s{color:#6a8759}.pyhl-n{color:#6897bb}.pyhl-c{color:#808080;font-style:italic}.pyhl-f{color:#ffc66d}.pyhl-b{color:#8888c6}.pyhl-y{color:#94558d}.pyhl-d{color:#bbb529}.pyhl-t{color:#e8bf6a}.pyhl-a{color:#bababa}.pyhl-v{color:#a5c261}.pyhl-p{color:#9876aa}"+
".pyhl-box{position:relative;margin:6px 0;background:#2b2b2b;border:1px solid #3c3f41;border-radius:8px}"+
".pyhl-box pre,.pyhl-box textarea{margin:0!important;border:0!important;border-radius:8px;padding:9px!important;font:13px/1.5 ui-monospace,Menlo,Consolas,monospace!important;letter-spacing:normal;tab-size:4;white-space:pre-wrap!important;word-wrap:break-word;box-sizing:border-box;width:100%}"+
".pyhl-box pre{position:absolute;top:0;left:0;right:0;bottom:0;overflow:hidden;pointer-events:none;color:#a9b7c6;background:transparent}"+
".pyhl-box textarea{position:relative;display:block;background:transparent!important;color:transparent!important;-webkit-text-fill-color:transparent;caret-color:#fff;resize:none;overflow:hidden;min-height:0}"+
".pyhl-box textarea::selection{background:rgba(33,66,131,.8);-webkit-text-fill-color:transparent}"+
".pyhl-box textarea::placeholder{color:#6b7280;-webkit-text-fill-color:#6b7280}"+
"pre.pyhl-pre{background:#2b2b2b!important;color:#a9b7c6!important;border:1px solid #3c3f41}";
document.head.appendChild(sheet);
function editor(ta,fn){if(!ta||ta.dataset.pyhl)return;ta.dataset.pyhl="1";fn=fn||html;
  var box=document.createElement("div");box.className="pyhl-box";var pre=document.createElement("pre");pre.setAttribute("aria-hidden","true");
  ta.parentNode.insertBefore(box,ta);box.appendChild(pre);box.appendChild(ta);var rows=+ta.getAttribute("rows")||6,last=null,wasVis=false;
  function sync(){var v=ta.value;if(v===last)return;last=v;pre.innerHTML=fn(v)+"\n";ta.style.height="auto";var h=Math.max(ta.scrollHeight,rows*19.5+18);ta.style.height=h+"px";}
  function tick(){var vis=ta.offsetParent!==null;if(vis&&!wasVis)last=null;wasVis=vis;if(vis)sync();}
  ta.addEventListener("input",sync);window.addEventListener("resize",function(){last=null;});setInterval(tick,250);tick();}
function block(el){if(!el||el.dataset.pyhlDone)return;el.dataset.pyhlDone="1";el.classList.add("pyhl-pre");el.innerHTML=lines(el.textContent);}
function watchCode(){var pre=document.getElementById("code"),lang=document.getElementById("codelang");if(!pre||!lang||typeof MutationObserver==="undefined")return;
  var busy=false;function go(){if(busy)return;busy=true;try{if(/Python/.test(lang.textContent)&&pre.children.length===0){var t=pre.textContent;pre.innerHTML=html(t);pre.classList.add("pyhl-pre");}else if(!/Python/.test(lang.textContent)){pre.classList.remove("pyhl-pre");}}finally{busy=false;}}
  new MutationObserver(function(){go();}).observe(pre,{childList:true});new MutationObserver(function(){if(!/Python/.test(lang.textContent)&&pre.children.length){pre.textContent=pre.textContent;}go();}).observe(lang,{childList:true,characterData:true,subtree:true});go();}
return {web:web,js:js,css:css,html:html,lines:lines,editor:editor,block:block,watchCode:watchCode};
})();
(function(){function init(){PYHL.editor(document.getElementById("pyIn"));PYHL.watchCode();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();})();
