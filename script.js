document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // 실제 폼 전송 막기

  // 감사 메시지 표시
  const thankYouMessage = document.getElementById("thankYouMessage");
  thankYouMessage.classList.remove("hidden");

  // 입력값 초기화
  this.reset();

  // 일정 시간 후 메시지 숨기기 (선택사항)
  setTimeout(() => {
    thankYouMessage.classList.add("hidden");
  }, 4000);
});