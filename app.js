(function(){
'use strict';
var K=window.KURUMA,tick={},at=0,form=document.getElementById('f'),out=document.getElementById('out'),a={},started=false;
if(!K||!form)return;
var ev=function(n,p){if(window.gtag)window.gtag('event',n,p||{})};
var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function src(k){var s=K.SRC[k],l=el('a','',s[0]+'「'+s[1].replace(/&amp;/g,'&')+'」');l.href=s[2];l.target='_blank';l.rel='noopener';l.appendChild(el('span','vh','（新しいウィンドウ）'));return l}
/* 1問ずつ出す。答えた質問は、今の質問の下に並べる(上に置くと今の質問が見つけにくい) */
var tool=form.closest('.tool'),SH={car:'車',owner:'所有者',will:'本人の判断',pay:'支払い',addr:'住所',name:'名前',shaken:'車検',buyer:'売る店'};
function answers(skip){
  var ul=el('ul','ans');
  K.visible(a).forEach(function(q){if(!a[q.k]||q.k===skip)return;
    var li=el('li'),b=el('button','lnk np','変える');li.appendChild(el('span','',SH[q.k]+': '+K.label(q.k,a[q.k])));b.type='button';b.setAttribute('aria-label',SH[q.k]+'の答えを変える');b.onclick=function(){go(q.k)};li.appendChild(b);ul.appendChild(li)});
  return ul.children.length?ul:null}
/* 車検証の図。質問の欄が光り、答えると埋まる。普通車は所有者が先、軽は使用者が先(国交省・協会の見本の並び) */
/* 車検証で分かる質問だけ光らせる */
function A(){return a}
var LIT={car:'type',owner:'who',addr:'adr',shaken:'exp'};
function paper(k){
  var a=K.clean(A()),kei=a.car==='kei',w=el('div','paper '+(kei?'kei':'futsu')),v=function(x){return a[x]&&x!==k?x==='car'?a.car==='kei'?'軽自動車':'軽ではない':K.label(x,a[x]).split('（')[0]:''};w.setAttribute('aria-hidden','true');
  w.appendChild(el('p','pt','自動車検査証'));
  var own=[['who','所有者の氏名',[v('owner'),v('name')==='変わった'?'名前は変わった':''].filter(Boolean).join('・')],['adr','所有者の住所',a.addr&&k!=='addr'?{same:'今と同じ',one:'今と違う',two:'今と違う',label:'町名・番地が変わった',unknown:'まだ分からない'}[a.addr]:'']],use=[['','使用者の氏名',null]];
  [['type','自動車の種別',v('car')]].concat(kei?use.concat(own):own.concat(use),[['exp','有効期間の満了する日',v('shaken')]]).forEach(function(x){
    var r=el('p','pr'+(x[2]===null?' off':LIT[k]===x[0]?' lit':x[2]?' done':''));r.appendChild(el('span','pk',x[1]));r.appendChild(el('span','pv2',LIT[k]===x[0]?(k==='car'?'ここを見る':'ここを見る'):x[2]||''));w.appendChild(r)});
  w.appendChild(el('p','pn','見る場所の目安です。並びは車検証で違います。'+(k==='car'?'':'小さい電子車検証の人は、「記録事項」の紙かアプリで見ます。')));return w}
/* 書類がある場所の絵。色は style.css の変数 */
var NS='http://www.w3.org/2000/svg',ICO={
car:'M6 30V22l6-10h24l8 10 6 2v6z|M14 21l3-6h8v6zM28 15h7l5 6H28z|M11 30a5 5 0 0 0 10 0zM37 30a5 5 0 0 0 10 0z',
home:'M10 20h36v20H10z|M6 21L28 5l22 16-3 3L28 10 9 24z|M24 27h9v13h-9z',
A:'M8 14h40v26H8z|M14 19h5v5h-5zM25 19h5v5h-5zM36 19h5v5h-5zM14 28h5v5h-5zM36 28h5v5h-5z|M25 29h6v11h-6zM27 4h2v10h-2zM29 4h9v6h-9z',
C:'M9 20h38v20H9z|M6 10h44l2 10H4z|M14 25h15v10H14zM34 25h8v15h-8z',
X:'M16 5h24v35H16z|M21 10h5v4h-5zM30 10h5v4h-5zM21 18h5v4h-5zM30 18h5v4h-5zM21 26h5v4h-5zM30 26h5v4h-5z|M25 34h6v6h-6z'};
function ico(k){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 56 44');s.setAttribute('aria-hidden','true');s.setAttribute('class','ico');ICO[k].split('|').forEach(function(d,i){var p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class','i'+i);s.appendChild(p)});return s}
function show(k,quiet){
  var v=K.visible(a),n=0;v.forEach(function(q,i){if(q.k===k)n=i});var q=v[n];
  out.hidden=true;tool.hidden=false;document.body.classList.remove('has');form.textContent='';
  form.className='q-'+q.k;var hd=el('div','hd'),rest=el('div','rest');form.appendChild(hd);var no=el('p','no',(n+1)+'問目');no.id='qn';hd.appendChild(no);if(q.k==='car')hd.appendChild(el('p','sy','当てはまる方のプレートを押します'));
  var h=el('h3','qt',q.t);h.id='qt';h.tabIndex=-1;h.setAttribute('aria-describedby',q.h?'qn qh':'qn');hd.appendChild(h);
  if(q.h){var p=el('p','hint',q.h);p.id='qh';hd.appendChild(p)}
  var g=el('div','opts'+(q.k==='car'?' two':''));g.setAttribute('role','group');g.setAttribute('aria-labelledby','qt');
  q.o.forEach(function(o){var b=el('button','opt'+(a[q.k]===o[0]?' was':'')),t=o[1].split('（');b.type='button';b.dataset.v=o[0];
    if(q.k==='car'){b.className+=' plate '+o[0];b.appendChild(el('span','',t[0]));b.appendChild(el('small','',t[1]?t[1].replace('）',''):'白いナンバーもある'))}else b.textContent=o[1];
    if(a[q.k]===o[0])b.appendChild(el('span','pv','前に選んだ答え'));
    b.onclick=function(){
      /* 所有者が変わったら、前の人について答えた事と、付けた印を捨てる */
      if(q.k==='owner'&&a.owner!==o[0]){['will','pay','addr','name'].forEach(function(x){delete a[x]});tick={}}
      if(!started){started=true;ev('tool_start')}a[q.k]=o[0];var m=K.missing(a);m.length?go(m[0]):finish()};g.appendChild(b)});
  form.appendChild(g);if(LIT[q.k])form.appendChild(paper(q.k));form.appendChild(rest);
  if(n){var bk=el('button','lnk','前の質問に戻る');bk.type='button';bk.onclick=function(){go(v[n-1].k)};rest.appendChild(bk)}
  var d=answers(q.k);if(d)rest.appendChild(d);
  if(!quiet){at=Date.now();h.focus({preventScroll:true});tool.scrollIntoView()}
}
/* ブラウザの「戻る」で前の質問に戻れるように、質問ごとに履歴を足す。答えはURLに入れない */
function go(k){history.pushState({k:k},'');show(k)}
function finish(){history.pushState({k:'out'},'');var r=K.plan(a);render(r);ev('list_view',{car:r.a.car,buyer:r.a.buyer})}
addEventListener('popstate',function(e){
  var k=e.state&&e.state.k;if(!k)return;var m=K.missing(a);
  if(k==='out'&&!m.length){if(out.hidden)render(K.plan(a));return}
  /* まだ答えていない質問より先には行かない */
  var v=K.visible(a).map(function(q){return q.k}),i=v.indexOf(k);
  show(i<0||m.length&&i>v.indexOf(m[0])?m[0]||'car':k)});
