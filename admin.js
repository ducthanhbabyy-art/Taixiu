function lg(){
 if(document.getElementById('u').value==='thanhbgok' && document.getElementById('p').value==='12345678t'){
  document.getElementById('login').classList.add('hide');
  document.getElementById('panel').classList.remove('hide'); render();
 } else alert('Sai');
}
function render(){
 const deps=JSON.parse(localStorage.deps||'[]'), wds=JSON.parse(localStorage.wds||'[]');
 const du=document.getElementById('deps'), wu=document.getElementById('wds');
 du.innerHTML=''; wu.innerHTML='';
 deps.forEach((x,i)=>{
  const d=document.createElement('div'); d.innerHTML=`${x.u} +${x.a} [${x.st}] <button>OK</button>`;
  d.querySelector('button').onclick=()=>{ if(x.st!=='pending')return;
    const us=JSON.parse(localStorage.users||'{}'); us[x.u].coin+=x.a; localStorage.users=JSON.stringify(us);
    x.st='done'; localStorage.deps=JSON.stringify(deps); render(); };
  du.appendChild(d);
 });
 wds.forEach((x,i)=>{
  const d=document.createElement('div'); d.innerHTML=`${x.u} -${x.a} [${x.st}] <button>OK</button>`;
  d.querySelector('button').onclick=()=>{ if(x.st!=='pending')return;
    const us=JSON.parse(localStorage.users||'{}'); us[x.u].coin-=x.a; localStorage.users=JSON.stringify(us);
    x.st='done'; localStorage.wds=JSON.stringify(wds); render(); };
  wu.appendChild(d);
 });
}
