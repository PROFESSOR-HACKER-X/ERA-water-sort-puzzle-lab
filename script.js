const LEVELS=[
[["red","blue","red","blue"],["blue","red","blue","red"],[],[]],
[["red","blue","green","red"],["green","red","blue","green"],["blue","green","red","blue"],[],[]],
[["red","blue","green","yellow"],["yellow","green","blue","red"],["green","yellow","red","blue"],["blue","red","yellow","green"],[],[]]];
const COL={red:"#f43f5e",blue:"#38bdf8",green:"#4ade80",yellow:"#facc15"};
let level=0,tubes=[],history=[],sel=null;
const $=id=>document.getElementById(id);
function load(n){level=n;tubes=JSON.parse(JSON.stringify(LEVELS[n]));history=[];sel=null;draw();$("msg").textContent="Level "+(n+1)+" - sort every colour into its own tube."}
function topRun(t){if(!t.length)return[null,0];let i=t.length-1;while(i>0&&t[i-1]===t[t.length-1])i--;return[t[t.length-1],t.length-i]}
function sorted(t){return t.length===4&&t.every(x=>x===t[0])}
function draw(){$("levels").innerHTML=LEVELS.map((_,i)=>'<button class="chip '+(i===level?"on":"")+'" data-l="'+i+'">Level '+(i+1)+'</button>').join("");
document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>load(+b.dataset.l));
$("tubes").innerHTML=tubes.map((t,i)=>'<button class="tube '+(sel===i?"sel":"")+'" data-t="'+i+'" aria-label="Tube '+(i+1)+'">'+[3,2,1,0].map(k=>'<span class="seg" style="background:'+(t[k]?COL[t[k]]:"transparent")+'"></span>').join("")+'</button>').join("");
document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>tap(+b.dataset.t));
$("pourCount").textContent=history.length;$("doneCount").textContent=tubes.filter(sorted).length}
function tap(i){if(sel===null){if(tubes[i].length){sel=i;draw()}return}if(sel===i){sel=null;draw();return}
const src=tubes[sel],dst=tubes[i],[colour,count]=topRun(src),space=4-dst.length;
if(!space||(dst.length&&dst[dst.length-1]!==colour)){$("msg").textContent="That pour is not allowed - colours must match on top.";sel=null;draw();return}
history.push(JSON.stringify(tubes));const n=Math.min(count,space);for(let k=0;k<n;k++)dst.push(src.pop());sel=null;draw();
if(tubes.every(t=>!t.length||sorted(t)))$("msg").textContent="Level complete in "+history.length+" pours. Well done!";else $("msg").textContent="Poured "+n+" unit"+(n>1?"s":"")+" of "+colour+"."}
$("undo").onclick=()=>{if(history.length){tubes=JSON.parse(history.pop());sel=null;draw();$("msg").textContent="Last pour undone."}};
$("reset").onclick=()=>load(level);load(0);
