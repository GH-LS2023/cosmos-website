const $=s=>document.querySelector(s),money=n=>'¥'+n.toLocaleString('zh-CN'),{bikes,images,colors}=catalog;
const paintViews=['侧面','斜前','正面','特写'];
const kitNames={cues:'Shimano CUES 11速机械',apex:'SRAM APEX 12速无线电变',r7150:'Shimano 105 Di2 12速',rival:'SRAM RIVAL XPLR 13速',r8150:'ULTEGRA Di2 12速',r9250:'DURA-ACE Di2 12速'};
const rimNames={'illusion-4550':'illusion 4550 波浪碳轮','illusion-c40':'illusion C40','illusion-c50':'illusion C50','illusion-g45':'illusion G45 砾石碳轮','da-c50-new':'DURA-ACE C50','alloy-700':'700C 铝合金轮组'};
const isWeChat=/MicroMessenger/i.test(navigator.userAgent||'');

/* Paint status (truthful defaults, ready for live stock injection via window.COSMOS_STEPS.setPaintStock) */
const DEFAULT_PAINT_META={
 vapor:{
  夜空:{tone:'regular',tag:'常规色',note:'热门常规色，具体尺码现货可发客服核对。'},
  冰川:{tone:'regular',tag:'常规色',note:'热门常规色，具体尺码现货可发客服核对。'},
  海洋:{tone:'regular',tag:'常规色',note:'热门常规色，具体尺码现货可发客服核对。'},
  月光:{tone:'regular',tag:'常规色',note:'热门常规色，具体尺码现货可发客服核对。'},
  恒星:{tone:'regular',tag:'常规色',note:'热门常规色，具体尺码现货可发客服核对。'},
  甲壳虫:{tone:'special',tag:'变色龙',note:'变色龙工艺漆，库存与价格请发客服确认。'},
  _default:{tone:'order',tag:'排产',note:'工艺涂装按排产交付，发客服可查工期。'}
 },
 nomad:{
  冰川:{tone:'regular',tag:'常规色',note:'主力配色，部分尺码分批排产，可发客服核现货。'},
  夜空:{tone:'regular',tag:'常规色',note:'主力配色，部分尺码分批排产，可发客服核现货。'},
  _default:{tone:'regular',tag:'常规色',note:'各尺码现货以店铺实时状态为准。'}
 },
 oi:{
  夜空:{tone:'regular',tag:'常规色',note:'热门常规色，按车架版本与尺码核现货。'},
  冰川:{tone:'regular',tag:'常规色',note:'热门常规色，按车架版本与尺码核现货。'},
  月光:{tone:'regular',tag:'常规色',note:'热门常规色，按车架版本与尺码核现货。'},
  甲壳虫:{tone:'special',tag:'变色龙',note:'变色龙工艺漆，库存与价格请发客服确认。'},
  _default:{tone:'regular',tag:'常规色',note:'按车架版本与尺码核现货。'}
 }
};
let livePaintStock={};
if(window.COSMOS_PAINT_STOCK&&typeof window.COSMOS_PAINT_STOCK==='object'){
 livePaintStock=Object.assign({},window.COSMOS_PAINT_STOCK);
}
function paintMeta(bikeId,paintName){
 const live=livePaintStock[bikeId]?.[paintName];
 if(live)return live;
 const def=DEFAULT_PAINT_META[bikeId]||{};
 return def[paintName]||def._default||{tone:'regular',tag:'常规色',note:'具体尺码与现货状态请发客服核对。'};
}

const q=new URLSearchParams(location.search), state={bike:'vapor',step:0}, cache={};
if(q.get('paint')==='错位')q.set('paint','分裂');
for(const b of Object.values(bikes)) cache[b.id]={build:b.builds.find(x=>!x.defaults.frameOnly).id,paint:images[b.id][0][1],size:'',ext:false};
if(Object.hasOwn(bikes,q.get('bike'))){
 const b=bikes[state.bike=q.get('bike')],s=cache[b.id];
 if(b.builds.some(v=>v.id===q.get('build')))s.build=q.get('build');
 if(images[b.id].some(v=>v[1]===q.get('paint')))s.paint=q.get('paint');
 if(b.sizes.some(v=>v.key===q.get('size')))s.size=q.get('size');
 s.ext=b.supportsExtender&&!b.builds.find(v=>v.id===s.build).defaults.frameOnly&&q.get('ext')==='1';
 state.step=Math.min(4,Math.max(0,parseInt(q.get('step'))||0));
 if(!s.size&&state.step===4)state.step=3;
}
let editing=false;
// Keep choices in this history entry only. A fresh link uses its own query.
// Resolve against the current catalogue, never restore prices or contact data.
function restoreChoices(){
 let saved;
 try{saved=history.state?.cosmosSteps1}catch{return}
 if(typeof saved?.bike!=='string'||!Object.hasOwn(bikes,saved.bike)||!Number.isInteger(saved.step)||saved.step<0||saved.step>4)return;
 const valid={};
 for(const b of Object.values(bikes)){
  const item=saved.choices?.[b.id];
  if(!item)continue;
  const v=b.builds.find(x=>x.id===item.build);
  if(!v||!images[b.id].some(x=>x[1]===item.paint))continue;
  const size=b.sizes.some(x=>x.key===item.size)?item.size:'';
  valid[b.id]={build:v.id,paint:item.paint,size,ext:!!b.supportsExtender&&!v.defaults.frameOnly&&item.ext===true};
 }
 if(!valid[saved.bike])return;
 Object.assign(cache,valid);
 state.bike=saved.bike;
 const hasSize=!!cache[state.bike].size;
 state.step=saved.step===4&&!hasSize?3:saved.step;
 editing=saved.editing===true&&hasSize&&state.step<4;
}
function rememberChoices(){
 try{
  const cosmosSteps1={bike:state.bike,step:state.step,editing,choices:cache};
  history.replaceState({...history.state,cosmosSteps1},'');
 }catch{} // Restricted history must not block configuration.
}
restoreChoices();
const titles=['车型','颜色','配置','尺码','清单'];
const radio=(k,key,text,desc,right,on)=>'<button class="opt" data-'+k+'="'+key+'" aria-pressed="'+on+'"><i></i><span><b>'+text+'</b><small>'+desc+'</small></span><strong>'+right+'</strong></button>';
function sizesFor(b,v){
 return b.sizes.map(x=>{
  if(x.key==='XL'){
   if(v.barType==='drop')return Object.assign({},x,{max:190,range:x.min+'–190cm',dropExtended:true});
   if(v.barType==='flat')return Object.assign({},x,{max:187,range:x.min+'–187cm',dropExtended:false});
  }
  return x;
 });
}
function get(){
 const b=bikes[state.bike],s=cache[b.id],v=b.builds.find(x=>x.id===s.build),sizes=sizesFor(b,v),size=sizes.find(x=>x.key===s.size),im=images[b.id].find(x=>x[1]===s.paint);
 return {b,s,v,sizes,size,im,total:v.price+(s.ext?1999:0)};
}

