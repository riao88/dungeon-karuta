/* 英語・韓国語の表示。日本語の画面を元に、出てきた文字をその場で置きかえる */
(()=>{
let L;try{L=localStorage.getItem('karuta-lang')}catch{}
if(!['ja','en','ko'].includes(L)){const n=(navigator.language||'ja').toLowerCase();L=n.startsWith('ko')?'ko':n.startsWith('en')?'en':'ja'}
const I=L==='ko'?1:0,DT={
'ダンジョンかるた':['Dungeon Karuta','던전 카루타'],
'あそぶ':['Play','플레이'],'みんなで':['Versus','같이하기'],'読み手':['Reader','읽기'],'一覧':['List','목록'],
'上の句が1文字ずつ出るよ。対になる札を、わかった瞬間にタップ！':['A picture opens up piece by piece. Tap the card with its name as soon as you know it!','그림이 조금씩 열려요. 알아챈 순간 이름 카드를 탭하세요!'],
'場に出す札':['Cards on the table','펼칠 카드'],'画面いっぱい':['Fill the screen','화면 가득'],'全部ならべる':['Show all','전부 펼치기'],
'相手':['Opponent','상대'],'ひとりで練習':['Practice alone','혼자 연습'],'CPU よわい':['CPU: Easy','CPU 쉬움'],'CPU ふつう':['CPU: Normal','CPU 보통'],'CPU つよい':['CPU: Hard','CPU 어려움'],
'はじめる':['Start','시작'],
'お手つきは2秒お休み。同じ札で2回まちがえると、その札は取れないよ。なかなか取れないときは、7秒でヒント、12秒から答えが1文字ずつ出るよ。最後の1枚になったら、場にない札も読まれるから気をつけて！':['A wrong tap locks you out for 2 seconds. Miss twice on the same card and you lose it. Stuck? A hint appears after 7 seconds, and the answer is spelled out from 12 seconds. Once only one card is left, cards that are no longer on the table are called too, so be careful!','틀리면 2초 동안 쉬어요. 같은 카드에서 두 번 틀리면 그 카드는 가져갈 수 없어요. 막히면 7초 뒤에 힌트가, 12초부터는 정답이 조금씩 나와요. 마지막 한 장이 남으면 이미 없는 카드도 나오니 조심하세요!'],
'やめる':['Quit','그만'],
'なまえ':['Name','이름'],'例：ララフェル':['e.g. Lalafell','예: 라라펠'],'部屋を作る':['Create a room','방 만들기'],'または':['or','또는'],'部屋番号':['Room number','방 번호'],'4けたの数字':['4 digits','숫자 4자리'],'部屋に入る':['Join the room','방 들어가기'],
'招待リンクをコピー':['Copy invite link','초대 링크 복사'],'コピーしたよ！':['Copied!','복사했어요!'],'下のリンクを長押ししてコピーしてね':['Press and hold the link below to copy it','아래 링크를 길게 눌러 복사하세요'],
'みんなで始める':['Start the match','다 같이 시작'],'部屋を作った人が始めるのを待ってるよ。':['Waiting for the host to start.','방장이 시작하기를 기다리고 있어요.'],'部屋を出る':['Leave the room','방 나가기'],
'紙の札で遊ぶとき用。読み手がこの画面を見て読み上げてね。':['For playing with paper cards. The reader reads this screen aloud (in Japanese).','종이 카드로 놀 때 써요. 읽는 사람이 이 화면을 보고 읽어 주세요 (일본어).'],
'前へ':['Back','이전'],'次へ':['Next','다음'],'答えを見る':['Show answer','정답 보기'],'答えをかくす':['Hide answer','정답 숨기기'],'まぜ直して最初から':['Shuffle and restart','다시 섞기'],
'印刷してリアルかるた':['Print real cards (Japanese)','인쇄해서 진짜 카드로 (일본어)'],
'点線で切るだけで遊べる札のPDF。青が読み札、赤が取り札だよ。読み札には答えと読みがなも小さく入ってる。':['PDF cards to cut along the dotted lines. Blue cards are read aloud, red cards are grabbed. The printed cards are in Japanese.','점선을 따라 자르면 되는 카드 PDF예요. 파란색은 읽는 카드, 빨간색은 잡는 카드예요. 카드는 일본어로 되어 있어요.'],
'全部入り':['Full set','전체'],
'家のプリンターで、A4の厚紙に「実際のサイズ（100%）」で印刷してね。お店やコンビニなどの有料プリントと、販売や材料費の受け取りは、スクエニの利用条件で禁止されてるよ。':['Print at home on thick A4 paper at actual size (100%). Square Enix\'s terms do not allow paid print services, selling the cards, or collecting money for materials.','집 프린터로 두꺼운 A4 용지에 "실제 크기(100%)"로 인쇄하세요. 유료 인쇄 서비스, 판매, 재료비 받기는 스퀘어 에닉스 이용 조건에서 금지되어 있어요.'],
'切らない一覧表のPDF':['One-page-style list PDF (Japanese)','자르지 않는 목록 PDF (일본어)'],
'さがす':['Search','찾기'],'例：霊殿、れいでん、アムダプール':['e.g. Amdapor, Library','예: 암다포르, 도서관'],'見つからなかったよ。':['Nothing found.','찾지 못했어요.'],
'ファンが作った非公式・無料のページです。':['A free, unofficial fan-made page.','팬이 만든 비공식 무료 페이지입니다.'],
'新生':['A Realm Reborn','신생'],'蒼天':['Heavensward','창천'],'紅蓮':['Stormblood','홍련'],'漆黒':['Shadowbringers','칠흑'],'暁月':['Endwalker','효월'],'黄金':['Dawntrail','황금'],'アライアンスレイド':['Alliance Raids','연합 레이드'],'キャラ名':['Characters','캐릭터'],'キャラ名（かんたん）':['Characters (easy)','캐릭터 (쉬움)'],
'入れる札':['Cards to include','넣을 카드'],'(Hard)の札も':['Include (Hard)','(어려움)도 넣기'],'今は使えません':['Not available','지금은 사용할 수 없어요'],'1つ以上選んでね':['Pick at least one','하나 이상 고르세요'],'全部はずす':['Clear all','전부 해제'],'全部えらぶ':['Select all','전부 선택'],
'最後の1枚！ ちがう札も読まれるよ':['Last card! Watch out for decoys','마지막 한 장! 가짜 문제도 나와요'],'空札！ 場にない札だった':['Decoy! That card was already gone','가짜! 이미 없는 카드였어요'],'お手つき！ 次は1回休み':['Wrong! You sit out the next one','틀렸어요! 다음 한 번 쉬기'],'1回休み…':['Sitting this one out…','한 번 쉬는 중…'],'1回休みの間に読まれちゃった…':['It was called while you sat out…','쉬는 동안 나와 버렸어요…'],
'よーい…':['Ready…','준비…'],'お手つき2回！ CPUの札に…':['Two misses! The CPU gets it…','두 번 틀림! CPU가 가져갔어요…'],'お手つき2回！ 正解は光ってる札':['Two misses! The answer is highlighted','두 번 틀림! 정답은 빛나는 카드'],'お手つき2回！ この札はお休み':['Two misses! Sit this one out','두 번 틀림! 이번 카드는 쉬어요'],'お手つき！ 2秒お休み':['Wrong! Locked for 2 seconds','틀렸어요! 2초 쉬기'],
'自己ベスト！':['New best!','최고 기록!'],'おつかれさま！':['Well done!','수고했어요!'],'あなたの勝ち！':['You win!','이겼어요!'],'CPUの勝ち…':['The CPU wins…','CPU가 이겼어요…'],'引き分け！':['A draw!','무승부!'],
'取った札':['Cards taken','가져온 카드'],'お手つき':['Misses','틀린 횟수'],'平均秒数':['Average seconds','평균 초'],'1文字で取った':['First-glimpse grabs','첫 조각에 성공'],'おさらい':['Review','복습'],'もう一回':['Play again','한 번 더'],'苦手だけ練習':['Practise misses','틀린 것만 연습'],'設定にもどる':['Back to settings','설정으로'],
'なまえを入れてね。':['Please enter a name.','이름을 입력하세요.'],'部屋番号は4けたの数字だよ。':['The room number is 4 digits.','방 번호는 숫자 4자리예요.'],'つないでるよ…':['Connecting…','연결 중…'],'接続が切れたよ。もう一度入ってね。':['Disconnected. Please join again.','연결이 끊겼어요. 다시 들어오세요.'],
'通信できなかったよ。もう一度試してね。':['Could not connect. Please try again.','연결하지 못했어요. 다시 시도하세요.'],'通信の準備ができなかったよ。ページを読み直してね。':['Could not set up the connection. Please reload the page.','통신 준비에 실패했어요. 페이지를 새로고침하세요.'],
'その番号の部屋につながらなかったよ。番号と、部屋主がページを開いてるかを確かめてね。':['Could not reach that room. Check the number and that the host still has the page open.','그 방에 연결하지 못했어요. 번호와 방장이 페이지를 열어 두었는지 확인하세요.'],
'番号がほかの部屋とかぶったよ。もう一度押してね。':['That room number was taken. Please press again.','방 번호가 겹쳤어요. 다시 눌러 주세요.'],'通信できなかったよ。電波を確かめて、もう一度試してね。':['Could not connect. Check your signal and try again.','연결하지 못했어요. 인터넷 상태를 확인하고 다시 시도하세요.'],'この部屋は満員だよ。':['This room is full.','방이 가득 찼어요.'],
'部屋主':['Host','방장'],'部屋主が見つからないよ。番号を確かめるか、少し待ってね。':['The host is missing. Check the number or wait a moment.','방장을 찾을 수 없어요. 번호를 확인하거나 잠시 기다리세요.'],
'だれも取れなかった…':['Nobody took a card…','아무도 가져가지 못했어요…'],'だれも取れなかった！':['Nobody got it!','아무도 못 가져갔어요!'],'判定中…':['Checking…','판정 중…'],'だれか':['Someone','누군가'],'ななし':['No name','이름 없음'],'ぬけた人':['Left','나간 사람']};
const t1=s=>DT[s]?.[I]??s;
const RL=[[/^(.+)（(\d+)）$/,m=>`${t1(m[1])} (${m[2]})`],[/^(\d+)枚ずつ$/,m=>[`${m[1]} at a time`,`${m[1]}장씩`][I]],[/^全部で(\d+)枚$/,m=>[`${m[1]} cards in total`,`모두 ${m[1]}장`][I]],[/^A4で(\d+)枚$/,m=>[`${m[1]} A4 sheets`,`A4 ${m[1]}장`][I]],
[/^この設定の自己ベスト：(\d+)枚、平均([\d.]+)秒$/,m=>[`Your best with these settings: ${m[1]} cards, ${m[2]} s on average`,`이 설정의 최고 기록: ${m[1]}장, 평균 ${m[2]}초`][I]],
[/^取った (\d+)　のこり (\d+)$/,m=>[`Taken ${m[1]} · Left ${m[2]}`,`획득 ${m[1]} · 남은 카드 ${m[2]}`][I]],[/^あなた (\d+)(?: ／ (.+))?　のこり (\d+)$/,m=>[`You ${m[1]}${m[2]?' / '+m[2]:''} · Left ${m[3]}`,`나 ${m[1]}${m[2]?' / '+m[2]:''} · 남은 카드 ${m[3]}`][I]],
[/^ヒント：(.+)のダンジョン$/,m=>[`Hint: ${t1(m[1])}`,`힌트: ${t1(m[1])} 던전`][I]],[/^ヒント：([^]+)$/,m=>['Hint: ','힌트: '][I]+t1(m[1])],
[/^1文字で取った！ ([\d.]+)秒$/,m=>[`First glimpse! ${m[1]} s`,`첫 조각에 성공! ${m[1]}초`][I]],[/^取った！ ([\d.]+)秒$/,m=>[`Got it! ${m[1]} s`,`잡았다! ${m[1]}초`][I]],[/^CPUが「(.+)」を取った$/,m=>[`The CPU took ${m[1]}`,`CPU: ${m[1]}`][I]],[/^(.+)さんが取った ([\d.]+)秒$/,m=>[`${m[1]} got it ${m[2]} s`,`${m[1]} 님이 잡았어요 ${m[2]}초`][I]],
[/^いる人（(\d+)人）$/,m=>[`Players (${m[1]})`,`참가자 (${m[1]}명)`][I]],[/^(.+)（あなた）$/,m=>[`${m[1]} (you)`,`${m[1]} (나)`][I]],[/^(\d+)枚 ?(部屋主)?$/,m=>[`${m[1]} cards`,`${m[1]}장`][I]+(m[2]?' · '+t1(m[2]):'')],
[/^優勝：(.+)（(\d+)枚）！$/,m=>[`Winner: ${m[1].replace(/、/g,', ')} (${m[2]} cards)!`,`우승: ${m[1].replace(/、/g,', ')} (${m[2]}장)!`][I]],[/^部屋 (\d+) に招待されてるよ。「部屋に入る」を押してね。$/,m=>[`You are invited to room ${m[1]}. Press "Join the room".`,`방 ${m[1]}에 초대받았어요. "방 들어가기"를 누르세요.`][I]],
[/^(.+！|.+…) 自己ベスト！$/,m=>t1(m[1])+' '+t1('自己ベスト！')]];
const RLs=RL.slice(1).concat([RL[0]]);
const tr=s=>{if(L==='ja'||!s)return s;const k=s.trim();if(!/[ぁ-んァ-ヶ一-龥（]/.test(k))return s;let o=DT[k]?.[I];if(o==null)for(const[r,f]of RLs){const m=k.match(r);if(m){o=f(m);break}}return o==null?s:s.replace(k,()=>o)};
window.LANG=L;window.tr=tr;
if(L==='ja')return;
document.documentElement.lang=L;document.title=tr(document.title);
const one=n=>{if(n.nodeType===3){if(n.parentElement?.closest('[data-nt],script,style'))return;const v=tr(n.data);if(v!==n.data)n.data=v}else if(n.nodeType===1&&!/^(SCRIPT|STYLE)$/.test(n.tagName)){for(const a of['placeholder','aria-label'])if(n.hasAttribute(a)){const o=n.getAttribute(a),v=tr(o);if(v!==o)n.setAttribute(a,v)}n.childNodes.forEach(one)}};
new MutationObserver(r=>{for(const m of r)m.type==='characterData'?one(m.target):m.addedNodes.forEach(one)}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
})();
