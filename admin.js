/* 사장님 관리자 메뉴 — 바닥글 "덕산 뒷고기" 로고를 빠르게 5번 누르거나 주소 끝에 #admin 을 붙이면 열림.
   비밀번호는 원문이 아니라 SHA-256 값만 들어 있음. 숫자 4자리라 마음먹고 풀면 풀리므로,
   여기엔 방문자 숫자만 보여 주고 자세한 통계는 GoatCounter 자체 로그인 화면에서 봄. */
(function(){
const GC=window.DS_GC;                       /* GoatCounter 사이트 코드 (index.html에서 정함) */
const HASH="9aba1f16a04a8a2f114ff5947873dd0715272fa60c359f566a0bcf71ac83668d";
const KEY="dsAdminOk";
const BR={chilgok:"칠곡본점",dongdaegu:"동대구점"};
const br=()=>BR[window.dsBranch]?window.dsBranch:"chilgok";   /* 지금 보고 있는 지점 화면 */
const rows=k=>[["홈페이지 방문","/"+k],["전화 누름","call-"+k],["길찾기 누름","map-"+k]];
const adRows=k=>[["광고 보고 들어옴","ad-"+k],["광고 손님 전화","ad-call-"+k],["광고 손님 길찾기","ad-map-"+k]];
const SRC=[["메타 광고","meta"],["인스타그램","ig"],["페이스북","fb"],["네이버","naver"],["구글","google"],["카카오톡·다음","kakao"],["다른 사이트","etc"],["주소 직접·기타","direct"]];
/* 캠페인: 광고 링크의 utm_campaign 값 → 이름. 같은 광고가 이름·번호 두 가지로 들어와서 합쳐 셈 */
const CMP={chilgok:[["4주년 강아지 광고",["chilgok_4th_dog","120256478408180428"]],["AI춤판 광고(12/14부터 김대리 영상)",["120256479717190428"]]],
           dongdaegu:[["동대구점 광고(김대리 영상)",["120249399534950125","dongdaegu_kimdaeri","dongdaegu"]]]};
/* 새 칸이 생기기 전(12/10~12/17 오전) 숫자. 고정값이라 바뀌지 않음 */
const PAST={chilgok:{t:"12/10~12/17 오전",r:[["홈페이지 방문","230"],["메타 광고(META)","97 (42%)",1],["인스타그램","93 (40%)",1],["페이스북","21 (9%)",1],["주소 직접·기타","17 (7%)",1],["네이버","1",1],["4주년 강아지 광고","193",1],["AI춤판 광고(12/14부터 김대리 영상)","13",1]]},
  dongdaegu:{t:"12/10~12/17 오전",r:[["홈페이지 방문","316"],["메타 광고(META)","166 (53%)",1],["인스타그램","127 (40%)",1],["페이스북","19 (6%)",1],["주소 직접·기타","1",1],["네이버","1",1],["동대구점 광고(김대리 영상)","311",1]]}};
const PER=[["오늘","today"],["7일","week"],["30일","month"],["전체",""]];

const css=`
.adm{position:fixed;inset:0;z-index:200;background:rgba(15,13,13,.72);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px}
.adm .bx{background:#fff;color:#1c1817;border-radius:18px;width:100%;max-width:520px;padding:22px 20px 24px;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.adm h2{font-size:26px;margin:0 0 4px}
.adm p.s{color:#6d6461;font-size:14px;margin:0 0 16px}
.adm .x{float:right;border:0;background:#f6f2ef;border-radius:999px;width:36px;height:36px;font-size:18px;cursor:pointer}
.adm form{display:flex;gap:8px}
.adm input{flex:1;font:inherit;font-size:22px;letter-spacing:6px;padding:10px 14px;border:2px solid #e7dfda;border-radius:12px;text-align:center}
.adm .go{border:0;background:#d71920;color:#fff;font:inherit;font-weight:700;border-radius:12px;padding:0 18px;cursor:pointer}
.adm .err{color:#d71920;font-size:14px;min-height:20px;margin-top:6px}
.adm .tabs{display:flex;gap:6px;margin:4px 0 12px}
.adm .tabs button{flex:1;border:1px solid #e7dfda;background:#fff;border-radius:999px;padding:8px 0;font:inherit;font-size:14px;cursor:pointer}
.adm .tabs button[aria-pressed=true]{background:#151313;color:#fff;border-color:#151313}
.adm table{width:100%;border-collapse:collapse;font-size:15px}
.adm td{padding:10px 4px;border-bottom:1px solid #eee}
.adm td.n{text-align:right;font-weight:900;font-size:20px;font-variant-numeric:tabular-nums}
.adm tr.big td{font-size:17px}.adm tr.big td.n{font-size:26px;color:#d71920}
.adm .btn{display:block;text-align:center;text-decoration:none;background:#d71920;color:#fff;font-weight:700;border-radius:14px;padding:14px;margin-top:16px}
.adm .btn.g{background:#f6f2ef;color:#1c1817;border:0;width:100%;font:inherit;font-weight:700;cursor:pointer}
.adm .h3{font-size:16px;margin:18px 0 4px;color:#6d6461}
.adm tr.sub td{font-size:14px;color:#4a4341}.adm tr.sub td.n{font-size:16px}
.adm .note{font-size:13px;color:#6d6461;margin-top:14px;line-height:1.55}
`;
let root,period="today";

function open(){
  if(root)return;
  const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  root=document.createElement("div");root.className="adm";root.setAttribute("role","dialog");root.setAttribute("aria-label","관리자 메뉴");
  document.body.appendChild(root);
  root.addEventListener("click",e=>{if(e.target===root||e.target.closest(".x"))close()});
  addEventListener("keydown",esc);
  let ok=false;try{ok=sessionStorage.getItem(KEY)==="1"}catch(e){}
  ok?panel():lock();
}
function esc(e){if(e.key==="Escape")close()}
function close(){if(!root)return;root.remove();root=null;removeEventListener("keydown",esc);if(location.hash==="#admin")history.replaceState(null,"",location.pathname)}

async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}

function lock(){
  root.innerHTML=`<div class="bx"><button class="x" type="button" aria-label="닫기">✕</button><h2>관리자</h2><p class="s">비밀번호를 넣어 주세요.</p>
  <form><input type="password" inputmode="numeric" autocomplete="off" maxlength="12" aria-label="비밀번호"><button class="go">확인</button></form><div class="err" aria-live="polite"></div></div>`;
  const f=root.querySelector("form"),i=root.querySelector("input");i.focus();
  f.addEventListener("submit",async e=>{e.preventDefault();
    if(await sha("duksan-admin:"+i.value.trim())===HASH){try{sessionStorage.setItem(KEY,"1")}catch(_){}panel()}
    else{root.querySelector(".err").textContent="비밀번호가 다릅니다.";i.select()}});
}

function today(){return new Date(Date.now()+9*36e5).toISOString().slice(0,10)} /* 한국 날짜 */
async function count(path){
  let q=period==="today"?"?start="+today():period?"?start="+period:"";
  const p=path==="TOTAL"?"TOTAL":encodeURIComponent(path);
  try{const r=await fetch(`https://${GC}.goatcounter.com/counter/${p}.json${q}`);
    if(r.status===404)return "0";if(!r.ok)return "?";const j=await r.json();return j.count||"0"}
  catch(e){return "?"}
}

function panel(){
  let skip=false;try{skip=localStorage.getItem("skipgc")==="t"}catch(e){}
  root.innerHTML=`<div class="bx"><button class="x" type="button" aria-label="닫기">✕</button><h2>${BR[br()]} 방문자 집계</h2>
  <p class="s">${BR[br()]} 화면을 연 손님 수와 버튼 누른 횟수입니다.</p>
  <div class="tabs">${PER.map(p=>`<button type="button" data-p="${p[1]}" aria-pressed="${p[1]===period}">${p[0]}</button>`).join("")}</div>
  <table><tbody>${rows(br()).map((r,i)=>`<tr${i?"":' class="big"'}><td>${r[0]}</td><td class="n" data-c="${r[1]}">…</td></tr>`).join("")}</tbody></table>
  <h3 class="h3">그중 메타 광고로 온 손님</h3>
  <table><tbody>${adRows(br()).map((r,i)=>`<tr${i?"":' class="big"'}><td>${r[0]}</td><td class="n" data-c="${r[1]}">…</td></tr>`).join("")}</tbody></table>
  <h3 class="h3">어디서 들어왔나 (유입처)</h3>
  <table><tbody id="admSrc">${SRC.map(r=>`<tr data-s="${r[1]}"><td>${r[0]}</td><td class="n">…</td></tr>`).join("")}</tbody></table>
  <h3 class="h3">어떤 광고에서 (캠페인)</h3>
  <table><tbody id="admCmp">${(CMP[br()]||[]).map(r=>`<tr data-k="${r[1].join(",")}"><td>${r[0]}</td><td class="n">…</td></tr>`).join("")}</tbody></table>
  ${PAST[br()]?`<h3 class="h3">지난 기록 (${PAST[br()].t}, GoatCounter에서 옮겨 적음)</h3>
  <table><tbody>${PAST[br()].r.map((r,i)=>`<tr${r[2]?' class="sub"':''}><td>${r[0]}</td><td class="n">${r[1]}</td></tr>`).join("")}</tbody></table>`:""}
  <a class="btn" href="https://${GC}.goatcounter.com/?filter=${encodeURIComponent("/"+br())}" target="_blank" rel="noopener">자세히 보기 (어디서 들어왔는지 · 시간대)</a>
  <button class="btn g" type="button" id="admSkip">${skip?"이 휴대폰 다시 집계에 넣기":"이 휴대폰은 집계에서 빼기"}</button>
  <p class="note">· 숫자는 최대 4시간 늦게 바뀝니다.<br>· "자세히 보기"는 GoatCounter에 사장님 이메일로 로그인해야 보입니다. 위 유입처·캠페인 숫자는 12월 17일부터 셉니다. 그 전 숫자는 "지난 기록"에 적어 두었습니다.<br>· "메타 광고로 온 손님"은 광고 링크에 광고 표시(utm_medium=paid)를 붙인 뒤부터 셉니다.<br>· 전화·길찾기 누른 횟수는 메타 광고 관리자에도 전달됩니다(메타 픽셀). 광고 관리자 열 맞춤에서 "연락하기·위치 찾기"로 볼 수 있습니다.<br>· 손님 이름·전화번호 같은 개인정보는 모으지 않습니다.</p></div>`;
  root.querySelectorAll("[data-p]").forEach(b=>b.addEventListener("click",()=>{period=b.dataset.p;panel()}));
  root.querySelector("#admSkip").addEventListener("click",()=>{try{skip?localStorage.removeItem("skipgc"):localStorage.setItem("skipgc","t")}catch(e){}panel()});
  root.querySelectorAll("[data-c]").forEach(async td=>{td.textContent=await count(td.dataset.c)});
  const k=br(),num=v=>+String(v).replace(/[^0-9]/g,"")||0;
  Promise.all(SRC.map(r=>count("src-"+k+"-"+r[1]))).then(vs=>{const n=vs.map(num),t=n.reduce((a,b)=>a+b,0);
    root&&root.querySelectorAll("#admSrc tr").forEach((tr,i)=>{tr.querySelector(".n").textContent=vs[i]==="?"?"?":n[i]+(t?` (${Math.round(n[i]/t*100)}%)`:"");if(!n[i]&&vs[i]!=="?")tr.style.opacity=".45"})});
  root.querySelectorAll("#admCmp tr").forEach(async tr=>{const vs=await Promise.all(tr.dataset.k.split(",").map(c=>count("cmp-"+k+"-"+c)));
    const t=vs.map(num).reduce((a,b)=>a+b,0);tr.querySelector(".n").textContent=vs.includes("?")?"?":t;if(!t&&!vs.includes("?"))tr.style.opacity=".45"});
}

window.dsAdminOpen=open;
open();
})();