let toastTimer=null;
function showToast(msg){
 const el=$('#toast');
 if(!el)return;
 clearTimeout(toastTimer);
 el.textContent=msg;
 el.dataset.open='1';
 toastTimer=setTimeout(()=>{el.dataset.open='0'},2400);
}

const fit={h:175};
let angle=0;
let focus=null;
let showSpots=true;
let hintKey=null,hintTimer=null;
const guidedBikes=new Set();
let guideKeys=[],guideTimer=null,badgeTimer=null;
function pulseHint(key){
 clearTimeout(hintTimer);
 hintKey=key;
 if(!key)return;
 hintTimer=setTimeout(()=>{hintKey=null;const el=$('#hotspots .dot[data-hint="1"]');if(el)el.removeAttribute('data-hint')},2600);
}
function hideStageHint(){
 clearTimeout(badgeTimer);
 badgeTimer=null;
 const b=$('#spot-hint');
 if(b)b.dataset.show='0';
}
function showStageHint(){
 const b=$('#spot-hint');
 if(!b)return;
 clearTimeout(badgeTimer);
 b.dataset.show='1';
 badgeTimer=setTimeout(()=>{b.dataset.show='0'},3200);
}
function clearGuide(){
 clearTimeout(guideTimer);
 guideTimer=null;
 guideKeys=[];
 document.querySelectorAll('#hotspots .dot[data-guide="1"]').forEach(el=>el.removeAttribute('data-guide'));
}
function triggerFirstGuide(config){
 if(state.step!==2||!showSpots||focus||guidedBikes.has(config.b.id))return;
 const spots=spotCoords(config.b,config.v,angle);
 const avail=Object.keys(spots);
 if(!avail.length)return;
 const prefer=config.b.id==='vapor'?['seat','meter','wheel']:config.b.id==='nomad'?['seat','fork','kit']:['kit','wheel'];
 const chosen=prefer.filter(k=>avail.includes(k));
 if(chosen.length<Math.min(2,avail.length)){
  for(const k of avail){if(!chosen.includes(k)&&chosen.length<3)chosen.push(k)}
 }
 guidedBikes.add(config.b.id);
 guideKeys=chosen;
 showStageHint();
 clearTimeout(guideTimer);
 guideTimer=setTimeout(()=>{clearGuide()},2200);
}

const displayName=v=>v.shortName+(v.barType==='drop'&&!v.shortName.includes('弯把')?' · 弯把':'');
const gallery=$('figure'),hero=$('#hero');
const detailLabels={kit:'变速',wheel:'轮组',fork:'前叉',seat:'坐垫',meter:'仪表',battery:'增程',crank:'曲柄',ring:'牙盘'};
const isPro=v=>v.id.startsWith('nomad-pro-');
const isSusp=v=>v.id==='nomad-flat-susp';
const isMaster=v=>v.id==='vapor-master';

function spotTip({b,v},key){
 if(key==='seat')return b.id==='vapor'?'带孔减震座管':isPro(v)?'四连杆座管':'坐垫座管';
 if(key==='meter')return b.id==='vapor'?'上管彩屏':v.barType==='flat'?'C080 彩屏':'前置彩屏';
 if(key==='fork')return isSusp(v)?'气压避震叉':'碳纤维硬叉';
 if(key==='battery')return '水壶增程位';
 return detailLabels[key];
}

function availableParts({b,v}){
 if(state.step!==2||v.defaults.frameOnly)return [];
 const keys=['kit','wheel'];
 if(b.id==='nomad')keys.push('fork','seat');
 else if(b.id==='vapor')keys.push('seat');
 if(b.supportsExtender)keys.push('meter','battery','crank','ring');
 return keys;
}

