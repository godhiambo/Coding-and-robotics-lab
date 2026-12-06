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
var CODEISH=/^(\s{2,}\S|(bot|arm|drone|mission|time)\.|print\(|def |class |import |from \S+ import|for \S+ in |while |if .*:|elif |else:|return|#|[A-Za-z_][\w.]*\s*=[^=]|[A-Za-z_][\w.]*\()/;
function lines(text){return String(text).split("\n").map(function(l){return CODEISH.test(l)?html(l):esc(l);}).join("\n");}
var css=document.createElement("style");css.textContent=
".pyhl-k{color:#cc7832}.pyhl-s{color:#6a8759}.pyhl-n{color:#6897bb}.pyhl-c{color:#808080;font-style:italic}.pyhl-f{color:#ffc66d}.pyhl-b{color:#8888c6}.pyhl-y{color:#94558d}.pyhl-d{color:#bbb529}"+
".pyhl-box{position:relative;margin:6px 0;background:#2b2b2b;border:1px solid #3c3f41;border-radius:8px}"+
".pyhl-box pre,.pyhl-box textarea{margin:0!important;border:0!important;border-radius:8px;padding:9px!important;font:13px/1.5 ui-monospace,Menlo,Consolas,monospace!important;letter-spacing:normal;tab-size:4;white-space:pre-wrap!important;word-wrap:break-word;box-sizing:border-box;width:100%}"+
".pyhl-box pre{position:absolute;top:0;left:0;right:0;bottom:0;overflow:hidden;pointer-events:none;color:#a9b7c6;background:transparent}"+
".pyhl-box textarea{position:relative;display:block;background:transparent!important;color:transparent!important;-webkit-text-fill-color:transparent;caret-color:#fff;resize:none;overflow:hidden;min-height:0}"+
".pyhl-box textarea::selection{background:rgba(33,66,131,.8);-webkit-text-fill-color:transparent}"+
".pyhl-box textarea::placeholder{color:#6b7280;-webkit-text-fill-color:#6b7280}"+
"pre.pyhl-pre{background:#2b2b2b!important;color:#a9b7c6!important;border:1px solid #3c3f41}";
document.head.appendChild(css);
function editor(ta){if(!ta||ta.dataset.pyhl)return;ta.dataset.pyhl="1";
  var box=document.createElement("div");box.className="pyhl-box";var pre=document.createElement("pre");pre.setAttribute("aria-hidden","true");
  ta.parentNode.insertBefore(box,ta);box.appendChild(pre);box.appendChild(ta);var rows=+ta.getAttribute("rows")||6,last=null;
  function sync(){var v=ta.value;if(v===last)return;last=v;pre.innerHTML=html(v)+"\n";ta.style.height="auto";var h=Math.max(ta.scrollHeight,rows*19.5+18);ta.style.height=h+"px";}
  ta.addEventListener("input",sync);window.addEventListener("resize",function(){last=null;sync();});setInterval(sync,250);
  var wait=setInterval(function(){if(ta.offsetParent!==null){last=null;sync();}},400);setTimeout(function(){clearInterval(wait);},8000);sync();}
function block(el){if(!el||el.dataset.pyhlDone)return;el.dataset.pyhlDone="1";el.classList.add("pyhl-pre");el.innerHTML=lines(el.textContent);}
function watchCode(){var pre=document.getElementById("code"),lang=document.getElementById("codelang");if(!pre||!lang||typeof MutationObserver==="undefined")return;
  var busy=false;function go(){if(busy)return;busy=true;try{if(/Python/.test(lang.textContent)&&pre.children.length===0){var t=pre.textContent;pre.innerHTML=html(t);pre.classList.add("pyhl-pre");}else if(!/Python/.test(lang.textContent)){pre.classList.remove("pyhl-pre");}}finally{busy=false;}}
  new MutationObserver(function(){go();}).observe(pre,{childList:true});new MutationObserver(function(){if(!/Python/.test(lang.textContent)&&pre.children.length){pre.textContent=pre.textContent;}go();}).observe(lang,{childList:true,characterData:true,subtree:true});go();}
return {html:html,lines:lines,editor:editor,block:block,watchCode:watchCode};
})();
(function(){function init(){PYHL.editor(document.getElementById("pyIn"));PYHL.watchCode();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();})();
