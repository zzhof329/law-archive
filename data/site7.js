/*
  사이트 조정 7 (2026-11-30) — 사용자 요청: 피난·계단 테마에 소방관 진입창 기준 보강
  - 현행 원문 대조: 건축법 시행령 제51조 제4항(2026.11.12 시행본), 피난·방화규칙 제18조의2(2026.10.6 시행본)
  - 옛 문구 '높이 1.2m' → 현행 '유리 높이 1m 이상'
  - 사이트_조정6_v2.js 다음에 실행
*/
(function(){
var TH = window.THEMES || [];
var t = null; for (var i = 0; i < TH.length; i++) if (TH[i].key === "egress") t = TH[i];
if (!t) return;
var txt = "건축물의 11층 이하 층에는 소방관이 진입할 수 있는 창을 두고 외부에서 주야간 식별할 수 있게 표시(건축법 제49조 제3항, 시행령 제51조 제4항). 2층 이상 11층 이하 층마다 1개소 이상, 창 가운데에서 벽면 끝까지 40m 이상이면 40m 이내마다 추가, 유리 폭 90cm·높이 1m 이상, 실내 바닥에서 창 아래까지 80cm 이내(피난·방화규칙 제18조의2). 아래 '소방관 진입창' 표 참고.";
var found = false;
t.rules.forEach(function(r){ if (r.h === "소방관 진입창") { r.t = txt; found = true; } });
if (!found) t.rules.push({ h:"소방관 진입창", t:txt });

var svg = '<svg class="fg" viewBox="0 0 480 350" role="img" aria-label="소방관 진입창 배치와 창 상세">'
  + '<text x="10" y="22" class="b">소방관 진입창 (피난·방화규칙 제18조의2)</text>'
  + '<text x="104" y="50" class="b" text-anchor="middle">입면</text>'
  + '<text x="378" y="50" class="b" text-anchor="middle">창 상세</text>'
  + '<line x1="276" y1="40" x2="276" y2="316" class="ln dash thin"/>'
  /* 입면: 층 */
  + '<rect x="44" y="110" width="120" height="180" class="box2"/>'
  + '<line x1="44" y1="140" x2="164" y2="140" class="ln thin"/><line x1="44" y1="170" x2="164" y2="170" class="ln thin"/>'
  + '<line x1="44" y1="200" x2="164" y2="200" class="ln thin"/><line x1="44" y1="230" x2="164" y2="230" class="ln thin"/><line x1="44" y1="260" x2="164" y2="260" class="ln thin"/>'
  + '<text x="38" y="129" class="s" text-anchor="end">12층</text><text x="38" y="159" class="s" text-anchor="end">11층</text>'
  + '<text x="38" y="219" class="s" text-anchor="end">3층</text><text x="38" y="249" class="s" text-anchor="end">2층</text><text x="38" y="279" class="s" text-anchor="end">1층</text>'
  + '<text x="104" y="190" class="s" text-anchor="middle">⋮ 4~10층 같은 방식</text>'
  /* 진입창 (2·3·11층, 양쪽) */
  + [146, 206, 236].map(function(y){ return [56, 136].map(function(x){
      return '<rect x="' + x + '" y="' + y + '" width="16" height="18" class="acb"/><path d="M' + (x+3) + ' ' + (y+5) + ' L' + (x+13) + ' ' + (y+5) + ' L' + (x+8) + ' ' + (y+14) + ' Z" class="acf"/>';
    }).join(""); }).join("")
  + '<rect x="95" y="268" width="18" height="22" class="door"/>'
  /* 40m 치수 */
  + '<line x1="64" y1="100" x2="144" y2="100" class="ln thin"/><line x1="64" y1="95" x2="64" y2="105" class="ln thin"/><line x1="144" y1="95" x2="144" y2="105" class="ln thin"/>'
  + '<text x="104" y="93" class="s" text-anchor="middle">40m 이내마다 추가</text>'
  /* 메모 */
  + '<text x="172" y="122" class="s">12층 이상</text><text x="172" y="136" class="s">설치 의무 없음</text>'
  + '<text x="172" y="152" class="act">2~11층 층마다</text><text x="172" y="166" class="act">1개소 이상</text>'
  + '<text x="172" y="272" class="s">지상 출입구 층</text><text x="172" y="286" class="s">제외 가능</text>'
  /* 지면·진입로 */
  + '<line x1="20" y1="290" x2="262" y2="290" class="ln2"/>'
  + '<rect x="20" y="292" width="242" height="20" class="road"/>'
  + '<text x="141" y="306" class="s" text-anchor="middle">소방차 진입로·공터에 면할 것</text>'
  /* 창 상세 */
  + '<line x1="300" y1="100" x2="396" y2="100" class="ln thin"/><line x1="300" y1="95" x2="300" y2="105" class="ln thin"/><line x1="396" y1="95" x2="396" y2="105" class="ln thin"/>'
  + '<text x="348" y="92" class="s" text-anchor="middle">폭 90cm 이상</text>'
  + '<rect x="300" y="110" width="96" height="110" class="obj"/>'
  + '<path d="M334 150 L362 150 L348 174 Z" class="acf"/>'
  + '<circle cx="307" cy="117" r="4" class="acf"/>'
  + '<text x="348" y="194" class="s" text-anchor="middle">붉은 역삼각형</text><text x="348" y="209" class="s" text-anchor="middle">지름 20cm 이상</text>'
  + '<line x1="408" y1="110" x2="408" y2="220" class="ln thin"/><line x1="403" y1="110" x2="413" y2="110" class="ln thin"/><line x1="403" y1="220" x2="413" y2="220" class="ln thin"/>'
  + '<text x="414" y="160" class="s">높이</text><text x="414" y="175" class="s">1m 이상</text>'
  + '<line x1="408" y1="220" x2="408" y2="280" class="ln thin"/><line x1="403" y1="280" x2="413" y2="280" class="ln thin"/>'
  + '<text x="414" y="245" class="act">창 아래</text><text x="414" y="260" class="act">80cm 이내</text>'
  + '<line x1="292" y1="280" x2="400" y2="280" class="ln2"/><text x="300" y="297" class="s">실내 바닥</text>'
  + '<circle cx="290" cy="312" r="4" class="acf"/><text x="300" y="316" class="s">모서리 타격지점 원 3cm 이상</text>'
  + '<text x="10" y="342" class="s">유리: 플로트판유리 6mm 이하, 강화·배강도유리 5mm 이하, 이들로 만든 이중·삼중유리</text>'
  + '</svg>';

t.blocks = (t.blocks || []).concat([
  { title:"소방관 진입창",
    note:"근거: 건축법 제49조 제3항, 시행령 제51조 제4항, 피난·방화규칙 제18조의2. 아래 요건을 모두 충족해야 합니다.",
    fig: svg,
    table:{ head:["항목","기준"], rows:[
      ["설치 층","11층 이하 층에 설치하고 외부에서 주야간 식별 표시 (건축법 시행령 제51조 제4항)\n2층 이상 11층 이하 층마다 1개소 이상\n제외 가능: 직접 지상으로 통하는 출입구가 있는 층, 바닥 윗면이 지표면에서 44m를 넘는 층\n대피공간 등 또는 비상용승강기를 설치한 아파트는 제외"],
      ["추가 설치","창 가운데에서 벽면 끝까지 수평거리 40m 이상이면 40m 이내마다 추가\n불가피하면 소방본부장·소방서장 검토 자료·의견서에 따라 완화 (소방시설 설치 및 관리에 관한 법률 제6조 제5항)"],
      ["위치","소방차 진입로 또는 소방차 진입이 가능한 공터에 면할 것"],
      ["표시","창 가운데 지름 20cm 이상 역삼각형을 야간에도 보이게 빛 반사 등 붉은색으로 표시\n창 한쪽 모서리에 타격지점을 지름 3cm 이상 원형으로 표시"],
      ["크기","유리 폭 90cm 이상, 높이 1m 이상\n실내 바닥에서 창 아랫부분까지 80cm 이내 (난간 있는 노대등에 불가피하게 설치하면 120cm 이내)"],
      ["유리","플로트판유리 6mm 이하, 강화유리·배강도유리 5mm 이하, 이들로 구성한 이중유리\n삼중유리도 가능 (비산방지필름은 각 50㎛ 이하)"] ]} }
]);

t.plant = (t.plant || "") + " 소방관 진입창은 공장동 안 2층 이상 사무실·운전실·전기실 층에 적용되며, 샌드위치패널 외벽이면 진입창 위치를 소방차 진입로 쪽 벽면에 미리 정해 패널 분할에 반영하세요.";
if (!(t.laws || []).some(function(l){ return l[0] === "건축법 시행령" && l[1] === "제51조"; })) t.laws.push(["건축법 시행령", "제51조", "소방관 진입창 설치 층"]);
})();