function spotCoords(b,v,viewIndex){
 if(v.defaults.frameOnly)return {};
 if(b.id==='oi'){
  if(viewIndex===0)return {kit:[24,71],wheel:[86,52]};
  if(viewIndex===1)return {kit:[30,61],wheel:[79,55]};
  if(viewIndex===2)return {wheel:[50,56]};
  return {kit:[14,83],wheel:[93,46]};
 }
 if(b.id==='vapor'){
  if(viewIndex===0)return {kit:[24,71],wheel:[86,52],seat:[35,16],meter:[56,26],battery:[51,52],crank:[35,65],ring:[47,61]};
  if(viewIndex===1)return {kit:[31,61],wheel:[79,55],seat:[37,20],meter:[54,31],battery:[46,54],crank:[37,59],ring:[46,64]};
  if(viewIndex===2)return {meter:[50,17],wheel:[50,56]};
  return {kit:[14,83],wheel:[93,46],meter:[58,12],battery:[52,54],crank:[35,76],ring:[48,68]};
 }
 const drop=v.barType==='drop';
 if(viewIndex===0)return {kit:[24,71],wheel:[87,50],fork:[68,39],seat:[35,14],meter:drop?[71,17]:[62,15],battery:[52,48],crank:[35,65],ring:[47,61]};
 if(viewIndex===1)return {kit:[30,61],wheel:[80,58],fork:[64,46],seat:[38,18],meter:drop?[65,22]:[57,21],battery:[47,50],crank:[37,62],ring:[46,66]};
 if(viewIndex===2)return {meter:[50,15],fork:[50,38],wheel:[50,62]};
 return {kit:[15,83],wheel:[94,48],fork:[76,33],battery:[53,50],crank:[35,75],ring:[49,67]};
}

function pin(text,x,y,tx,ty,active=true){
 const align=tx<50?'left':'right';
 const side=align==='left'?tx:100-tx;
 return '<svg viewBox="0 0 100 62.5"><path d="M'+x+' '+y*.625+' L'+tx+' '+ty*.625+'"/><circle cx="'+x+'" cy="'+y*.625+'" r="1"/></svg>'+
  '<span class="'+(active?'picked':'')+'" style="'+align+':'+side+'%;top:'+ty+'%">'+text+'</span>';
}

function componentView({b,s,v,im},key){
 const index=images[b.id].indexOf(im);
 if(key==='kit'||key==='wheel'){
  const group=index<2?0:index<8?1:2;
  const from=[0,2,8][group],until=Math.min(images[b.id].length,[2,8,13][group]);
  const rows=(until-from)*2,row=(index-from)*2+(key==='wheel'?1:0);
  const caption=key==='kit'?'后拨 · '+kitNames[v.kit]:'前轮 · '+(v.wheelOptions?'图示 ':'')+rimNames[v.defaults.wheelId];
  return ['assets/details/'+v.id+'-'+group+'.webp',rows,row,caption,''];
 }
 if(key==='fork'){
  const title=isSusp(v)?'40mm 气压避震前叉':'碳纤维硬叉';
  return ['assets/focus/'+v.id+'-0.webp',2,index,title,pin(title,40,31,95,12)];
 }
 if(key==='seat'){
  if(b.id==='vapor'){
   const group=index<7?0:1,rows=group?6:7,row=group?index-7:index;
   const l3=v.id==='vapor-max'||v.id==='vapor-master';
   return ['assets/focus/vapor-seat-'+(l3?'l3-':'')+group+'.webp',rows,row,l3?'3D打印坐垫 · 带孔碳纤维减震座管':'碳纤维减震座管（带孔）· 标配',pin('碳纤维减震座管',49,40,92,38)];
  }
  const pro=isPro(v);
  return pro?['assets/focus/nomad-seat-pro.webp',2,index,'ZOOM SP-442 四连杆避震座管 · Selle Italia 越野坐垫',pin('四连杆避震座管',51,48,93,45)]:
   ['assets/focus/nomad-seat-base.webp',2,index,'illusion 铝合金座管 · Selle Royal VAIA 坐垫',pin('铝合金座管',53,56,93,52)];
 }
 if(key==='meter'){
  const flat=v.barType==='flat';
  if(b.id==='vapor'){
   const group=index<7?0:1,rows=group?6:7,row=group?index-7:index;
   return ['assets/focus/vapor-meter-'+v.barType+'-'+group+'.webp',rows,row,'VELOFOX · 上管内嵌彩屏（平弯把通用）',''];
  }
  return flat?['assets/focus/nomad-meter-flat.webp',2,index,'BAFANG DP C080 · 平把横屏一体式彩屏','']:
   ['assets/focus/nomad-meter-drop.webp',2,index,'VELOFOX · 弯把前置彩屏',''];
 }
 if(key==='battery'){
  const group=Math.floor(index/3),rows=2*Math.min(3,images[b.id].length-3*group);
  return ['assets/focus/'+b.id+'-battery-'+group+'.webp',rows,index%3*2+Number(s.ext),s.ext?'已加装水壶增程电池':'未加装水壶增程电池',
    s.ext?pin('水壶增程电池',48,40,6,16):pin('水壶增程位',43,54,6,24)];
 }
 const carbon=isMaster(v);
 const arm=carbon?'碳纤维曲柄':'铝合金曲柄',plate=carbon?'48T 碳面铝齿牙盘':'44T 铝合金牙盘';
 const label=key==='crank'?arm:plate;
 return ['assets/focus/'+b.id+'-drive-p'+index+'.webp',4,carbon?3:0,label+' · 标配',
  pin(plate,33,31,5,12,key==='ring')+pin(arm,66,56,95,83,key==='crank')];
}

