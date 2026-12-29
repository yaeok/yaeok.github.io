'use strict'
const root=document.querySelector('#game')
let stamps=reading(), m, step=0, viewName, picks=[], lastChange=-Infinity, volatile=false
function btn(key,label,cls='primary'){return '<button type="button" data-a="'+key+'" class="'+cls+'">'+label+'</button>'}
function paint(name,html,adult=false){
 viewName=name
 root.className=adult?'adult':''
 root.innerHTML=html
 root.focus({preventScroll:true})
 window.scrollTo(0,0)
 lastChange=performance.now()
}
function save(){
 try{let prev=reading();stamps=stamps.map((v,j)=>v||prev[j]);localStorage.setItem(storageKey,JSON.stringify(stamps))}catch{volatile=true}
}
function session(value){
 try{if(value)sessionStorage.setItem(storageKey+'.turn',JSON.stringify(value));else sessionStorage.removeItem(storageKey+'.turn')}catch{}
}
let lastTurn
function checkpoint(phase='card'){
 lastTurn={i:m.i,b:m.b,s:step,phase}
 session(lastTurn)
}
function resume(){
 const {i,b,s,phase}=lastTurn
 m=mission(i,b);step=s
 if(phase==='quiz')quiz()
 else if(phase==='intro')intro(i,b)
 else cover()
}
function locate(i,b){
 const path=new URL(location.href)
 path.searchParams.set('episode',i+1)
 if(b)path.searchParams.set('bonus','1');else path.searchParams.delete('bonus')
 if(path.href!==location.href)try{history.replaceState(null,'',path)}catch{}
}
const mark=()=>'<div class="seal" aria-label="あつめた もじ">'+series.map((_,i)=>'<span class="'+(stamps[i]?'lit':'')+'"><small>第'+(i+1)+'話</small>'+(stamps[i]?mission(i).word[0]:'？')+'</span>').join('')+'</div>'
const tag=()=>'<div class="tag">'+(m.b?'おまけ　':'')+'第'+(m.i+1)+'話</div>'
const art=(pic,cls='')=>'<div class="scene '+cls+'">'+pic+'</div>'
function mapPage(){
 const next=stamps.indexOf(false)
 paint('map','<h1>ぼうけんの きろく</h1>'+mark()+(lastTurn?btn('resume','第'+(lastTurn.i+1)+'話'+(lastTurn.b?' おまけ':'')+'の つづきへ'):'')+(next===-1?btn('end','さいごの とびらへ'):'<p>ほんぺんで もじを 3つ あつめよう。</p>')+series.map((v,i)=>btn('go'+i,v.art+'<span><small>第'+(i+1)+'話　'+(stamps[i]?'クリア！':i===next?'つぎの おはなし':'')+'</small>'+v.title+'</span>','episode')).join('')+series.map((v,i)=>stamps[i]?btn('extra'+i,'第'+(i+1)+'話の おまけ<br>'+v.variants[0][3],'secondary'):'').join('')+'<p class="fine">'+(volatile?'この画面を閉じると記録は消えます。':'記録はこのブラウザに保存されます。')+'</p><a href="index.html#paper">プリントで遊ぶ</a>'+adults())
}
function intro(i,b=0){
 m=mission(i,b);step=0;locate(i,b);checkpoint('intro')
 paint('intro',tag()+art(m.art)+'<h1>'+m.title+'</h1><p>'+(b?m.change+' やくを かえても いいよ。':m.story)+'</p><p class="guide">'+(b?'せんちょうと かんせいかんを きめよう。':'こどもは せんちょう。<br>おとなは かんせいかん。')+'<br>じぶんの ばんだけ みて、こえで つたえよう。</p>'+btn('show','せんちょうから はじめる')+'<p class="fine">文字が難しいときは一緒に読んでください。</p>')
}
function show(){
 const [title,text,content]=m.parts[step],a=step%2
 checkpoint()
 paint('show',tag()+'<div class="who">'+(a?'かんせいかん':'せんちょう')+'<small>'+(step+1)+' / 6</small></div><h1>'+title+'</h1><p>'+text+'</p>'+content+'<div class="voice">'+(a?'声で伝えたら ↓':'こえで つたえたら ↓')+'</div>'+btn('pass',step===5?'ふたりで こたえあわせ':'かくして '+(a?'せんちょう':'かんせいかん')+'に わたす')+(step?btn('back','ひとつまえに もどる','minor'):''),a)
}
function cover(){
 checkpoint()
 paint('cover',tag()+'<div class="cover">'+art(m.art)+'<h1>'+(step%2?'かんせいかん':'せんちょう')+'の ばん</h1><p>かわったら おしてね。</p></div>'+btn('show','ヒントを みる')+(step?btn('back','ひとつまえの ヒントへ','minor'):''),step%2)
}
function quiz(){
 checkpoint('quiz');picks=[]
 const group=(t,arr,j)=>'<fieldset><legend>'+t+'</legend><div class="buttons">'+[2,0,1].map(k=>'<button class="option" type="button" data-pick="'+j+k+'" aria-pressed="false">'+arr[k]+'</button>').join('')+'</div></fieldset>'
 paint('quiz',tag()+'<h1>あいことばは なに？</h1><p>まず せんちょうが こえに だそう。<br>それから ふたりの もじを おしてね。</p>'+group('せんちょう',m.front,0)+group('かんせいかん',m.back,1)+'<div id="msg" role="status"></div><button type="button" class="primary" data-a="check" disabled>こたえあわせ</button>'+btn('review','ヒントを みなおす','minor')+btn('solve','ときかたを みる','minor'))
}
function evaluatePair(){
 if(picks[0]===m.k&&picks[1]===m.k)return win()
 const same=picks[0]===picks[1]
 document.getElementById('msg').innerHTML='<b>もういちど たしかめよう。</b>'+(same?'<ol>'+m.hints.map(x=>'<li>'+x+'</li>').join('')+'</ol>':'<p>ふたりとも おなじ '+(m.i===2?'ばんごう':'かず')+'を みたかな？</p>')+btn('letters','もじの ひょうに もどる','minor')
}
function win(){
 lastTurn=null;session(null)
 if(!m.b){stamps[m.i]=true;save()}
 const next=stamps.indexOf(false)
 const main=next<0?btn('end','さいごの とびらを あける'):btn('go'+next,'第'+(next+1)+'話へ<br>'+series[next].title)
 paint('win',tag()+art(m.rescue,'yay')+'<div class="tag">「'+m.word+'」　'+(m.b?'おまけ':'ほんぺん')+'クリア！</div><h1>'+m.win+'</h1><p>ふたりで ハイタッチ！</p>'+mark()+(m.b?'<p class="fine">おまけでも ほんぺんの もじは そのままだよ。</p>':'')+'<p>'+(m.b?'つぎは どうする？':m.next)+'</p>'+main+(m.b?'':btn('bonus','おまけで あそぶ<br>'+m.change,'secondary'))+'<div class="solution"><h2>どうやって といた？</h2><p>'+m.ex+'</p></div>'+btn('same',(m.b?'おなじ おまけ':'第'+(m.i+1)+'話の おなじ もんだい')+'を もういちど','minor')+(volatile?'<p>この画面を閉じると記録は消えます。</p>':'')+adults())
}
function end(){
 if(!stamps.every(Boolean))return mapPage()
 paint('end','<div class="tag">さいごの とびら</div><h1>3つの もじを よんでみよう</h1>'+mark()+'<p>せーの！ ふたりで いえたかな？</p>'+btn('open','とびらを あける'))
}
function finale(){
 paint('finale',art(awake+happyBot,'yay')+'<p class="tag">「ひみつ」の とびらが ひらいた！</p><h1>ふたりは うちゅうの<br>めいコンビ！</h1><p>スパークと ロボが くれたのは、<br>ふたりだけの ほしの メダル。</p><div class="medal">'+star+'<b>ぼうけん かんりょう</b></div><p>せんちょう、かんせいかん、ありがとう！</p>'+btn('map','ぼうけんの きろくへ','secondary')+adults())
}
root.addEventListener('click',e=>{
 const el=e.target.closest('button');if(!el||el.disabled)return
 if(e.detail>0&&((viewName==='cover'&&performance.now()-lastChange<360)||(viewName==='show'&&performance.now()-lastChange<280)))return
 const pair=el.dataset.pick
 if(pair){
   const j=+pair[0];picks[j]=+pair[1]
   el.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===el)))
   document.querySelector('#msg').textContent=''
   const ok=picks[0]!=null&&picks[1]!=null
   const check=root.querySelector('[data-a="check"]');check.disabled=!ok
   check.textContent=ok?'「'+m.front[picks[0]]+m.back[picks[1]]+'」で こたえあわせ':'こたえあわせ'
   return
 }
 const a=el.dataset.a
 if(a.startsWith('extra')&&stamps[+a.slice(5)])return intro(+a.slice(5),1)
 if(a.startsWith('go'))return intro(+a.slice(2))
 switch(a){
 case 'resume':resume();break
 case 'pass':if(step===5)quiz();else{step++;cover()}break
 case 'show':show();break
 case 'back':if(step){step--;cover()}break
 case 'check':evaluatePair();break
 case 'review':step=0;cover();break
 case 'letters':step=4;cover();break
 case 'solve':paint('solve',tag()+'<h1>ふたりで たしかめよう</h1><p>'+m.ex+'</p><p>せんちょう、どうやって といた？</p>'+btn('quiz','こたえあわせに もどる')+btn('review','ヒントを みなおす','minor'));break
 case 'quiz':quiz();break
 case 'same':intro(m.i,m.b);break
 case 'bonus':intro(m.i,1);break
 case 'end':end();break
 case 'open':finale();break
 case 'map':mapPage();break
 }
})
document.querySelector('#map').onclick=mapPage
document.querySelector('#home').href='index.html'+location.search
function boot(){
 let last
 try{last=JSON.parse(sessionStorage.getItem(storageKey+'.turn'))}catch{}
 const params=new URLSearchParams(location.search),want=Number(params.get('episode'))-1, extra=params.get('bonus')==='1'?1:0
 if(last&&Number.isInteger(last.i)&&series[last.i]&&[0,1].includes(last.b)&&Number.isInteger(last.s)&&last.s>=0&&last.s<6&&(!series[want]||(last.i===want&&last.b===extra))){
   lastTurn=last;locate(last.i,last.b);resume()
 }else if(series[want]&&Number.isInteger(want))intro(want,extra&&stamps[want]?1:0)
 else if(stamps.every(Boolean))mapPage()
 else intro(stamps.indexOf(false))
}
boot()
