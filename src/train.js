// ===== Learn tab: step-by-step coding training (Blocks, Python, Vibe coding) =====
(function(){
var $=function(id){return document.getElementById(id);},KEY="mm_train";
var T=[
{id:"b",icon:"🧩",name:"Blocks",intro:"Snap blocks together to control the robot. No typing, so no spelling to get wrong. Eight steps take you from one block to a program that senses and decides.",steps:[
["Find your way around","Where the missions, the Blocks button, the block palette, the work area, Run and Stop are.","Open Mission 1 Drive. Make sure Blocks is selected.","You can point to Run and to Stop without looking for them.",1],
["One block","A block is one instruction; the number inside it says how far.","Drag out Forward, set a distance, press Run.","The robot moved. Change the number and run again: it moved a different distance.",1],
["Turn and order","Blocks run from top to bottom; a turn needs an angle.","Stack Forward, Turn right 90, Forward. Reach the green zone.","You can say the program in words, line by line, before you run it.",1],
["Predict, then run","Good programmers guess first, so a surprise teaches them something.","Write on paper where you think the robot will stop, then run.","Your guess and the result are within a robot width. If not, find out why.",1],
["Repeat","A Repeat block does the same blocks again and again.","Repeat 4 times: Forward 50, Turn right 90.","The robot drives a square, and your program is shorter than four copies.",1],
["Decide with a sensor","An If block asks a question; Else is what to do when the answer is no.","In Mission 3 Sensor: Repeat or Forever, If the distance in front is less than 20, stop; else Forward.","The robot stops before the wall, not on it. Try 10 and 40 and see the difference.",3],
["Fix one thing at a time","A bug is a mistake; change one block, run again, and read the message.","Break your program on purpose (change a number), then fix it.","You can say what the bug was and which block fixed it.",3],
["Make it better","Fewer blocks for the same job earns more stars; some missions change every run.","Re-do Mission 2 with fewer blocks, then run Mission 6 Shamba three times.","Your program wins every time, not only once.",2]
],end:"After Step 8 you are ready for Missions 4 and 5."},
{id:"p",icon:"🐍",name:"Python",intro:"Python is the same program written as text. You already know the ideas from blocks, so each step only adds the written form. The lab's simple Python mode reports the line number of a mistake and suggests the closest correct name when a call is misspelled.",steps:[
["Same program, two forms","Each block has a written twin.","Blocks Forward 100 is  bot.forward(100)","Pick any three blocks from the Blocks track and write their Python.",1],
["Calls","A call is a name, brackets and a number; spelling and capitals matter.","bot.forward(50) then bot.turn_left(90)","Run it. A typo such as bot.fowrard gives an error with a line number.",1],
["Order and lines","Python runs one line at a time, top to bottom; one instruction per line.","Four lines: forward, turn, forward, turn.","You can predict the path before pressing Run.",1],
["Loops","for i in range(4): repeats the lines indented under it.","for i in range(4):\n    bot.forward(50)\n    bot.turn_right(90)","The robot drives a square. Change 4 to 3 and say what happens.",1],
["Decisions","if asks a question; the indented lines run only if it is true; else is the other case.","if bot.distance(\"front\") < 20:\n    bot.stop()\nelse:\n    bot.forward(10)","The robot stops before the wall. The indentation is what ties each line to its if.",3],
["Keep going","while True: repeats forever, so put the decision inside it.","while True:\n    (the if from Step 5, indented)","Press Stop to end it. You can explain why it never ends alone.",3],
["Waiting","time.sleep(1) pauses for 1 second.","Use it in Mission 33 Hand Washing so the soap is not dispensed twice.","The pause is long enough to avoid a repeat and short enough not to miss the hands.",33],
["Sensors by name","Each sensor is a call that returns a number or a word.","bot.soil_percent() for Mission 6; bot.temperature_c() for Mission 8","Say a value that makes the if true and one that makes it false.",6],
["A real mission","Put every step together.","Mission 4 Line, then Mission 6 Shamba, written in Python only.","Both win in most runs, and a test log says what you changed.",4],
["Full Python (beta)","Variables, functions and print.","Tick Full Python (beta) in the Python card and write your own function (about 10 MB downloads the first time).","You can write a short function that draws a square, then use it twice.",0]
],end:"Steps 1 to 9 use the lab's simple Python mode. Step 10 uses Full Python (beta), which is real Python with variables and functions."},
{id:"v",icon:"💬",name:"Vibe coding",intro:"Describe what the program should do in plain words, let an assistant such as Mila write the code, then read, test and correct it. The skill is asking clearly and checking carefully, not copying. Start this track after Python Step 6, and always with your teacher.",steps:[
["Know the goal","You cannot ask for what you cannot say.","Write the mission goal in one sentence, and list the sensors and actions you may use.","A partner can read your sentence and tell you what the robot should do.",0],
["Write a clear request","A good request gives the goal, the tools allowed and the answer you want.","Use the request template below.","Your request names the allowed calls and says \"explain each line\".",0],
["Ask for something small","Small pieces are easier to check than a whole program.","Ask for the first part only, such as driving up to the wall.","The answer is under 15 lines.",0],
["Read before you run","You are responsible for code you run.","Put a finger under each line and say what it does. Ask the assistant about any line you cannot explain.","You can explain every line. If not, do not run it yet.",0],
["Run and watch","The robot shows whether the idea was right.","Paste the code into the lab's Python and press Run. Read any error message.","You can say whether it did what you predicted.",0],
["Fix by describing","Tell the assistant what you saw, not just \"it is wrong\".","\"The robot stopped 30 cm from the wall. I want it to stop at 10 cm.\" Change one thing and run again.","The new run is better, and you know which line changed.",0],
["Explain it back","If you cannot explain it, you did not write it.","Write two sentences in your log on how the program works, and one thing the assistant got wrong or you changed.","A classmate can follow your explanation and spot no gap.",0]
],end:"",extra:true}
];
var TEMPLATE="I am programming a robot in a school simulator.\nIt can use only these Python calls: bot.forward(cm), bot.turn_left(degrees),\nbot.turn_right(degrees), bot.stop(), bot.distance(\"front\"), time.sleep(seconds),\nfor i in range(n), while True, and if / else.\nGoal: [the mission goal in one sentence].\nWrite the shortest program you can and explain each line in simple words.";
var RULES=["Always read the code before running it, and keep a test log.","Never type your name, phone number, school or location into an assistant.","Do not use an assistant on a graded mission unless your teacher says so; the mission result must show what you can do."];
var cur="b";
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){return {};}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function done(o,t,i){return !!(o[t.id]&&o[t.id][i]);}
function draw(){
  var root=$("train");if(!root)return;
  var o=load();root.textContent="";
  var head=el("div","card");head.appendChild(el("h2",null,"📖 Learn to code"));
  head.appendChild(el("p","sub","Three short tracks, in this order: blocks, then Python, then vibe coding. Every step ends with a check you can do alone. Tick a step when you pass its check."));
  var tabs=el("div","row2");
  T.forEach(function(t){var n=0;t.steps.forEach(function(s,i){if(done(o,t,i))n++;});
    var b=el("button",t.id===cur?"p":null,t.icon+" "+t.name+" "+n+"/"+t.steps.length);b.onclick=function(){cur=t.id;draw();};tabs.appendChild(b);});
  head.appendChild(tabs);root.appendChild(head);
  var t=T.filter(function(x){return x.id===cur;})[0];
  var c=el("div","card");c.appendChild(el("h3",null,t.icon+" Track: "+t.name));c.appendChild(el("p","sub",t.intro));
  t.steps.forEach(function(s,i){
    var box=el("div",null);box.style.cssText="border-top:1px solid #243049;padding:8px 0";
    var row=el("label",null);row.style.cssText="display:flex;gap:8px;align-items:center;font-weight:600";
    var cb=document.createElement("input");cb.type="checkbox";cb.checked=done(o,t,i);
    cb.onchange=function(){var q=load();q[t.id]=q[t.id]||{};if(cb.checked)q[t.id][i]=1;else delete q[t.id][i];save(q);draw();};
    row.appendChild(cb);row.appendChild(el("span",null,"Step "+(i+1)+": "+s[0]));box.appendChild(row);
    [["Learn",s[1]],["Try it",s[2]],["Check yourself",s[3]]].forEach(function(p){
      var d=el("div","sub");d.style.margin="4px 0 0 26px";var b=el("b",null,p[0]+": ");d.appendChild(b);
      if(p[0]==="Try it"&&p[1].indexOf("\n")>-1){d.appendChild(document.createElement("br"));var pre=el("pre",null,p[1]);pre.style.cssText="background:#0b1220;border-radius:8px;padding:6px 8px;margin:4px 0;white-space:pre-wrap";d.appendChild(pre);}
      else d.appendChild(document.createTextNode(p[1]));box.appendChild(d);});
    if(s[4]){var go=el("button",null,"▶ Open Mission "+s[4]);go.style.cssText="margin:6px 0 0 26px";go.onclick=function(){try{window.MM.showTab("play");window.MM.setLevel(s[4]-1);}catch(e){}};box.appendChild(go);}
    c.appendChild(box);});
  if(t.end)c.appendChild(el("p","sub",t.end));
  root.appendChild(c);
  if(t.extra){
    var r=el("div","card");r.appendChild(el("h3",null,"Request template"));r.appendChild(el("p","sub","Fill in the part in square brackets, then give it to Mila (the Ask option) or to your teacher's assistant."));
    var pre=el("pre",null,TEMPLATE);pre.style.cssText="background:#0b1220;border-radius:8px;padding:8px;white-space:pre-wrap";r.appendChild(pre);
    var cp=el("button","p","📋 Copy template");cp.onclick=function(){try{navigator.clipboard.writeText(TEMPLATE);cp.textContent="Copied";}catch(e){}};r.appendChild(cp);
    r.appendChild(el("p","sub","The calls above are the ones the lab's Python accepts. If an assistant invents a call the lab does not know, you get an \"I don't know\" error, which is itself a good thing to learn from."));
    r.appendChild(el("h3",null,"Rules for safe vibe coding"));var ul=el("ul","sub");RULES.forEach(function(x){ul.appendChild(el("li",null,x));});r.appendChild(ul);
    r.appendChild(el("h3",null,"No internet or devices? Play it in threes"));
    r.appendChild(el("p","sub","The Describer writes the request on paper. The Assistant turns it into a program using only the allowed calls, without looking at the mission. The Checker follows the lines exactly, like a robot. The group fixes the request, not the code, then swaps roles."));
    root.appendChild(r);}
}
function init(){if(!$("train"))return;draw();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
