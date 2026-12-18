const $=s=>document.querySelector(s);
let sel=null,timers=[];
const DEF={w:1920,h:1080,bg:'#2a0d10',bgx:'',z:[
{id:'a',type:'logo',x:0,y:0,w:240,h:80,img:'media/logo.png',bgc:'#ffffff'},
{id:'b',type:'clock',x:240,y:0,w:1680,h:80,t:'CV. Aneka Teknologi Indonesia',s:'Melayani dengan sepenuh hati'},
{id:'c',type:'video',x:0,y:80,w:1920,h:1000,vids:[],mute:true,fit:'cover',cap:''}]};
let cfg=structuredClone(DEF);
function mk(tag,cls,css){const e=document.createElement(tag);if(cls)e.className=cls;if(css)e.style.cssText=css;return e}
function safeImg(u){return typeof u==='string'&&/^(media\/|\/(?!\/)|https:\/\/)/.test(u)?u:''}
function render(root,live,ed){
  timers.forEach(clearInterval);timers=[];root.replaceChildren();
  root.style.cssText=`width:${cfg.w}px;height:${cfg.h}px;background:${cfg.bgx||cfg.bg}`;
  cfg.z.forEach(z=>{
    const el=mk('div','zone g'+(ed?' ed':'')+(ed&&z.id===sel?' sel':''),`left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px`);
    el.dataset.id=z.id;
    const m=Math.min(z.w,z.h);
    if(z.type==='slides'){
      const f=Math.min(z.w*.075,z.h*.13);
      (z.sl||[]).forEach((q,i)=>{
        const d=mk('div','sl'+(i===0?' on':''));
        const im=safeImg(q.img);
        d.style.background='linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.72))'+','+(im?`center/cover url("${im}")`:`linear-gradient(135deg,${q.c1||'#333'},${q.c2||'#000'})`);
        const b=mk('b','',`font-size:${f}px`);b.textContent=q.t||'';
        const p=mk('span','',`font-size:${f*.56}px`);p.textContent=q.s||'';
        d.append(b,p);el.append(d);
      });
      const n=(z.sl||[]).length;
      if(live&&n>1){let i=0;timers.push(setInterval(()=>{const k=el.children;k[i].classList.remove('on');i=(i+1)%n;k[i].classList.add('on')},Math.max(2,z.iv||6)*1000))}
    }else if(z.type==='logo'){
      el.style.display='flex';
      const w=mk('div','',`flex:1;background:${z.bgc||'#fff'};display:flex;align-items:center;justify-content:center;overflow:hidden;color:#555`);
      const im=safeImg(z.img);
      if(im){const i=mk('img','',`max-width:94%;max-height:94%;object-fit:contain`);i.src=im;w.append(i)}else w.textContent='Logo';
      el.append(w);
    }else if(z.type==='video'){
      el.style.background='#000';
      const vs=(z.vids||[]).map(safeImg).filter(Boolean);
      const yid=u=>{const m=/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(u);return m&&m[1]};
      if(!vs.length){const d=mk('div','col',`height:100%;color:#9fd;font-size:${m*.04}px;padding:5%`);d.textContent='Belum ada video. Tambahkan di halaman admin.';el.append(d)}
      else{
        const box=mk('div','',`position:absolute;inset:0`);el.append(box);let i=0,tm=0;
        const play=()=>{
          clearTimeout(tm);if(!box.isConnected)return;box.replaceChildren();
          const u=vs[i],y=yid(u),nx=()=>{i=(i+1)%vs.length;play()};
          if(/\.(jpe?g|png|webp|gif)(\?.*)?$/i.test(u)){
            const im=mk('img','',`width:100%;height:100%;object-fit:${z.fit==='contain'?'contain':'cover'}`);im.src=u;box.append(im);
            if(live&&vs.length>1)tm=setTimeout(nx,Math.max(3,z.imgsec||10)*1000);
            return;
          }
          if(y){
            if(!live){const d=mk('div','col',`height:100%;color:#fff;font-size:${m*.04}px`);d.textContent='▶ YouTube';box.append(d);return}
            const f=mk('iframe','',`width:100%;height:100%;border:0`);f.allow='autoplay; encrypted-media';
            f.src='https://www.youtube-nocookie.com/embed/'+y+'?autoplay=1&controls=0&rel=0&playsinline=1&mute='+(z.mute!==false?1:0)+(vs.length===1?'&loop=1&playlist='+y:'');
            box.append(f);if(vs.length>1)tm=setTimeout(nx,Math.max(10,z.ytsec||120)*1000);
          }else{
            const v=mk('video','',`width:100%;height:100%;object-fit:${z.fit==='contain'?'contain':'cover'}`);
            v.muted=z.mute!==false;v.playsInline=true;v.preload=live?'auto':'metadata';v.src=u;
            if(live){v.autoplay=true;v.loop=vs.length===1;v.onended=nx;v.onerror=()=>{if(vs.length>1)tm=setTimeout(nx,2000)};v.play().catch(()=>{})}
            box.append(v);
          }
        };
        play();
      }
    }else if(z.type==='clock'){
      const tm=mk('div'),dt=mk('div','',`white-space:pre-line;opacity:.85`);
      const tick=()=>{const d=new Date();tm.textContent=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace('.',':');dt.textContent=d.toLocaleDateString('id-ID',{weekday:'long'})+'\n'+d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})};
      tick();if(live)timers.push(setInterval(tick,1000));
      if(z.w/z.h<1.6){
        el.className+=' col';const d=m*.62;
        const r=mk('div','ring',`width:${d}px;height:${d}px;font-size:${d*.27}px`);r.append(tm);
        dt.style.cssText+=`font-size:${m*.075}px;margin-top:${m*.07}px;font-weight:600`;
        el.append(r,dt);
      }else{
        el.style.cssText+=`;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:space-between;padding:0 ${m*.25}px`;
        const l=mk('div'),t=mk('div','',`font-size:${m*.3}px;font-weight:800`),u=mk('div','',`font-size:${m*.16}px;opacity:.8`);
        t.textContent=z.t||'';u.textContent=z.s||'';l.append(t,u);
        tm.style.cssText=`font-size:${m*.5}px;font-weight:800`;dt.style.fontSize=m*.14+'px';dt.style.textAlign='right';
        const r=mk('div');r.append(tm,dt);el.append(l,r);
      }
    }else if(z.type==='stat'){
      el.className+=' col';
      const ic=mk('div','ic',`width:${m*.3}px;height:${m*.3}px;font-size:${m*.15}px`);ic.textContent=z.ic||'★';
      const n=mk('div','',`font-size:${m*.25}px;font-weight:800;margin-top:${m*.05}px`);n.textContent=z.n||'';
      const l=mk('div','',`font-size:${m*.075}px;opacity:.85;font-weight:600;padding:0 6%`);l.textContent=z.s||'';
      el.append(ic,n,l);
    }else if(z.type==='list'){
      const f=Math.min(z.h*.066,z.w*.04);
      el.style.padding=`${z.h*.07}px ${z.w*.05}px`;el.style.fontSize=f+'px';
      const h=mk('div','',`font-size:${f*.85}px;opacity:.75;font-weight:600;margin-bottom:${f*.7}px`);h.textContent=z.t||'';el.append(h);
      (z.items||[]).forEach(q=>{
        const r=mk('div','li',`margin-bottom:${f*.62}px`);
        const b=mk('span','bx'+(q.d?' d':''));if(q.d)b.textContent='✓';
        const t=mk('span',q.d?'dn':'');t.textContent=q.t||'';r.append(b,t);el.append(r);
      });
    }else if(z.type==='note'){
      el.style.display='flex';el.style.alignItems='center';el.style.gap=z.h*.13+'px';el.style.padding=`0 ${z.h*.15}px`;
      const wv=mk('div','wv',`height:${z.h*.3}px;gap:${z.h*.024}px`);
      for(let i=0;i<7;i++){wv.append(mk('i','',`width:${z.h*.032}px;animation-delay:${i*.13}s;${live?'':'animation:none;transform:scaleY(.6);'}`))}
      const bx=mk('div','',`position:relative;flex:1;height:100%`);
      (z.msgs||[]).forEach((t,i)=>{const d=mk('div','nt'+(i===0?' on':''),`font-size:${z.h*.115}px`);d.textContent=t;bx.append(d)});
      el.append(wv,bx);
      const n=(z.msgs||[]).length;
      if(live&&n>1){let i=0;timers.push(setInterval(()=>{const k=bx.children;k[i].classList.remove('on');i=(i+1)%n;k[i].classList.add('on')},Math.max(3,z.iv||8)*1000))}
    }else{
      el.className+=' tick';
      const sp=mk('span','',`font-size:${z.h*.4}px;font-weight:600;animation-duration:${Math.max(10,(z.tx||'').length*.25)}s;${live?'':'animation:none;padding:0 20px'}`);
      sp.textContent=z.tx||'';el.append(sp);
    }
    if(ed){const l=mk('div','lbl');l.textContent=`${z.type} ${z.w}×${z.h}`;el.append(l);
      if(z.id===sel)el.append(mk('div','hd'))}
    root.append(el);
  });
}
function fit(root,pad){const k=Math.min((innerWidth-pad)/cfg.w,(innerHeight-pad)/cfg.h);root.style.transform=`scale(${k})`;return k}
