const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.textContent = opened ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progress').style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
}, { passive: true });

const assignments = [
  { label: 'BÀI TẬP 1 · BÀI 1', weeks: 'TUẦN 1–2', icon: '💻', file: 'Tuần 1,2 Máy tính và các thiết bị ngoại vi.pdf', description: 'Giới thiệu <em>máy tính và thiết bị ngoại vi</em>, nhận diện các thành phần cơ bản và cách chúng hỗ trợ việc học tập hằng ngày.' },
  { label: 'BÀI TẬP 2 · BÀI 2', weeks: 'TUẦN 3', icon: '📋', file: 'Tuần 3_ Khai thác dữ liệu và thông tin.pdf', description: 'Trình bày kết quả tìm kiếm học thuật bằng các <em>toán tử tìm kiếm nâng cao</em> và đánh giá nguồn tin theo tiêu chí học thuật.' },
  { label: 'BÀI TẬP 2 · BÀI 3', weeks: 'TUẦN 4–5', icon: '✨', file: 'Tuần 4,5 Tổng quan về trí tuệ nhân tạo.pdf', description: 'Khái quát trí tuệ nhân tạo, <em>khả năng ứng dụng AI</em> và giới hạn cần lưu ý khi sử dụng trong học tập.' },
  { label: 'BÀI TẬP 2 · BÀI 4', weeks: 'TUẦN 6', icon: '💬', file: 'Tuần 6 GIAO TIẾP VÀ HỢP TÁC TRONG MÔI TRƯỜNG SỐ.pdf', description: 'Tổng hợp cách <em>giao tiếp và cộng tác trực tuyến</em> hiệu quả, văn minh trong môi trường số.' },
  { label: 'BÀI TẬP 2 · BÀI 5', weeks: 'TUẦN 7–8', icon: '🎨', file: 'Tuần 7,8_ Sáng tạo nội dung số.pdf', description: 'Trình bày nguyên tắc tạo <em>nội dung số rõ ràng, hữu ích</em>, sáng tạo và có trách nhiệm.' },
  { label: 'BÀI TẬP 4 · BÀI 6', weeks: 'TUẦN 9–10', icon: '🛡️', file: 'Tuần 9,10_ An toàn và liêm chính học thuật.pdf', description: 'Tổng hợp cách <em>bảo vệ thông tin cá nhân</em>, trích dẫn tài liệu và giữ liêm chính trong học tập số.' },
  { label: 'CHUYÊN ĐỀ MỞ RỘNG', weeks: 'TUẦN 11', icon: '🧠', file: 'Tuần 11 AI trong khoa học xã hội - nhân văn và nghệ thuật.pdf', description: 'Khám phá <em>ứng dụng AI trong khoa học xã hội, nhân văn và nghệ thuật</em> qua tài liệu học tập.' }
];

const workGrid = document.getElementById('workGrid');
workGrid.innerHTML = assignments.map((item, index) => {
  const title = item.file.replace(/\.pdf$/i, '');
  const weekRange = item.weeks.replace('TUẦN ', '');
  const href = `assets/Doc/${encodeURIComponent(item.file)}`;
  const visual = ['one', 'two', 'three'][index % 3];
  const number = String(index + 1).padStart(2, '0');
  return `<article class="work-card">
    <div class="work-visual visual-${visual}">
      <span class="visual-label">${item.weeks} / HỌC TẬP</span>
      <div class="visual-graphic">${number}<span>✦</span></div>
      <span class="visual-caption">LEARNING<br>JOURNAL</span>
      <span class="project-icon" aria-hidden="true">${item.icon}</span>
    </div>
    <div class="work-info">
      <div class="work-type">${item.label} · ${item.weeks}</div>
      <h3>${title}</h3>
      <p class="project-description">${item.description}</p>
      <a class="work-link" href="${href}">Mở tài liệu trên trang · tuần ${weekRange} <span>↗</span></a>
    </div>
  </article>`;
}).join('');