function renderHotspots(config){
 const box=$('#hotspots'),tog=$('#spot-toggle');
 const has=state.step===2&&!config.v.defaults.frameOnly;
 gallery.dataset.hasSpots=has?'1':'0';
 if(tog)tog.setAttribute('aria-pressed',String(showSpots));
 if(focus||!has||!showSpots){box.innerHTML='';return}
 const spots=spotCoords(config.b,config.v,angle);
 const entries=Object.entries(spots);
 box.innerHTML=entries.map(([key,[x,y]],idx)=>{
  const pos=y<24?' data-pos="bottom"':'';
  const edge=x<18?' data-edge="left"':x>82?' data-edge="right"':'';
  const hint=hintKey===key?' data-hint="1"':'';
  const gIdx=guideKeys.indexOf(key);
  const guide=gIdx>=0?' data-guide="1"':'';
  const gd=gIdx>=0?';--gd:'+(gIdx*110)+'ms':'';
  const tip=spotTip(config,key);
  return '<button type="button" class="dot" data-spot="'+key+'"'+pos+edge+hint+guide+' style="left:'+x+'%;top:'+y+'%;--d:'+(idx*0.24).toFixed(2)+'s'+gd+'" aria-label="查看'+tip+'特写"><span class="dot-core"></span><span class="dot-tip">'+tip+'</span></button>';
 }).join('');
}

function showPhoto(){
 const config=get(),{b,s,v,im}=config;
 const parts=availableParts(config);
 if(focus&&!parts.includes(focus))focus=null;

 const barMode=focus?'focus':'angles';
 if(gallery.dataset.bar!==barMode||focus){
  gallery.dataset.bar=barMode;
  if(focus){
   const idx=parts.indexOf(focus)+1;
   $('#angles').innerHTML='<button type="button" class="focus-back" data-close-focus="1">← 返回</button><span class="focus-pill">'+detailLabels[focus]+' · '+idx+'/'+parts.length+'</span>';
  }else{
   $('#angles').innerHTML=paintViews.map((name,i)=>'<button type="button" data-angle="'+i+'">'+name+'</button>').join('');
  }
 }
 $('#close-focus').textContent='✕ 返回';

 if(focus){gallery.dataset.focus=focus;hideStageHint()}
 else gallery.removeAttribute('data-focus');

 let path,rows,row,desc,marks='';
 if(focus){
  let caption;
  [path,rows,row,caption,marks]=componentView(config,focus);
  desc=displayName(v)+' · '+caption;
 }else{
  const prefix='assets/gallery/'+v.id+'-'+im[0]+'-';
  path=prefix+(angle?'angles':Number(s.ext)+'-0')+'.webp';
  rows=angle?(b.supportsExtender&&!v.defaults.frameOnly?6:3):1;
  row=angle?Number(s.ext)*3+angle-1:0;
  desc=[s.paint,displayName(v),s.ext?'含增程电池':''].filter(Boolean).join(' · ');
 }

 hero.style.height=(100*rows)+'%';
 hero.style.transform='translateY('+(-100*row/rows)+'%)';
 gallery.dataset.view=focus?'focus':angle;
 $('figcaption').textContent=focus?desc:'';
 hero.alt=b.name+' '+desc+(focus?' '+detailLabels[focus]:' '+paintViews[angle]);
 if(!focus){
  $('#angles').querySelectorAll('button[data-angle]').forEach((btn,j)=>btn.setAttribute('aria-pressed',j===angle));
 }
 $('#pins').innerHTML=marks;
 renderHotspots(config);
 $('#exception').textContent=isPro(v)&&state.step===2&&!focus?'Pro 升级四连杆避震座管，点坐垫光点查看特写':'';
 path+='?v=1231c';
 if(hero.getAttribute('src')===path)return;
 gallery.dataset.photo='loading';
 hero.onload=()=>{if(hero.getAttribute('src')===path&&hero.naturalWidth)gallery.dataset.photo='ready'};
 hero.onerror=()=>{if(hero.getAttribute('src')===path)gallery.dataset.photo='error'};
 hero.src=path;
}

/* Configuration text & Retina PNG card generator */
function buildShareText(config){
 const {b,s,v,size,total}=config;
 const frame=v.defaults.frameOnly;
 const lines=[
  '【我的梦中情车 · 宇宙E-BIKE】',
  '车型：'+b.name+'（'+b.kicker+'）',
  '涂装：'+s.paint+'（'+paintMeta(b.id,s.paint).tag+'）',
  (frame?'车架组：':'配置：')+displayName(v)+'（'+money(v.price)+'）',
  '规格：'+v.spec,
  '尺码：'+(size?size.label+'（参考身高 '+size.range+'）':'待确认')
 ];
 if(b.supportsExtender&&!frame){
  lines.push('水壶增程电池：'+(s.ext?'已加装（+¥1,999）':'未加装'));
 }
 if(isMaster(v)){
  lines.push('标配碳件：已含碳纤维曲柄＋48T碳面铝齿牙盘');
 }
 lines.push('合计：'+money(total));
 lines.push('请帮我核对这个配置的现货/排产和交期，谢谢！');
 return lines.join('\n');
}

