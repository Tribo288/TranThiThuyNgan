// Dữ liệu chi tiết 6 bài tập để hiển thị trong Modal
const PROJECTS_DATA = {
  1: {
    take: "TAKE 01 — BÀI TẬP 1 / MỤC 1.4",
    title: "Máy tính và các thiết bị ngoại vi",
    url: "https://docs.google.com/document/d/1IRvmcw2ehv4-Q0_3l-7e7z7aVhBWjUjhSwutC1PLONA/edit?usp=sharing",
    goal: "Trang bị kiến thức nền tảng và kỹ năng thực tế để làm chủ máy tính, phân biệt linh kiện phần cứng (CPU, RAM, ổ cứng) và phần mềm, rèn luyện thói quen sắp xếp tệp tin khoa học và ý thức sử dụng công nghệ an toàn.",
    outcome: "Nắm vững cấu hình máy tính, vai trò hệ điều hành, kết nối không dây (Wi-Fi, Bluetooth) và thành thạo bộ công cụ văn phòng (Word, Excel, PowerPoint).",
    process: "Mở File Explorer (Windows + E), tạo thư mục chính ThucHanh_hotensinhvien, tạo và đổi tên GhiChu.txt thành GhiChuQuanTrong.txt. Tạo thư mục con TaiLieu, thực hành sao chép (Ctrl + C/V) và di chuyển tệp DiChuyen.txt (Ctrl + X/V). Cuối cùng thực hành xóa thường (Delete) và xóa vĩnh viễn (Shift + Delete)."
  },
  2: {
    take: "TAKE 02 — BÀI TẬP 2 / MỤC 2.4",
    title: "Khai thác dữ liệu và thông tin học thuật",
    url: "https://docs.google.com/document/d/1Qh9UW-U-8WagKdOPRLSqxbWwEnZ45s2QhBPE_2afNB8/edit?tab=t.0",
    goal: "Phân biệt dữ liệu, thông tin, tri thức; tổ chức lưu trữ khoa học; vận dụng chiến lược tìm kiếm nâng cao và rèn luyện tư duy phản biện để đánh giá độ tin cậy của nguồn tin.",
    outcome: "Hình thành kỹ năng nhận diện tin giả, tôn trọng bản quyền, tránh đạo văn và trích dẫn tài liệu đúng quy cách học thuật.",
    process: "Chọn đề tài: Sức ảnh hưởng của truyền thông và mạng xã hội đối với sự phát triển của điện ảnh Việt Nam (bối cảnh doanh thu phim Việt 2025). Xây dựng bộ từ khóa song ngữ Việt - Anh, lọc chọn 10 tài liệu (5 bài báo khoa học, 1 sách chuyên khảo, 4 bài báo chính thống từ Bộ VHTTDL, VietnamPlus...). Lập bảng đánh giá ưu điểm, hạn chế và độ tin cậy của từng nguồn."
  },
  3: {
    take: "TAKE 03 — BÀI TẬP 2 / MỤC 3.4",
    title: "Tổng quan về trí tuệ nhân tạo & Kỹ thuật viết Prompt",
    url: "https://docs.google.com/document/d/14NiibFySXPhkznLqBjMKt3szIBcZxyqUBPG1YPP1-Uw/edit?tab=t.0#heading=h.xl93j7d0nq4n",
    goal: "Hiểu lịch sử phát triển, phân biệt AI, học máy, học sâu, AI tạo sinh; nắm nguyên lý LLM và rèn luyện kỹ năng viết Prompt hiệu quả cho học tập.",
    outcome: "Làm chủ cách giao tiếp với AI (ChatGPT, Gemini, Copilot) và nhận diện rõ các vấn đề đạo đức, liêm chính học thuật khi ứng dụng AI.",
    process: "Thực hiện 3 tác vụ (tóm tắt bài đọc về tác động mạng xã hội đến thanh thiếu niên, giải thích khái niệm lạm phát, tạo bộ câu hỏi ôn tập GDCD lớp 10). Với mỗi tác vụ đều so sánh 3 cấp độ Prompt (cơ bản → cải tiến → nâng cao), từ đó đúc kết công thức Master Prompt gồm: Vai trò, Đối tượng, Nhiệm vụ, Ngữ cảnh, Các bước thực hiện, Định dạng đầu ra và Giới hạn."
  },
  4: {
    take: "TAKE 04 — BÀI TẬP 3 / MỤC 4.4",
    title: "Giao tiếp và hợp tác trong môi trường số",
    url: "https://docs.google.com/document/d/1oNYsnXnrhPnzcsfUSApxEYvs3levIFnR2SGo1HlXqeY/edit?usp=sharing",
    goal: "Vận dụng thành thạo công cụ giao tiếp, hợp tác trực tuyến; thực hành ứng xử văn minh trên mạng (Netiquette), quản lý danh tính số và bảo vệ quyền riêng tư.",
    outcome: "Củng cố kỹ năng phối hợp làm việc nhóm từ xa, tôn trọng ý kiến tập thể và bám sát tiến độ dự án.",
    process: "Trong dự án nhóm xây dựng kế hoạch học tập và quản lý thời gian cho sinh viên năm nhất, em đảm nhận nghiên cứu tài liệu, soạn thảo và quản lý tệp. Kết hợp Messenger (bình chọn lịch họp, ghim thông tin), Google Docs (chế độ gợi ý, bình luận, lịch sử phiên bản) và Google Drive (phân chia thư mục, chuẩn hóa tên tệp và phân quyền)."
  },
  5: {
    take: "TAKE 05 — BÀI TẬP 2 / MỤC 5.4",
    title: "Sáng tạo nội dung số với AI tạo sinh",
    url: "https://docs.google.com/document/d/1_OqE82C2iXmtcAs5r0WfBQRDC6hhehKc_Lpdzc2sbz0/edit?usp=sharing",
    goal: "Nắm quy trình sáng tạo nội dung số có hệ thống; sử dụng công cụ AI tạo sinh kết hợp chỉnh sửa thủ công và phân tích các vấn đề bản quyền, sở hữu trí tuệ.",
    outcome: "Chuyển dịch vai trò từ người thực thi thủ công sang người điều phối, kiểm chứng thông tin và đảm bảo tính minh bạch trong sáng tạo.",
    process: "Thiết kế Infographic “Sống xanh tại đô thị – 5 thói quen nhỏ cho sinh viên bận rộn” bằng bộ ba công cụ: Google Gemini (lên dàn ý), Midjourney (tạo 5 nhân vật phong cách phẳng đồng bộ bằng prompt tiếng Anh), Canva AI (tách nền, mở rộng khung). Sau đó tự tay chọn hệ màu, cặp font tiếng Việt, vẽ đường dẫn mắt và cân đối khoảng trắng."
  },
  6: {
    take: "TAKE 06 — BÀI TẬP 4 / MỤC 6.4",
    title: "An toàn và liêm chính học thuật trong môi trường số",
    url: "https://docs.google.com/document/d/1U0npE-s4l1gXtb4jP-DQ_mkmvRjNIXAJ4Ou6eWh7pzs/edit?usp=sharing",
    goal: "Nhận diện nguy cơ an ninh mạng, bảo vệ dấu chân số và sức khỏe số; định nghĩa, phòng tránh vi phạm liêm chính học thuật và hiểu quy định pháp luật Việt Nam về AI.",
    outcome: "Nắm vững kỹ năng tự bảo vệ dữ liệu cá nhân, phòng tránh gian lận học thuật và sử dụng AI có trách nhiệm.",
    process: "Tìm hiểu khung năng lực AI gồm 6 miền tại Trường ĐH Khoa học Xã hội & Nhân văn – ĐHQGHN, so sánh với NEU và UEH. Thực hiện bài phân tích tác động của AI tạo sinh đối với sáng tạo điện ảnh qua 3 prompt trên ChatGPT, tự biên tập, viết khai báo minh bạch và xây dựng bộ 7 nguyên tắc cá nhân cùng infographic tóm tắt."
  }
};