const pdfDialog = document.getElementById('pdfDialog');
const pdfFrame = document.getElementById('pdfFrame');
const pdfDialogTitle = document.getElementById('pdfDialogTitle');
const pdfClose = document.getElementById('pdfClose');
workGrid.addEventListener('click', event => {
  const link = event.target.closest?.('.work-link');
  if (!link) return;
  event.preventDefault();
  if (!pdfDialog || !pdfFrame) {
    window.location.assign(link.href);
    return;
  }
  const cardTitle = link.closest('.work-card')?.querySelector('h3')?.textContent;
  if (pdfDialogTitle) pdfDialogTitle.textContent = cardTitle || 'Tài liệu học tập';
  pdfFrame.src = link.href;
  if (typeof pdfDialog.showModal === 'function') pdfDialog.showModal();
  else window.location.assign(link.href);
});
pdfClose?.addEventListener('click', () => pdfDialog?.close());
pdfDialog?.addEventListener('click', event => {
  if (event.target === pdfDialog) pdfDialog.close();
});
pdfDialog?.addEventListener('close', () => {
  if (pdfFrame) pdfFrame.src = 'about:blank';
});

const journeySection = document.getElementById('journey');
if (journeySection) journeySection.innerHTML = `
  <div class="section-wrap skills-wrap">
    <p class="eyebrow skills-kicker">— 02 · KỸ NĂNG</p>
    <h2 class="skills-title">Kỹ năng &amp; Năng lực</h2>
    <div class="skills-grid">
      <article class="skill-card">
        <h3><span class="skill-icon">📚</span>Giáo dục tiểu học</h3>
        <div class="skill-row"><div><span>Thấu hiểu người học</span></div><div class="skill-track"><span style="--level:82%"></span></div></div>
        <div class="skill-row"><div><span>Thiết kế hoạt động học tập</span></div><div class="skill-track"><span style="--level:72%"></span></div></div>
        <div class="skill-row"><div><span>Phương pháp dạy học</span></div><div class="skill-track"><span style="--level:68%"></span></div></div>
      </article>
      <article class="skill-card">
        <h3><span class="skill-icon">💻</span>Công nghệ số</h3>
        <div class="skill-row"><div><span>Quản lý tệp &amp; thư mục</span></div><div class="skill-track"><span style="--level:84%"></span></div></div>
        <div class="skill-row"><div><span>Tìm kiếm học thuật</span></div><div class="skill-track"><span style="--level:80%"></span></div></div>
        <div class="skill-row"><div><span>Thiết kế website / Google Sites</span></div><div class="skill-track"><span style="--level:72%"></span></div></div>
      </article>
      <article class="skill-card">
        <h3><span class="skill-icon">🤖</span>Trí tuệ nhân tạo</h3>
        <div class="skill-row"><div><span>Viết prompt rõ mục tiêu</span></div><div class="skill-track"><span style="--level:70%"></span></div></div>
        <div class="skill-row"><div><span>AI hỗ trợ học tập &amp; nội dung</span></div><div class="skill-track"><span style="--level:75%"></span></div></div>
        <div class="skill-row"><div><span>Sử dụng AI có trách nhiệm</span></div><div class="skill-track"><span style="--level:86%"></span></div></div>
      </article>
      <article class="skill-card">
        <h3><span class="skill-icon">🌟</span>Kỹ năng mềm</h3>
        <div class="skill-row"><div><span>Tư duy phản biện</span></div><div class="skill-track"><span style="--level:76%"></span></div></div>
        <div class="skill-row"><div><span>Làm việc nhóm</span></div><div class="skill-track"><span style="--level:82%"></span></div></div>
        <div class="skill-row"><div><span>Tự học &amp; nghiên cứu</span></div><div class="skill-track"><span style="--level:85%"></span></div></div>
      </article>
    </div>
  </div>`;