async function copyShareText(config,btn,silent=false){
 const text=buildShareText(config);
 let ok=false;
 try{
  if(navigator.clipboard&&window.isSecureContext){
   await navigator.clipboard.writeText(text);
   ok=true;
  }
 }catch{}
 if(!ok){
  const ta=document.createElement('textarea');
  ta.value=text;
  ta.setAttribute('readonly','');
  ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  try{ok=document.execCommand('copy')}catch{ok=false}
  ta.remove();
 }
 if(btn){
  const prev=btn.dataset.orig||btn.textContent;
  btn.dataset.orig=prev;
  btn.textContent=ok?'✓ 已复制配置':'请手动复制';
  setTimeout(()=>{btn.textContent=prev},2200);
 }
 if(!silent)showToast(ok?'已复制配置，可直接发给淘宝客服或产品经理':'当前环境限制自动复制，可保存配置卡片转发');
 return ok;
}

function loadImg(src){
 return new Promise((resolve)=>{
  const im=new Image();
  im.crossOrigin='anonymous';
  im.onload=()=>resolve(im);
  im.onerror=()=>resolve(null);
  im.src=src;
 });
}
function rrect(ctx,x,y,w,h,r){
 ctx.beginPath();
 ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);
 ctx.closePath();
}
function wrapText(ctx,text,maxW){
 const lines=[];let cur='';
 for(const ch of String(text)){
  if(ctx.measureText(cur+ch).width>maxW&&cur){lines.push(cur);cur=ch}
  else cur+=ch;
 }
 if(cur)lines.push(cur);
 return lines;
}

let lastCardDataUrl='',lastCardFilename='cosmos-ebike-config.png';
let cardRequest=0;
async function openConfigCard(config){
 const request=++cardRequest;
 const {b,v,size,im,total}=config,s={...config.s};
 const trigger=$('[data-card]');
 const frame=v.defaults.frameOnly;
 const meta=paintMeta(b.id,s.paint);
 const bikeSrc='assets/gallery/'+v.id+'-'+im[0]+'-'+Number(s.ext)+'-0.webp';
 const [logoImg,bikeImg,qrImg]=await Promise.all([
  loadImg('/assets/figma/brand-logo.svg'),
  loadImg(bikeSrc+'?v=1231c'),
  loadImg('/assets/customer-support/qr-wechat.svg')
 ]);

 if(request!==cardRequest||!trigger?.isConnected||document.querySelector('dialog[open]'))return;
 if(!bikeImg?.naturalWidth||!qrImg?.naturalWidth){
  showToast('图片加载失败，请重试或复制配置发客服');
  return;
 }
 const W=1080,H=1560;
 const cv=document.createElement('canvas');
 cv.width=W;cv.height=H;
 const ctx=cv.getContext('2d');
 const fontSans='"Helvetica Neue",-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif';

 // Keep a full 8:5 image and a fixed footer across trims.
 const px=84, right=W-px, span=right-px, ink='#111315', muted='#555c64';
 function text(str,x,y,sz,weight=500,color=ink,align='left',limit=span){
  ctx.textAlign=align;
  ctx.fillStyle=color;
  ctx.font=weight+' '+sz+'px '+fontSans;
  ctx.fillText(str,x,y,limit);
 }
 function rule(y){
  ctx.fillStyle='#e0e3e6';
  ctx.fillRect(px,y,span,2);
 }
 ctx.fillStyle='#fff';
 ctx.fillRect(0,0,W,H);
 if(logoImg&&logoImg.naturalWidth){
  const lw=260,lh=Math.round(lw*logoImg.naturalHeight/logoImg.naturalWidth);
  const mark=document.createElement('canvas');
  mark.width=lw*2;mark.height=lh*2;
  const m=mark.getContext('2d');
  m.drawImage(logoImg,0,0,mark.width,mark.height);
  m.globalCompositeOperation='source-in';
  m.fillStyle=ink;m.fillRect(0,0,mark.width,mark.height);
  ctx.drawImage(mark,px,Math.round(79-lh/2),lw,lh);
 }else text('COSMOSWORKS',px,91,32,700);
 text('我的梦中情车 · 宇宙E-BIKE',right,90,32,650,ink,'right');
 ctx.save();
 rrect(ctx,px,139,span,570,22);
 ctx.clip();
 ctx.drawImage(bikeImg,px,139,span,570);
 ctx.restore();

 text(b.name,px,781,53,650,ink,'left',600);
 text(displayName(v),right,779,32,600,ink,'right',300);
 text(b.kicker,px,823,26,400,muted);
 text(frame?'车架组':'整车',right,823,24,500,muted,'right');
 rule(850);
 const field=(x,w,label,value)=>{
  text(label,x,898,24,400,muted);
  text(value,x,940,30,600,ink,'left',w);
 };
 field(px,265,'涂装',s.paint+' · '+meta.tag);
 field(371,302,'车架尺码',size?size.label+' · '+size.range:'尺码待确认');
 if(b.supportsExtender&&!frame){
  field(697,299,'水壶增程电池',s.ext?'已加装（+¥1,999）':'未加装');
 }else field(697,299,'车型特点',frame?'原厂车架组':'纯人力 · 预留加电接口');
 rule(974);
 text('核心配置',px,1021,24,400,muted);
 ctx.font='500 28px '+fontSans;
 const specs=wrapText(ctx,v.spec,span);
 const details=[];
 if(isMaster(v))details.push('已含碳纤维曲柄和48T碳面铝齿牙盘');
 if(b.supportsExtender&&!frame&&v.rangeSingle){
  details.push('参考续航  '+v.rangeSingle+(s.ext?' / '+b.rangeDual:'')+'（65kg专业车手，平坦铺装路面，均速25km/h，1档助力）');
 }
 const rows=specs.length+details.length;
 const gap=Math.min(46,Math.floor(122/rows));
 specs.forEach((line,i)=>text(line,px,1064+i*gap,Math.min(28,gap-2)));
 details.forEach((line,i)=>text(line,px,1064+(specs.length+i)*gap,24,400,muted));

 const priceY=1196;
 rrect(ctx,px,priceY,span,110,18);
 ctx.fillStyle='#151719';ctx.fill();
 text('合计',px+30,priceY+65,26,500,'#fff');
 text(money(total),px+112,priceY+73,50,600,'#fff');
 text('支持官方分期',right-30,priceY+47,25,500,'#fff','right');
 text('以店铺结算页为准',right-30,priceY+81,22,400,'#d6d9dc','right');
 const qrSize=172;
 ctx.drawImage(qrImg,right-qrSize,1342,qrSize,qrSize);
 text('发给客服或扫码加产品经理微信',px,1392,30,600);
 text('核对尺码、现货和交期，咨询个性化搭配',px,1435,25,400,muted);
 text('cosmosebike.com  ·  库存、价格及分期以官方店铺为准',px,1492,22,400,muted,'left',span-qrSize-18);

 lastCardDataUrl=cv.toDataURL('image/png');
 lastCardFilename='我的梦中情车_宇宙E-BIKE_'+b.code+'_'+v.shortCode+'_'+s.paint+(size?'_'+size.key:'')+'.png';
 $('#card-preview').src=lastCardDataUrl;
 $('#card-dialog').showModal();
}

