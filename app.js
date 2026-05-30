/* ===================== NAVIGATION ===================== */
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.content-section');
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('mainNav');

hamburger.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = link.dataset.section;
    sections.forEach(s => s.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));
    document.getElementById(target).classList.add('active');
    link.classList.add('active');
    mainNav.classList.remove('open');
    window.scrollTo({ top: document.querySelector('.main-content').offsetTop - 70, behavior: 'smooth' });
  });
});

document.querySelector('.cta-btn').addEventListener('click', e => {
  e.preventDefault();
  sections.forEach(s => s.classList.remove('active'));
  navLinks.forEach(l => l.classList.remove('active'));
  document.getElementById('formulas').classList.add('active');
  navLinks[0].classList.add('active');
  window.scrollTo({ top: document.querySelector('.main-content').offsetTop - 70, behavior: 'smooth' });
});

/* ===================== PRACTICE DATA ===================== */
const practiceData = [
  {
    tag: 'blue',
    label: 'Paraphrase câu',
    q: 'Viết lại câu sau bằng cấu trúc và từ vựng khác, giữ nguyên ý nghĩa:',
    sentence: 'Many young people spend too much time using social media every day.',
    hint: 'Dùng: "A considerable number of" / "excessive" / "social media platforms such as Instagram"',
    sample: 'A considerable number of adolescents devote an excessive amount of time to social media platforms on a daily basis.'
  },
  {
    tag: 'purple',
    label: 'Viết câu phức',
    q: 'Kết hợp 2 câu đơn sau thành 1 câu phức (dùng although / which / whose):',
    sentence: 'The government invested heavily in education. The literacy rate remained low.',
    hint: '"Although the government..." hoặc dùng mệnh đề quan hệ "which"',
    sample: 'Although the government invested heavily in education, the literacy rate remained surprisingly low.'
  },
  {
    tag: 'green',
    label: 'Topic sentence',
    q: 'Viết topic sentence (câu chủ đề) cho body paragraph về luận điểm sau:',
    sentence: 'Lợi ích của việc học trực tuyến với sinh viên đại học',
    hint: 'Bắt đầu bằng: "One significant advantage of..." hoặc "Online learning offers..." — đừng quá chung chung!',
    sample: 'One significant advantage of online learning is that it affords university students the flexibility to study at their own pace, regardless of geographical constraints.'
  },
  {
    tag: 'amber',
    label: 'Thêm ví dụ',
    q: 'Mở rộng câu sau bằng cách thêm ví dụ cụ thể (dùng "For instance" hoặc "To illustrate"):',
    sentence: 'Air pollution has serious consequences for public health.',
    hint: 'Thêm dữ liệu giả thuyết hoặc ví dụ về thành phố / quốc gia cụ thể',
    sample: 'Air pollution has serious consequences for public health. For instance, in heavily industrialised cities such as Beijing, elevated levels of particulate matter have been directly linked to a significant rise in respiratory conditions among the population.'
  },
  {
    tag: 'coral',
    label: 'Concession + Refutation',
    q: 'Viết câu thừa nhận quan điểm đối lập rồi phản bác lại về chủ đề:',
    sentence: 'Chủ đề: Công nghệ có hại cho trẻ em',
    hint: '"Admittedly, technology... However/Nevertheless, ... [lập luận mạnh hơn]"',
    sample: 'Admittedly, excessive screen time can negatively affect children\'s concentration and sleep patterns. Nevertheless, when used responsibly under parental guidance, technology can serve as a powerful educational tool that prepares young people for an increasingly digital future.'
  },
  {
    tag: 'blue',
    label: 'Passive voice học thuật',
    q: 'Chuyển câu chủ động sau sang câu bị động học thuật:',
    sentence: 'Researchers have found that exercise significantly reduces the risk of heart disease.',
    hint: '"It has been found that..." hoặc "Exercise has been found to..."',
    sample: 'It has been found by researchers that exercise significantly reduces the risk of heart disease. / Exercise has been found to significantly reduce the risk of heart disease.'
  },
  {
    tag: 'purple',
    label: 'Câu so sánh',
    q: 'Viết câu so sánh hai đối tượng dưới đây (dùng "whereas" hoặc "compared to"):',
    sentence: 'Phương tiện công cộng và xe cá nhân (tiêu chí: môi trường và tiện lợi)',
    hint: '"Whereas public transport... private vehicles..." — nêu 1 điểm khác biệt rõ ràng về môi trường hoặc tiện ích',
    sample: 'Whereas public transport offers a more environmentally sustainable and cost-effective means of travel, private vehicles provide individuals with greater convenience and flexibility in terms of route planning and scheduling.'
  }
];