const aboutGrid = document.querySelector('.about-grid');
aboutGrid?.insertAdjacentHTML('afterend', `
  <div class="about-extras">
    <article class="goal-panel hobbies-panel">
      <p class="eyebrow">ĐIỀU MÌNH YÊU THÍCH</p>
      <h3>Sáng tạo từ những điều giản dị</h3>
      <div class="hobby-list"><span>📷 Chụp ảnh</span><span>🍳 Nấu ăn</span><span>📚 Khám phá điều mới</span></div>
    </article>
    <article class="goal-panel study-panel">
      <p class="eyebrow">MỤC TIÊU HỌC TẬP</p>
      <h3>Từng bước tiến gần hơn</h3>
      <ul><li>Đạt A+ môn Nhập môn Công nghệ số &amp; ứng dụng trí tuệ nhân tạo.</li><li>Đạt GPA cao trong Học kỳ II.</li><li>Hoàn thành chứng chỉ tiếng Anh.</li></ul>
    </article>
    <article class="goal-panel skill-panel">
      <p class="eyebrow">HỒ SƠ NĂNG LỰC · ĐANG PHÁT TRIỂN</p>
      <h3>Kỹ năng mình đang rèn luyện</h3>
      <div class="hobby-list"><span>🌐 Thiết kế website / Google Sites</span><span>🔍 Tìm kiếm và đánh giá thông tin</span><span>🧩 Sáng tạo nội dung số</span><span>🤖 Ứng dụng AI có trách nhiệm</span><span>🤝 Giao tiếp và cộng tác trực tuyến</span></div>
    </article>
    <article class="goal-panel portfolio-panel">
      <p class="eyebrow">MỤC TIÊU CỦA PORTFOLIO</p>
      <h3>Một không gian học tập, chia sẻ và phát triển</h3>
      <div class="purpose-grid">
        <p><span>01</span> Thể hiện kỹ năng số đã học, như thiết kế website và sử dụng các nền tảng như Google Sites.</p>
        <p><span>02</span> Lưu sản phẩm cá nhân để truy cập và chia sẻ thuận tiện trên máy tính, điện thoại.</p>
        <p><span>03</span> Hệ thống hóa và trình bày kết quả bài tập học phần.</p>
        <p><span>04</span> Chuẩn bị hồ sơ cá nhân để giới thiệu khi ứng tuyển, xin học bổng hoặc tìm cơ hội freelance về công nghệ số.</p>
        <p><span>05</span> Ghi lại quá trình, thành quả môn Công nghệ số và AI, đồng thời thể hiện dấu ấn cá nhân qua thiết kế.</p>
      </div>
    </article>
  </div>`);

const workSection = document.querySelector('.work-section');
if (workSection) {
  const label = workSection.querySelector('.eyebrow');
  const title = workSection.querySelector('.section-heading h2');
  const description = workSection.querySelector('.section-intro');
  if (label) label.textContent = '03 / TRANG DỰ ÁN';
  if (title) title.innerHTML = 'Bài tập & sản phẩm <span class="gradient-text">học phần.</span>';
  if (description) description.textContent = 'Mỗi dự án gồm mục tiêu, tóm tắt cách thực hiện và liên kết tới sản phẩm PDF để xem, lưu hoặc chia sẻ.';
}

const reflectionSection = document.getElementById('reflection');
if (reflectionSection) reflectionSection.innerHTML = `
  <div class="section-wrap reflection-wrap">
    <p class="eyebrow reflection-kicker">04 · TỔNG KẾT</p>
    <h2 class="reflection-title">Tổng kết &amp; Tri ân</h2>
    <h3 class="reflection-subtitle">💡 Bài học rút ra</h3>
    <div class="takeaways-grid">
      <article class="takeaway-card"><span>🧠</span><h4>Tư duy số hóa</h4><p>Tổ chức dữ liệu và thông tin có hệ thống giúp việc học, lưu trữ và chia sẻ thuận tiện hơn.</p></article>
      <article class="takeaway-card"><span>🔎</span><h4>Tư duy phản biện</h4><p>Đối chiếu nguồn tin, kiểm tra độ tin cậy và cân nhắc thông tin trước khi sử dụng.</p></article>
      <article class="takeaway-card"><span>💬</span><h4>Giao tiếp với AI</h4><p>Nêu yêu cầu rõ ràng giúp AI hỗ trợ tốt hơn; kết quả vẫn cần được kiểm chứng và chọn lọc.</p></article>
      <article class="takeaway-card"><span>🤝</span><h4>Hợp tác số</h4><p>Công cụ trực tuyến giúp nhóm phối hợp, trao đổi và cùng hoàn thiện sản phẩm học tập.</p></article>
      <article class="takeaway-card"><span>🎨</span><h4>Sáng tạo với AI</h4><p>AI có thể gợi mở ý tưởng; dấu ấn và quyết định sáng tạo vẫn đến từ người học.</p></article>
      <article class="takeaway-card"><span>⚖️</span><h4>Đạo đức AI</h4><p>Dùng AI có trách nhiệm, tôn trọng quyền riêng tư và giữ liêm chính trong học thuật.</p></article>
    </div>
    <h3 class="reflection-subtitle skills-learned-title">🛠 Những kỹ năng đã học được</h3>
    <div class="learned-skills"><span>🗂 Quản lý tệp &amp; thư mục</span><span>🔍 Tìm kiếm học thuật nâng cao</span><span>💬 Prompt Engineering</span><span>🤝 Hợp tác nhóm số</span><span>🤖 AI tạo sinh</span><span>⚖️ Đạo đức sử dụng AI</span><span>📊 Đánh giá nguồn tin</span><span>🔐 Bảo mật thông tin</span><span>✨ Sáng tạo nội dung số</span><span>🌐 Kỹ năng số toàn diện</span></div>
    <article class="thankyou-card">
      <div class="thankyou-flower">🌸</div>
      <h3>Lời tri ân &amp; Cảm ơn</h3>
      <p>Mình xin gửi lời cảm ơn chân thành đến quý thầy cô đã tận tình hướng dẫn, chia sẻ kiến thức và kinh nghiệm trong suốt học kỳ vừa qua.</p>
      <p>Cảm ơn các bạn trong nhóm học tập đã cùng nhau hợp tác, hỗ trợ và tạo nên những trải nghiệm học tập đáng nhớ.</p>
      <p>Đặc biệt, cảm ơn <strong>Trường Đại học Giáo dục – ĐHQGHN</strong> đã tạo môi trường học tập để mình khám phá kiến thức và phát triển bản thân.</p>
      <div class="thankyou-signature"><em>Trân trọng,</em><strong>Trần Thị Như Quỳnh</strong><span>Sinh viên năm 2 · Ngành Giáo dục tiểu học</span><span>Trường Đại học Giáo dục – ĐHQGHN · QH2025S</span><span>MSSV: 25010568</span></div>
    </article>
  </div>`;