let start;
function turn(delta){
 clearGuide();hideStageHint();
 if(focus){
  const parts=availableParts(get());
  if(!parts.length)return;
  focus=parts[(parts.indexOf(focus)+delta+parts.length)%parts.length];
  return showPhoto();
 }
 angle=(angle+delta+paintViews.length)%paintViews.length;
 showPhoto();
}
const stage=$('#stage');
stage.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
 start={x:e.clientX,y:e.clientY,id:e.pointerId};stage.setPointerCapture(e.pointerId);
};
stage.onpointercancel=()=>start=null;
stage.onpointerup=e=>{
 if(!start||start.id!==e.pointerId)return;
 const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
 if(Math.abs(dx)>Math.max(30,Math.abs(dy)*1.3))turn(dx<0?1:-1);
};
stage.onkeydown=e=>{
 if(e.key==='Escape'&&focus){e.preventDefault();focus=null;return showPhoto()}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&focus&&!$('#wx-dialog').open&&!$('#card-dialog').open){focus=null;showPhoto()}
});

function fitControls(){
 return '<div id="fit"><h2>按身高推荐</h2><label class="measure"><span>身高</span><input type="range" aria-label="身高" id="h" min="140" max="205" value="'+fit.h+'"><output for="h">'+fit.h+'cm</output></label><div id="match" aria-live="polite"></div></div>';
}
function updateFit(){
 const {b,s,v,sizes}=get();
 const matches=sizes.filter(x=>x.min<=fit.h&&x.max>=fit.h);
 const ranked=matches.slice().sort((a,b)=>Math.abs(a.ideal-fit.h)-Math.abs(b.ideal-fit.h));
 const best=ranked[0];
 let line='';
 if(!best)line='身高超出这款车的常规范围，建议先联系产品经理确认适配。';
 else{
  line='<b>'+fit.h+'cm，推荐 '+best.key+' 码</b>';
  if(matches.length===2){
   const [a,c]=matches;
   line+='<p>你在 '+a.key+' 和 '+c.key+' 之间（前伸量差 '+(parseFloat(c.reach)-parseFloat(a.reach))+'mm）：想要更紧凑利落选 '+a.key+'，想要坐姿更舒展选 '+c.key+'。</p>';
  }else if(matches.length>2){
   line+='<p>多个尺码都在范围内：喜欢紧凑利落选 '+matches[0].key+'，喜欢舒展放松选 '+matches.at(-1).key+'。</p>';
  }else{
   const stemTip=best.dropExtended&&fit.h>=188?'（弯把可配合延长把立适配到 190cm）':'';
   line+='<p>'+best.key+' 码适配 '+best.range+'，前伸量 '+best.reach+'。'+stemTip+'</p>';
  }
  line+='<button data-suggest="'+best.key+'" class="use" '+(s.size===best.key?'disabled':'')+'>'+(s.size===best.key?'已选':'选用')+' '+best.key+' 码</button>';
 }
 $('#match').innerHTML=line;
}
document.addEventListener('input',e=>{
 const el=e.target;if(!el.matches('.measure input'))return;
 fit.h=el.valueAsNumber;
 el.nextElementSibling.textContent=el.value+'cm';
 updateFit();
});