/* ===================== PRACTICE RENDER ===================== */
let currentPractice = 0;

function renderPractice() {
  const d = practiceData[currentPractice];
  const pct = Math.round(((currentPractice + 1) / practiceData.length) * 100);
  document.getElementById('prac-label').textContent = `Câu ${currentPractice + 1} / ${practiceData.length}`;
  document.getElementById('progFill').style.width = pct + '%';

  document.getElementById('practiceCard').innerHTML = `
    <div class="card-tag ${d.tag}">${d.label}</div>
    <h3>${d.q}</h3>
    <div class="formula-box">${d.sentence}</div>
    <textarea class="writing-area" id="pracInput" placeholder="Viết câu của bạn ở đây..." oninput="countW('pracInput','pracWC')"></textarea>
    <div class="wc-bar"><span class="wc-count" id="pracWC">0</span> từ</div>
    <div class="btn-row">
      <button class="btn-primary" onclick="checkPractice()">Kiểm tra</button>
      <button class="btn-sec" onclick="nextPractice()">Câu tiếp →</button>
      <button class="btn-ghost" onclick="toggleHint()">Gợi ý</button>
    </div>
    <div class="feedback-box" id="pracFeedback"></div>
    <div class="feedback-box tip" id="pracSample" style="display:none">
      <strong>Mẫu tham khảo:</strong><br>${d.sample}
    </div>
  `;
}

function countW(inputId, countId) {
  const el = document.getElementById(inputId);
  const cnt = document.getElementById(countId);
  if (!el || !cnt) return;
  cnt.textContent = el.value.trim().split(/\s+/).filter(w => w).length;
}

function toggleHint() {
  const d = practiceData[currentPractice];
  const fb = document.getElementById('pracFeedback');
  fb.className = 'feedback-box tip show';
  fb.innerHTML = `<strong>💡 Gợi ý:</strong> ${d.hint}`;
}

function checkPractice() {
  const val = (document.getElementById('pracInput')?.value || '').trim();
  const fb = document.getElementById('pracFeedback');
  const sample = document.getElementById('pracSample');
  if (!val) { fb.className = 'feedback-box warn show'; fb.innerHTML = 'Hãy viết câu trả lời trước!'; return; }
  const wc = val.split(/\s+/).filter(w => w).length;
  const d = practiceData[currentPractice];
  const origWords = d.sentence.toLowerCase().split(/\s+/);
  const yourWords = val.toLowerCase().split(/\s+/);
  const overlap = yourWords.filter(w => origWords.includes(w) && w.length > 4).length;
  const overlapPct = overlap / origWords.length;

  if (wc < 5) {
    fb.className = 'feedback-box warn show';
    fb.innerHTML = '❌ Quá ngắn! Hãy viết câu đầy đủ hơn.';
  } else if (overlapPct > 0.55) {
    fb.className = 'feedback-box tip show';
    fb.innerHTML = '⚠️ <strong>Cần paraphrase thêm!</strong> Còn quá nhiều từ giống bản gốc. Hãy thay synonym cho các từ chính và đổi cấu trúc câu.';
  } else {
    fb.className = 'feedback-box good show';
    fb.innerHTML = `✅ <strong>Tốt!</strong> Câu ${wc} từ của bạn đã paraphrase tốt. So sánh với bản mẫu bên dưới để học thêm cách diễn đạt nâng cao.`;
    sample.style.display = 'block';
  }
}

