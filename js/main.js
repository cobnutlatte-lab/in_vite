{
  // 메뉴: 지금 보고 있는 섹션 표시
  const links = [...document.querySelectorAll('.nav a')];
  const ids = links.map(a => a.getAttribute('href').slice(1));
  const secs = ids.map(id => document.getElementById(id)).filter(Boolean);
  const mark = id => {
    links.forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    const cur = links.find(a => a.classList.contains('on'));
    const nav = document.querySelector('.nav');
    if (cur && nav && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: cur.offsetLeft - 24, behavior: 'smooth' });
    }
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) mark(e.target.id); });
    }, { rootMargin: '-35% 0px -60% 0px' });
    secs.forEach(s => io.observe(s));
  }

  // 신청 양식 복사
  const btn = document.querySelector('.copy');
  const msg = document.querySelector('.copied');
  if (btn) {
    btn.addEventListener('click', async () => {
      const list = document.querySelector(btn.dataset.copy);
      const lines = [...list.querySelectorAll('li')].map(li => li.querySelector('b').textContent + ' : ');
      const text = '[서전트 인더스트리 1기수 신청서]\n' + lines.join('\n') + '\n그 외 설정 : ';
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        ta.remove();
      }
      msg.textContent = ok ? '양식을 복사했어요. 신청 글에 붙여 넣어 주세요.' : '복사가 되지 않았어요. 위 항목을 직접 옮겨 적어 주세요.';
    });
  }
}