function render(reset=true){
 const config=get();
 const {b,s,v,size,total}=config,i=state.step,frame=v.defaults.frameOnly;
 document.body.dataset.step=i;
 const qs=new URLSearchParams({bike:b.id,build:v.id,paint:s.paint,ext:Number(b.supportsExtender&&!frame&&s.ext)});
 if(size)qs.set('size',size.key);
 $('#view').href='/configurator/?'+qs;
 // Restore the chosen build on Back even if the browser discarded this page.
 $('#view').onclick=()=>{
  const back=new URL(location.href);
  back.search=qs.toString();
  back.searchParams.set('step',i);
  history.replaceState(history.state,'',back);
 };
 $('#view').textContent=i===4?'看 3D 实车 ↗':'看 3D ↗';
 if(i!==2){focus=null;clearGuide();hideStageHint()}
 else if(showSpots&&!focus){triggerFirstGuide(config)}
 if(reset&&i!==1&&i!==2)angle=0;
 showPhoto();
 $('nav').innerHTML=titles.map((x,j)=>'<button data-step="'+j+'" aria-current="'+(i===j)+'" '+(j===4&&!size?'disabled':'')+'>'+x+'</button>').join('');
 let html='',next=['选颜色','选配置','选尺码','看清单',isWeChat?'发客服下单':'去淘宝选购'][i];
 if(i===0){
  html='<h1>选择你的宇宙E-BIKE</h1>';
  for(const x of Object.values(bikes)){
   const chosen=x.builds.find(y=>y.id===cache[x.id].build);
   const priceLabel=chosen?.defaults.frameOnly
    ? money(chosen.price)+'<small>'+chosen.shortName+'</small>'
    : money(Math.min(...x.builds.filter(y=>!y.defaults.frameOnly).map(y=>y.price)))+'<small>整车起</small>';
   html+=radio('bike',x.id,x.name,x.kicker,priceLabel,x===b);
  }
 }else if(i===1){
  const curMeta=paintMeta(b.id,s.paint);
  html='<div class="line"><div><small>'+b.name+' · 涂装</small><h1>'+s.paint+'</h1></div><button data-step="0">换车型</button></div><div class="paint-bar"><em class="ptag" data-tone="'+curMeta.tone+'">'+curMeta.tag+'</em><span>'+curMeta.note+'</span></div><div class="palette">'+images[b.id].map(([,name])=>{const m=paintMeta(b.id,name);return '<button class="paint" data-paint="'+name+'" aria-pressed="'+(name===s.paint)+'"><i style="background:'+colors[name]+'"></i><b>'+name+'</b><em class="ptag" data-tone="'+m.tone+'">'+m.tag+'</em></button>'}).join('')+'</div><p class="note">左右滑车图看不同角度，选好颜色下一步看细节配置。</p>';
 }else if(i===2){
  html='<div class="line"><div><small>'+b.name+' · '+s.paint+'</small><h1>选择配置</h1></div><button data-step="1">换颜色</button></div>';
  let parts='';
  for(let x of b.builds){
   const diff=x.price-v.price;
   const item=radio('build',x.id,displayName(x),x.spec,money(x.price)+'<small>'+(x===v?'已选':x.defaults.frameOnly!==frame?'':diff===0?'同价':(diff>0?'+':'−')+money(Math.abs(diff)))+'</small>',x===v);
   if(x.defaults.frameOnly)parts+=item;else html+=item;
  }
  if(parts)html+='<details '+(frame?'open':'')+'><summary>仅购买车架组</summary>'+parts+'</details>';
  if(b.supportsExtender&&!frame)html+='<label><input type="checkbox" id="extra" '+(s.ext?'checked':'')+'>加装水壶增程电池<b>+¥1,999</b></label>';
 }else if(i===3){
  html='<small>'+b.name+' · '+s.paint+' · '+displayName(v)+'</small><h1>选择尺码</h1><div class="sizes">'+config.sizes.map(x=>'<button class="opt" data-size="'+x.key+'" aria-pressed="'+(x===size)+'"><b>'+x.label+'</b><small>'+x.range+'</small></button>').join('')+'</div>'+fitControls()+'<button class="wx" data-contact>微信咨询尺码 ↗</button>';
 }else{
  const edit=(j,name,val)=>'<button class="edit" data-edit="'+j+'"><span>'+name+'</span><b>'+val+'</b> ›</button>';
  const pMeta=paintMeta(b.id,s.paint);
  html='<h1>我的梦中情车</h1>'+edit(0,'车型',b.name)+edit(1,'涂装',s.paint+' · '+pMeta.tag)+edit(2,frame?'车架组':'配置',displayName(v)+'　'+money(v.price))+'<p class="note">'+v.spec+'</p>'+edit(3,'尺码',size.label)+(s.ext?edit(2,'水壶增程电池','+¥1,999'):'')+(isMaster(v)?'<p class="note">已含碳纤维曲柄和48T碳面铝齿牙盘</p>':'')+'<div class="total">合计<b>'+money(total)+'</b></div><div id="share-row"><button type="button" class="action outline" data-card="1">看看我的梦中情车</button><button type="button" class="action outline" data-copy="1">复制配置发客服</button></div><div id="more"><a class="action quiet" href="'+$('#view').getAttribute('href')+'">查看 3D</a><button class="action quiet wx" data-contact>微信咨询</button></div><p class="note">库存、价格与分期以店铺结算页为准，下单前可发卡片或文字给客服核实尺码。</p>';
 }
 const scroll=$('main').scrollTop;
 $('section').innerHTML=html;
 if(i===3)updateFit();
 const cta=i===4?(isWeChat?'<button type="button" class="action orange" data-wx-buy="1">'+next+'</button>':'<a class="action orange" href="'+v.taobaoUrl+'" target="_blank" rel="noopener">'+next+'</a>'):'<button id="next" class="action" '+(i===3&&!size?'disabled':'')+'>'+(editing&&size?'回到清单':next)+'</button>';
 $('footer').innerHTML='<div aria-live="polite"><small>'+(i===0?(s.ext?'含水壶增程电池':v.shortName):frame?'车架组合计':'合计')+'</small><b>'+money(total)+'</b></div>'+(i?'<button id="back">上一步</button>':'')+cta;
 $('main').scrollTop=reset?0:scroll;
 rememberChoices();
}

