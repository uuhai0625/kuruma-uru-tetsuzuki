(function(){
'use strict';
var K=window.KURUMA,form=document.getElementById('f'),out=document.getElementById('out'),a={},started=false,stale=document.getElementById('stale');
if(!K||!form)return;
var ev=function(n,p){if(window.gtag)window.gtag('event',n,p||{})};
var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function src(k){var s=K.SRC[k],l=el('a','',s[0]+'「'+s[1].replace(/&amp;/g,'&')+'」');l.href=s[2];l.target='_blank';l.rel='noopener';l.appendChild(el('span','vh','（新しいウィンドウ）'));return l}
function box(q,i){
  var fs=el('fieldset','q');fs.dataset.k=q.k;
  var lg=el('legend');lg.appendChild(el('span','no',''));lg.appendChild(document.createTextNode(q.t));fs.appendChild(lg);
  if(q.h){var h=el('p','hint',q.h);h.id='h-'+q.k;fs.appendChild(h);fs.setAttribute('aria-describedby',h.id)}
  var g=el('div','opts');
  q.o.forEach(function(o){var l=el('label','opt'),n=el('input');n.type='radio';n.name=q.k;n.value=o[0];l.appendChild(n);l.appendChild(el('span','',o[1]));g.appendChild(l)});
  fs.appendChild(g);var er=el('p','err','この質問に答えてください。');er.hidden=true;er.id='e-'+q.k;fs.appendChild(er);return fs}
K.Q.forEach(function(q){document.getElementById('qs').appendChild(box(q))});
function sync(){
  var v=K.visible(a).map(function(q){return q.k}),n=0;
  form.querySelectorAll('.q').forEach(function(fs){var on=v.indexOf(fs.dataset.k)>=0;fs.hidden=!on;fs.disabled=!on;if(on)fs.querySelector('.no').textContent=(++n)+'. '});
}
form.addEventListener('change',function(e){
  if(!started){started=true;ev('tool_start')}
  a[e.target.name]=e.target.value;var fs=e.target.closest('.q');fs.querySelector('.err').hidden=true;fs.classList.remove('bad');sync();
  /* 古い結果を読んだり印刷したりしないように、選び直したら結果を隠す */
  if(!out.hidden){out.hidden=true;document.body.classList.remove('has');stale.hidden=false}
});
function list(t,items,cls){var o=el(t,cls);items.forEach(function(x){o.appendChild(el('li','',x))});return o}
function sec(h,node,id){var s=el('section','rs'),t=el('h3','',h);if(id)t.id=id;s.appendChild(t);if(node)s.appendChild(node);return s}
function docs(r){
  var w=el('div');
  ['A','X','B','C'].forEach(function(g){
    var d=r.docs.filter(function(k){return K.DOC[k].g===g});if(!d.length)return;
    w.appendChild(el('h4','',g==='A'&&r.a.car==='kei'&&r.a.owner!=='dead'?'店に「要る」と言われたら、取りに行く物':K.G[g]));var ul=el('ul','docs');
    d.forEach(function(k){var D=K.DOC[k],li=el('li'),p=el('p','dn');p.appendChild(el('span','ck','')).setAttribute('aria-hidden','true');p.appendChild(el('strong','',D.n));p.appendChild(el('span','mk m-'+D.m,K.M[D.m]));li.appendChild(p);
      li.appendChild(el('p','dw','どこで: '+D.w));li.appendChild(el('p','dt',D.t));
      var s=D.s||[];if(s.every(function(x){return r.more.indexOf(x)>=0}))s=[];var c=el('p','src','出典: ');if(s.length)s.forEach(function(x,i){if(i)c.appendChild(document.createTextNode('、'));c.appendChild(src(x))}),li.appendChild(c);ul.appendChild(li)});
    w.appendChild(ul)});
  w.appendChild(el('p','note','「公式の一覧」は国土交通省・軽自動車検査協会の案内にある物、「店が求める例」は買取店の案内にある物、「場合による」は当てはまる時だけの物です。車庫証明、名義変更の申請書、手数料は、ふつう買う側が用意します。'));
  return w}
function render(r){
  out.textContent='';
  var h=el('h2','','選んだ条件に当てはまる、書類と順番');h.id='rh';h.tabIndex=-1;out.appendChild(h);
  out.appendChild(el('p','head',r.head));
  var dl=el('ul','cond'),pre={owner:'所有者: ',will:'本人の判断: ',pay:'支払い: ',addr:'住所: ',name:'名前: ',shaken:'車検: ',buyer:'売る店: '};
  K.visible(r.a).forEach(function(q){dl.appendChild(el('li','',(pre[q.k]||'')+K.label(q.k,r.a[q.k])))});
  out.appendChild(dl);
  out.appendChild(sec('今日やる事',list('ol',r.today,'steps now')));
  var st=list('ol',r.steps,'steps');st.start=r.today.length+1;st.style.counterReset='s '+r.today.length;
  out.appendChild(sec('そのあとの順番',st));
  out.appendChild(el('p','note','国土交通省と軽自動車検査協会の案内を、選んだ条件で絞って並べています。個別の事情の判断や、書類の作成・提出の代行はしていません。買取店や窓口で、ほかの書類を求められることがあります。'));
  if(!r.stop){
    out.appendChild(sec(r.a.owner==='unknown'?'先に探しておく物':'書類の一覧',docs(r)));
    var c=el('div'),pre=el('pre','ask',r.ask),b=el('button','b','この文をコピー'),m=el('p','msg');b.type='button';m.setAttribute('role','status');
    b.onclick=function(){ev('copy');var ng=function(){var s=getSelection(),g=document.createRange();g.selectNodeContents(pre);s.removeAllRanges();s.addRange(g);m.textContent='コピーできませんでした。文を選んだので、そのままコピーしてください。'};if(!navigator.clipboard)return ng();navigator.clipboard.writeText(r.ask).then(function(){m.textContent='コピーしました。'},ng)};
    c.appendChild(pre);c.appendChild(b);c.appendChild(m);out.appendChild(sec('店に聞く文',c));
  }
  if(r.open.length)out.appendChild(sec('まだ決められない事',list('ul',r.open,'plain')));
  var ul=el('ul','plain');r.more.forEach(function(k){var li=el('li');li.appendChild(src(k));ul.appendChild(li)});
  var d=el('div');d.appendChild(ul);var p=el('p');p.appendChild(document.createTextNode('くわしい説明: '));r.link.forEach(function(x,i){if(i)p.appendChild(document.createTextNode('、'));var l=el('a','',x[1]);l.href=x[0]+'.html';p.appendChild(l)});d.appendChild(p);out.appendChild(sec('元になった案内と、くわしい説明',d));
  var row=el('div','row np'),pb=el('button','b','印刷する'),rb=el('button','b','最初からやり直す');pb.type=rb.type='button';
  pb.onclick=function(){ev('print_click');window.print()};
  rb.onclick=function(){a={};form.reset();sync();form.querySelectorAll('.err').forEach(function(x){x.hidden=true});form.querySelectorAll('.bad').forEach(function(x){x.classList.remove('bad')});out.hidden=true;stale.hidden=true;document.body.classList.remove('has');form.scrollIntoView();form.querySelector('input').focus()};
  row.appendChild(pb);row.appendChild(rb);out.appendChild(row);
  out.hidden=false;stale.hidden=true;document.body.classList.add('has');h.focus({preventScroll:true});out.scrollIntoView();
}
form.addEventListener('submit',function(e){
  e.preventDefault();var m=K.missing(a);
  form.querySelectorAll('.q').forEach(function(fs){var b=m.indexOf(fs.dataset.k)>=0;fs.classList.toggle('bad',b);fs.querySelector('.err').hidden=!b;
    var d=[fs.querySelector('.hint')?'h-'+fs.dataset.k:'',b?'e-'+fs.dataset.k:''].filter(Boolean).join(' ');d?fs.setAttribute('aria-describedby',d):fs.removeAttribute('aria-describedby')});
  if(m.length){var x=form.querySelector('.q[data-k="'+m[0]+'"]');x.scrollIntoView();x.querySelector('input').focus({preventScroll:true});return}
  var r=K.plan(a);render(r);ev('list_view',{car:r.a.car,buyer:r.a.buyer});
});
/* 戻るで復元された選択を捨てて、画面と中身をそろえる */
form.reset();sync();form.hidden=false;
})();