function nextPractice() {
  currentPractice = (currentPractice + 1) % practiceData.length;
  renderPractice();
}

/* ===================== PARAGRAPH TASKS ===================== */
const paraTasks = [
  {
    title: 'Viết body paragraph — Ủng hộ làm việc từ xa',
    prompt: 'Đề bài: "The rise of remote work has more advantages than disadvantages. To what extent do you agree?"\n\nHãy viết 1 body paragraph ủng hộ lợi ích của làm việc từ xa.',
    structure: 'P: Nêu luận điểm (remote work + 1 lợi ích cụ thể)\nE: Giải thích tại sao (This is because / This means...)\nE: Ví dụ cụ thể (For instance...)\nL: Kết đoạn liên hệ câu hỏi (Therefore / Thus...)'
  },
  {
    title: 'Viết body paragraph — Phản đối cấm xe cá nhân',
    prompt: 'Đề bài: "Governments should ban private car ownership in cities to reduce pollution."\n\nHãy viết 1 body paragraph phản đối việc cấm xe cá nhân.',
    structure: 'P: Topic sentence phản đối rõ ràng\nE: Lý do / giải thích (many people rely on...)\nE: Ví dụ cụ thể (For example, in rural communities...)\nL: Câu kết đoạn'
  },
  {
    title: 'Viết body paragraph — Nguyên nhân béo phì trẻ em',
    prompt: 'Đề bài: "Childhood obesity is a growing problem. Discuss the causes and suggest solutions."\n\nViết 1 body paragraph về nguyên nhân của béo phì ở trẻ em.',
    structure: 'P: Topic sentence nêu nguyên nhân chính\nE: Giải thích chi tiết nguyên nhân đó\nE: Ví dụ minh họa cụ thể\nL: Link về tác động của nguyên nhân'
  },
  {
    title: 'Viết body paragraph — Lợi ích của giáo dục đại học',
    prompt: 'Đề bài: "University education should be free for all students. Do you agree or disagree?"\n\nViết 1 body paragraph về lợi ích kinh tế của giáo dục đại học miễn phí.',
    structure: 'P: Luận điểm về lợi ích kinh tế\nE: Giải thích cơ chế (free education → more graduates → stronger economy)\nE: Dữ liệu / ví dụ từ quốc gia cụ thể\nL: Kết luận đoạn văn'
  }
];

const para2Tasks = [
  'Some people believe that social media has had a negative impact on society. Others argue it has been positive. Discuss both views and give your own opinion.',
  'In many countries, more and more people are choosing to live alone. What are the reasons for this? Is it a positive or negative development?',
  'The increasing use of technology in the workplace has made it easier for employees to work from home. To what extent is this a positive trend?',
  'Some people think that children should be taught how to manage money at school. To what extent do you agree or disagree?',
  'Many people argue that governments should invest more money in public services rather than in arts and culture. To what extent do you agree?'
];

const outlineTasks = [
  'Some people think that the government should make university education free for all students. Others disagree. Discuss both views and give your opinion.',
  'In some countries, the elderly population is increasing rapidly. What are the causes of this trend, and what problems might it lead to?',
  'Many cities have problems with traffic congestion. What do you think are the main causes of this problem? What measures can be taken to address it?',
];

let currentParaTask = 0;
let currentPara2Task = 0;
let currentOutlineTask = 0;

function loadParaTask() {
  const t = paraTasks[currentParaTask % paraTasks.length];
  document.getElementById('paraTitleEl').textContent = t.title;
  document.getElementById('paraPromptEl').textContent = t.prompt;
  document.getElementById('paraStructureEl').textContent = t.structure;
  document.getElementById('paraInput').value = '';
  document.getElementById('paraWC').textContent = '0';
  const fb = document.getElementById('paraFeedback');
  fb.className = 'feedback-box'; fb.innerHTML = '';
  document.getElementById('paraInput').oninput = () => countW('paraInput', 'paraWC');
  currentParaTask++;
}

