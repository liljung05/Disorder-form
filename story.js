/* 이야기 · 일곱 사람의 장
   교수님 피드백(2026-11): 공공데이터는 짧게, 당사자의 말을 주인공으로. 강한 연출은 각 장에 들어설 때만.
   장 구성: 암전(이름) → 연출(3D 후처리 + 큰 인용) → 숫자(필요한 만큼만) → 당사자의 말(스크롤 내내 질환의 결로 일그러진다)
   ─ 인용은 원작 취재록(당사자 7명, 2026-11 서면 인터뷰)에서 맞춤법만 다듬어 그대로 옮겼다.
   ─ 강박장애·주요우울장애는 이 작업이 쓴 16개 측정 질환에 없다. 숫자를 지어내지 않는다.
     우울장애 장의 숫자와 형태는 가까운 질환(기분부전장애)의 것을 빌렸고, 화면에 그렇게 적는다.
   ─ 글자 연출의 규칙(어느 질환이 어떻게 일그러지는가)은 편집자의 해석이다. */
(() => {
  'use strict';
  const host = document.querySelector('.story');
  if (!host) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const DATA = window.DISORDERS, idx = id => DATA.findIndex(d => d.id === id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stageEl = $('#stage'), root = document.documentElement;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 장 데이터 ---------- */
  const CH = [
    { fx: 'scatter', who: 'ADHD', data: 'adhd', intro: '디자인과 학생. 이곳저곳 돌아다니는 것과 노래 듣는 것을 좋아한다.',
      cue: '입시 중, 10분마다 다른 생각으로 샜다. 집은 늘 어질러져 있었다.',
      big: '그냥 의지로 버티려고 했는데, 사실 스트레스만 받고 실패해 왔습니다.', bigTag: '도움을 받기 전에는',
      helper: null, hand: '혼자. “도저히 안 되겠어서” 병원에 갔다.', after: '매우 심한 ADHD로 진단받고 약을 처방받았다.',
      lead: '이 당사자의 외가는 대부분이 ADHD다. 진단 전까지 어머니는 이 사람을 일부러 집을 어지르고 말을 흘려듣는 아이로 여겼다. 실제로는 그냥 잊어버리는 것이었다.',
      voices: [['어릴 때 주변에서 검사받아 보라고 했는데, 부모님께서 시선이 의식되어 안 했다고 합니다.', '병원을 미룬 이유'],
               ['알게 되고 나서는 어머니도 안도하시고, 약 먹고 호전되어서 그런 건 없어졌습니다.', '진단 후']],
      fxNote: '글자가 가장자리에서 제멋대로 흘러가고 색이 갈라진다. 화면은 쉬지 않고 흔들린다.' },
    { fx: 'ortho', who: '강박장애', data: null, borrow: 'gad', intro: '미대 입시를 준비한다. 좋아하는 건 “잘 모르겠다”고 했다.',
      cue: '정해 둔 도구의 위치와 간격이 흐트러지면 다른 일을 할 수 없었다.',
      big: '그냥 딱딱 맞춰서 살았습니다.', bigTag: '도움을 받기 전에는',
      helper: '상담 선생님', hand: '청소년 심리상담에서 만난 상담 선생님이 병원 방문을 권했다.', after: '병원에 다니게 됐고, 진단을 통해 가족도 알게 됐다.',
      voices: [['그냥 진단받는 것이 두려웠습니다. 확정이 나게 되는 거잖아요, 제가 정신병자라고.', '도움을 미룬 이유'],
               ['제가 이러이러한 증상이 있다고 그냥 말하면, 저를 이상하게 여겨서 화가 났습니다.', '털어놓았을 때']],
      fxNote: '흐트러진 글자는 격자 칸 단위로만 움직이고, 가운데에 오면 제자리에 딱 맞춰진다.' },
    { fx: 'loops', who: '범불안장애', data: 'gad', intro: '공기업 취업을 준비한다. 취미는 게임.',
      cue: '화재 기사를 본 뒤, 외출했다가 불안해서 집에 돌아가 확인하기를 여덟 번 반복했다.',
      big: '제 불안을 드러냈을 때 사람들의 반응이 두렵잖아요. 떠날 것 같습니다, 이상하게 보거나.', bigTag: '털어놓지 못한 이유',
      helper: '부모', hand: '진단받았을 때의 시선이 두려워, 부모와 먼저 상의했다.', after: '직접 병원에 갔고, 진단을 받고 치료 중이다.',
      voices: [['그냥 버텼습니다.', '도움을 받기 전에는'],
               ['그냥 진단받는 것이 두려웠습니다. 확정이 나게 되는 거잖아요, 제가 정신병자라고.', '도움을 미룬 이유'],
               ['증상을 고백했을 때 같이 울어 줬습니다. 말보다 그게 너무 와닿고 위로가 되었습니다.', '실제로 겪은 일']],
      fxNote: '글자가 떨리고, 지나온 자리에 잔상이 남는다. 확인하고 또 확인하듯 같은 자리를 맴돈다.' },
    { fx: 'tremor', who: '사회불안장애', data: 'social', intro: '휴학 중이다. 그림을 좋아한다.',
      cue: '사람이 조금만 있어도 걸음걸이, 호흡까지 신경 쓰게 됐다. 의식할수록 걸음은 더 떨렸다.',
      big: '좀 그렇잖아요, 정신병자 같고. 이런 걸 어떻게 얘기합니까, 남들한테.', bigTag: '도움을 미룬 이유',
      helper: '부모', hand: '시선이 두려워, 부모와 먼저 상의했다.', after: '병원에 갔다. 질환은 지금도 부모와만 나눈다.',
      voices: [['사람들 앞에 서는 게 너무 힘듭니다. 발표 절대 못 하고 일대일로 대화도 힘듭니다. 주변에는 그냥 내향적이라고 합니다.', '병을 감출 때 쓰는 말'],
               ['그러지 말라고, 아무도 그렇게 생각 안 한다고 하긴 하는데… 사실 딱히 도움이 되지는 않았습니다.', '실제로 들은 말'],
               ['이상하게 바라보지만 않았으면 합니다.', '바라는 것']],
      fxNote: '커서(시선)가 가까이 오면 글자가 작아지며 피한다. 3D 형태도 눈을 마주치지 않는다.' },
    { fx: 'sag', who: '우울장애', data: null, borrow: 'dysthymia', intro: '디자인과 학생. 그림과 음악, 특히 칸예를 좋아한다.',
      cue: '방에 틀어박혀 휴대폰만 보며 하루를 보냈다.',
      big: '그냥 버텼습니다. 버텼다기보다는 그냥 우울하고 있었습니다.', bigTag: '도움을 받기 전에는',
      helper: '부모', hand: '부모가 계속 병원에 가자고 했다. 처음에는 거절했다.', after: '병원에 갔다. 병원비는 지금도 부담이다.',
      lead: '스스로 위험해질 수 있겠다고 느낀 때가 있었다고 했다. 구체적인 내용은 싣지 않는다.',
      voices: [['부모님이 계속 가자고 했지만 제가 거절했습니다. 우울증 환자가 된다는 말이 좀 별로잖아요. 사람들도 이상하게 볼 거고.', '도움을 미룬 이유'],
               ['친구들 만날 때는 그냥 아무렇지 않습니다. 실제로 만날 때까지는 막 그렇게 우울하지 않습니다. 그냥 헤어지는 순간부터 다시 돌아갈 뿐이죠.', '주변이 몰랐던 때'],
               ['제가 이러는 게 의지 문제라고 합니다. 노력하지 않는 거고요. 뭐 틀린 것 같지 않고, 저도 제가 마음에 들지 않습니다. 설득하고 싶은 마음은 저런 말들을 들으면서 사라지게 되었습니다.', '주변에서 들어 온 말'],
               ['그냥 정신병자 낙인받기 싫었고, 밖에 나가기 싫었습니다. 부모님과 애인 말고는 절대 말하지 않습니다. 정신병자 취급받기 싫어요.', '지금도'],
               ['절대 말하고 싶지 않았는데… 싫으면 헤어지라는 식으로 말했는데, 다행히 함께 슬퍼해 주고 도닥여 주고 이해해 줘서 정말 고마웠습니다.', '연인에게 처음 털어놓았을 때']],
      help: true,
      fxNote: '가운데에서 멀어진 글자는 힘이 빠져 아래로 흘러내리고, 흐려지며 흩어진다. 화면 양옆은 점점 어두워진다.' },
    { fx: 'spike', who: '간헐적 폭발장애', data: 'ied', intro: '음악을 하다가 지금은 군 복무 중이다.',
      cue: '술자리 다툼 끝에 가게 천막을 찢어 경찰서에 연행됐다. 연인과 다투다 휴대폰을 던져 부순 일도 있다.',
      big: '그냥 화내고 살았습니다.', bigTag: '도움을 받기 전에는',
      helper: '연인', hand: '경찰서에 가고 휴대폰을 부수는 일을 걱정하던 연인.', after: '병원에 다니게 됐다. 사과하며 “다신 안 그러겠다”고 노력 중이다.',
      lead: '자신의 행동은 숨기지 않았다. 그러나 ‘분노조절장애’라는 이름이 붙는 것만은 두려워했다.',
      voices: [['제가 자존심 상해서 가기 싫었습니다. 그리고 분노조절장애는 사람 취급 못 받잖아요.', '병원을 미룬 이유'],
               ['연인이랑 그럴 때는 그냥 회피합니다. 연인한테까지 그러기 싫어서요.', '화가 날 때']],
      fxNote: '글자는 조용하다가, 화면 가운데를 지나는 순간 한 번에 터진다. 화면이 붉게 번쩍인다.' },
    { fx: 'break', who: 'PTSD', data: 'ptsd', intro: '주부. 라디오 듣는 걸 좋아한다.',
      cue: '과거 이야기만 나오지 않으면 별다른 증상이 없었다. 어릴 적 이야기가 나오면 부모와 크게 다퉜다.',
      big: '제 병은 드러나지 않아서, 누가 권한 적은 따로 없었습니다.', bigTag: '도움을 미룬 이유',
      helper: '상담가', hand: '가족상담에 갔다가, 상담가가 뜻밖에 본인에게 병원을 권했다.', after: '몇 년 전부터 병원에 다닌다. 처음 깊게 털어놓은 상대도 그 상담가였다.',
      voices: [['사실 과거와 관련된 이야기만 나오지 않으면 별다른 증상이 없어서 그냥 지냈습니다.', '도움을 받기 전에는']],
      fxNote: '평소에는 멀쩡하다가, 예고 없이 화면과 글자가 끊기고 뒤집힌다.' }
  ];
  const BORROW_NOTE = {
    gad: '강박장애는 이 작업이 쓴 16개 측정 질환(NCS-R)에 없다. 배경의 형태는 범불안장애의 것을 빌렸다. DSM-IV에서 강박장애가 불안장애로 분류됐기 때문이다.',
    dysthymia: '주요우울장애는 16개 측정 질환에 없다. 배경의 형태와 아래 숫자는 가까운 질환인 기분부전장애(지속성 우울장애)의 것을 빌렸다.'
  };
  const ANSWERS = {
    a: [['사회불안장애', '실제로 들은 말', '그러지 말라고, 아무도 그렇게 생각 안 한다고 하긴 하는데… 사실 딱히 도움이 되지는 않았습니다.']],
    b: [['사회불안장애', '본인이 병을 감출 때 쓰는 말', '사람들 앞에 서는 게 너무 힘듭니다. 발표 절대 못 하고 일대일로 대화도 힘듭니다. 주변에는 그냥 내향적이라고 합니다.']],
    c: [['범불안장애', '실제로 겪은 일', '증상을 고백했을 때 같이 울어 줬습니다. 말보다 그게 너무 와닿고 위로가 되었습니다.']],
    d: [['우울장애', '연인에게 처음 털어놓았을 때', '절대 말하고 싶지 않았는데… 싫으면 헤어지라는 식으로 말했는데, 다행히 함께 슬퍼해 주고 도닥여 주고 이해해 줘서 정말 고마웠습니다.'],
        ['우울장애', '조금 덜 힘들게 만든 것', '나를 받아 준 애인에게 감사를 드립니다.']]
  };
  const GNYANG = [['ADHD', '그냥 의지로 버티려고 했는데, 사실 스트레스만 받고 실패해 왔습니다.'], ['강박장애', '그냥 딱딱 맞춰서 살았습니다.'], ['범불안장애', '그냥 버텼습니다.'], ['사회불안장애', '그냥 버텼습니다.'], ['우울장애', '그냥 버텼습니다. 버텼다기보다는 그냥 우울하고 있었습니다.'], ['간헐적 폭발장애', '그냥 화내고 살았습니다.'], ['PTSD', '사실 과거와 관련된 이야기만 나오지 않으면 별다른 증상이 없어서 그냥 지냈습니다.']];
  const HELP = '혼자 견디기 어렵다면 자살예방상담전화 109 · 정신건강위기상담 1577-0199 (24시간)';

  /* 글자를 한 자씩 감싼다: 단어는 줄바꿈 단위(keep-all), 글자는 움직임 단위 */
  const chars = s => s.split(' ').map(w => `<span class="w">${[...w].map(c => `<span class="c">${esc(c)}</span>`).join('')}</span>`).join(' ');

  /* ---------- 숫자 블록: 측정값은 그대로, 없는 값은 비운다 ---------- */
  function numbers(c) {
    const id = c.data || c.borrow, d = DATA[idx(id)], borrowed = !c.data;
    const A = 50, x = a => 40 + a / A * 520, x0 = x(d.onset), x1 = x(Math.min(A, d.onset + d.delay));
    const ticks = [0, 10, 20, 30, 40, 50].map(a => `<line x1="${x(a)}" x2="${x(a)}" y1="58" y2="64"/><text x="${x(a)}" y="80" text-anchor="middle">${a}${a === 50 ? '세' : ''}</text>`).join('');
    const tl = `<svg class="ni-time" viewBox="0 0 600 92" role="img" aria-label="첫 발병 나이 중앙값 ${d.onset}세, 첫 치료까지 ${d.delay}년">
      <line class="ax" x1="40" x2="560" y1="58" y2="58"/>${ticks}
      <rect class="seg" x="${x0}" y="44" width="${x1 - x0}" height="14"/><circle class="on" cx="${x0}" cy="51" r="7"/>
      <text class="lab" x="${x0 + 6}" y="30" text-anchor="end">첫 발병 ${d.onset}세</text>
      <text class="lab end" x="${x1 - 6}" y="30" text-anchor="start">첫 치료 ${d.onset + d.delay}세</text></svg>`;
    const n = Math.round(d.prev), dots = Array.from({ length: 100 }, (_, k) => `<i${k < n ? ' class="on"' : ''}></i>`).join('');
    const sds = d.sds ? `<dl class="ni-sds">${window.DOMAINS.map((name, k) => `<div><dt>${name}</dt><dd><span style="--v:${d.sds[k] / 10}"></span></dd><b>${d.sds[k].toFixed(1)}</b></div>`).join('')}</dl><p class="ni-note">셰한 장애 척도 평균(0 방해 없음 – 10 극심). 가장 힘들었던 한 달을 떠올린 자기평가.</p>`
      : `<p class="ni-note ni-empty">생활 영역별 방해 점수는 이 질환에 대해 조사되지 않았다. 다른 질환의 값으로 채우지 않는다.</p>`;
    return `<div class="ni ${borrowed ? 'is-borrowed' : ''}">
      <p class="ni-kicker">${borrowed ? `<span class="badge est">빌려 온 수치</span> ${esc(d.name)}` : `<span class="badge src">측정</span> ${esc(d.name)}`} · 미국 성인 표본</p>
      <div class="ni-grid">
        <figure class="ni-fig ni-fig-time"><figcaption>첫 발병에서 첫 치료까지 <b>${d.delay}년</b></figcaption>${tl}</figure>
        <figure class="ni-fig"><figcaption>평생 유병률 <b>${d.prev}%</b> · 100명 중 약 ${n}명</figcaption><div class="ni-dots" aria-hidden="true">${dots}</div></figure>
        <figure class="ni-fig ni-fig-sds"><figcaption>생활 네 영역의 방해</figcaption>${sds}</figure>
      </div>
      <p class="ni-src">Kessler 외(2005) · Wang 외(2005) · Druss 외(2009). 중앙값은 서로 다른 응답자 집단의 값을 이어 붙인 것이며, 한국의 수치와 다를 수 있다.</p>
    </div>`;
  }

  /* ---------- DOM ---------- */
  const chHTML = (c, i) => {
    const di = idx(c.data || c.borrow), color = DATA[di].color;
    const explore = c.data ? `<button type="button" class="btn st-explore" data-i="${di}">${esc(DATA[di].name)} 3D로 자세히 보기</button>`
      : c.borrow === 'dysthymia' ? `<button type="button" class="btn st-explore" data-i="${di}">빌려 온 형태(기분부전장애) 3D로 보기</button>` : '';
    return `<section class="ch" id="ch-${i + 1}" data-fx="${c.fx}" data-ch="${i}" style="--c:${color}" aria-labelledby="ch-${i + 1}-name">
      <div class="ch-dark" data-part="dark">
        <p class="ch-no">${String(i + 1).padStart(2, '0')} / 07</p>
        <h2 class="ch-name fx-name" id="ch-${i + 1}-name">${chars(c.who)}</h2>
        <p class="ch-intro">${esc(c.intro)}</p>
        <p class="ch-cue">${esc(c.cue)}</p>
      </div>
      <div class="ch-show" data-part="show">
        <div class="ch-sticky">
          <blockquote class="ch-big fx-text" data-kind="big"><p>${chars(c.big)}</p><cite>${esc(c.who)} · ${esc(c.bigTag)}</cite></blockquote>
          <p class="ch-cap"><span class="badge est">연출</span> ${esc(c.fxNote)}${c.borrow ? ' ' + esc(BORROW_NOTE[c.borrow]) : ''}</p>
        </div>
      </div>
      <div class="ch-info" data-part="info">
        <div class="ch-card">
          <h3 class="ch-h">병원에 가기까지</h3>
          <ol class="route">
            <li><span class="route-k">버티던 때</span><p>${esc(c.cue)}</p></li>
            <li class="${c.helper ? 'is-hand' : 'is-alone'}"><span class="route-k">${c.helper ? '손을 내민 사람 · ' + esc(c.helper) : '혼자'}</span><p>${esc(c.hand)}</p></li>
            <li><span class="route-k">그 뒤</span><p>${esc(c.after)}</p></li>
          </ol>
          ${c.data || c.borrow === 'dysthymia' ? `<h3 class="ch-h">숫자로 보면</h3>${numbers(c)}` : `<h3 class="ch-h">숫자로 보면</h3><p class="ni-empty">${esc(BORROW_NOTE[c.borrow])} 이 장에는 숫자를 싣지 않는다.</p>`}
          ${explore}
        </div>
      </div>
      <div class="ch-voice" data-part="voice">
        ${c.lead ? `<p class="ch-lead">${esc(c.lead)}</p>` : ''}
        ${c.voices.map(([q, tag]) => `<blockquote class="vq fx-text" data-kind="voice"><p>${chars(q)}</p><cite>${esc(c.who)} · ${esc(tag)}</cite></blockquote>`).join('')}
        ${c.help ? `<p class="ch-help">${HELP}</p>` : ''}
      </div>
    </section>`;
  };

  host.innerHTML = `
    <div class="story-veil" aria-hidden="true"></div>
    <div class="story-side" aria-hidden="true"><i class="sd-l"></i><i class="sd-r"></i></div>
    <div class="story-cover" aria-hidden="true"><p class="cover-hint"><span>아래로 내리면 일곱 사람의 이야기</span><b>↓</b></p></div>
    <section class="st-intro" aria-labelledby="st-intro-h">
      <p class="st-kicker">일곱 사람의 이야기</p>
      <h2 class="st-h" id="st-intro-h">‘정신병자’는 어떻게 살까?</h2>
      <p class="st-p">‘정신병자’. 정신질환을 앓는 사람을 비하할 때 흔히 쓰는 말이다. 우리는 그들의 삶을 들여다보지 않은 채, 의지의 문제로, 능력의 문제로 치부하곤 한다.</p>
      <p class="st-p">그래서 정신질환 진단을 받은 일곱 명에게 직접 물었다. 병 이야기를 꺼내기 전에, 먼저 어떤 사람인지부터.</p>
      <ol class="st-people">${CH.map((c, i) => `<li><a href="#ch-${i + 1}" data-go="${i}" style="--c:${DATA[idx(c.data || c.borrow)].color}"><span class="pp-no">${String(i + 1).padStart(2, '0')}</span><span class="pp-intro">${esc(c.intro)}</span><b class="pp-who">${esc(c.who)}</b></a></li>`).join('')}</ol>
      <p class="st-method">2026년 11월, 진단을 받은 당사자 7명을 익명으로 서면 인터뷰했다. 이름 대신 본인이 전달받은 진단명으로 적고, 인용은 뜻을 바꾸지 않고 맞춤법만 다듬었다. 일곱 명의 이야기는 통계가 아니다. 숫자는 각 장에서 필요한 만큼만 꺼낸다. 열여섯 질환의 숫자 전체는 맨 위 타이틀의 막대를 누르면 볼 수 있다.</p>
    </section>
    ${CH.map(chHTML).join('')}
    <section class="st-end st-gnyang" aria-labelledby="st-gnyang-h">
      <h2 class="st-h" id="st-gnyang-h">“도움을 받기 전에는 어떻게 버텼나요?”</h2>
      <ul class="gn">${GNYANG.map(([w, s], i) => `<li style="--i:${i}"><span class="gn-who">${w}</span><span class="gn-say">${esc(s).replace(/그냥/g, '<mark>그냥</mark>')}</span></li>`).join('')}</ul>
      <p class="st-coda">일곱 명 모두 같은 단어를 썼다. ‘그냥’. 타이틀의 막대가 보여 준 긴 구간은, 방법이 없어 그냥 견딘 시간이었다.</p>
    </section>
    <section class="st-end st-reply" aria-labelledby="st-reply-h">
      <h2 class="st-h" id="st-reply-h">친구가 털어놓는다.<br>“나 사실, 불안장애가 있어.”</h2>
      <p class="st-p">당신이라면 어떻게 답할까요? 하나를 고르면 당사자가 실제로 들었거나 바란 반응이 이어집니다.</p>
      <div class="reply-choices" role="group" aria-label="대답 고르기">
        <button type="button" class="btn" data-r="a" aria-pressed="false">“에이, 그러지 마. 아무도 너 그렇게 생각 안 해.”</button>
        <button type="button" class="btn" data-r="b" aria-pressed="false">“너 그냥 내향적인 거 아니야?”</button>
        <button type="button" class="btn" data-r="c" aria-pressed="false">말없이 같이 울어 준다.</button>
        <button type="button" class="btn" data-r="d" aria-pressed="false">“말해 줘서 고마워. 이상하게 안 볼게.”</button>
      </div>
      <div class="reply-answer" aria-live="polite"><p class="reply-empty">대답을 고르면 당사자의 말이 여기에 나타납니다.</p></div>
    </section>
    <section class="st-end st-final" aria-labelledby="st-final-h">
      <h2 class="sr" id="st-final-h">당사자가 독자에게 남긴 말</h2>
      <blockquote class="final-q">
        <p>저도 제가 이상한 걸 알고 있습니다. 하지만 제가 일부러 그러는 게 아니라 그냥 아플 뿐입니다. 고치고 있고 고칠 건데, 정신질환 자체를 너무 이상하게 바라보지 말아 주세요. 그냥 그러려니 해 주세요. 엄청난 위로 같은 건 바라지 않습니다.</p>
        <cite>독자에게 남기고 싶은 말을 묻자, 한 당사자</cite>
      </blockquote>
      <p class="st-help">${HELP}</p>
      <div class="st-actions"><button type="button" class="btn st-top">타이틀로 올라가 16개 질환 막대 보기</button></div>
      <p class="st-credits">&lt;정신병자: 우리가 미워하는 이웃들&gt; · 자료 Kessler 외(2005) · Wang 외(2005) · Druss 외(2009) · 당사자 7명 서면 인터뷰(2026.11) · 정서 좌표와 연출 규칙은 편집자의 해석 · 과제용 비상업 사용</p>
    </section>
    <nav class="story-nav" aria-label="장 이동">${CH.map((c, i) => `<a href="#ch-${i + 1}" data-go="${i}" aria-label="${i + 1}장 ${esc(c.who)}"><i></i><span>${esc(c.who)}</span></a>`).join('')}</nav>`;

  const veil = $('.story-veil', host), side = $('.story-side', host), nav = $('.story-nav', host);
  const chapters = $$('.ch', host).map((el, i) => ({ el, c: CH[i], parts: Object.fromEntries($$('[data-part]', el).map(p => [p.dataset.part, p])), burst: false }));

  /* ---------- 글자 연출 엔진 ---------- */
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const blocks = $$('.fx-text', host).map(el => ({
    el, kind: el.dataset.kind, ch: +el.closest('.ch').dataset.ch, burst: 0, fired: false, glitch: 0,
    spans: $$('.c', el).map(s => ({ el: s, x: 0, y: 0, w: 0, h: 0, r1: rnd(), r2: rnd(), r3: rnd() })), W: 0, H: 0
  }));
  function measure() {
    blocks.forEach(b => {
      b.W = b.el.offsetWidth; b.H = b.el.offsetHeight;
      b.spans.forEach(s => {
        s.x = s.el.offsetLeft; s.y = s.el.offsetTop; s.w = s.el.offsetWidth; s.h = s.el.offsetHeight;
      });
    });
  }
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  const put = (s, tx, ty, rot, sc, op, blur, e) => {
    const st = s.el.style;
    st.transform = tx || ty || rot || sc !== 1 ? `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})` : '';
    st.opacity = op < .999 ? op.toFixed(3) : '';
    st.filter = blur > .4 ? `blur(${blur.toFixed(1)}px)` : '';
    st.setProperty('--e', e.toFixed(3));
  };
  function fxBlock(b, fx, time, vh, amountFor) {
    const r = b.el.getBoundingClientRect();
    if (r.bottom < -vh * .3 || r.top > vh * 1.3) return;
    const cx = innerWidth / 2;
    for (const s of b.spans) {
      const sy = r.top + s.y + s.h / 2, sx = r.left + s.x + s.w / 2;
      const d = (sy - vh / 2) / (vh / 2);
      const e = amountFor(d, s);
      let tx = 0, ty = 0, rot = 0, sc = 1, op = 1, blur = 0;
      if (fx === 'sag') {
        const f = e * e;
        ty = f * (30 + s.r1 * (b.kind === 'big' ? vh * .55 : 160)); tx = (s.r2 - .5) * 90 * f; rot = (s.r3 - .5) * 70 * f;
        op = 1 - .85 * e; blur = 5 * f;
      } else if (fx === 'scatter') {
        tx = (Math.sin(time * 1.3 + s.r1 * 6.3) * 34 + (s.r2 - .5) * 120) * e; ty = Math.cos(time * .9 + s.r2 * 6.3) * 22 * e;
        rot = Math.sin(time * 2 + s.r3 * 6) * 25 * e; op = 1 - .4 * e;
      } else if (fx === 'ortho') {
        const g = 16; tx = Math.round((s.r1 - .5) * 6 * e) * g; ty = Math.round((s.r2 - .5) * 4 * e) * g;
        rot = e > .55 ? Math.round((s.r3 - .5) * 2) * 90 : 0; op = 1 - .5 * e;
      } else if (fx === 'loops') {
        const a = time * 3.2 + s.r1 * 6.3, j = reduced() ? 0 : 1;
        tx = (Math.cos(a) * 9 + (Math.random() - .5) * 7 * j) * e; ty = (Math.sin(a) * 9 + (Math.random() - .5) * 5 * j) * e; op = 1 - .35 * e;
      } else if (fx === 'tremor') {
        const dx = sx - mouse.x, dy = sy - mouse.y, dist = Math.hypot(dx, dy), near = 1 - clamp(dist / (Math.min(innerWidth, vh) * .28));
        const k = Math.max(near, e * .8);
        sc = 1 - .75 * k; op = 1 - .7 * k;
        tx = (dist ? dx / dist : 0) * 36 * near + (Math.random() - .5) * 3 * (.2 + e); ty = (dist ? dy / dist : 0) * 24 * near + (Math.random() - .5) * 2 * (.2 + e);
      } else if (fx === 'spike') {
        const k = b.burst;
        tx = (s.r1 - .5) * 520 * k + (sx - cx) * .25 * k; ty = (s.r2 - .5) * 360 * k; rot = (s.r3 - .5) * 160 * k; sc = 1 + .6 * k; op = 1 - .25 * e;
      } else if (fx === 'break') {
        if (b.glitch > 0) { const band = Math.floor((s.y + b.gOff) / 34) % 3 === 0; if (band) { tx = (b.gDir) * (24 + 40 * s.r1); op = s.r2 > .3 ? 1 : 0; } }
        op *= 1 - .6 * e; ty = 10 * e * (s.r2 - .5);
      }
      put(s, tx, ty, rot, sc, op, blur, e);
    }
  }
  const clearBlock = b => b.spans.forEach(s => { const st = s.el.style; st.transform = st.opacity = st.filter = ''; st.removeProperty('--e'); });

  /* ---------- 스크롤 → 장의 상태 ---------- */
  let curCh = -1, curPart = '', ticking = false, last = performance.now(), t0 = last, lastFx = '';
  const vizApi = () => window.viz?.story;
  const partProgress = (el, vh) => { const r = el.getBoundingClientRect(); return clamp((vh - r.top) / (r.height + vh * 0)); };
  function frame(now) {
    ticking = false;
    const phase = window.stage?.phase ?? '10';
    if (phase !== '10') return;
    const vh = innerHeight, mid = vh / 2, time = (now - t0) / 1000, dt = Math.min(.05, (now - last) / 1000); last = now;
    root.classList.toggle('is-scrolled', scrollY > vh * .25);
    stageEl.style.setProperty('--title-k', clamp(1 - scrollY / vh).toFixed(3));
    // 지금 화면 가운데에 걸린 장과 부분
    let ch = -1, part = '', p = 0;
    for (const C of chapters) {
      const r = C.el.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) {
        ch = +C.el.dataset.ch;
        for (const [k, el] of Object.entries(C.parts)) { const pr = el.getBoundingClientRect(); if (pr.top <= mid && pr.bottom > mid) { part = k; p = clamp((mid - pr.top) / pr.height); } }
        break;
      }
    }
    const v = vizApi();
    if (ch !== curCh) {
      curCh = ch;
      chapters.forEach((C, i) => C.el.classList.toggle('is-here', i === ch));
      $$('a', nav).forEach((a, i) => a.toggleAttribute('aria-current', i === ch));
      host.classList.toggle('in-ch', ch >= 0);
      if (ch >= 0) { v?.show(CH[ch].fx); side.dataset.fx = CH[ch].fx; } else { v?.hide(); side.dataset.fx = ''; }
      blocks.forEach(b => { if (b.ch !== ch) clearBlock(b); });
    }
    if (part !== curPart) { curPart = part; host.dataset.part = part; }
    // 암전 → 연출 → 정보 → 말. 우울장애 장은 끝까지 어둡게 남는다
    const fx = ch >= 0 ? CH[ch].fx : '', heavy = fx === 'sag';
    let veilO = 0, k = 0, sideK = 0;
    if (ch >= 0) {
      if (part === 'dark') { veilO = 1; k = 0; }
      else if (part === 'show') { const open = smooth((p - .06) / (heavy ? .4 : .22)); veilO = 1 - open * (heavy ? .78 : 1); k = smooth(p / .3); sideK = smooth((p - .2) / .3); }
      else if (part === 'info') { veilO = heavy ? .55 : .3; k = .5; sideK = .6; }
      else if (part === 'voice') { veilO = heavy ? .45 + .3 * p : .2; k = .6; sideK = 1; }
      else { veilO = 1; }
    }
    veil.style.opacity = veilO.toFixed(3);
    side.style.setProperty('--side-k', (reduced() ? sideK * .5 : sideK).toFixed(3));
    if (ch >= 0) v?.set(p, k);

    // 글자 연출: 지금 장의 글자만 계산한다
    if (ch >= 0 && !reduced()) {
      for (const b of blocks) {
        if (b.ch !== ch) continue;
        if (b.kind === 'big') {
          const sp = part === 'show' ? p : part === 'dark' ? 0 : 1;
          // 모여든다(0.08–0.4) → 머문다 → 질환의 결로 무너진다(0.72–1)
          let amt = Math.max(1 - smooth((sp - .08) / .32), smooth((sp - .72) / .28));
          if (fx === 'spike') { // 조용히 모였다가 0.55에서 한 번에 터진다
            amt = 0;
            if (sp > .55 && !b.fired) { b.fired = true; b.burst = 1; v?.event('burst'); }
            if (sp < .4) b.fired = false;
            b.burst *= Math.pow(.08, dt);
          }
          tickGlitch(b, fx, now, dt);
          fxBlock(b, fx, time, vh, () => amt);
        } else {
          if (fx === 'spike') {
            const r = b.el.getBoundingClientRect(), c = r.top + r.height / 2;
            if (!b.fired && c < mid) { b.fired = true; b.burst = 1; v?.event('burst'); }
            if (c > mid + vh * .2) b.fired = false;
            b.burst *= Math.pow(.05, dt);
          }
          tickGlitch(b, fx, now, dt);
          fxBlock(b, fx, time, vh, d => smooth((Math.abs(d) - .3) / .65));
        }
      }
    }
    if (ch >= 0 || host.classList.contains('in-ch')) request();
    updateGnyang(vh);
  }
  function tickGlitch(b, fx, now, dt) {
    if (fx !== 'break') return;
    if (b.glitch > 0) b.glitch -= dt;
    else if (now > (b.nextG || 0)) { b.nextG = now + 2200 + Math.random() * 4200; b.glitch = .16 + Math.random() * .12; b.gOff = Math.random() * 60; b.gDir = Math.random() > .5 ? 1 : -1; host.classList.add('is-glitch'); setTimeout(() => host.classList.remove('is-glitch'), 180); }
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { measure(); request(); });
  document.fonts?.ready.then(() => { measure(); request(); });
  measure(); request();

  /* ‘그냥’만 남기기 */
  const gn = $('.gn', host), gnSec = gn.closest('section');
  function updateGnyang(vh) { const r = gnSec.getBoundingClientRect(), q = (vh * .5 - r.top) / r.height; gn.classList.toggle('is-gnyang', q > .35 && q < 1.1); }

  /* 대답 고르기 */
  const choices = $('.reply-choices', host), answer = $('.reply-answer', host);
  choices.addEventListener('click', e => {
    const b = e.target.closest('button[data-r]'); if (!b) return;
    $$('button', choices).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    answer.innerHTML = ANSWERS[b.dataset.r].map(([who, tag, q]) => `<blockquote><p>${esc(q)}</p><cite><span class="reply-tag">${esc(tag)}</span>${esc(who)}</cite></blockquote>`).join('');
  });

  /* 이동: 장 목록 · 3D 자세히 · 타이틀로 */
  const go = i => { const el = chapters[i].el; scrollTo({ top: el.offsetTop + host.offsetTop, behavior: reduced() ? 'auto' : 'smooth' }); };
  host.addEventListener('click', e => {
    const a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); go(+a.dataset.go); return; }
    const x = e.target.closest('.st-explore'); if (x) { window.stage?.explore(+x.dataset.i); return; }
    if (e.target.closest('.st-top')) scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
  });
  window.story = { refresh() { curCh = -2; measure(); request(); }, chapters: CH };
})();
