/*
  사이트 조정 25 (2026-12-08) — 사용자 요청: 참고 안내서 링크 (아카이브32의 ref 필드 사용)
  1. '건축물 해체 — 신고·허가와 심의·검토 범위' 블록 제목 옆 → 국토안전관리원 건축물관리지원센터 「건축물 해체(철거) 제도 안내서」
  2. 에너지·녹색건축 테마 '에너지절약계획서' 항목 옆 → 환경건축연구원 제로에너지센터 「'26년 에너지절약계획서 간편 안내서」
  - 사이트_조정24.js 다음, 법령배경.js 앞에 실행
*/
(function(){
var TH = window.THEMES || [];
var DEMO = { label:"참고: 해체(철거) 제도 안내서", url:"https://www.kbmsc.or.kr/page/notice/notice_1_10.html", src:"국토안전관리원 건축물관리지원센터 공지사항 (참고용)" };
var ENER = { label:"참고: '26 간편 안내서", url:"https://www.kriea.re.kr/board/board_view.php?board_id=news&no=188", src:"환경건축연구원 제로에너지센터 (참고용)" };
for (var i = 0; i < TH.length; i++) {
  var t = TH[i];
  (t.blocks || []).forEach(function(b){
    if (b.title && b.title.indexOf("건축물 해체 — 신고·허가") === 0) b.ref = DEMO;
  });
  if (t.key === "energy") (t.rules || []).forEach(function(r){
    if (r.h === "에너지절약계획서") r.ref = ENER;
  });
}
})();
