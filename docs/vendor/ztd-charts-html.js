/* 옛 주소로 만든 차트 HTML이 계속 열리도록 남긴 연결 파일이다. 실제 코드는 slide-charts.js에 있다. */
document.write('<script src="' + new URL('slide-charts.js', document.currentScript.src).href + '"><\/script>');