function checkParagraph() {
  const val = document.getElementById('paraInput').value.trim();
  const fb = document.getElementById('paraFeedback');
  const wc = val.split(/\s+/).filter(w => w).length;
  if (wc < 20) { fb.className = 'feedback-box warn show'; fb.innerHTML = '⚠️ Hãy viết nhiều hơn! Body paragraph tốt cần ít nhất 80–120 từ.'; return; }
  const checks = {
    hasPoint: /one (major|key|significant|important|primary)|firstly|a (major|key|significant)|another|furthermore, one/i.test(val),
    hasExplain: /this is because|this means|as a result|therefore|consequently|this (can|will|would)/i.test(val),
    hasExample: /for (instance|example)|to illustrate|such as|in (many|some|most) (countries|cases|societies)/i.test(val),
    hasLink: /therefore|thus|hence|in conclusion|it is (clear|evident)|this (demonstrates|highlights|shows|suggests)/i.test(val),
  };
  const tips = [];
  if (!checks.hasPoint) tips.push('Thêm <strong>topic sentence</strong> rõ ràng (One major advantage is... / A key reason is...)');
  if (!checks.hasExplain) tips.push('Thêm <strong>giải thích</strong> (This is because... / This means that...)');
  if (!checks.hasExample) tips.push('Thêm <strong>ví dụ</strong> (For instance... / For example...)');
  if (!checks.hasLink) tips.push('Thêm <strong>câu kết đoạn</strong> (Therefore... / Thus, it is clear that...)');
  if (tips.length === 0) {
    fb.className = 'feedback-box good show';
    fb.innerHTML = `✅ <strong>Xuất sắc!</strong> Đoạn văn ${wc} từ của bạn có đủ cấu trúc PEEL. Hãy thử tab "AI Chấm bài" để nhận phân tích chi tiết hơn!`;
  } else {
    fb.className = 'feedback-box tip show';
    fb.innerHTML = `📝 Đoạn văn ${wc} từ — còn thiếu:<ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>`;
  }
}

function showParaHint() {
  const t = paraTasks[(currentParaTask - 1 + paraTasks.length) % paraTasks.length];
  const fb = document.getElementById('paraFeedback');
  fb.className = 'feedback-box tip show';
  fb.innerHTML = `<strong>💡 Nhắc lại cấu trúc PEEL:</strong><br>${t.structure.replace(/\n/g, '<br>')}`;
}

function loadPara2Task() {
  const p = para2Tasks[currentPara2Task % para2Tasks.length];
  document.getElementById('para2PromptEl').innerHTML = `<strong>Đề bài:</strong> "${p}"`;
  document.getElementById('para2Input').value = '';
  document.getElementById('para2WC').textContent = '0';
  const fb = document.getElementById('para2Feedback');
  fb.className = 'feedback-box'; fb.innerHTML = '';
  document.getElementById('para2Input').oninput = () => countW('para2Input', 'para2WC');
  currentPara2Task++;
}

function checkParaphrase() {
  const val = document.getElementById('para2Input').value.trim();
  const fb = document.getElementById('para2Feedback');
  const wc = val.split(/\s+/).filter(w => w).length;
  if (wc < 10) { fb.className = 'feedback-box warn show'; fb.innerHTML = '⚠️ Câu mở bài cần ít nhất 30–40 từ. Viết đủ phần paraphrase + thesis statement!'; return; }
  const hasThesis = /i (believe|argue|maintain|contend)|it is (my view|argued|clear)|this essay (argues|will argue|contends)|i (would argue|firmly believe)/i.test(val);
  const tips = [];
  if (!hasThesis) tips.push('Thêm <strong>thesis statement</strong> rõ ràng (I believe... / It is my view that... / This essay argues...)');
  if (wc < 25) tips.push('Câu mở bài nên dài 35–45 từ để cover đủ paraphrase + thesis');
  if (tips.length === 0) {
    fb.className = 'feedback-box good show';
    fb.innerHTML = `✅ <strong>Tốt!</strong> Câu mở bài ${wc} từ có đủ phần paraphrase và thesis statement. Luyện tập thêm để tăng tốc độ viết!`;
  } else {
    fb.className = 'feedback-box tip show';
    fb.innerHTML = `📝 Câu mở bài ${wc} từ — cần bổ sung:<ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>`;
  }
}