function list(t,items,cls){var o=el(t,cls);items.forEach(function(x){o.appendChild(el('li','',x))});return o}
function sec(h,node,id){var s=el('section','rs'),t=el('h3','',h);if(id)t.id=id;s.appendChild(t);if(node)s.appendChild(node);return s}
function docs(r){
  var w=el('div'),n=el('p','count np');n.setAttribute('role','status');
  var road=el('ul','stops np'),gs=[];
  function count(){gs.forEach(function(x){var n=x.d.filter(function(k){return tick[k]}).length;x.n.textContent=n===x.d.length?'そろった':n+' / '+x.d.length;x.li.className=n===x.d.length?'ok':''});var c=w.querySelectorAll(':checked').length;n.textContent=c?'そろった物: '+c+'個':'そろった物に、印を付けられます。'}
  w.appendChild(road);w.appendChild(el('p','note np','数は「印を付けた数 / 一覧の数」で、場合による物も入っています。絵を押すと、その場所の書類へ移ります。'));w.appendChild(n);w.appendChild(el('p','note np','印は、この画面を閉じると消えます。残す時は、下の「印刷する」を使ってください。'));
  w.appendChild(el('p','note','「公式の一覧」は国土交通省・軽自動車検査協会の案内にある物、「店が求める例」は買取店の案内にある物、「場合による」は当てはまる時だけの物です。'));
  /* 手元で探す物を先に、取りに行く物は後に */
  var kq=r.a.car==='kei'&&r.a.owner!=='dead';
  [['X','会社'],['car','車の中'],['home','家'],['A','取りに行く'],['C','店で書く']].forEach(function(z){
    var g=z[0],d=r.docs.filter(function(k){var c=K.CAR.indexOf(k)>=0;return g==='car'?c:g==='home'?K.DOC[k].g==='B'&&!c:K.DOC[k].g===g});if(!d.length)return;
    var h=el('h4','gh'),st=el('li'),sa=el('a'),sn=el('span','sn');h.id='g-'+g;h.tabIndex=-1;h.appendChild(ico(g));h.appendChild(el('span','',g==='car'?'車の中で探す物':g==='home'?'家で探す物':g==='A'&&kq?'店に「要る」と言われたら、取りに行く物':K.G[g]));w.appendChild(h);if(g==='car'){var f=el('figure','pic np'),im=el('img');im.src='glove.webp';im.width=720;im.height=360;im.alt='助手席の前の物入れに入った、緑の書類入れ';f.appendChild(im);f.appendChild(el('figcaption','','AIで作ったイメージ'));w.appendChild(f)}
    sa.href='#g-'+g;sa.onclick=function(e){e.preventDefault();h.focus({preventScroll:true});h.scrollIntoView()};sa.appendChild(ico(g));sa.appendChild(el('span','sl',z[1]));sa.appendChild(sn);st.appendChild(sa);road.appendChild(st);gs.push({d:d,n:sn,li:st});var ul=el('ul','docs');
    d.forEach(function(k){var D=K.DOC[k],li=el('li'),l=el('label'),c0=el('input'),t=el('span','',D.n);c0.type='checkbox';c0.checked=!!tick[k];c0.onchange=function(){tick[k]=c0.checked;count()};t.appendChild(el('span','mk m-'+D.m,K.M[D.m]));l.appendChild(c0);l.appendChild(t);li.appendChild(l);
      li.appendChild(el('p','dw','どこで: '+D.w));li.appendChild(el('p','dt',D.t));
      var s=D.s||[];if(s.every(function(x){return r.more.indexOf(x)>=0}))s=[];var c=el('p','src','出典: ');if(s.length)s.forEach(function(x,i){if(i)c.appendChild(document.createTextNode('、'));c.appendChild(src(x))}),li.appendChild(c);ul.appendChild(li)});
    w.appendChild(ul)});
  w.appendChild(el('p','note','車庫証明、名義変更の申請書、手数料は、ふつう買う側が用意します。'));
  count();return w}
