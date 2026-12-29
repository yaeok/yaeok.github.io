const start=(w,h)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'
const spark=start(104,78)+'<path fill="#183550" d="M20 3h12v12h10v9h20V15h10V3h12v21h10v10h8v21H84v10H73v10H62V63H42v12H31V65H20V55H2V34h8V24h10Z"/><path fill="#56ddd2" d="M24 8h4v11h10v9h28v-9h10V8h4v20h10v10h8v13H80v9H24v-9H6V38h8V28h10Z"/><path fill="#183550" d="M24 35h11v11H24zm45 0h11v11H69z"/><path fill="white" d="M39 30h18v5H39z"/></svg>'
const star=start(40,40)+'<path fill="#ffce57" stroke="#183550" stroke-width="2.4" stroke-linejoin="round" d="m20 2 5.4 11.3 12.4 2-9 8.8 2.3 12.5L20 31 8.9 36.6l2.3-12.5-9-8.8 12.4-2Z"/></svg>'
const icons=[
'<path fill="#ffd473" d="M28 5A20 20 0 1 0 47 31a20 20 0 0 1-19-26Z"/>',
'<circle cx="26" cy="25" r="16" fill="#70dfd3"/><ellipse cx="26" cy="25" rx="26" ry="6" fill="none" transform="rotate(-26 26 25)"/>',
'<circle cx="26" cy="25" r="13" fill="#ffab79"/><path d="M26 2v5m0 36v5M3 25h5m36 0h5M10 9l4 4m24 24 4 4M10 41l4-4m24-24 4-4"/>'
].map(i=>start(52,50)+'<g stroke="#183550" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+i+'</g></svg>')
const bot=start(60,60)+'<g stroke="#183550" stroke-width="3.2" stroke-linejoin="round"><path fill="#ffd266" d="M30 6v15M17 49v9m26-9v9M4 30v10m52-10v10"/><circle cx="30" cy="6" r="4" fill="#ff9964"/><rect x="10" y="15" width="40" height="34" rx="8" fill="#ffd164"/><path d="M20 25v8m20-8v8M25 40h10"/></g></svg>'
const boss=start(80,68)+'<path fill="#ed6a7b" stroke="#183550" stroke-width="4" d="M3 6l20 11 17-8 17 8L77 6v27l-8 10v14H54v-8H26v8H11V43L3 33Z"/><path stroke="#183550" stroke-width="6" d="M18 23l13 8m31-8-13 8M34 40h12"/></svg>'
const cell=start(46,29)+'<path fill="#e2f7f6" stroke="#183550" stroke-width="2.5" d="M2 3h37v7h5v9h-5v7H2Z"/><path fill="#0ca7a0" d="M6 7h7v15H6zm11 0h7v15h-7zm11 0h7v15h-7z"/></svg>'
const planets=['つき','わのほし','たいよう']
const shieldLight=[7,9,11], routes=[[0,1],[0,2],[1,2]]
const awake=spark.replace(/<path fill="#183550" d="M24 35.*$/, '<path d="M22 45l7-7 7 7m31 0 7-7 7 7M44 48q8 12 16 0" fill="none" stroke="#153550" stroke-width="5"/><path fill="#ff8c84" d="M19 48h13v5H19zm53 0h13v5H72z"/></svg>')
const asleep=spark.replace(/<path fill="#183550" d="M24 35.*$/, '<path d="M24 43h13m29 0h13" stroke="#183550" stroke-width="4"/></svg>')
const happyBot=bot.replace('M20 25v8m20-8v8M25 40h10','M16 31l5-5 5 5m8 0 5-5 5 5M24 37q6 9 12 0')
const series=[
 {title:'スパークを たすけよう！',art:asleep,rescue:awake,skill:'くり上がりと ひき算',story:'ねむっている スパークに とどくように、ほしを ねんりょうにして とびたとう。',win:'スパークが おきたよ！',next:'「ありがとう！ ロボが まってるよ。いっしょに いこう！」',labels:['8こ','9こ','10こ'],front:['に','ひ','う'],back:['じ','かり','み'],variants:[
 [8,1,'8＋7＝15。7から2を もらうと 10＋5。わのほしへ いくのに 6こ つかうよ。15−6＝9。','ほしを 1こ へらそう'],
 [7,2,'7＋7＝14。つきへ いくのに 4こ つかうよ。14−4＝10。','せんちょうの ほしが 1こ すくないよ。']
 ]},
 {title:'ロボに でんちを とどけよう！',art:bot,rescue:happyBot,skill:'同じ数ずつ わける',story:'スパークが みつけた ロボは でんちぎれ。みんなを うごかして かえりみちを さがそう。',win:'ピッ、ピッ！ ロボが あるいたよ！',next:'「かえりみちを ボスが ふさいでる！ ぼくらの ひかりを あわせよう。」',labels:['4こ','6こ','8こ'],front:['み','そ','は'],back:['らい','ら','な'],variants:[
 [4,0,'ロボ 4たいに 2こずつ。2＋2＋2＋2＝8。のこりは 12−8＝4。','ロボを 1たい へらそう'],
 [3,1,'ロボ 3たいに 2こずつ。2＋2＋2＝6。のこりは 12−6＝6。','ロボが 1たい すくないよ。']
 ]},
 {title:'ボスの たてを やぶれ！',art:boss,rescue:awake+happyBot,skill:'ぴったりの 和を探す',story:'2つの ひかりで みちを ひらこう。たてと おなじ つよさに なる ペアは どれかな？',win:'たてが われた！ みんなで かえれたよ！',next:'「おかえり、せんちょう！ 3つの もじを あつめたら さいごの とびらを あけよう。」',labels:['1ばん','2ばん','3ばん'],front:['な','つ','ほ'],back:['み','ばさ','し'],variants:[
 [18,1,'1ばんは 7＋9＝16。2ばんは 7＋11＝18。3ばんは 9＋11＝20。18は 2ばん。','たての つよさを ＋2'],
 [20,2,'たては 18＋2＝20。わのほしと たいようの 9＋11＝20。3ばんだよ。','たての つよさが 2ふえたよ。']
 ]}
]
function mission(i,b=0){
 const m=series[i], [n,k,math,change]=m.variants[b]
 const word=m.front[k]+m.back[k],ex=math+' '+m.labels[k]+'の「'+m.front[k]+'」と「'+m.back[k]+'」で「'+word+'」！'
 const art=(content,label,cls)=>'<div class="art '+cls+'" role="img" aria-label="'+label+'">'+content+'</div>'
 const stars=v=>art(star.repeat(v)+'<i></i>'.repeat(10-v),'ほし。うえに5こ、したに'+(v-5)+'こ','rack')
 const table=(items)=>'<div class="list">'+items.map(([ic,t,v])=>'<div>'+ic+'<span>'+t+'</span><b>'+v+'</b></div>').join('')+'</div>'
 const map=(nums,order)=>table(order.map(j=>[icons[j],planets[j],nums[j]]))
 const lights=map(shieldLight,[0,1,2])

 const parts=[
 ()=>[
 ['ほしは いくつ？','「こっちは ○こ。そっちは？」<br>ふたりの ほしを あわせよう。',stars(n)],
 ['星を数えて伝えよう','「こっちは何こ。合わせると？」<br>迷ったら「あといくつで10？」',stars(7)],
 ['どこへ いく？','ふたりの かずに あう ほしを<br>こえで おしえてね。',map(['14こ','15こ','16こ'],[0,1,2])],
 ['星をいくつ使う？','「了解、船長！ 集めた星は何こ？」<br>行き先までに使う数を伝えよう。',map(['4こ','6こ','8こ'],[2,0,1])]
 ],
 ()=>[
 ['ロボは なんたい？','かずを つたえて きこう。<br>「でんちは いくつ ある？」',art(bot.repeat(n),'ロボが'+n+'たい','bots')],
 ['電池は何こ？','「ロボは何体？ 手元の電池は<br>○こ。あげるのは何こ？」',art(cell.repeat(12),'でんちは うえに6こ、したに6こ','cells')],
 ['でんちを いくつ つかう？','ロボ 1たいに 2こずつ。<br>いくつ いるか つたえてね。',art('1たい　←'+cell+cell,'ロボ1たいに電池2こ','bots')],
 ['残りの電池を伝えよう','「ロボに何こ渡す？」と聞いて、<br>残る数を一緒に考えよう。','<div class="sum">12 − つかう数 ＝ ？</div>']
 ],
 ()=>[
 ['たての つよさは？','すうじを つたえて きこう。<br>「ひかりの つよさは？」','<div class="sum">'+boss+n+'</div>'],
 ['光の強さを伝えよう','星の名前と強さを読んで伝えよう。<br>「何度でも聞いてね」',lights],
 ['どの ペアで たたかう？','あわせて '+n+'の ペアは なんばん？<br>ききなおしても いいよ。',table(routes.map(([x,y],j)=>['<span class="duo">'+icons[x]+icons[y]+'</span>','<span class="sr">'+planets[x]+'と'+planets[y]+'</span>',(j+1)+'ばん']))],
 ['作戦を確かめよう','船長のペアの星を聞き、強さを<br>もう一度伝えよう。ぴったりかな？',lights]
 ]
 ][i]()
 parts.push(['はじめの もじを よもう', ['つかった ほしを ひいてね。','のこった でんちの かずで','えらんだ ペアの ばんごうで'][i]+'<br>'+['のこりの もじを いおう。','もじを みつけて いおう。','もじを みつけて いおう。'][i]+'<br>あいての もじと つなげよう。',table(m.labels.map((v,j)=>['',v,m.front[j]]))])
 parts.push(['後ろの文字だけを読もう',['残った星','残った電池','ペアの番号'][i]+'を聞いて、自分の文字だけ伝えよう。<br>「船長、合言葉は？」と聞いて待とう。',table(m.labels.map((v,j)=>['',v,m.back[j]]))])
 const hints=[['ふたりの ほしは いくつ？ 10を つくってみよう。','その ほしまで いくつ つかう？','あわせた かずから つかった かずを ひこう。'],['ロボは なんたい？','1たいに 2こずつ。2を たしてみよう。','12から くばった かずを ひこう。'],['たての すうじを もういちど みよう。','ふたつずつ たしてみよう。','ぴったりの ペアの ばんごうは？']][i]
 return {...m,i,b,n,k,math,word,ex,change,parts,hints}
}
const storageKey='oyako.stars.v2'
const reading=()=>{try{const a=JSON.parse(localStorage.getItem(storageKey));if(Array.isArray(a))return series.map((_,i)=>a[i]===true)}catch{} return series.map(()=>false)}
const noteLink='https://note.com/astrorush_app'
function adults(){
 const source=new URLSearchParams(location.search).get('utm_source')
 const id=['note','instagram','threads','youtube'].includes(source)?'oyako01-'+source:'oyako01'
 return '<aside class="adults"><h2>保護者の方へ</h2><p>次の親子ミッションのお知らせは公式noteで。感想もお待ちしています。</p><a href="'+noteLink+'">公式noteを見る ↗</a><p>ひとりで遊ぶなら、正解でビームを撃つ算数RPGもあります。親子の協力問題はこのページ限定です。</p><a href="https://apps.apple.com/jp/app/id6839540250?pt=127106087&amp;ct='+id+'&amp;mt=8">App Storeでアストロラッシュを見る ↗</a></aside>'
}
if(typeof module!=='undefined')module.exports={mission,series,awake,happyBot,star,icons}