function loadOutlineTask() {
  const p = outlineTasks[currentOutlineTask % outlineTasks.length];
  document.getElementById('outlinePromptEl').textContent = `Đề bài: "${p}"`;
  ['outlineIntro', 'outlineBody1', 'outlineBody2', 'outlineConc'].forEach(id => {
    document.getElementById(id).value = '';
  });
  currentOutlineTask++;
}

/* ===================== AI CHECKER ===================== */
document.getElementById('checkerInput').addEventListener('input', function() {
  const wc = this.value.trim().split(/\s+/).filter(w => w).length;
  document.getElementById('checkerWC').textContent = wc;
});

async function runChecker() {
  const val = document.getElementById('checkerInput').value.trim();
  const out = document.getElementById('checkerOutput');
  const btn = document.getElementById('checkerBtn');
  if (!val) {
    out.className = 'checker-output show';
    out.innerHTML = '<div class="feedback-box warn show">Hãy dán nội dung vào ô trên trước!</div>';
    return;
  }
  btn.disabled = true;
  btn.textContent = 'Đang phân tích...';
  out.className = 'checker-output show';
  out.innerHTML = `<div style="display:flex;align-items:center;gap:12px;color:#6b6b6b;font-size:14px">
    <div class="loading-dots"><span></span><span></span><span></span></div>
    AI đang phân tích bài viết của bạn theo tiêu chí IELTS...
  </div>`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: `Bạn là giám khảo IELTS chuyên nghiệp với 10 năm kinh nghiệm. Hãy phân tích đoạn văn/câu sau theo 4 tiêu chí IELTS Writing.

Văn bản cần chấm:
"${val}"

Hãy đưa ra phân tích theo format sau (viết bằng tiếng Việt, thực tế và hữu ích):

🎯 BAND SCORE ƯỚC TÍNH: [x.0 hoặc x.5]

📊 PHÂN TÍCH 4 TIÊU CHÍ:

1. Task Achievement/Response: [1-2 câu nhận xét]
2. Coherence & Cohesion: [1-2 câu nhận xét]  
3. Lexical Resource: [1-2 câu nhận xét]
4. Grammatical Range & Accuracy: [1-2 câu nhận xét]

✅ ĐIỂM MẠNH:
- [2-3 điểm mạnh cụ thể]

⚠️ CẦN CẢI THIỆN:
- [2-3 điểm cần cải thiện với hướng dẫn cụ thể]

✍️ CÂU VIẾT LẠI TỐT HƠN (nếu có):
[Viết lại 1-2 câu quan trọng nhất theo chuẩn band 7+]`
        }]
      })
    });
    const data = await res.json();
    const text = data.content?.map(i => i.text || '').join('') || 'Không nhận được phản hồi.';
    out.innerHTML = `<div class="ai-response">${text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>`;
  } catch (e) {
    out.innerHTML = '<div class="feedback-box warn show">❌ Lỗi kết nối. Vui lòng kiểm tra kết nối mạng và thử lại.</div>';
  } finally {
    btn.disabled = false;
    btn.textContent = 'Phân tích bài viết ↗';
  }
}

/* ===================== INIT ===================== */
document.addEventListener('DOMContentLoaded', () => {
  renderPractice();
  loadParaTask();
  loadPara2Task();
  loadOutlineTask();
  // wire up para input events
  document.getElementById('paraInput').addEventListener('input', () => countW('paraInput', 'paraWC'));
  document.getElementById('para2Input').addEventListener('input', () => countW('para2Input', 'para2WC'));
});
