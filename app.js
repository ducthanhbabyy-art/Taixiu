let cur=null,betc=null,t=60;
const users=()=>JSON.parse(localStorage.users||'{}');
function save(u){localStorage.users=JSON.stringify(u)}
function login(){
 const u=document.getElementById('u').value,p=document.getElementById('p').value;
 const us=users(); if(!us[u]||us[u].p!==p) return alert('Sai');
 cur=u; document.getElementById('auth').classList.add('hide');
 document.getElementById('game').classList.remove('hide');
 document.getElementById('coin').innerText=us[u].coin;
}
function logout(){location.reload()}
setInterval(()=>{ if(!cur) return; t--; document.getElementById('t').innerText=t; if(t<=0){roll(); t=60;} },1000);
function bet(c){betc=c}
function roll(){
 const d=[1,2,3].map(()=>Math.floor(Math.random()*6)+1);
 const sum=d.reduce((a,b)=>a+b,0); const k=sum>=11?'tai':'xiu';
 document.getElementById('dice').innerText='🎲 '+d.join(' ');
 document.getElementById('res').innerText='KQ: '+(k==='tai'?'TÀI':'XỈU')+' ('+sum+')';
 if(betc){ const us=users(); us[cur].coin+= (betc===k?100:-100); save(us); document.getElementById('coin').innerText=us[cur].coin; }
 betc=null;
}
function deposit(){
 const a=+document.getElementById('depAmt').value; if(a<=0) return;
 const r=JSON.parse(localStorage.deps||'[]'); r.push({u:cur,a,st:'pending'});
 localStorage.deps=JSON.stringify(r); document.getElementById('msg').innerText='Đang xử lý';
}
function withdraw(){
 const a=+document.getElementById('wdAmt').value; if(a<=0) return;
 const r=JSON.parse(localStorage.wds||'[]'); r.push({u:cur,a,st:'pending'});
 localStorage.wds=JSON.stringify(r); document.getElementById('msg').innerText='Đang xử lý';
}
