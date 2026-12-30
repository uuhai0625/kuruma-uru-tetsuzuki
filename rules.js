/* 選んだ条件から、書類と順番を出す。画面(app.js)とテスト(test/rules.js)の両方で使う。入力は外に送らない */
(function(root){
'use strict';
var SRC={"iten":["国土交通省ウェブサイト","名義変更（移転登録）の必要書類","https://www.jidoushatouroku-portal.mlit.go.jp/jidousha/kensatoroku/transfer/document/index.html"],"henko":["国土交通省ウェブサイト","住所・氏名の変更の必要書類","https://www.jidoushatouroku-portal.mlit.go.jp/jidousha/kensatoroku/change/document/index.html"],"erase":["国土交通省ウェブサイト","一時抹消登録","https://www.jidoushatouroku-portal.mlit.go.jp/jidousha/kensatoroku/about/register/erase/index.html"],"mfaq":["国土交通省ウェブサイト","よくある質問","https://www.jidoushatouroku-portal.mlit.go.jp/jidousha/kensatoroku/faq/index.html"],"mtop":["国土交通省ウェブサイト","自動車検査登録総合ポータルサイト","https://www.jidoushatouroku-portal.mlit.go.jp/jidousha/kensatoroku/index.html"],"denshi":["国土交通省ウェブサイト","電子車検証特設サイト","https://www.denshishakensho-portal.mlit.go.jp/"],"sz":["国土交通省ウェブサイト","関東運輸局 相続と同時に第三者へ名義変更","https://wwwtb.mlit.go.jp/kanto/jidou_gian/touroku/souzoku_meigihenkou.html"],"szk":["国土交通省ウェブサイト","関東運輸局 共同相続","https://wwwtb.mlit.go.jp/kanto/jidou_gian/touroku/souzoku_kyoudou.html"],"kname":["軽自動車検査協会Webサイト","名義変更","https://www.keikenkyo.or.jp/procedures/change_name.html"],"ksell":["軽自動車検査協会Webサイト","FAQ 2-028 売却する場合","https://www.keikenkyo-faq.jp/category02/category02-01/inport-227/"],"kexp":["軽自動車検査協会Webサイト","FAQ 2-007 車検切れの名義変更","https://www.keikenkyo-faq.jp/category02/inport-22/"],"kdead":["軽自動車検査協会Webサイト","FAQ 2-005 所有者が亡くなった場合","https://www.keikenkyo-faq.jp/category02/inport-20/"],"kloan":["軽自動車検査協会Webサイト","FAQ 2-030 ローンの支払いが終わった後","https://www.keikenkyo-faq.jp/category02/category02-01/inport-229/"],"kjoto":["軽自動車検査協会Webサイト","FAQ 2-031 譲渡証明書","https://www.keikenkyo-faq.jp/category02/category02-01/inport-230/"],"ktax":["軽自動車検査協会Webサイト","FAQ 7-019 税金が未納の時の名義変更","https://www.keikenkyo-faq.jp/category07/category07-01/inport-93/"],"ktuchi":["軽自動車検査協会Webサイト","FAQ 7-001 譲渡した後の税の通知","https://www.keikenkyo-faq.jp/category07/inport-75/"],"sya58":["e-Gov法令検索","道路運送車両法 第58条","https://laws.e-gov.go.jp/law/326AC0000000185"],"min921":["e-Gov法令検索","民法 第921条","https://laws.e-gov.go.jp/law/129AC0000000089"],"houki":["裁判所","相続の放棄の申述","https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_13/index.html"],"kouken":["法務省","成年後見制度","https://www.moj.go.jp/MINJI/minji95.html"],"koiki":["法務省","戸籍証明書の広域交付","https://www.moj.go.jp/MINJI/minji04_00082.html"],"ykoiki":["横浜市","戸籍の広域交付の対象にならない物","https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/todokede/koseki-juminhyo/shoumei/kosekikouiki.html"],"yfuhyo":["横浜市","戸籍の附票をコンビニで取る（市外に住む人）","https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/todokede/koseki-juminhyo/shoumei/fuhyou/convenience/shigai.html"],"yjohyo":["横浜市","住民票の除票は何年前まで取れるか","https://www.city.yokohama.lg.jp/faq/kukyoku/shimin/shimin-madoguchi/20211028104354601.html"],"szt":["国土交通省ウェブサイト","関東運輸局 単独相続","https://wwwtb.mlit.go.jp/kanto/jidou_gian/touroku/souzoku_tandoku.html"],"hfuhyo":["広島市","附票とはどういうものですか","https://www.city.hiroshima.lg.jp/faq/koseki/1001556/1001790.html"],"recy":["自動車リサイクルシステム","リサイクル券をなくした時","https://www.jars.gr.jp/gus/exju0010.html"],"c171":["千葉県","自動車税のよくある質問（年度の途中の名義変更）","https://www.pref.chiba.lg.jp/zeimu/faq/171.html"],"c170":["千葉県","譲渡したのに納税通知書が届くのはなぜ","https://www.pref.chiba.lg.jp/zeimu/faq/170.html"],"sait":["埼玉県","自動車税","https://www.pref.saitama.lg.jp/b0216/jz-jizei/index.html"],"saitq":["埼玉県","自動車税のよくある質問","https://www.pref.saitama.lg.jp/b0216/jz-faq/index.html"],"naga":["長野県","自動車税のQ&amp;A","https://www.pref.nagano.lg.jp/zeimu/kurashi/kenze/aramashi/aramashi/qa/jidoshaze.html"],"nago":["名古屋市","軽自動車税のQ&amp;A","https://www.city.nagoya.jp/kurashi/zeikin/1035069/1012012/1012082/1012083.html"],"yoko":["横浜市","軽自動車税","https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/zeikin/y-shizei/keijidousyazei/keiji.html"],"nta":["国税庁","自動車重量税の還付のQ&amp;A","https://www.nta.go.jp/taxes/tetsuzuki/shinsei/jidoshajuryo/qa/02.htm"],"koku":["国民生活センター","見守り新鮮情報 第556号","https://www.kokusen.go.jp/mimamori/mj_mailmag/mj-shinsen556.html"],"jpuc":["日本自動車購入協会（JPUC）","相談の窓口","https://www.jpuc.or.jp/consultation/"],"gf":["ガリバー（買取店の例）","必要書類について","https://221616.com/satei/faq/paper/"],"gk":["ガリバー（買取店の例）","軽自動車の売却に必要な書類","https://221616.com/satei/first/document/"],"gout":["ガリバー（買取店の例）","車検切れの車の売却","https://221616.com/satei/first/out-inspection/"]};
/* 質問。show=その質問を出す条件。h=どこを見るか */
/* 住所と名前は、結果に使う時だけ聞く */
function mine(a){return a.owner==='self'||a.owner==='family'&&a.will!=='no'}
var Q=[
{k:'car',t:'車の種類は？',h:'ナンバーが黄色なら軽自動車です。白や絵柄つきの軽もあるので、迷ったら車検証の「自動車の種別」を見ます。',o:[['futsu','普通車（軽ではない車）'],['kei','軽自動車']]},
{k:'owner',t:'車検証の「所有者」は誰ですか？',h:'「使用者」ではなく「所有者」の欄です。小さい電子車検証は、表に所有者の名前が出ません。一緒にもらった「自動車検査証記録事項」の紙か、車検証閲覧アプリで見ます。',o:[['self','自分'],['family','家族（健在）'],['dead','亡くなった人'],['company','ローン会社・販売店・リース会社'],['unknown','まだ見ていない・分からない']]},
{k:'will',t:'その家族は、自分で「売る」と決められますか？',h:'認知症などで、本人が売ることを理解して決めるのがむずかしい場合は「むずかしい」を選びます。',o:[['yes','決められる'],['no','むずかしい・分からない']],show:function(a){return a.owner==='family'}},
{k:'pay',t:'その車の支払いは？',h:'契約書か、ローン会社の会員ページで見ます。',o:[['done','払い終わった'],['left','残っている・分からない'],['residual','残価設定型・リース']],show:function(a){return a.owner==='company'}},
{k:'addr',t:'車検証の住所と、所有者の今の住民票の住所は？',h:'車検証を作った後に、何回引っ越したかで選びます。小さい電子車検証は、表に所有者の住所も出ません。「自動車検査証記録事項」の紙か、車検証閲覧アプリで見ます。',o:[['same','同じ'],['one','違う。引っ越しは1回'],['two','違う。引っ越しは2回以上'],['label','引っ越していないが、町名や番地の表し方が変わった（住居表示）'],['unknown','分からない']],show:mine},
{k:'name',t:'所有者の名字や名前は、車検証と同じですか？',h:'結婚などで変わった場合は「変わった」です。',o:[['same','同じ'],['changed','変わった']],show:mine},
{k:'shaken',t:'車検は？',h:'フロントガラスのシールか、「自動車検査証記録事項」の「有効期間の満了する日」で見ます。紙が前の車検の時の物なら、シールかアプリで見ます。',o:[['ok','2か月より長く残っている'],['soon','2か月以内に切れる'],['gone','切れている'],['unknown','分からない']]},
{k:'buyer',t:'売る店は決まっていますか？',h:'',o:[['yes','決まっている'],['no','まだ']]}
];
/* g: A=自分が取りに行く B=家か車の中で探す C=用紙は店が出し、自分が書く X=会社が用意する / m: o=公式の一覧 s=店が求める例 c=場合による */
var DOC={
shaken:{n:'車検証（自動車検査証）',g:'B',m:'o',w:'車のダッシュボードの中が多い',t:'コピーではなく原本。電子車検証なら「自動車検査証記録事項」の紙も一緒に。'},
inkan:{n:'印鑑証明書',g:'A',m:'o',w:'住民票のある市区町村',t:'所有者本人の物。国の一覧では発行から3か月以内ですが、「1か月以内を2通」と求める店の例もあります。何通か、いつの日付までよいかを、店に聞いてから取ります。',s:['iten','gout']},
jitsuin:{n:'実印',g:'B',m:'o',w:'印鑑証明書に登録してある印鑑',t:'譲渡証明書と委任状に押します。登録がまだなら、先に市区町村で登録します。',s:['iten']},
jotof:{n:'譲渡証明書',g:'C',m:'o',w:'店が用意することが多い',t:'所有者の実印を押します。',s:['iten']},
inin:{n:'委任状',g:'C',m:'o',w:'店が用意することが多い',t:'店などに手続きを任せる時に要ります。所有者の実印を押します。',s:['iten']},
jumin1:{n:'住民票（前の住所が載っている物）',g:'A',m:'o',w:'住民票のある市区町村',t:'「前住所」が車検証の住所と同じなら、これでつながります。原本を出します。',s:['iten']},
jumin2:{n:'住民票',g:'A',m:'o',w:'住民票のある市区町村',t:'まず「前住所」を見ます。車検証の住所と同じならこれだけ。違えば、下の附票か除票も要ります。原本を出します。',s:['iten','erase']},
fuhyo:{n:'戸籍の附票（または住民票の除票）',g:'A',m:'o',w:'附票は本籍地の市区町村／除票は前に住んでいた市区町村',t:'住民票だけでは車検証の住所までつながらない時に要ります。請求する時に「車検証の住所から今の住所までつながる物」と伝えます。',s:['iten','erase','ykoiki']},
juminu:{n:'住民票（前の住所が載っている物）',g:'A',m:'c',w:'住民票のある市区町村',t:'車検証の住所と今の住所が違う時だけ要ります。先に2つを見比べます。',s:['iten']},
hyoji:{n:'住居表示の変更の証明書',g:'A',m:'o',w:'市区町村',t:'町名や番地の表し方が変わったことの証明です。普通車はコピーでもよいと案内されています。',s:['iten']},
koseki:{n:'戸籍謄本・抄本、または旧姓が載った住民票',g:'A',m:'o',w:'戸籍は本籍地（謄本は近くの市区町村でも取れることがある）／住民票は住んでいる市区町村',t:'前の名前と今の名前の両方が分かる物を選びます。原本を出します。',s:['iten','koiki']},
kaddr:{n:'住所の変更が分かる書類（住民票・附票・除票など）',g:'A',m:'s',w:'住民票のある市区町村など',t:'軽自動車検査協会の案内では、売る人が用意するのは車検証だけです。ただし、住所が違う時に店が求める例があります。取る前に、要るか、どの書類がよいかを店に聞きます。',s:['gk']},
kname:{n:'戸籍謄本・抄本、または旧姓が載った住民票',g:'A',m:'c',w:'本籍地か、住んでいる市区町村',t:'名義変更の一覧に「改姓の場合」の書類として載っています。売る時にも要るかは店に聞きます。コピーでもよいと案内されています。',s:['kname']},
jibai:{n:'自賠責保険の証明書',g:'B',m:'s',w:'車検証と一緒に入っていることが多い',t:'なくした時は、入っている保険会社に再発行を頼みます。',s:['gf']},
nozeif:{n:'自動車税の納税証明書',g:'B',m:'s',w:'5月ごろに払った時の控え',t:'なくした時は都道府県の税事務所へ。売却に使う分は有料の所があります。',s:['gf','naga']},
nozeik:{n:'軽自動車税の納税証明書',g:'B',m:'s',w:'5月ごろに払った時の控え',t:'なくした時は市区町村へ。有料の所があります。',s:['gk']},
recy:{n:'リサイクル券',g:'B',m:'s',w:'車検証と一緒に入っていることが多い',t:'なくても、公式サイトの「預託状況」を印刷すれば代わりになります。',s:['recy']},
koza:{n:'お金を受け取る口座の情報',g:'B',m:'s',w:'通帳やキャッシュカード',t:'銀行名・支店・口座番号・名義を、すぐ書けるようにしておきます。暗証番号は要りません。',s:['gout']},
mitome:{n:'印鑑（認印でよい例）',g:'B',m:'s',w:'家にある印鑑',t:'店によっては要りません。',s:['gk']},
irai:{n:'申請依頼書',g:'C',m:'s',w:'店が用意することが多い',t:'店や家族に任せる時に求められることがあります。',s:['gk']},
idc:{n:'来店する人の身分証',g:'B',m:'s',w:'運転免許証やマイナンバーカード',t:'所有者の代わりに行く時に求められる例があります。',s:['gk']},
dkoseki:{n:'戸籍謄本、または法定相続情報の証明書',g:'A',m:'o',w:'戸籍は近くの市区町村でも取れることがある／法定相続情報は法務局',t:'亡くなった事と、相続人の全員が分かる物。古い戸籍も要ることがあります。亡くなった人の名前や住所が車検証と違う時は、その変更が分かる物も。近くの窓口でまとめて取る方法は、兄弟姉妹の戸籍には使えません。',s:['sz','szt','koiki']},
dkyogi:{n:'遺産分割協議書、遺言書、調停や審判の書類など',g:'A',m:'o',w:'相続人で作る／家庭裁判所の物',t:'何人かの相続人のうち1人が車を受け継ぐ時に、どれか1つ。協議書には相続人全員の実印が要ります。遺言書は、公正証書でなければ家庭裁判所の検認が済んだ物（法務局に預けた遺言書は「遺言書情報証明書」）。審判の書類には確定証明書も付けます。車が100万円以下と分かる査定の書類があれば、協議書の代わりに簡単な申立書を使える場合があります。相続人が1人だけの時と、全員で受け継ぐ時は要りません。',s:['sz','szt','szk']},
dkyodo:{n:'相続人の印鑑証明書と実印',g:'A',m:'o',w:'相続人それぞれの市区町村',t:'発行から3か月以内。車を受け継ぐ相続人の物です。全員で受け継ぐ時は全員分。何通要るかは店に聞きます。',s:['sz','szk']},
djoto:{n:'譲渡証明書と委任状',g:'C',m:'o',w:'店が用意することが多い',t:'相続人の実印を押します。',s:['sz']},
kkoseki:{n:'戸籍謄本など、または法定相続情報一覧図',g:'A',m:'o',w:'戸籍は近くの市区町村でも取れることがある／一覧図は法務局',t:'亡くなった事と、新しい所有者が相続人だと分かる物。コピーでもよいと案内されています。近くの窓口で取る方法は、兄弟姉妹の戸籍には使えません。',s:['kname','koiki']},
kjumin:{n:'新しく使う人の住民票か印鑑証明書',g:'A',m:'o',w:'住民票のある市区町村',t:'親族の名義に変える時に、使う人が変わるなら要ります。発行から3か月以内。コピーでもよいと案内されています。',s:['kname']},
coset:{n:'会社の譲渡証明書・印鑑証明書・委任状',g:'X',m:'o',w:'車検証の所有者になっている会社',t:'会社が所有者なので、普通車の「前の所有者」の書類は会社の物が要ります。自分の印鑑証明書が要るかも、この時に聞きます。',s:['iten']},
cook:{n:'所有者になっている会社の承諾',g:'X',m:'o',w:'車検証の所有者になっている会社',t:'軽自動車も、使う人と所有者が違う時は、先に所有者に確かめるよう案内されています。',s:['ksell','kloan']},
kansai:{n:'払い終わったことが分かる書類',g:'B',m:'s',w:'ローン会社から届いた物',t:'「完済証明書」「契約終了のお知らせ」など、名前は会社で違います。軽自動車の案内にある例で、普通車も会社に聞きます。',s:['gk']}
};
/* B を「車の中」と「家」に分けて出すための印 */
var CAR=['shaken','jibai','recy'];
var G={A:'自分が取りに行く物',B:'家か車の中で探す物',C:'店が用紙を出し、自分が書く物',X:'会社に用意してもらう物'};
var M={o:'公式の一覧',s:'店が求める例',c:'場合による'};
function visible(a){return Q.filter(function(q){return !q.show||q.show(a)})}
function label(k,v){var q=Q.filter(function(x){return x.k===k})[0];for(var i=0;i<q.o.length;i++)if(q.o[i][0]===v)return q.o[i][1];return ''}
/* 出ていない質問の答えは捨てる(前の選択が結果に混ざらないように) */
function clean(a){var c={};visible(a).forEach(function(q){if(q.o.some(function(o){return o[0]===a[q.k]}))c[q.k]=a[q.k]});return c}
function missing(a){a=clean(a);return visible(a).filter(function(q){return !a[q.k]}).map(function(q){return q.k})}
function plan(input){
  var a=clean(input),f=a.car==='futsu',r={a:a,stop:false,head:'',today:[],steps:[],docs:[],ask:[],open:[],more:[]};
  var add=function(){for(var i=0;i<arguments.length;i++)if(r.docs.indexOf(arguments[i])<0)r.docs.push(arguments[i])};
  var gone=a.shaken==='gone';
  /* 本人が決められない時は、書類を並べない */
  if(a.owner==='family'&&a.will==='no'){
    r.stop=true;r.head='書類を集める前に、本人の意思の確かめ方と、代わりに決める人のことを相談する段階です。';
    r.today=['法務省の「成年後見制度」のページで、どんな制度かを見る。','市区町村の高齢者・福祉の窓口に「本人名義の車をどうすればよいか」を聞く。'];
    r.steps=['決まるまでは、家族が本人の名前で契約書や委任状を書かない。','乗らないなら、保険や税金の支払いだけ確かめておく。'];
    r.open=['家族が売ってよいかは、本人の状態や後見人の有無で変わります。このページでは判断できません。'];
    r.more=['kouken'];r.link=[['meigi','名義が違う車を売る']];if(gone)r.steps.push('車検が切れているので、公道を走らせない。');return r;
  }
  add('shaken');
  /* 所有者ごと */
  if(a.owner==='self'||a.owner==='family'){
    if(f){add('inkan','jitsuin','jotof','inin');
      if(a.addr==='one')add('jumin1');
      if(a.addr==='two')add('jumin2','fuhyo');
      if(a.addr==='label')add('hyoji');
      if(a.addr==='unknown')add('juminu');
      if(a.name==='changed')add('koseki');
    }else{
      if(a.addr!=='same')add('kaddr');
      if(a.name==='changed')add('kname');
    }
    add('jibai',f?'nozeif':'nozeik','recy','koza');
    if(!f)add('mitome');
    if(!f&&a.owner==='family')add('irai','idc');
  }
  if(a.owner==='dead'){
    if(f)add('dkoseki','dkyogi','dkyodo','djoto');else add('kkoseki','kjumin');
    add('jibai',f?'nozeif':'nozeik','recy','koza');
  }
  if(a.owner==='company'){
    add(f?'coset':'cook');if(a.pay==='done')add('kansai');
    add('jibai',f?'nozeif':'nozeik','recy','koza');
  }
  if(a.owner==='unknown')add('jibai',f?'nozeif':'nozeik','recy');

  /* ひとこと結論 */
  var addrPaper=a.addr==='one'||a.addr==='two'||a.addr==='label';
  if(a.owner==='unknown')r.head='先に、車検証の「所有者」を確かめます。誰の名前かで、要る書類が大きく変わります。';
  else if(a.owner==='dead')r.head=f?'亡くなった人の車は、相続の手続きと一緒に名義を変えます。戸籍などを集めるので、時間がかかります。':'軽自動車は、まず親族の名義に変えてから売るのが基本の流れです。';
  else if(a.owner==='company')r.head=a.pay==='residual'?'車検証の所有者は会社です。売る話を進める前に、契約先に電話します。':a.pay==='done'?'払い終わっていても、車検証の所有者は会社のままです。まず会社に電話します。':'車検証の所有者は会社です。査定より先に、会社へ残りの額と手続きを聞きます。';
  else if(f)r.head=a.addr==='two'?'時間がかかるのは、住所のつながりを示す書類です。住民票で足りるかを最初に見ます。':addrPaper||a.name==='changed'?'印鑑証明書などのほかに、住所や名前の変更が分かる書類が要ります。':a.addr==='unknown'?'先に、車検証と住民票の住所を見比べます。違っていれば書類が増えます。':'住所や名前の追加書類は要りません。印鑑証明書は、店に何通・いつの物がよいかを聞いてから取ります。';
  else r.head=a.addr==='same'&&a.name==='same'?'軽自動車検査協会の案内では、売る人が用意する書類は車検証だけです。ただ、店は自賠責や納税の証明書なども求めることが多いので、一緒に出しておきます。':'軽自動車検査協会の案内では、売る人が用意する書類は車検証だけです。住所や名前の書類は、店が求める例があるので、要るかを聞いてから取ります。';
  if(a.owner==='family')r.head+=' 書類は、所有者になっている家族本人の物です。';
  if(gone)r.head+=f?' 車検が切れているので、そのままでは名義変更できません。'+(a.owner==='self'||a.owner==='family'?'売れるかどうかと運び方を、先に店に聞きます。':'そのあとで、売れるかどうかと運び方を店に聞きます。'):' 車検が切れていても名義変更はできます。ただし、そのままでは公道を走れません。';

  /* 今日やる事 */
  if(a.owner==='unknown')r.today.push('車検証と「自動車検査証記録事項」の紙で、所有者の名前を見る。紙がなければ車検証閲覧アプリを使う。');
  else r.today.push('車検証'+(a.owner==='company'?'':'・自賠責の証明書・リサイクル券')+'を車から出して、所有者の名前と住所、車検の期限を見る。');
  if(a.owner==='company')r.today.push('所有者になっている会社に電話して「'+(a.pay==='done'?'払い終わった車を売りたい。名義を外す手続きと書類を教えてほしい':'車を売りたい。残っている支払いの額と、必要な手続きを教えてほしい')+'」と聞く。'+(a.pay==='residual'?'返す約束の車か、途中で売れるか、清算するお金があるかも聞く。':''));
  if(a.owner==='dead'){r.today.unshift('借金などがあって相続放棄を考えている人は、車を売る前に弁護士などの専門家に相談する。先に売ると、放棄できなくなることがあります。');r.today.push('相続人が誰かと、誰が車を受け継ぐかを話し合う。')}
  if(f&&a.addr==='two')r.today.push('住民票を「前の住所が載った物」で取り、「前住所」が車検証の住所と同じかを見る。違えば、本籍地に戸籍の附票を頼む。郵送だと日数がかかります。');
  if(f&&a.addr==='one')r.today.push('住民票を「前の住所が載った物」で取り、車検証の住所と同じかを見る。');
  if(a.addr==='unknown')r.today.push('車検証の住所と、今の住民票の住所を見比べる。');
  if(f&&a.addr==='label')r.today.push('市区町村に「住居表示の変更の証明書」を頼む。');
  if(f&&a.name==='changed')r.today.push('旧姓と今の名前の両方が載る戸籍か住民票を取る。');
  if(a.shaken==='unknown')r.today.push('車検が切れていたら、乗らない。'+(a.owner==='unknown'?'':'期限が分かったら、このチェックをもう一度やる。'));
  if(gone)r.today.push('車検が切れたまま公道を走らせない。店に「車検が切れている。出張査定と引き取りはできるか、費用はいくらか」と聞く。');

  /* そのあとの順番 */
  if(a.owner==='unknown')r.steps.push('所有者が分かったら、このチェックをもう一度やる。');
  if(a.owner==='dead'&&f)r.steps.push('戸籍など、相続の書類を集める。');
  if(a.owner==='company')r.steps.push(a.pay==='done'?'会社から、名義を外すための書類を出してもらう。届くまで日数がかかることがあります。':(a.pay==='residual'?'途中で売ってよいと言われたら、':'')+'売ったお金で残りを払えるか、店がまとめて払う形ができるかを、会社と店の両方に聞く。');
  if(a.shaken==='soon'&&a.owner!=='unknown')r.steps.push('車検を通す前に、査定を受ける。通す費用と、通した後の査定額の差を見てから決める。');
  if(a.owner!=='unknown'){
    r.steps.push(a.buyer==='yes'?'決まっている店に、下の「店に聞く文」を送る。必要な書類とキャンセルの条件を、文字で残してもらう。':'2つ以上の店で査定を受ける。査定だけなら、書類が全部そろっていなくても始められることが多い。');
    if(!f&&a.owner==='dead')r.steps.push('店の返事を聞いてから、車検証・戸籍などで、車を受け継ぐ親族の名義に変える。直接ほかの人に売りたい時は、軽自動車検査協会のコールセンターに聞く。');
    if(f&&a.owner!=='company')r.steps.push('売る店が決まったら、店に何通・いつの物がよいかを聞いて、'+(a.owner==='dead'?'車を受け継ぐ相続人の':'')+'印鑑証明書を取る。');
    r.steps.push('契約書を読む。キャンセル料の額と始まる日、書類を渡す期限と遅れた時の扱い、お金が入る日を確かめてから名前を書く。車の売却はクーリング・オフできません。');
    r.steps.push('車と書類を渡す。渡した書類の控えをもらう。');
    r.steps.push('名義変更が終わったかを店に確かめる。3月に売る時は、3月31日までに終わるかを先に聞く。4月1日の名義の人に、次の1年分の税金が来るためです'+(a.owner==='company'&&f?'（所有者がローン会社や販売店なら、使用者に来ます）':'')+'。');
  }

  /* 店に聞く文。個人の事情は入れすぎない */
  var q=[];
  if(a.owner==='company')q.push('車検証の所有者がローン会社や販売店の名前です。'+(a.pay==='done'?'支払いは終わっています。':'')+'名義を外す手続きは、どちらがしますか。');
  if(a.owner==='family')q.push('所有者は家族です。本人の委任状などは、どの用紙で要りますか。本人が立ち会う必要はありますか。');
  if(a.owner==='dead')q.push('所有者が亡くなっています。相続の書類は何が要りますか。'+(f?'':'親族の名義に変えてからの売却になりますか。'));
  if(a.addr==='one')q.push('車検証の住所から1回引っ越しています。'+(f?'住民票の原本で足りますか。':'住民票などは要りますか。'));
  if(a.addr==='two')q.push('車検証の住所から2回以上引っ越しています。'+(f?'住民票でつながらない時は、戸籍の附票と住民票の除票のどちらがよいですか。':'住民票や戸籍の附票は要りますか。'));
  if(a.addr==='label')q.push('住居表示の変更で、車検証と住所の書き方が違います。'+(f?'証明書はコピーでもよいですか。':'証明書は要りますか。'));
  if(a.addr==='unknown')q.push('車検証の住所が今と違うかもしれません。違う時は、どの書類が要りますか。');
  if(a.name==='changed')q.push('車検証は前の名字のままです。戸籍や、旧姓の載った住民票は要りますか。');
  if(a.owner==='unknown')q.push('車検証の所有者は確認中です。自分の名前でない場合、何が変わりますか。');
  if(gone)q.push('車検が切れています。出張査定と引き取りはできますか。費用はいくらですか。');
  if(a.shaken==='soon')q.push('車検がもうすぐ切れます。通さずに売っても大丈夫ですか。');
  q.push('必要な書類と、それぞれ原本かコピーか、発行から何か月以内か、何通かを教えてください。');
  q.push('契約した後にキャンセルする時、いつから、いくらかかりますか。');
  q.push('書類はいつまでに渡せばよいですか。お金はいつ入りますか。名義変更はいつ終わり、終わったら知らせてもらえますか。');
  r.ask=(f?'普通車':'軽自動車')+'の売却について、教えてください。\n'+q.map(function(x){return '・'+x}).join('\n');

  /* まだ決められない事 */
  if(a.owner==='unknown')r.open.push('所有者が自分でなければ、要る書類は大きく変わります。「先に探しておく物」は、誰の車でも先に探しておける物だけです。');
  if(a.owner==='company'&&f)r.open.push('自分の印鑑証明書や住民票が要るかは、会社と店が名義をどう動かすかで変わります。先に取らず、電話で聞きます。');
  if(a.owner==='dead'&&f)r.open.push('相続の書類は、相続人の人数、遺言の有無、車の価格で変わります。未成年の相続人がいる時も増えます。「書類の一覧」は、関東運輸局の案内を元にした、おおまかな物です。');
  if(a.owner==='dead'&&!f)r.open.push('親族の名義に変えた後に売る時は、その親族を所有者として、もう一度このチェックを使えます。');
  if(gone&&f)r.open.push('普通車の名義変更には、期限の残った車検証が要ります（抹消登録と同時の時を除く）。店が車検を通すのか、抹消するのかで、書類が変わることがあります。'+(a.owner==='dead'?'相続の名義変更も、期限が過ぎていれば車検を受ける必要があると案内されています。':''));
  if(a.shaken==='soon'&&f)r.open.push('普通車は、名義変更の時に車検の期限が残っている必要があります（抹消登録と同時の時を除く）。期限の日を店に伝えて、間に合うかを聞きます。');
  if(a.owner!=='unknown')r.open.push('名義変更でナンバーが変わる時は、ナンバープレートも要ります。自分では外さず、店に聞きます。');
  if(f&&a.addr==='two')r.open.push('本籍を移した人や、戸籍が作り直された人は、今の附票だけではつながらないことがあります。その時は、1つ前の附票も頼みます。','古い除票や附票は、保存の期限が過ぎて出ないことがあります。出ない時は、かわりに何を出せばよいかを店か運輸支局に聞きます。');
  if(f&&a.name==='changed'&&addrPaper)r.open.push('結婚などで新しい戸籍ができると、附票もそこから始まります。引っ越しが結婚の前なら、前の戸籍の附票も要ることがあります。');
  /* 出典と詳しいページ */
  r.more=a.owner==='dead'?(f?['sz','szk','min921','houki']:['kname','kdead','min921','houki']):f?['iten','mfaq']:['ksell','kname','kjoto'];
  if(gone)r.more.push(f?'iten':'kexp','sya58');
  r.more.push('koku');r.more=r.more.filter(function(x,i,l){return l.indexOf(x)===i});
  /* 詳しいページ。当てはまる物を全部 */
  r.link=[];if(a.owner==='company'||a.owner==='unknown')r.link.push(['shoyusha','車検証の所有者の見方とローン']);if(a.owner==='dead'||a.owner==='family'||a.name==='changed')r.link.push(['meigi','名義が違う車を売る']);if(addrPaper||a.addr==='unknown')r.link.push(['hikkoshi','引っ越しで住所が違う時']);if(gone||a.shaken==='soon')r.link.push(['shaken-gire','車検切れ・もうすぐ切れる車を売る']);if(!f)r.link.push(['kei','軽自動車を売る時の書類']);r.link.push(['keiyaku','契約の前に確かめる事']);
  return r;
}
var api={CAR:CAR,SRC:SRC,Q:Q,DOC:DOC,G:G,M:M,visible:visible,clean:clean,missing:missing,label:label,plan:plan};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.KURUMA=api;
})(typeof window!=='undefined'?window:this);