function contact(mode){
 const config=get(),{b,v,s,size,total}=config;
 if(mode==='custom'){
  $('#wx-dialog h2').textContent='定制服务';
  $('#wx-dialog p').textContent='定制涂装和零件搭配需单独确认方案与周期，长按下方二维码联系产品经理。';
 }else if(mode==='wx-buy'){
  copyShareText(config,null,true);
  $('#wx-dialog h2').textContent='已复制配置';
  $('#wx-dialog p').textContent='微信内暂不支持直接跳转淘宝。请打开淘宝搜索「宇宙E-BIKE官方店」粘贴发给客服，或长按下方二维码加产品经理微信核对现货。';
 }else{
  $('#wx-dialog h2').textContent='微信咨询产品经理';
  $('#wx-dialog p').textContent=b.name+' · '+s.paint+' · '+displayName(v)+' · '+(size?size.label:'尺码待定')+' · '+money(total);
 }
 $('#wx-dialog img').src='/assets/customer-support/qr-wechat.svg';
 $('#wx-dialog').showModal();
}
$('#wx-dialog button').onclick=()=>$('#wx-dialog').close();
$('#card-close').onclick=()=>$('#card-dialog').close();
$('#card-copy').onclick=()=>copyShareText(get(),$('#card-copy'));
$('#card-save').onclick=()=>{
 if(!lastCardDataUrl)return;
 const a=document.createElement('a');
 a.href=lastCardDataUrl;
 a.download=lastCardFilename;
 document.body.appendChild(a);
 a.click();
 a.remove();
 showToast('已请求保存，微信里也可长按图片保存。');
};

document.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el||el.disabled)return;
 const d=el.dataset,config=get(),{s,b}=config;
 if('toggleSpots'in d){
  showSpots=!showSpots;
  if(!showSpots){pulseHint(null);clearGuide();hideStageHint()}
  else{showStageHint();triggerFirstGuide(config)}
  return showPhoto();
 }
 if('spot'in d){focus=d.spot;pulseHint(null);clearGuide();hideStageHint();return showPhoto()}
 if('closeFocus'in d){focus=null;return showPhoto()}
 if('angle'in d){focus=null;clearGuide();hideStageHint();angle=+d.angle;return showPhoto()}
 if('copy'in d)return copyShareText(config,el);
 if('card'in d)return openConfigCard(config);
 if('wxBuy'in d)return contact('wx-buy');
 if(el.id==='retry'){hero.removeAttribute('src');return showPhoto()}
 if(el.id==='custom'||'contact'in d)return contact(el.id==='custom'?'custom':'consult');
 if('edit'in d){editing=true;state.step=+d.edit}
 else if('step'in d){state.step=+d.step;editing=false}
 else if(el.id==='back'){state.step--;editing=false}
 else if(el.id==='next'){state.step=editing&&s.size?4:state.step+1;editing=false}
 else if(d.bike){angle=0;focus=null;pulseHint(null);clearGuide();hideStageHint();if(state.bike!==d.bike)editing=false;state.bike=d.bike;return render(false)}
 else if(d.build){
  const prev=get().v;
  s.build=d.build;
  const nextCfg=get(),v=nextCfg.v,parts=availableParts(nextCfg);
  if(v.defaults.frameOnly){s.ext=false;focus=null}
  if(focus&&!parts.includes(focus))focus=null;
  clearGuide();
  if(!focus&&parts.length&&prev!==v){
   if(isSusp(v)||isSusp(prev))pulseHint('fork');
   else if(isPro(v)!==isPro(prev))pulseHint('seat');
   else if(prev.barType!==v.barType&&parts.includes('meter'))pulseHint('meter');
   else if(prev.kit!==v.kit)pulseHint('kit');
   else if(prev.defaults.wheelId!==v.defaults.wheelId)pulseHint('wheel');
  }
  return render(false);
 }
 else if(d.paint){s.paint=d.paint;return render(false)}
 else if(d.size||d.suggest){s.size=d.size||d.suggest;return render(false)}
 else return;
 render();
});

document.addEventListener('change',e=>{
 const el=e.target,{s}=get();
 if(el.id==='extra'){s.ext=el.checked;focus='battery';pulseHint(null);clearGuide();hideStageHint();render(false)}
});

window.COSMOS_STEPS={
 setPaintStock(map){
  if(map&&typeof map==='object')livePaintStock=Object.assign({},livePaintStock,map);
  render(false);
 },
 getSelection:()=>get(),
 buildCopyText:()=>buildShareText(get())
};
render();
