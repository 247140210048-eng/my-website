document.addEventListener("DOMContentLoaded", () => {
  const courses = window.EDUCODE_COURSES || [];
  const params = new URLSearchParams(location.search);
  const course = courses.find(item => item.id === (params.get("id") || params.get("course"))) || courses[0];
  if (!course) return;
  const allLessons = course.chapters.flatMap((chapter, ci) => chapter.lessons.map((lesson, li) => ({...lesson, chapterIndex: ci, lessonIndex: li, chapterTitle: chapter.title})));
  const total = allLessons.length;
  const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  const link = (id, href) => { const el = document.getElementById(id); if (el) el.href = href; };
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const courseUrl = `course_detail.html?id=${encodeURIComponent(course.id)}`;
  const courseTitle = document.getElementById("course-title");
  if (courseTitle) {
    setText("crumb-course", course.title); setText("course-category", course.category.toUpperCase());
    setText("course-title", course.title); setText("course-description", course.description);
    setText("sidebar-title", course.title); setText("sidebar-course-title", course.title);
    setText("course-meta", `${total} bài học  ·  ${course.hours} giờ  ·  ${course.level}`);
    setText("sidebar-meta", `${total} bài học · ${course.hours} giờ học · Trình độ: ${course.level}`);
    const purchaseBox = document.createElement("div");
    purchaseBox.className = "course-purchase";
    purchaseBox.dataset.courseId = course.id;
    purchaseBox.innerHTML = `<strong class="course-purchase__price">${Number(course.price || 0).toLocaleString("vi-VN")}đ</strong><div class="course-purchase__actions"><button type="button" class="btn btn-primary ec-buy-now" data-course-id="${course.id}">Mua ngay</button><button type="button" class="btn btn-outline ec-add-cart" data-course-id="${course.id}">Thêm vào giỏ hàng</button></div>`;
    const sidebar = document.querySelector(".learning-sidebar .sidebar-card");
    if (sidebar) sidebar.insertBefore(purchaseBox, sidebar.querySelector(".btn"));
    const image = document.getElementById("course-illustration"); if (image) { image.src = `../assets/images/${course.image}`; image.alt = `Minh họa ${course.title}`; }
    const outcomes = document.getElementById("course-outcomes");
    if (outcomes) outcomes.innerHTML = course.outcomes.map(x => `<li>${escapeHTML(x)}</li>`).join("");
    setText("lesson-count", `${total} bài · ${course.hours} giờ`);
    const curriculum = document.getElementById("curriculum");
    if (curriculum) curriculum.innerHTML = course.chapters.map((chapter, ci) => `<details class="chapter-item" ><summary><span><b>Chương ${String(ci+1).padStart(2,"0")}</b>${escapeHTML(chapter.title)}</span><small>${chapter.lessons.length} bài học</small></summary><div class="chapter-lessons">${chapter.lessons.map((lesson, li) => `<a class="chapter-lesson" href="lesson_detail.html?course=${course.id}&lesson=${lesson.id}"><span class="lesson-index">${String(li+1).padStart(2,"0")}</span><span><strong>${escapeHTML(lesson.title)}</strong><small>${escapeHTML(lesson.tags.join(" · "))}</small></span><em>${lesson.minutes} phút</em></a>`).join("")}</div></details>`).join("");
    return;
  }
  const lessonId = params.get("lesson");
  const account = window.EDUCODE_ACCOUNT;
  const hasAccess = Boolean(account && account.ownsCourse(course.id));
  if (!hasAccess) {
    const main = document.querySelector(".learning-page .container");
    if (main) {
      main.innerHTML = `
        <nav class="breadcrumb"><a href="index.html">Trang chủ</a><span>/</span><a href="courses.html">Khóa học</a><span>/</span><a href="course_detail.html?id=${encodeURIComponent(course.id)}">${escapeHTML(course.title)}</a><span>/</span><span>Bài học</span></nav>
        <section class="course-locked-card">
          <div class="course-locked-icon">🔒</div>
          <span class="eyebrow">NỘI DUNG ĐANG KHÓA</span>
          <h1>Bạn chưa sở hữu khóa học này</h1>
          <p>Mục lục khóa học được xem tự do. Để truy cập lý thuyết, ví dụ và bài tập của từng bài học, bạn cần mua khóa học trước.</p>
          <div class="course-locked-actions">
            <a class="btn btn-outline" href="course_detail.html?id=${encodeURIComponent(course.id)}">Xem mục lục khóa học</a>
            <button type="button" class="btn btn-primary ec-buy-now" data-course-id="${course.id}">Mua khóa học – ${Number(course.price || 0).toLocaleString("vi-VN")}đ</button>
          </div>
          <p class="course-locked-note">Nếu bạn đã mua khóa học bằng tài khoản khác, hãy đăng nhập đúng tài khoản đã mua.</p>
        </section>`;
    }
    return;
  }
  const lessonIndex = allLessons.findIndex(x => x.id === lessonId);
  const current = allLessons[lessonIndex >= 0 ? lessonIndex : 0];
  const lessonUrl = item => `lesson_detail.html?course=${course.id}&lesson=${item.id}`;
  setText("crumb-course", course.title); setText("lesson-course-link", course.title); link("lesson-course-link", courseUrl);
  setText("lesson-position", `${current.chapterTitle.toUpperCase()} · BÀI ${current.lessonIndex+1}`);
  setText("lesson-title", current.title); setText("lesson-crumb", current.title);
  setText("lesson-summary", current.summary); setText("lesson-meta", `${current.minutes} phút  ·  ${course.level}  ·  ${course.title}`);
  const visual = document.getElementById("lesson-visual-image"); if (visual) { visual.src = `../assets/images/lesson_${course.id}_${current.chapterIndex + 1}.svg`; visual.alt = `Sơ đồ minh họa khóa học ${course.title}`; }
  setText("lesson-theory", current.theory); setText("lesson-analysis", `Đọc ví dụ theo thứ tự thực thi: xác định dữ liệu được đưa vào, theo dõi các biến hoặc cấu trúc được sử dụng, sau đó đối chiếu kết quả với yêu cầu. Với nội dung này, trọng tâm là ${current.title.toLowerCase()}.`);
  setText("lesson-takeaway", current.takeaway); setText("lesson-practice", current.practice);
  setText("lesson-code", current.code); setText("code-language", course.id === "web" ? "HTML / CSS" : course.id === "database" ? "SQL" : course.id === "ai" ? "Python / giả mã" : course.id === "javascript" ? "JavaScript" : course.id === "java" ? "Java" : course.id === "cpp" || course.id === "algorithm" ? "C++" : "Python");
  const tags = document.getElementById("lesson-tags"); if (tags) tags.innerHTML = current.tags.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join("");
  setText("sidebar-course-title", course.title);
  const outline = document.getElementById("lesson-outline");
  if (outline) outline.innerHTML = course.chapters.map((chapter, ci) => `<div class="outline-chapter"><strong>Chương ${ci+1}. ${escapeHTML(chapter.title)}</strong>${chapter.lessons.map(lesson => `<a class="${lesson.id === current.id ? "is-current" : ""}" href="${lessonUrl(lesson)}">${escapeHTML(lesson.title)}</a>`).join("")}</div>`).join("");
  link("back-course", courseUrl);
  if (lessonIndex > 0) link("previous-lesson", lessonUrl(allLessons[lessonIndex-1])); else { const prev = document.getElementById("previous-lesson"); if (prev) { prev.href = courseUrl; prev.textContent = "← Mục lục"; } }
  if (lessonIndex < allLessons.length - 1) link("next-lesson", lessonUrl(allLessons[lessonIndex+1])); else { const next = document.getElementById("next-lesson"); if (next) { next.href = courseUrl; next.textContent = "Hoàn thành khóa học ✓"; } }
  const copy = document.getElementById("copy-code"); if (copy) copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(current.code); copy.textContent = "Đã sao chép"; } catch { copy.textContent = "Không thể sao chép"; } });
});
