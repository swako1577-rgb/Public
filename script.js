const header = document.getElementById('top');

// 1920px 디자인을 화면 폭과 높이에 모두 맞춰 축소/확대하고, 남는 좌우 공간은 가운데 정렬
function fit() {
  const w = document.documentElement.clientWidth, h = innerHeight;
  const zoom = Math.min(w / 1920, h / 1200);
  document.body.style.zoom = zoom;
  document.documentElement.style.setProperty('--off', Math.max(0, (w / zoom - 1920) / 2) + 'px');
}
addEventListener('resize', fit); fit();

// 메뉴 슬라이드: 이미지 목록을 복제해서 끊김 없이 이어지게 함
document.querySelectorAll('.track').forEach(t => {
  const items = [...t.children];
  for (let i = 0; i < 3; i++) items.forEach(img => t.append(img.cloneNode()));
});

// 페이지 전환: #home / #meal / #contact
function route() {
  const page = location.hash.slice(1) || 'home';
  const meal = page === 'meal';
  document.getElementById('home').classList.toggle('on', !meal);
  document.getElementById('meal').classList.toggle('on', meal);
  header.classList.remove('open'); header.classList.add('shut');
  if (page === 'contact') document.getElementById('contact').scrollIntoView({block: 'center'});
  else scrollTo(0, 0);
}
addEventListener('hashchange', route); route();

// 상단 메뉴: 마우스를 올리거나 눌러서 펼침, 이동 직후에는 잠깐 닫아둠
document.querySelectorAll('nav button').forEach(b => b.onclick = () => header.classList.toggle('open'));
header.onmouseleave = () => header.classList.remove('shut', 'open');

// 상담 신청 폼 (데모: 실제 전송 없음)
document.querySelector('form').onsubmit = e => {
  e.preventDefault();
  e.target.querySelector('p').textContent = '상담 신청이 접수되었습니다. (데모라 실제 전송은 되지 않아요)';
};