// Soft glowing stars drift upward through the sky behind the page.
(() => {
  const canvas = document.getElementById('starfield');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let stars = [];
  let frame = 0;

  function resize() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const count = Math.min(190, Math.round(width * height / 6500));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.7 + Math.random() * 1.5,
      speed: 0.18 + Math.random() * 0.62,
      drift: (Math.random() - 0.5) * 0.16,
      phase: Math.random() * Math.PI * 2,
      twinkle: 0.012 + Math.random() * 0.025,
      bright: Math.random() < 0.14
    }));
    draw(true);
  }

  function draw(staticFrame = false) {
    context.clearRect(0, 0, width, height);
    for (const star of stars) {
      if (!staticFrame && !reducedMotion) {
        star.y -= star.speed;
        star.x += star.drift + Math.sin(star.phase * 0.7) * 0.12;
        star.phase += star.twinkle;
        if (star.y < -5) {
          star.y = height + 5;
          star.x = Math.min(width, Math.max(0, star.x + (Math.random() - 0.5) * width * 0.16));
        }
        if (star.x < -5) star.x = width + 5;
        if (star.x > width + 5) star.x = -5;
      }
      const glow = reducedMotion ? 0.78 : 0.48 + 0.52 * (0.5 + 0.5 * Math.sin(star.phase));
      const alpha = (star.bright ? 0.86 : 0.55) * glow;
      context.beginPath();
      context.fillStyle = `rgba(255,255,255,${alpha})`;
      context.shadowColor = 'rgba(214,112,226,.95)';
      context.shadowBlur = star.bright ? 16 : 8;
      context.arc(star.x, star.y, star.radius * (star.bright ? 1.25 : 1), 0, Math.PI * 2);
      context.fill();
      if (star.bright) {
        context.strokeStyle = `rgba(255,255,255,${alpha * 0.7})`;
        context.lineWidth = 0.7;
        context.beginPath();
        context.moveTo(star.x - 4, star.y);
        context.lineTo(star.x + 4, star.y);
        context.moveTo(star.x, star.y - 4);
        context.lineTo(star.x, star.y + 4);
        context.stroke();
      }
    }

    context.shadowBlur = 0;
    if (!reducedMotion) frame = requestAnimationFrame(() => draw());
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else if (!reducedMotion) draw();
  });
})();

const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow) {
  window.addEventListener('pointermove', event => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.classList.add('visible');
  }, { passive: true });
  window.addEventListener('pointerleave', () => cursorGlow.classList.remove('visible'), { passive: true });
}
