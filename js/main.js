/* Điều hướng mục lục, lọc mạng lưới 3S, phiếu liên hệ và xem ảnh.
   Trang là một tệp tĩnh: mở index.html là chạy, không cần máy chủ. */

(function () {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector("#toc-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const sectionLinks = document.querySelectorAll(".toc-list > li > a");

  /* Chiều cao đầu trang đổi theo màn hình, nên offset cuộn phải đo lại. */
  function syncOffset() {
    if (!header) return;
    document.documentElement.style.setProperty("--header-offset", header.offsetHeight + "px");
  }

  function closeMenus() {
    document.querySelectorAll(".has-sub.is-open").forEach((item) => {
      item.classList.remove("is-open");
      const button = item.querySelector(".sub-toggle");
      if (button) button.setAttribute("aria-expanded", "false");
    });
  }

  function closeMobileNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  syncOffset();
  window.addEventListener("resize", syncOffset);

  window.addEventListener("scroll", () => {
    header.classList.toggle("is-stuck", window.scrollY > 8);
  }, { passive: true });

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".sub-toggle").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const item = button.closest(".has-sub");
      const willOpen = !item.classList.contains("is-open");
      closeMenus();
      item.classList.toggle("is-open", willOpen);
      button.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".has-sub")) closeMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenus();
      closeMobileNav();
    }
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenus();
      closeMobileNav();
    });
  });

  /* Đánh dấu mục lục đang đọc, dựa trên các chương lớn. */
  const chapters = [...sectionLinks]
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && chapters.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        chapters.forEach(({ link, section }) => {
          if (section === entry.target) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 });

    chapters.forEach(({ section }) => observer.observe(section));
  }

  /* Lọc 23 cơ sở theo khu vực và từ khóa, có hoặc không dấu. */
  const chips = document.querySelectorAll(".chip");
  const search = document.querySelector("#center-search");
  const cards = [...document.querySelectorAll(".center")];
  const count = document.querySelector("#center-count");
  const empty = document.querySelector("#center-empty");
  let region = "all";

  function fold(value) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function applyCenterFilter() {
    const query = fold((search?.value || "").trim());
    let visible = 0;
    cards.forEach((card) => {
      const regionOk = region === "all" || card.dataset.region === region;
      const textOk = !query || fold(card.textContent).includes(query);
      const show = regionOk && textOk;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (count) count.textContent = "Đang hiển thị " + visible + " / " + cards.length + " cơ sở";
    empty?.classList.toggle("is-visible", visible === 0);
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      region = chip.dataset.region || "all";
      chips.forEach((item) => item.setAttribute("aria-pressed", item === chip ? "true" : "false"));
      applyCenterFilter();
    });
  });
  search?.addEventListener("input", applyCenterFilter);
  applyCenterFilter();

  /* Phiếu hợp tác chỉ soạn nội dung trên máy người xem, rồi gọi hotline. */
  const form = document.querySelector("#coop-form");
  const status = document.querySelector("#form-status");
  const draft = document.querySelector("#form-draft");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const lines = [
      "PHIẾU ĐỀ NGHỊ HỢP TÁC — IEHRD",
      "Họ tên: " + data.get("name"),
      "Đơn vị: " + data.get("org"),
      "Số điện thoại: " + data.get("phone"),
      "Tư cách: " + data.get("role"),
      "Quan tâm: " + data.get("interest"),
      "Nội dung: " + data.get("message")
    ];
    if (draft) {
      draft.hidden = false;
      draft.value = lines.join("\n");
    }
    if (status) {
      status.hidden = false;
      status.textContent = "Phiếu đã được soạn trên máy của bạn. Hãy gọi 0985.997.280 để trao đổi chính thức với Viện — website này không lưu dữ liệu.";
    }
    draft?.focus();
  });

  /* Xem sơ đồ và áp phích đúng kích thước. */
  const dialog = document.querySelector("#lightbox");
  const dialogImg = dialog?.querySelector("img");
  const dialogCaption = dialog?.querySelector(".lightbox-caption");

  document.querySelectorAll(".zoom").forEach((button) => {
    button.addEventListener("click", () => {
      if (!dialog || !dialogImg) return;
      dialogImg.src = button.dataset.src || "";
      dialogImg.alt = button.dataset.alt || "";
      if (dialogCaption) dialogCaption.textContent = button.dataset.caption || "";
      dialog.showModal();
    });
  });

  dialog?.querySelector(".lightbox-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