function render(r){
  at=Date.now();
  out.textContent='';
  var top=el('div','road'),h=el('h2','','選んだ条件に当てはまる、書類と順番');h.id='rh';h.tabIndex=-1;top.appendChild(h);
  top.appendChild(el('p','head',r.head));
  var de=el('details'),cs='選んだ答え: '+K.visible(r.a).map(function(q){return SH[q.k]+': '+K.label(q.k,r.a[q.k])}).join('、');
  de.className='np';de.appendChild(el('summary','','選んだ答えを見る・変える'));de.appendChild(answers());top.appendChild(de);top.appendChild(el('p','po',cs));
  var td=el('div','plate today '+r.a.car);td.appendChild(el('h3','','今日やる事'));td.appendChild(list('ol',r.today));top.appendChild(td);out.appendChild(top);
  out.appendChild(el('p','note lim','国土交通省と軽自動車検査協会の案内を、選んだ条件で絞って並べています。個別の事情の判断や、書類の作成・提出の代行はしていません。買取店や窓口で、ほかの書類を求められることがあります。'));
  var cols=el('div','cols'+(r.stop?' one':'')),side=el('div');
  var st=list('ol',r.steps,'steps');st.start=r.today.length+1;st.style.counterReset='s '+r.today.length;
  var s1=sec('そのあとの順番',st);s1.className+=' a1';cols.appendChild(s1);
  if(!r.stop){var s2=sec(r.a.owner==='unknown'?'先に探しておく物':'書類の一覧',docs(r));s2.className+=' a2';cols.appendChild(s2)}
  side.className='a3';cols.appendChild(side);out.appendChild(cols);
  if(!r.stop){
    var c=el('div'),pre=el('pre','ask',r.ask),b=el('button','b','この文をコピー'),m=el('p','msg');b.type='button';m.setAttribute('role','status');
    b.onclick=function(){ev('copy');var ng=function(){var s=getSelection(),g=document.createRange();g.selectNodeContents(pre);s.removeAllRanges();s.addRange(g);m.textContent='コピーできませんでした。文を選んだので、そのままコピーしてください。'};if(!navigator.clipboard)return ng();navigator.clipboard.writeText(r.ask).then(function(){m.textContent='コピーしました。'},ng)};
    c.appendChild(pre);c.appendChild(b);c.appendChild(m);side.appendChild(sec('店に聞く文',c));
  }
  if(r.open.length)side.appendChild(sec('まだ決められない事',list('ul',r.open,'plain')));
  var ul=el('ul','plain');r.more.forEach(function(k){var li=el('li');li.appendChild(src(k));ul.appendChild(li)});
  var d=el('div');d.appendChild(ul);var p=el('p');p.appendChild(document.createTextNode('くわしい説明: '));r.link.forEach(function(x,i){if(i)p.appendChild(document.createTextNode('、'));var l=el('a','',x[1]);l.href=x[0]+'.html';l.target='_blank';l.rel='noopener';l.appendChild(el('span','vh','（新しいウィンドウ）'));p.appendChild(l)});d.appendChild(p);out.appendChild(sec('元になった案内と、くわしい説明',d));
  var row=el('div','row np'),pb=el('button','b','印刷する'),rb=el('button','b','最初からやり直す');pb.type=rb.type='button';
  pb.onclick=function(){ev('print_click');window.print()};
  rb.onclick=function(){a={};tick={};go('car')};
  row.appendChild(pb);row.appendChild(rb);out.appendChild(row);
  tool.hidden=true;out.hidden=false;document.body.classList.add('has');h.focus({preventScroll:true});out.scrollIntoView();
}
/* 2度押しの2回目が、入れ替わった画面のボタン(次の答え、「変える」、結果のボタン)に当たらないように */
[form,out].forEach(function(x){x.addEventListener('click',function(e){if(Date.now()-at<500){e.stopPropagation();e.preventDefault()}},true)});
history.replaceState({k:'car'},'');show('car',true);form.hidden=false;
})();
