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
const ordered=list([2,1,7,4,15,3,5,6,8,9,10,11,12,13,14,16]);
const groups=[['表征与架构',[1,2,3]],['训练与推理',[4,5,6]],['训练量与采样',[7,8,9,10,11]],['损失函数与梯度',[12,13]],['结构评估与选样',[14,15,16]]];
let marks=new Set(),timer;
try {marks=new Set(JSON.parse(localStorage.getItem('research.saved')||'[]'))}catch{}
const $s=$('search'),main=$('main');
const mark=n=>'<button data-mark="'+n.id+'" class="bookmark" title="'+(marks.has(n.id)?'取消收藏':'收藏笔记')+'" aria-pressed="'+marks.has(n.id)+'" aria-label="'+(marks.has(n.id)?'取消收藏':'收藏')+esc(n.title)+'">'+icon('mark')+'</button>';
const entry=n=>'<div class="entry"><a href="#'+n.id+'"><div class="meta"><span class="topic c'+n.t+'">'+cats[n.t]+'</span><em>·</em>'+n.kind+'</div><h3>'+n.title+'</h3><p>'+n.summary+'</p></a>'+mark(n)+'</div>';
const mainNav=key=>document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
const norm=v=>v.toLowerCase().replace(/[\s\-–_]/g,'').replaceAll('alphafold3','af3');
let state={topic:-1,kind:0,query:''};
function index(){
 const {topic:t,kind:k,query:q}=state;
 const words=q.trim().split(/\s+/).map(norm).filter(Boolean);
 const found=ordered.filter(n=>(t<0||t===n.t)&&(!k||kinds[k]===n.kind)&&words.every(w=>norm([n.title,n.words,n.summary,n.search,n.kind,cats[n.t]].join(' ')).includes(w)));
 const side=['全部笔记',...cats].map((label,i)=>'<button data-cat="'+(i-1)+'" aria-pressed="'+(t===i-1)+'">'+icon(i?icons[i-1]:'home')+label+'<span>'+(i?notes.filter(n=>n.t===i-1).length:notes.length)+'</span></button>').join('');
 const filters=kinds.map((v,i)=>'<button data-kind="'+i+'" aria-pressed="'+(k===i)+'">'+v+'</button>').join('');
 main.innerHTML='<div class="columns"><aside class="topics"><h2>主题分类</h2><div class="topiclist">'+side+'</div><div class="sidefoot"><a href="#reading">'+icon('book')+'OpenDDE 专题</a><a href="'+library.url+'" target="_blank" rel="noopener">'+icon('doc')+'阅读完整文档</a></div></aside><section class="results"><div class="heading"><h2>'+(q?'搜索结果':t<0?'笔记索引':cats[t])+'<small aria-live="polite">'+found.length+' 篇</small></h2><div class="kinds">'+filters+'</div></div>'+(found.map(entry).join('')||'<div class="empty">没有符合条件的笔记。<button data-reset>清除筛选</button></div>')+'</section></div>';
}
function collection(){
 return '<div class="page"><div class="en">READING GUIDE</div><h1>OpenDDE 与相关工具</h1><p class="lead">从模型输入和输出开始，逐步理解训练规模、损失函数与候选筛选。</p><div class="jump"><a href="#guide">'+icon('layers')+'工具速查</a><a href="'+library.url+'" target="_blank" rel="noopener">'+icon('doc')+'阅读完整文档</a></div>'+groups.map(([name,ids])=>'<section class="readgroup"><h2>'+name+'</h2>'+list(ids).map(n=>'<a href="#'+n.id+'">'+n.title+'</a>').join('')+'</section>').join('')+'</div>';
}
function reader(n){
 let related=notes.filter(o=>o.t===n.t&&o.id!==n.id);
 if(!related.length)related=list([2,3,4]);
 return '<div class="page"><div class="trail"><a href="#home">首页</a> / <a href="#t'+n.t+'">'+cats[n.t]+'</a> / '+n.kind+mark(n)+'</div><article><h1>'+n.title+'</h1>'+n.body+'</article><section class="readgroup"><h2>相关阅读</h2>'+related.map(o=>'<a href="#'+o.id+'">'+o.title+'</a>').join('')+'</section><a class="back" href="#reading">OpenDDE 专题目录</a></div>';
}
function render(){
 const id=location.hash.slice(1),n=notes.find(n=>n.id===id);
 const selected=['reading','guide','saved'].includes(id)?id:'home';
 const home=!n&&selected==='home';
 document.title=(n?n.title:({reading:'OpenDDE 专题',guide:'工具速查',saved:'我的收藏'})[id]||'蛋白质与 AI 知识库')+' · 研记';
 $('hero').hidden=!home;mainNav(selected);$('repos').open=false;
 if(n)main.innerHTML=reader(n);
 else if(id==='reading')main.innerHTML=collection();
 else if(id==='guide')main.innerHTML='<div class="page widepage"><div class="en">MODEL DIRECTORY</div><h1>工具速查</h1><p class="lead">按输入、输出和任务比较常用模型。点击工具名可查阅论文或代码。</p><article>'+library.tools+'</article><a class="back" href="#reading">OpenDDE 专题目录</a></div>';
 else if(id==='saved')main.innerHTML='<div class="page"><div class="en">BOOKMARKS</div><h1>我的收藏</h1><p class="lead">收藏仅保存在当前浏览器。</p>'+(notes.filter(n=>marks.has(n.id)).map(entry).join('')||'<div class="empty">还没有收藏。点击笔记右侧的书签图标即可保存。<a href="#home">浏览笔记</a></div>')+'</div>';
 else{
  state={topic:-1,kind:0,query:'',...history.state?.index};
  if(/^t[0-3]$/.test(id)&&!history.state?.index)state.topic=Number(id[1]);
  $s.value=state.query; index();
 }
 window.scrollTo(0,history.state?.y||0);
}
function update(change){
 state={...state,...change};$s.value=state.query;
 history.replaceState({index:state,y:scrollY},'', '#home');
 index();
}
document.addEventListener('click',e=>{
 let a=e.target.closest('a'),b=e.target.closest('button');
 if(!e.target.closest('details')||a)$('repos').open=false;
 if(a&&a.hash&&a.origin===location.origin&&a.pathname===location.pathname&&!e.ctrlKey&&!e.metaKey){
   e.preventDefault();
   history.replaceState({...history.state,y:scrollY},'');
   history.pushState(null,'',a.hash);render();return;
 }
 if(!b)return;
 if(b.hasAttribute('data-cat'))update({topic:Number(b.dataset.cat)});
 else if(b.hasAttribute('data-kind'))update({kind:Number(b.dataset.kind)});
 else if(b.hasAttribute('data-reset'))update({topic:-1,kind:0,query:''});
 else if(b.closest('.popular'))update({topic:-1,kind:0,query:b.textContent});
 else if(b.dataset.mark){
   const id=b.dataset.mark;
   marks.has(id)?marks.delete(id):marks.add(id);
   let message=marks.has(id)?'已加入收藏':'已取消收藏';
   try{localStorage.setItem('research.saved',JSON.stringify([...marks]))}catch{message='浏览器不允许存储，收藏仅本次有效'}
   if(location.hash==='#saved'){const y=scrollY;render();scrollTo(0,y)}
   else b.outerHTML=mark(notes.find(n=>n.id===id));
   $('toast').textContent=message;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',1700);
 }
});
$s.oninput=()=>update({query:$s.value});
$s.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){$s.blur();main.scrollIntoView({block:'start'})}};
document.onkeydown=e=>{
 if(e.key==='Escape')$('repos').open=false;
 if(e.key==='/'&&e.target!==$s&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
  e.preventDefault();if($('hero').hidden){history.pushState(null,'','#home');render()}$s.focus();$s.select();
 }
};
history.scrollRestoration='manual';
window.addEventListener('popstate',render);
render();
