const activities=[
{n:"Daily commute",c:"Transport",co2:4.2,d:"Today"},{n:"Flight Jakarta",c:"Transport",co2:320,d:"May 20"},
{n:"Electricity bill",c:"Energy",co2:45,d:"May 18"},{n:"Weekly groceries",c:"Food",co2:12,d:"May 17"},
{n:"Online delivery",c:"Transport",co2:2.1,d:"May 16"},{n:"Gas heating",c:"Energy",co2:28,d:"May 15"}
];
const tb=document.getElementById("activityTable");
tb.innerHTML=activities.map(a=>`<tr><td>${a.n}</td><td><span class="tag" style="background:rgba(255,255,255,.05)">${a.c}</span></td><td style="color:#ef4444;font-weight:600">${a.co2}</td><td style="color:#64748b">${a.d}</td></tr>`).join("");
// Bar chart
const bc=document.getElementById("barChart"),bctx=bc.getContext("2d");
bc.width=bc.parentElement.clientWidth-48;bc.height=200;
const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],vals=[22,19,30,17,22,22,19],colors=["#22c55e","#22c55e","#ef4444","#22c55e","#22c55e","#22c55e","#22c55e"];
const bw=(bc.width-60)/7;
days.forEach((d,i)=>{
const h=vals[i]/35*170;
bctx.fillStyle=colors[i];bctx.fillRect(30+i*bw+10,190-h,bw-20,h);
bctx.fillStyle="#64748b";bctx.font="11px sans-serif";bctx.textAlign="center";bctx.fillText(d,30+i*bw+bw/2,200);
});
// Donut chart
const dc=document.getElementById("donutChart"),dctx=dc.getContext("2d");
dc.width=dc.parentElement.clientWidth-48;dc.height=200;
const slices=[{v:44,c:"#3b82f6",l:"Transport"},{v:33,c:"#eab308",l:"Energy"},{v:23,c:"#a855f7",l:"Food"}];
let s=-Math.PI/2;const cx=dc.width/2,cy=100,r=75;
slices.forEach(sl=>{const a=sl.v/100*2*Math.PI;dctx.beginPath();dctx.moveTo(cx,cy);dctx.arc(cx,cy,r,s,s+a);dctx.fillStyle=sl.c;dctx.fill();s+=a});
dctx.beginPath();dctx.arc(cx,cy,45,0,2*Math.PI);dctx.fillStyle="#111827";dctx.fill();
dctx.fillStyle="#e2e8f0";dctx.font="bold 14px sans-serif";dctx.textAlign="center";dctx.fillText("5.4t",cx,cy+5);
let ly=40;slices.forEach(sl=>{dctx.fillStyle=sl.c;dctx.fillRect(dc.width-120,ly,10,10);dctx.fillStyle="#e2e8f0";dctx.font="12px sans-serif";dctx.textAlign="left";dctx.fillText(`${sl.l} ${sl.v}%`,dc.width-105,ly+9);ly+=24});
