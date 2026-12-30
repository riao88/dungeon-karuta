/* ログインなしの通信。部屋を作った人に全員がWebRTC(PeerJS)でつながり、部屋主が状態を中継する */
window.NET=(()=>{
 const PRE='dungeon-karuta-v1-',opt=()=>window.PEER_OPT||{},fail=m=>Object.assign(new Error(m),{msg:m});
 const ok=(v,max)=>v&&typeof v==='object'&&!Array.isArray(v)&&JSON.stringify(v).length<=max;
 function join(code,make){return new Promise((done,ng)=>{
  if(!window.Peer)return ng(fail('通信の準備ができなかったよ。ページを読み直してね。'));
  const peer=make?new Peer(PRE+code,opt()):new Peer(opt()),P=new Map(),C=new Map(),seen=new Map();
  let me='',mine={},fs=[],bye=null,open=false,over=false,hostC=null,last=Date.now(),tick,q=false;
  const mk=(k,v)=>Object.freeze({peer:k,presence:v,kind:'viewer',sameTab:k===me,isMe:k===me});
  const peers=()=>[...P].map(([k,v])=>mk(k,v)),fire=()=>{if(q)return;q=true;setTimeout(()=>{q=false;if(!over)fs.forEach(f=>f({peers:peers()}))})};
  const all=(m,not)=>C.forEach((c,k)=>{if(k!==not&&c.open)c.send(m)});
  const drop=k=>{const c=C.get(k);C.delete(k);seen.delete(k);if(P.delete(k)){all({t:'bye',k});fire()}c?.close()};
  const stop=()=>{over=true;clearInterval(tick);clearTimeout(to);removeEventListener('pagehide',gone);document.removeEventListener('visibilitychange',wake);peer.destroy()};
  const lost=()=>{if(over)return;const b=bye;stop();if(open)b?.();else ng(fail('その番号の部屋につながらなかったよ。番号と、部屋主がページを開いてるかを確かめてね。'))};
  const gone=()=>{make?all({t:'end'}):hostC?.open&&hostC.send({t:'end'})},wake=()=>{if(!document.hidden&&peer.disconnected&&!peer.destroyed)peer.reconnect()};
  const to=setTimeout(lost,20000);
  const ready=()=>{open=true;clearTimeout(to);P.set(me,mine);
   tick=setInterval(()=>{const t=Date.now();if(t-last>9000)seen.forEach((_,k)=>seen.set(k,t));last=t;
    if(make){all({t:'hb'});seen.forEach((s,k)=>{if(t-s>30000)drop(k)})}else{hostC.send({t:'hb'});if(t-seen.get('h')>30000)lost()}wake()},3000);
   done({peers,presence:async p=>{mine={...mine,...p};for(const k in mine)if(mine[k]===null)delete mine[k];P.set(me,mine);const m={t:'p',k:me,v:mine};make?all(m):hostC.send(m);fire()},
    onPeers:(f,e)=>{fs.push(f);bye=e;fire();return()=>{fs=[];bye=null}},leave:async()=>{gone();setTimeout(stop,200)}})};
  addEventListener('pagehide',gone);document.addEventListener('visibilitychange',wake);
  peer.on('error',e=>{if(over)return;
   if(e.type==='unavailable-id'){stop();ng(fail('番号がほかの部屋とかぶったよ。もう一度押してね。'))}
   else if(e.type==='peer-unavailable')lost();
   else if(!open){stop();ng(fail('通信できなかったよ。電波を確かめて、もう一度試してね。'))}});
  peer.on('open',id=>{if(open)return;me=id;if(make)return ready();
   hostC=peer.connect(PRE+code,{reliable:true,serialization:'json'});
   hostC.on('data',m=>{if(over||!m)return;seen.set('h',Date.now());
    if(m.t==='all'){for(const[k,v]of m.P||[])if(k!==me&&ok(v,20000))P.set(k,v);if(!open)ready();fire()}
    else if(m.t==='full'){clearTimeout(to);stop();ng(fail('この部屋は満員だよ。'))}
    else if(m.t==='p'&&m.k!==me&&ok(m.v,20000)){P.set(m.k,m.v);fire()}
    else if(m.t==='bye'){P.delete(m.k);fire()}else if(m.t==='end')lost()});
   hostC.on('close',lost)});
  if(make)peer.on('connection',c=>{const k=c.peer;
   c.on('open',()=>{if(C.size>=15){c.send({t:'full'});setTimeout(()=>c.close(),500);return}C.set(k,c);seen.set(k,Date.now());c.send({t:'all',P:[...P]})});
   c.on('data',m=>{if(over||!C.has(k)||!m)return;seen.set(k,Date.now());
    if(m.t==='p'&&ok(m.v,1000)){const v={n:String(m.v.n||'').slice(0,12)};if(ok(m.v.a,200))v.a=m.v.a;if(Number.isInteger(m.v.c))v.c=m.v.c;P.set(k,v);all({t:'p',k,v},k);fire()}else if(m.t==='end')drop(k)});
   c.on('close',()=>drop(k))});
 })}
 return{join}})();