// Menu mobile
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Bộ lọc dự án
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      if (filter === "all" || card.dataset.category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Modal chi tiết dự án
const modal = document.getElementById("projectModal");
const modalTake = document.getElementById("modalTake");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalDocLink = document.getElementById("modalDocLink");
const modalClose = document.getElementById("modalClose");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function openModal(id) {
  const data = PROJECTS_DATA[id];
  if (!data) return;
  modalTake.textContent = data.take;
  modalTitle.textContent = data.title;
  modalDocLink.href = data.url;
  modalBody.innerHTML = `
    <h4>Mục tiêu bài học</h4>
    <p>${data.goal}</p>
    <h4>Kết quả đạt được</h4>
    <p>${data.outcome}</p>
    <h4>Tóm tắt quy trình thực hiện</h4>
    <p>${data.process}</p>
  `;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.project));
});

modalClose.addEventListener("click", closeModal);
modalCloseBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Chuyển đổi giao diện sáng/tối, ghi nhớ lựa chọn trên thiết bị
const themeToggle = document.getElementById("themeToggle");
const themeToggleIcon = themeToggle?.querySelector(".theme-toggle-icon");

if (themeToggle) {
  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch {
    // Tiếp tục sử dụng giao diện mặc định nếu bộ nhớ trình duyệt không khả dụng.
  }

  const setTheme = (theme) => {
    const isLight = theme === "light";
    document.body.dataset.theme = isLight ? "light" : "dark";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute(
      "aria-label",
      `Chuyển sang giao diện ${isLight ? "tối" : "sáng"}`
    );
    if (themeToggleIcon) themeToggleIcon.textContent = isLight ? "☾" : "☀";
  };

  setTheme(savedTheme);
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Đổi giao diện vẫn hoạt động dù không thể ghi nhớ lựa chọn.
    }
  });
}
