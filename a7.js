(function(){
const yt=n=>'https://www.youtube.com/results?search_query='+encodeURIComponent('como fazer '+n+' execução correta');
const st=document.createElement('style');
st.textContent='a.vid{text-decoration:none;color:inherit}.vi{width:40px;height:40px;border-radius:10px;background:var(--ac);color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px;flex:none}.vbtn{display:inline-block;margin-top:8px;color:var(--ac);font-size:14px;font-weight:600;text-decoration:none}nav button{font-size:11px}';
document.head.appendChild(st);
function videos(){
setHeader('Vídeos dos exercícios');
let h='<div class="sub" style="margin-bottom:12px">Toque no exercício para ver vídeos de como executar (abre o YouTube, precisa de internet).</div>';
h+=D.fichas.map(f=>`<h3>${esc(f.nome)}${f.foco?' · '+esc(f.foco):''}</h3>`+f.ex.map(e=>`<a class="card row vid" href="${yt(e.nome)}" target="_blank" rel="noopener"><span class="vi">▶</span><div class="grow"><h2>${esc(e.nome)}</h2><div class="sub">${e.series} × ${esc(e.reps)}${e.obs?' · '+esc(e.obs):''}</div></div><span class="sub">›</span></a>`).join('')).join('');
if(!D.fichas.length)h+='<div class="empty">Nenhuma ficha ainda.</div>';
$('#app').innerHTML=h;
}
function botoes(){
document.querySelectorAll('.ex').forEach((c,i)=>{const e=D.ativa&&D.ativa.ex[i];if(!e)return;const a=document.createElement('a');a.href=yt(e.nome);a.target='_blank';a.rel='noopener';a.className='vbtn';a.textContent='▶ Ver como fazer';const s=c.querySelector('.sub');if(s)s.after(a);});
}
const r0=render;
render=function(){if(view==='videos')return videos();r0();if(view==='treinar')botoes();};
const b=document.createElement('button');
b.dataset.v='videos';b.innerHTML='<span class="i">🎬</span>Vídeos';
b.onclick=()=>{stack=[];go('videos',null,false);};
document.querySelector('nav button[data-v="config"]').before(b);
render();
})();
