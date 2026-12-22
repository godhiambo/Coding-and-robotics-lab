// ===== Academy tab: step-by-step coding training (Blocks, Python, Vibe coding) =====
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
var AGE=[
{id:"6-8",icon:"🌱",name:"Ages 6–8",sub:"Little Explorers (Grades 1–3)",note:"Teacher-led and mostly unplugged: patterns, instructions and directions before any screen coding. Read the lessons together with a grown-up. Most are games away from the screen; the last one meets the virtual robot.",tracks:[],mods:[
["Discovering computers and digital devices","lessons","L:a6-1"],["Understanding instructions","lessons","L:a6-2"],["Patterns and logical thinking","lessons","L:a6-3"],["Sequencing and algorithms","lessons","L:a6-4"],["Directions and movement","lessons","L:a6-5"],["Introduction to coding","lessons","L:a6-7"],["First block-based programming","lessons","L:a6-11"],["Introduction to robots","lessons","L:a6-8"],["Virtual robot adventures","lessons","L:a6-6"],["Technology in everyday life","lessons","L:a6-9"],["Creative digital storytelling","lessons","L:a6-12"],["My first innovation project","lessons","L:a6-10"]]},
{id:"9-11",icon:"🌿",name:"Ages 9–11",sub:"Young Coding Creators (Grades 4–6)",note:"First real programs, using blocks. Learners drive and sense with the robot and meet circuits. Lessons are short and use plain words. The Blocks track below gives extra step-by-step practice, with a teacher's help.",tracks:["b"],mods:[
["Computer systems","lessons","L:a9-7"],["Computational thinking","lessons","L:a9-1"],["Algorithms and flowcharts","lessons","L:a9-2"],["Block programming: events, loops and decisions","lessons","L:a9-3"],["Variables, operators and functions","lessons","L:a9-8"],["Robot movement and sensors","lessons","L:a9-5"],["Robotics foundations: sensors and actuators","lab","tab:build"],["Introduction to electronics and virtual circuits","lab","tab:circuits"],["Introduction to Python","lessons","L:a9-9"],["Introduction to artificial intelligence","lessons","L:a9-10"],["Young innovators project","lab","tab:projects"]]},
{id:"12-14",icon:"🌳",name:"Ages 12–14",sub:"Junior Technology Innovators (Grades 7–9)",note:"The first age group with full lessons. Each lesson has a reading, a worked example, a task in the lab, a quiz with hints and retries, and a challenge. A lesson counts as done only when every quiz question is answered correctly.",tracks:["b","p","v"],mods:[
["Computational thinking and algorithms","lessons","L:a12-1"],["Advanced block programming","lessons","L:a12-3"],["Python programming foundations","lessons","L:a12-5"],["Python data structures","lessons","L:py12-1"],["Dictionaries: labelled data","lessons","L:py12-2"],["Python functions and object-oriented programming","lab","T:p"],["Milestone Game Development","lessons","L:mgd12-1"],["Games: move and bounce","lessons","L:mgd12-2"],["Games: score and lives","lessons","L:mgd12-3"],["Robotics engineering","lessons","L:eng12-1"],["Robot steering and navigation","lessons","L:rs12-1"],["Electronics and circuit design","lessons","L:e12-1"],["Switches and LEDs in series","lessons","L:bb12-1"],["The voltage divider","lessons","L:bb12-2"],["Arduino programming","lessons","L:e12-2"],["ESP32 and Internet of Things","lab","M:52"],["Artificial intelligence foundations","lessons","L:ai12-1"],["Machine learning","lessons","L:ml12-1"],["Vibe coding with Mila","lab","T:v"],["Engineering and innovation","lab","tab:projects"],["Technology entrepreneurship","lessons","L:ent12-1"]]},
{id:"15-18",icon:"🚀",name:"Ages 15–18",sub:"Advanced Technology Creators (Grades 10–12)",note:"Independent projects and real problems. The lab covers the robotics, electronics, Python and vibe coding strands now; web development, data science and machine learning are planned.",tracks:["p","v"],mods:[
["Advanced Python","lessons","L:a15-1"],["Algorithms and data structures","lessons","L:a15-3"],["Filtering, sorting and ranking data","lessons","L:py15-1"],["Web development and JavaScript","lessons","L:web15-1"],["Advanced game development","lessons","L:game15-1"],["Games: hit testing","lessons","L:game15-2"],["Robotics engineering","lessons","L:eng15-1"],["Mobile robot navigation: Rescue missions","lessons","L:rs15-1"],["Robot arms and manipulation","lessons","L:arm15-1"],["Electronics and embedded systems","lessons","L:e15-1"],["Sensors: light and temperature","lessons","L:bb15-1"],["Transistor night light","lessons","L:bb15-2"],["Arduino and ESP32","lab","tab:circuits"],["Computer vision","lab","M:31"],["Internet of Things","lab","M:52"],["Autonomous systems","lab","M:42"],["Artificial intelligence and machine learning","lessons","L:ai15-1"],["Choosing k and noisy labels","lessons","L:ml15-1"],["Data science","lessons","L:ds15-1"],["Generative AI","lessons","L:gai15-1"],["Advanced vibe coding with Mila","lessons","L:a15-5"],["Software engineering","lessons","L:se15-1"],["Version control with git","lessons","L:se15-2"],["Research and innovation","lessons","L:a15-6"],["Technology entrepreneurship","lessons","L:ent15-1"]]},
{id:"adult",icon:"🎓",name:"University and adults",sub:"Tertiary learners, professionals and career changers",note:"Pick what you need; there is no grade order. Five lessons use workplace examples, and the tracks and missions give more practice.",tracks:["p","v"],mods:[
["Coding for everyone","lessons","L:ad-1"],["Python for work and business","lessons","L:ad-2"],["Robotics and automation","lessons","L:ad-3"],["AI and vibe coding","lessons","L:ad-5"],["IoT and smart systems","lessons","L:ad-4"],["ROS 2 foundations","lessons","L:ad-10"],["Machine learning and deep learning","lessons","L:ad-6"],["One artificial neuron","lessons","L:ad-7"],["Cloud computing","lessons","L:ad-11"],["Web and full-stack development","lessons","L:ad-9"],["AI productivity and automation","lessons","L:ad-8"],["Technology entrepreneurship","lessons","L:ent-ad-1"]]},
{id:"teach",icon:"🍎",name:"Teachers",sub:"Teaching coding, robotics and AI",note:"Five lessons on how to teach computational thinking, blocks, Python, assessment and AI. Try the learner lessons yourself too, then use the Class tab to run competitions.",tracks:["b","p","v"],mods:[
["Computational thinking for teachers","lessons","L:t-1"],["Teaching coding","lessons","L:t-6"],["Teaching block programming","lessons","L:t-2"],["Teaching Python","lessons","L:t-3"],["Integrating robotics into lessons","lab","tab:play"],["Virtual electronics laboratories","lab","tab:circuits"],["AI literacy for teachers","lessons","L:t-7"],["Teaching with Mila","lessons","L:t-5"],["Vibe coding for educational resources","lab","T:v"],["Assessment of coding and robotics competencies","lessons","L:t-4"],["Project-based learning","lab","tab:projects"],["Digital safety and responsible AI","lab","T:v"]]}
];
var BADGE={lessons:"Lessons ready",lab:"Practise in the lab",soon:"Planned"};
var st={g:null,view:"home",tid:"b",lid:null},cur="b";
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){return {};}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function done(o,t,i){return !!(o[t.id]&&o[t.id][i]);}
function lessonDone(o,id){return !!(o.l&&o.l[id]);}
function show(tab,m){try{window.MM.showTab(tab);if(m)window.MM.setLevel(m-1);}catch(e){}}
function go(g){
  var k=g.split(":");
  if(k[0]==="L"){var _l=LESSONS.filter(function(x){return x.id===k[1];})[0];if(window.MM_access&&MM_access.lockedLesson(_l)){MM_access.upsell("lesson");return;}st.view="lesson";st.lid=k[1];}
  else if(k[0]==="T"){st.view="track";st.tid=k[1];cur=k[1];}
  else if(k[0]==="M"){show("play",+k[1]);return;}
  else if(k[0]==="tab"){show(k[1]);return;}
  draw();window.scrollTo(0,0);
}
function back(label,fn){var b=el("button",null,label);b.style.marginBottom="8px";b.onclick=fn;return b;}
function isPy(l){var m=(l.module||"")+" "+((l.lab&&l.lab.text)||"");return /sandbox/i.test(m)?false:/Python|data structures|Data science|Software engineering|Machine learning and deep|Advanced vibe|Algorithms and data structures|Variables, operators/.test(m)&&!/Arduino/.test(m);}
function lessonsFor(g){return LESSONS.filter(function(l){return l.age===g.id;});}
function drawHome(root,o){
  var g=AGE.filter(function(x){return x.id===st.g;})[0];
  var head=el("div","card");head.appendChild(el("h2",null,"📖 Academy"));
  head.appendChild(el("p","sub","Pick your age group. Everything here is practised in the lab, on a phone or a computer."));
  var tabs=el("div",null);tabs.style.cssText="display:flex;flex-wrap:wrap;gap:6px";
  AGE.forEach(function(a){var b=el("button",a.id===st.g?"p":null,a.icon+" "+a.name);b.onclick=function(){st.g=a.id;try{localStorage.setItem("mm_train_age",a.id);}catch(e){}draw();};tabs.appendChild(b);});
  head.appendChild(tabs);root.appendChild(head);
  var c=el("div","card");c.appendChild(el("h3",null,g.icon+" "+g.sub));c.appendChild(el("p","sub",g.note));root.appendChild(c);
  var ls=lessonsFor(g);
  if(ls.length){var lc=el("div","card");var n=0;ls.forEach(function(l){if(lessonDone(o,l.id))n++;});
    lc.appendChild(el("h3",null,"Lessons ("+n+"/"+ls.length+" done)"));
    ls.forEach(function(l,i){var row=el("div",null);row.style.cssText="border-top:1px solid #243049;padding:8px 0";
      row.appendChild(el("div",null,(lessonDone(o,l.id)?"✅ ":(window.MM_access&&MM_access.lockedLesson(l)?"🔒 ":""))+(i+1)+". "+l.title));
      row.lastChild.style.fontWeight="600";
      row.appendChild(el("div","sub",l.module+" · about "+l.mins+" minutes"));
      var b=el("button","p",lessonDone(o,l.id)?"Review":(window.MM_access&&MM_access.lockedLesson(l)?MM_access.lockLabel():"Start lesson"));b.style.marginTop="4px";b.onclick=function(){go("L:"+l.id);};row.appendChild(b);lc.appendChild(row);});
    root.appendChild(lc);}
  if(g.tracks.length){var tc=el("div","card");tc.appendChild(el("h3",null,"Coding tracks"));
    tc.appendChild(el("p","sub","Step-by-step practice, one skill at a time."));
    var tr=el("div","row2");g.tracks.forEach(function(id){var t=T.filter(function(x){return x.id===id;})[0];var n=0;t.steps.forEach(function(s,i){if(done(o,t,i))n++;});
      var b=el("button",null,t.icon+" "+t.name+" "+n+"/"+t.steps.length);b.onclick=function(){go("T:"+id);};tr.appendChild(b);});
    tc.appendChild(tr);root.appendChild(tc);}
  var mc=el("div","card");mc.appendChild(el("h3",null,"Modules for this age group"));
  mc.appendChild(el("p","sub","Lessons ready: read and take the quiz. Practise in the lab: no written lessons yet, but you can learn it by doing the matching track, tab or mission. Planned: not built yet."));
  g.mods.forEach(function(m){var row=el("div",null);row.style.cssText="border-top:1px solid #243049;padding:7px 0;display:flex;gap:8px;align-items:center;justify-content:space-between";
    var left=el("div",null);left.appendChild(el("div",null,m[0]));var s=el("div","sub",BADGE[m[1]]);left.appendChild(s);row.appendChild(left);
    if(m[2]){var b=el("button",null,m[1]==="lessons"?"Open":"Go");b.onclick=function(){go(m[2]);};row.appendChild(b);}
    mc.appendChild(row);});
  root.appendChild(mc);
}
function drawTrack(root,o){
  root.appendChild(back("← Back to Academy",function(){st.view="home";draw();}));
  var t=T.filter(function(x){return x.id===st.tid;})[0];
  var tabs=el("div","row2");
  T.forEach(function(x){var n=0;x.steps.forEach(function(s,i){if(done(o,x,i))n++;});
    var b=el("button",x.id===st.tid?"p":null,x.icon+" "+x.name+" "+n+"/"+x.steps.length);b.onclick=function(){st.tid=x.id;draw();};tabs.appendChild(b);});
  var head=el("div","card");head.appendChild(el("h2",null,"Academy: learn to code"));head.appendChild(el("p","sub","Tick a step when you pass its check. Ticks are saved on this device."));head.appendChild(tabs);root.appendChild(head);
  var c=el("div","card");c.appendChild(el("h3",null,t.icon+" Track: "+t.name));c.appendChild(el("p","sub",t.intro));
  t.steps.forEach(function(s,i){
    var box=el("div",null);box.style.cssText="border-top:1px solid #243049;padding:8px 0";
    if(window.MM_access&&MM_access.lockedStep(i)){var lr=el("div",null,"🔒 Step "+(i+1)+": "+s[0]);lr.style.cssText="font-weight:600";box.appendChild(lr);var lb=el("button","p",MM_access.lockLabel().replace("🔒 ",""));lb.style.marginTop="6px";lb.onclick=function(){MM_access.upsell("step");};box.appendChild(lb);c.appendChild(box);return;}
    var row=el("label",null);row.style.cssText="display:flex;gap:8px;align-items:center;font-weight:600";
    var cb=document.createElement("input");cb.type="checkbox";cb.checked=done(o,t,i);
    cb.onchange=function(){var q=load();q[t.id]=q[t.id]||{};if(cb.checked)q[t.id][i]=1;else delete q[t.id][i];save(q);draw();};
    row.appendChild(cb);row.appendChild(el("span",null,"Step "+(i+1)+": "+s[0]));box.appendChild(row);
    [["Learn",s[1]],["Try it",s[2]],["Check yourself",s[3]]].forEach(function(p){
      var d=el("div","sub");d.style.margin="4px 0 0 26px";d.appendChild(el("b",null,p[0]+": "));
      if(p[0]==="Try it"&&p[1].indexOf("\n")>-1){d.appendChild(document.createElement("br"));var pre=el("pre",null,p[1]);pre.style.cssText="background:#0b1220;border-radius:8px;padding:6px 8px;margin:4px 0;white-space:pre-wrap";d.appendChild(pre);if(t.id==="p"&&window.PYHL)PYHL.block(pre);}
      else d.appendChild(document.createTextNode(p[1]));box.appendChild(d);});
    if(s[4]){var gb=el("button",null,"▶ Open Mission "+s[4]);gb.style.cssText="margin:6px 0 0 26px";gb.onclick=function(){show("play",s[4]);};box.appendChild(gb);}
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
function quiz(l,o,wrap){
  var q=el("div","card");q.appendChild(el("h3",null,"Quiz: check what you learned"));
  q.appendChild(el("p","sub","Pick an answer. If it is wrong you get a hint and can try again. The lesson is complete when every question is right."));
  var right=0,first=0,total=l.quiz.length;
  var status=el("div","sub");
  l.quiz.forEach(function(it,qi){
    var box=el("div",null);box.style.cssText="border-top:1px solid #243049;padding:8px 0";
    box.appendChild(el("div",null,(qi+1)+". "+it.q));box.lastChild.style.fontWeight="600";
    var fb=el("div","sub");fb.style.marginTop="6px";var wrong=0,ok=false,btns=[];
    it.o.forEach(function(txt,oi){var b=el("button",null,txt);b.style.cssText="display:block;width:100%;text-align:left;margin-top:5px";
      b.onclick=function(){if(ok)return;
        if(oi===it.a){ok=true;right++;if(wrong===0)first++;b.className="p";fb.textContent="✅ Correct. "+it.why;btns.forEach(function(x){x.disabled=true;});upd();}
        else{wrong++;b.disabled=true;fb.textContent=wrong>=2?"Not yet. Hint: "+it.hint+" Here is why one of the other answers fits: "+it.why:"Not quite. Hint: "+it.hint;}};
      btns.push(b);box.appendChild(b);});
    box.appendChild(fb);q.appendChild(box);});
  function upd(){status.textContent=right+" of "+total+" correct";
    if(right===total){var s=load();s.l=s.l||{};s.l[l.id]={first:first,total:total};save(s);
      status.textContent="🎉 Lesson complete. First-try score: "+first+" of "+total+(first/total>=0.75?" — mastery star earned.":". Retry the lesson later to earn the mastery star (3 in 4 right first time).");status.style.fontWeight="600";}}
  upd();q.appendChild(status);wrap.appendChild(q);
}
function drawLesson(root,o){
  var l=LESSONS.filter(function(x){return x.id===st.lid;})[0];
  root.appendChild(back("← Back to Academy",function(){st.view="home";draw();}));
  var c=el("div","card");c.appendChild(el("div","sub",l.module+" · about "+l.mins+" minutes"));c.appendChild(el("h2",null,l.title));
  c.appendChild(el("h3",null,"You will learn to"));var ul=el("ul","sub");l.obj.forEach(function(x){ul.appendChild(el("li",null,x));});c.appendChild(ul);
  c.appendChild(el("h3",null,"Key words"));var vl=el("ul","sub");l.vocab.forEach(function(v){var li=el("li",null);li.appendChild(el("b",null,v[0]));li.appendChild(document.createTextNode(": "+v[1]));vl.appendChild(li);});c.appendChild(vl);
  c.appendChild(el("h3",null,"Read"));l.read.split("\n\n").forEach(function(p){c.appendChild(el("p",null,p));});
  c.appendChild(el("h3",null,"Worked example"));var ex=el("pre",null,l.example);ex.style.cssText="background:#0b1220;border-radius:8px;padding:8px;white-space:pre-wrap";c.appendChild(ex);if(isPy(l)&&window.PYHL)PYHL.block(ex);
  c.appendChild(el("h3",null,(l.lab.mission||l.lab.tab)?"Try it in the lab":"Do it together"));c.appendChild(el("p",null,l.lab.text));
  if(l.lab.mission){var gb=el("button","p","▶ Open Mission "+l.lab.mission);gb.onclick=function(){show("play",l.lab.mission);};c.appendChild(gb);}
  else if(l.lab.tab){var tb=el("button","p","▶ Open the Circuits tab");tb.onclick=function(){show(l.lab.tab);};c.appendChild(tb);}
  root.appendChild(c);
  quiz(l,o,root);
  var d=el("div","card");d.appendChild(el("h3",null,"Challenge"));d.appendChild(el("p",null,l.challenge));
  d.appendChild(el("h3",null,"Summary"));d.appendChild(el("p",null,l.summary));
  d.appendChild(el("h3",null,"Ask Mila"));d.appendChild(el("p","sub",l.mila));
  var rb=document.createElement("details");rb.appendChild(el("summary","sub","How your teacher can mark this lesson"));
  var rl=el("ul","sub");l.rubric.forEach(function(r){var li=el("li",null);li.appendChild(el("b",null,r[0]));li.appendChild(document.createTextNode(": "+r[1]));rl.appendChild(li);});rb.appendChild(rl);d.appendChild(rb);
  root.appendChild(d);
  var idx=LESSONS.indexOf(l),nav=el("div","row2");
  var prev=LESSONS[idx-1],next=LESSONS[idx+1];
  if(prev&&prev.age===l.age){var pb=el("button",null,"← "+prev.title);pb.onclick=function(){st.lid=prev.id;draw();window.scrollTo(0,0);};nav.appendChild(pb);}
  if(next&&next.age===l.age){var nb=el("button","p",next.title+" →");nb.onclick=function(){st.lid=next.id;draw();window.scrollTo(0,0);};nav.appendChild(nb);}
  if(nav.children.length)root.appendChild(nav);
}
function draw(){
  var root=$("train");if(!root)return;var o=load();root.textContent="";
  if(!st.g){var s=null;try{s=localStorage.getItem("mm_train_age");}catch(e){}st.g=AGE.some(function(a){return a.id===s;})?s:"12-14";}
  if(st.view==="track")drawTrack(root,o);else if(st.view==="lesson")drawLesson(root,o);else drawHome(root,o);
}
function init(){if(!$("train"))return;if(window.MM_access)MM_access.onChange(function(){try{draw();}catch(e){}});draw();var n=document.querySelector("[data-tab=train]");if(n)n.addEventListener("click",function(){window.scrollTo(0,0);});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
