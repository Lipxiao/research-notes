'use strict';
const $=x=>document.getElementById(x);
const paths={
 home:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 doc:'<path d="M6 2.5h8l5 5V20a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5ZM14 3v5h5M8 12h7M8 16h5"/>',
 book:'<path d="M12 6Q8 2 2 4v15q6-2 10 1 4-3 10-1V4q-6-2-10 2v14"/>',
 mark:'<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5L5 21Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',moon:'<path d="M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>',
 upload:'<path d="M12 15V3L7 8m5-5 5 5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 4v3"/>',
 dna:'<path d="M3 20c1-13 16-3 17-17M4 4c13 1 3 16 17 17M7 5l7 1M5 17l2 2M8 14l2 2M15 8l2 2M14 18l4-4" transform="rotate(-3 12 12)"/>',
 helix:'<path d="M4 3c0 8 16 9 16 18M20 3c0 8-16 9-16 18M5 5h14M8 9h8M8 15h8M5 19h14" transform="rotate(40 12 12)"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Z M3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 train:'<rect x="5" y="5" width="14" height="14" rx="3"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
 antibody:'<path d="M6 2l6 7 6-7M3 5l7 8v8m11-16-7 8v8m-5-5h6M3 4l-1 1m19-1 1 1"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'
};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+paths[n]+'</svg>';
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const types=['基础知识','方法原理','实践应用'],cats=library.topics,icons=['helix','cube','train','antibody'];
const repos = {
  OpenDDE:'aurekaresearch/OpenDDE','AlphaFold 3':'google-deepmind/alphafold3',
  'ESM2':'facebookresearch/esm',ProteinMPNN:'dauparas/ProteinMPNN',
  BoltzGen:'HannesStark/boltzgen',Boltz:'jwohlwend/boltz',
  Protenix:'bytedance/Protenix','Chai-1':'chaidiscovery/chai-lab',RFdiffusion:'RosettaCommons/RFdiffusion'
};
$('projects').innerHTML='<small>工具源码</small>'+Object.entries(repos).map(([name,url])=>'<a href="https://github.com/'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>').join('');
const summaries=[
'对比三个模型的训练信号，区分从序列中学到的结构信息与显式结构输入。',
'从 Pairformer、扩散模块和训练目标入手，比较两种共折叠模型。',
'用一条 500 个残基的序列，计算成对表征的张量大小。',
'按训练输入、监督信号、推理条件和预测结果逐项对照。',
'从加噪和去噪的过程理解扩散模型怎样生成三维坐标。',
'区分表位、坐标、骨架和序列四种不同的设计条件。',
'拆解 OpenDDE 论文中的训练量估算，核对图注与训练配置的差异。',
'理解裁剪长度的上限，以及短链和长链在同一批次中的区别。',
'区分每张卡的样本数、数据并行副本数和一次更新用到的样本数。',
'用具体数字计算一次参数更新对应的全局批大小。',
'比较按轮遍历和有放回采样，理解训练步数与数据覆盖率的关系。',
'观察残差跨过阈值时梯度如何变化，理解异常值对回归的影响。',
'用两个样本的梯度解释平方损失与 Huber 损失为何会产生不同的更新方向。',
'区分界面结构预测基准和真实的结合实验，理解 DockQ 与置信度分数。',
'梳理从多指标排序到贪心选样的过程，理解质量与多样性如何权衡。',
'比较全长序列与可变位点的差异，判断候选是否覆盖了不同方案。'
];
const notes=library.notes, kinds=['全部',...types], list=order=>order.map(i=>notes[i-1]);
notes.forEach((n,i)=>n.summary=summaries[i]);
const groups=[['表征与架构',[1,2,3]],['训练与推理',[4,5,6]],['训练量与采样',[7,8,9,10,11]],['损失函数与梯度',[12,13]],['结构评估与选样',[14,15,16]]];
let marks=new Set(),timer;
try {marks=new Set(JSON.parse(localStorage.getItem('research.saved')||'[]'))}catch{}
const $s=$('search'),main=$('main');
const mark=n=>'<button data-mark="'+n.id+'" class="bookmark" title="'+(marks.has(n.id)?'取消收藏':'收藏笔记')+'" aria-pressed="'+marks.has(n.id)+'" aria-label="'+(marks.has(n.id)?'取消收藏':'收藏')+esc(n.title)+'">'+icon('mark')+'</button>';
const mainNav=key=>document.querySelectorAll('#nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
const norm=v=>v.toLowerCase().replace(/[\s\-–_]/g,'').replaceAll('alphafold3','af3');
const shortNames=[
 'ESMC、ESM2 与 ESM3','OpenDDE 和 AF3 的区别','Pair 表征与训练量',
 '训练与推理的输入输出','加噪与坐标恢复','表位、骨架与序列设计',
 'Figure 4 · Scaling Law','Crop Size 与 token 数','全局 Batch Size','梯度累积','Epoch 与数据覆盖率',
 'Huber Loss 的应用','损失函数与梯度方向',
 '结构预测与实验命中率','BoltzGen 多样性选择','CDR 突变的多样性'
];
notes.forEach((n,i)=>{n.short=shortNames[i];n.num=String(i+1).padStart(2,'0')});
const defaults={topic:-1,kind:0,query:''};
const mobile=matchMedia('(max-width:559px)');
let state={...defaults},mode='home',targets=[],active='',pending=false;
const sectionRows=rows=>groups.map(([name,ids])=>[name,list(ids).filter(n=>rows.includes(n))]).filter(([,items])=>items.length);
function matching(){
 if(mode==='saved')return notes.filter(n=>marks.has(n.id));
 if(mode!=='home')return notes;
 const words=state.query.trim().split(/\s+/).map(norm).filter(Boolean);
 return notes.filter(n=>(state.topic<0||state.topic===n.t)&&(!state.kind||kinds[state.kind]===n.kind)
   &&words.every(w=>norm([n.title,n.words,n.summary,n.short,n.search,n.kind,cats[n.t]].join(' ')).includes(w)));
}
function outline(sections){
 const links=sections.map(([name,items])=>'<div class="chapter">'+name+'</div>'+items.map(n=>
   '<a data-jump="'+n.id+'" href="#'+n.id+'" aria-label="'+n.num+' '+esc(n.short)+'" title="'+esc(n.title)+'"><span>'+n.num+'</span><span class="label">'+n.short+'</span></a>').join('')).join('');
 return '<aside id="outline" aria-label="阅读大纲"><div class="otitle">'+icon('book')+'阅读大纲</div>'+
  '<button id="browse" title="展开或收起大纲" aria-label="展开或收起阅读大纲" aria-controls="chapters" aria-expanded="false">'+icon('menu')+'<span>阅读大纲</span></button>'+
  '<div id="chapters">'+links+'<button data-top>返回顶部</button></div></aside>';
}
function answer(n){
 return '<article class="answer" id="'+n.id+'" aria-labelledby="title-'+n.id+'">'+
  '<div class="question"><h3 id="title-'+n.id+'" tabindex="-1"><a data-jump="'+n.id+'" href="#'+n.id+'" aria-label="定位到问题 '+n.num+'">Q'+n.num+'</a>'+n.title+'</h3>'+mark(n)+'</div>'+n.body+'</article>';
}
function filters(){
 const select='<label class="select"><select id="cat" aria-label="主题分类">'+['全部主题',...cats].map((v,i)=>
  '<option value="'+(i-1)+'" '+(state.topic===i-1?'selected':'')+'>'+v+' · '+(i?notes.filter(n=>n.t===i-1).length:notes.length)+'</option>').join('')+'</select></label>';
 return '<div class="controls">'+select+'<div class="kinds">'+kinds.map((v,i)=>'<button data-kind="'+i+'" aria-pressed="'+(state.kind===i)+'">'+v+'</button>').join('')+'</div></div>';
}
function guide(){
 return '<div class="page widepage"><div class="en">MODEL DIRECTORY</div><h1>工具速查</h1><div class="jump"><a href="#reading">'+icon('book')+'OpenDDE 专题全文</a><a href="'+library.url+'">'+icon('doc')+'完整文档</a></div><article>'+library.tools+'</article><a class="back" href="#reading">阅读全部问题</a></div>';
}
function draw(){
 targets=[];active='';
 document.body.classList.toggle('with-outline',mode!=='guide'&&matching().length>0);
 if(mode==='guide'){main.innerHTML=guide();return}
 const rows=matching(), sections=sectionRows(rows);
 const filtered=mode==='home'&&(state.query||state.kind||state.topic!==-1);
 const heading=mode==='saved'?'我的收藏':filtered?(state.query?'搜索结果':cats[state.topic]||kinds[state.kind]):'OpenDDE 与相关工具';
 const level=mode==='home'?'h2':'h1';
 const title='<div class="readtitle"><'+level+'>'+heading+'</'+level+'><span aria-live="polite">'+rows.length+' 个问题</span>'+
  (filtered?'<button data-reset>清除筛选</button>':mode==='saved'?'':'<a class="printview" href="'+library.url+'" target="_blank" rel="noopener">'+icon('doc')+'完整文档</a>')+'</div>';
 const tools=mode==='home'?filters():mode==='saved'?'<p class="savedhint">收藏保存在当前浏览器中。</p>':'';
 const content=sections.map(([name,items])=>'<section class="part"><h2>'+name+'</h2>'+items.map(answer).join('')+'</section>').join('');
 const empty=mode==='saved'?'还没有收藏。点击问题右侧的书签即可保存。<a href="#home">浏览笔记</a>':'没有符合条件的笔记。<button data-reset>清除筛选</button>';
 main.innerHTML='<div class="reader">'+outline(sections)+'<div class="textcol">'+title+tools+
  (rows.length?content+'<div class="endlinks"><a href="#guide">工具速查</a><button data-top>返回顶部</button></div>':'<div class="empty">'+empty+'</div>')+'</div></div>';
 targets=rows.map(n=>({n,el:$(n.id),link:main.querySelector('[data-jump="'+n.id+'"]')}));
 $('outline').hidden=!rows.length;
 if(!rows.length)main.querySelector('.textcol').style.gridColumn='1/-1';
}
function follow(force=false){
 if(!targets.length)return;
 const line=document.querySelector('header').getBoundingClientRect().bottom+76;
 let chosen=targets[0];
 for(const item of targets){
   if(item.el.getBoundingClientRect().top>line)break;
   chosen=item;
 }
 if(scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-3)chosen=targets.at(-1);
 if(!force&&active===chosen.n.id)return;
 active=chosen.n.id;
 const box=$('chapters');
 box.querySelector('[aria-current]')?.removeAttribute('aria-current');
 chosen.link.setAttribute('aria-current','location');

 const r=chosen.link.getBoundingClientRect(),b=box.getBoundingClientRect();
 if(r.top<b.top+8||r.bottom>b.bottom-8)box.scrollTop+=r.top-b.top-b.height*.38;
}
function scrollUpdate(){
 if(pending)return;
 pending=true;
 requestAnimationFrame(()=>{pending=false;follow()});
}
function menu(show){
 if(!$('outline')||$('outline').classList.contains('opened')===show)return;
 if(show&&!mobile.matches)return;
 $('outline').classList.toggle('opened',show);
 $('browse').setAttribute('aria-expanded',String(show));
 follow(true);
}
function goTo(id,focus=false){
 menu(false);
 const el=$(id);
 if(!el)return;
 if(focus)$('title-'+id)?.focus({preventScroll:true});
 el.scrollIntoView({block:'start'});follow(true);
}
function render(){
 const id=location.hash.slice(1);
 const isQuestion=notes.some(n=>n.id===id);
 mode=isQuestion?(history.state?.scope||'reading'):['reading','saved','guide'].includes(id)?id:'home';
 state={...defaults,...history.state?.index};
 if(/^t[0-3]$/.test(id))state.topic=Number(id[1]);
 if(isQuestion&&!matching().some(n=>n.id===id)){mode='reading';state={...defaults}}
 document.title=({reading:'OpenDDE 与相关工具',guide:'工具速查',saved:'我的收藏',home:'蛋白质与 AI 知识库'})[mode]+' · 研记';
 $('hero').hidden=mode!=='home';mainNav(mode);$('repos').open=false;$s.value=state.query;
 draw();
 if(isQuestion&&history.state?.y==null)goTo(id);
 else{scrollTo(0,history.state?.y||0);follow(true)}
}
function update(change){
 state={...state,...change};$s.value=state.query;
 history.replaceState({index:state},'','#home');draw();follow(true);
}
function remember(){history.replaceState({...history.state,y:scrollY},'')}
function jump(id){
 const target=targets.find(i=>i.n.id===id);
 if(!target)return false;
 if(location.hash!=='#'+id){remember();history.pushState({scope:mode,index:state},'','#'+id)}
 goTo(id,true);return true;
}
function toggleMark(b){
 const id=b.dataset.mark;
 marks.has(id)?marks.delete(id):marks.add(id);
 let message=marks.has(id)?'已加入收藏':'已取消收藏';
 try{localStorage.setItem('research.saved',JSON.stringify([...marks]))}catch{message='浏览器不允许存储，收藏仅本次有效'}
 if(mode==='saved'){const y=scrollY;history.replaceState(null,'','#saved');draw();scrollTo(0,y);follow(true)}
 else b.outerHTML=mark(notes.find(n=>n.id===id));
 $('toast').textContent=message;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',1600);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),b=e.target.closest('button');
 if(!e.target.closest('details')||a)$('repos').open=false;
 if(!e.target.closest('#outline'))menu(false);
 if(a&&a.hash&&a.origin===location.origin&&a.pathname===location.pathname&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault();
  if(a.dataset.jump&&jump(a.dataset.jump))return;
  remember();history.pushState(null,'',a.hash);render();return;
 }
 if(!b)return;
 if(b.id==='browse')menu(b.getAttribute('aria-expanded')!=='true');
 else if(b.hasAttribute('data-top')){
   menu(false);history.replaceState({index:state},'','#'+mode);scrollTo(0,0);follow(true);
 }
 else if(b.hasAttribute('data-kind'))update({kind:Number(b.dataset.kind)});
 else if(b.hasAttribute('data-reset'))update(defaults);
 else if(b.closest('.popular'))update({...defaults,query:b.textContent});
 else if(b.dataset.mark)toggleMark(b);
});
main.onchange=e=>{if(e.target.id==='cat')update({topic:Number(e.target.value)})};
$s.oninput=()=>update({query:$s.value});
$s.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){$s.blur();main.scrollIntoView({block:'start'})}};
document.onkeydown=e=>{
 if(e.key==='Escape'){$('repos').open=false;menu(false)}
 if(e.key==='/'&&e.target!==$s&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
   e.preventDefault();menu(false);
   if(mode!=='home'){remember();history.pushState(null,'','#home');render()}
   $s.focus();$s.select();
 }
};
history.scrollRestoration='manual';
window.addEventListener('popstate',render);
window.addEventListener('scroll',scrollUpdate,{passive:true});
window.addEventListener('resize',()=>{menu(false);follow(true)});
window.addEventListener('load',()=>{if(!history.state?.y&&targets.some(t=>'#'+t.n.id===location.hash))goTo(location.hash.slice(1));else follow(true)});
render();
