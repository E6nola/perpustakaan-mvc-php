(() => {
  const STORAGE_KEY = "perpustakaan_mvc_demo_v1";

  function isoDaysFromToday(offsetDays) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }

  function formatRupiah(num) {
    return "Rp " + Math.round(num).toLocaleString("id-ID");
  }

  function diffDays(dueIso, endIso) {
    const a = new Date(dueIso + "T00:00:00");
    const b = new Date(endIso + "T00:00:00");
    return Math.max(0, Math.round((b - a) / 86400000));
  }

  const SEED_MEMBERS = [
    { id: "A12.2024.07163", name: "Muhammad Sultan Hafidz H.", prodi: "Sistem Informasi", status: "Aktif" },
    { id: "A11.2024.15402", name: "Nadia Kusuma Wardhani", prodi: "Teknik Informatika", status: "Aktif" },
    { id: "A12.2023.06891", name: "Bagas Prakoso", prodi: "Sistem Informasi", status: "Aktif" },
    { id: "B11.2024.09214", name: "Rara Sekar Ayuningtyas", prodi: "Manajemen", status: "Aktif" },
    { id: "A11.2022.14088", name: "Fajar Nugraha", prodi: "Teknik Informatika", status: "Aktif" }
  ];

  const SEED_BOOKS = [
    {
      id: 1,
      isbn: "978-602-6232-11-3",
      judul: "Arsitektur PHP 8 MVC & Clean Code",
      pengarang: "Budi Raharjo",
      tahun: 2024,
      rak: "RAK-A01",
      stok: 4,
      totalStok: 5,
      thumb: "uploads/thumbs/seed_thumb_01.jpg"
    },
    {
      id: 2,
      isbn: "978-623-01-3421-8",
      judul: "Basis Data Relasional & Optimasi SQL",
      pengarang: "Abdul Kadir",
      tahun: 2023,
      rak: "RAK-A02",
      stok: 2,
      totalStok: 3,
      thumb: "uploads/thumbs/seed_thumb_02.jpg"
    },
    {
      id: 3,
      isbn: "978-0-13-475759-9",
      judul: "Refactoring: Improving Design of Existing Code",
      pengarang: "Martin Fowler",
      tahun: 2020,
      rak: "RAK-B01",
      stok: 0,
      totalStok: 1,
      thumb: "uploads/thumbs/seed_thumb_03.jpg"
    },
    {
      id: 4,
      isbn: "978-602-04-9812-4",
      judul: "Analisis & Perancangan Sistem Informasi",
      pengarang: "Jogiyanto Hartono",
      tahun: 2022,
      rak: "RAK-A03",
      stok: 3,
      totalStok: 3,
      thumb: "uploads/thumbs/seed_thumb_04.jpg"
    },
    {
      id: 5,
      isbn: "978-1-492-07800-5",
      judul: "Designing Data-Intensive Applications",
      pengarang: "Martin Kleppmann",
      tahun: 2021,
      rak: "RAK-B02",
      stok: 1,
      totalStok: 2,
      thumb: "uploads/thumbs/seed_thumb_05.jpg"
    },
    {
      id: 6,
      isbn: "978-623-7131-45-9",
      judul: "Keamanan Aplikasi Web & Mitigasi OWASP",
      pengarang: "Onno W. Purbo",
      tahun: 2024,
      rak: "RAK-C01",
      stok: 4,
      totalStok: 4,
      thumb: "uploads/thumbs/seed_thumb_06.jpg"
    },
    {
      id: 7,
      isbn: "978-0-13-235088-4",
      judul: "Clean Architecture: Software Structure",
      pengarang: "Robert C. Martin",
      tahun: 2019,
      rak: "RAK-B03",
      stok: 2,
      totalStok: 2,
      thumb: "uploads/thumbs/seed_thumb_07.jpg"
    },
    {
      id: 8,
      isbn: "978-602-8758-92-1",
      judul: "Manajemen Proyek TI Berbasis Agile",
      pengarang: "Indrajit Eko",
      tahun: 2023,
      rak: "RAK-C02",
      stok: 3,
      totalStok: 3,
      thumb: "uploads/thumbs/seed_thumb_08.jpg"
    },
    {
      id: 9,
      isbn: "978-1-491-95035-7",
      judul: "Building Microservices",
      pengarang: "Sam Newman",
      tahun: 2022,
      rak: "RAK-B04",
      stok: 2,
      totalStok: 2,
      thumb: "uploads/thumbs/seed_thumb_09.jpg"
    }
  ];

  function buildSeedState() {
    return {
      tariff: 2000,
      books: structuredClone(SEED_BOOKS),
      members: structuredClone(SEED_MEMBERS),
      loans: [
        {
          id: "PJM-2026-001",
          bookId: 3,
          memberId: "A11.2024.15402",
          borrowDate: isoDaysFromToday(-11),
          dueDate: isoDaysFromToday(-4),
          returnDate: null,
          status: "Dipinjam"
        },
        {
          id: "PJM-2026-002",
          bookId: 1,
          memberId: "A12.2024.07163",
          borrowDate: isoDaysFromToday(-2),
          dueDate: isoDaysFromToday(5),
          returnDate: null,
          status: "Dipinjam"
        },
        {
          id: "PJM-2026-003",
          bookId: 2,
          memberId: "A12.2023.06891",
          borrowDate: isoDaysFromToday(-1),
          dueDate: isoDaysFromToday(6),
          returnDate: null,
          status: "Dipinjam"
        },
        {
          id: "PJM-2026-004",
          bookId: 5,
          memberId: "B11.2024.09214",
          borrowDate: isoDaysFromToday(-5),
          dueDate: isoDaysFromToday(2),
          returnDate: null,
          status: "Dipinjam"
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return buildSeedState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.books) || !Array.isArray(parsed.loans)) {
        return buildSeedState();
      }
      return parsed;
    } catch {
      return buildSeedState();
    }
  }

  let state = loadState();
  let activeFilter = "all";
  let searchQuery = "";
  let memberQuery = "";

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function getTodayIso() {
    return isoDaysFromToday(0);
  }

  function getActiveLoansForBook(bookId) {
    return state.loans.filter((l) => l.bookId === bookId && l.status === "Dipinjam");
  }

  function isLoanOverdue(loan) {
    if (loan.status !== "Dipinjam") return false;
    return diffDays(loan.dueDate, getTodayIso()) > 0;
  }

  function getLoanFine(loan, refDate = getTodayIso()) {
    if (loan.status !== "Dipinjam") return loan.paidFine || 0;
    const lateDays = diffDays(loan.dueDate, refDate);
    return lateDays * state.tariff;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderKPIs() {
    const totalTitles = state.books.length;
    const availableTitles = state.books.filter((b) => b.stok > 0).length;
    const totalStock = state.books.reduce((sum, b) => sum + b.stok, 0);
    const activeLoans = state.loans.filter((l) => l.status === "Dipinjam");
    const overdueLoans = activeLoans.filter(isLoanOverdue);
    const totalFine = activeLoans.reduce((sum, l) => sum + getLoanFine(l), 0);

    document.getElementById("kpiTitles").textContent = totalTitles;
    document.getElementById("kpiAvailableTitles").textContent = `${availableTitles} judul tersedia`;
    document.getElementById("kpiTotalStock").textContent = totalStock;
    document.getElementById("kpiActiveLoans").textContent = activeLoans.length;
    document.getElementById("kpiOverdueCount").textContent = `${overdueLoans.length} terlambat`;
    document.getElementById("kpiTotalFine").textContent = formatRupiah(totalFine);
    document.getElementById("kpiTariffLabel").textContent = state.tariff.toLocaleString("id-ID");

    document.getElementById("tabCatalogCount").textContent = totalTitles;
    document.getElementById("tabLoansCount").textContent = activeLoans.length;
    document.getElementById("tabMembersCount").textContent = state.members.length;
  }

  function renderLoanChart() {
    const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
    const baseBorrow = [3, 5, 4, 6, 4, 2, 1];
    const baseReturn = [2, 4, 5, 4, 5, 3, 1];
    const activeCount = state.loans.filter((l) => l.status === "Dipinjam").length;
    const returnedCount = state.loans.filter((l) => l.status === "Dikembalikan").length;
    baseBorrow[6] = Math.max(1, activeCount);
    baseReturn[6] = Math.max(1, returnedCount + 1);

    const maxVal = Math.max(8, ...baseBorrow, ...baseReturn);
    const W = 560;
    const H = 175;
    const padL = 28;
    const padB = 26;
    const padT = 12;
    const plotW = W - padL - 12;
    const plotH = H - padT - padB;
    const groupW = plotW / days.length;

    let bars = "";
    for (let g = 0; g <= 4; g += 2) {
      const y = padT + plotH - (g / maxVal) * plotH;
      bars += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - 10}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />`;
      bars += `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#64748b">${g}</text>`;
    }

    days.forEach((day, i) => {
      const cx = padL + i * groupW + groupW / 2;
      const bH = (baseBorrow[i] / maxVal) * plotH;
      const rH = (baseReturn[i] / maxVal) * plotH;
      const bY = padT + plotH - bH;
      const rY = padT + plotH - rH;
      bars += `
        <rect x="${(cx - 13).toFixed(1)}" y="${bY.toFixed(1)}" width="11" height="${bH.toFixed(1)}" rx="3" fill="#0f766e" />
        <rect x="${(cx + 2).toFixed(1)}" y="${rY.toFixed(1)}" width="11" height="${rH.toFixed(1)}" rx="3" fill="#94a3b8" />
        <text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#475569">${day}</text>
      `;
    });

    document.getElementById("loanChartContainer").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik sirkulasi buku mingguan">
        ${bars}
      </svg>
    `;
  }

  function renderCatalog() {
    const grid = document.getElementById("bookGrid");
    const q = searchQuery.trim().toLowerCase();

    const filtered = state.books.filter((book) => {
      const activeLoans = getActiveLoansForBook(book.id);
      const hasOverdue = activeLoans.some(isLoanOverdue);
      const hasBorrowed = activeLoans.length > 0;

      if (activeFilter === "available" && book.stok <= 0) return false;
      if (activeFilter === "borrowed" && !hasBorrowed) return false;
      if (activeFilter === "overdue" && !hasOverdue) return false;

      if (!q) return true;
      return (
        book.judul.toLowerCase().includes(q) ||
        book.pengarang.toLowerCase().includes(q) ||
        book.isbn.toLowerCase().includes(q) ||
        book.rak.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">Tidak ada buku yang cocok dengan kata kunci atau filter saat ini.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((book) => {
        const activeLoans = getActiveLoansForBook(book.id);
        const hasOverdue = activeLoans.some(isLoanOverdue);
        let badgeClass = "status-avail";
        let badgeText = "Tersedia";

        if (hasOverdue) {
          badgeClass = "status-overdue";
          badgeText = "Ada Terlambat";
        } else if (book.stok === 0) {
          badgeClass = "status-borrowed";
          badgeText = "Habis Dipinjam";
        } else if (activeLoans.length > 0) {
          badgeClass = "status-avail";
          badgeText = "Tersedia";
        }

        const coverHtml = book.thumb
          ? `<img src="${escapeHtml(book.thumb)}" alt="Sampul ${escapeHtml(book.judul)}" class="book-cover">`
          : `<div class="book-cover-fallback">BUKU</div>`;

        const latestLoan = activeLoans[0];

        return `
          <article class="book-card">
            ${coverHtml}
            <div class="book-body">
              <div>
                <div class="book-top">
                  <span class="book-shelf">${escapeHtml(book.rak)}</span>
                  <span class="status-badge ${badgeClass}">${badgeText}</span>
                </div>
                <h3 class="book-title">${escapeHtml(book.judul)}</h3>
                <div class="book-meta">${escapeHtml(book.pengarang)} · ${book.tahun}</div>
                <div class="book-isbn">ISBN ${escapeHtml(book.isbn)}</div>
              </div>
              <div class="book-footer">
                <span class="stock-text">Stok: ${book.stok}/${book.totalStok}</span>
                <div class="book-actions">
                  ${
                    latestLoan
                      ? `<button type="button" class="btn btn-warn btn-sm" data-action="return" data-loan-id="${escapeHtml(latestLoan.id)}">Kembalikan</button>`
                      : ""
                  }
                  <button type="button" class="btn btn-primary btn-sm" data-action="borrow" data-book-id="${book.id}" ${
          book.stok <= 0 ? "disabled" : ""
        }>Pinjam</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderLoans() {
    const tbody = document.getElementById("loansTableBody");
    const sorted = [...state.loans].sort((a, b) => (a.status === "Dipinjam" ? -1 : 1));

    if (sorted.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:#64748b;padding:24px;">Belum ada riwayat transaksi peminjaman.</td></tr>`;
      return;
    }

    tbody.innerHTML = sorted
      .map((loan) => {
        const book = state.books.find((b) => b.id === loan.bookId);
        const member = state.members.find((m) => m.id === loan.memberId);
        const lateDays = loan.status === "Dipinjam" ? diffDays(loan.dueDate, getTodayIso()) : diffDays(loan.dueDate, loan.returnDate || loan.dueDate);
        const fine = getLoanFine(loan);

        let badge = `<span class="status-badge status-avail">Dikembalikan</span>`;
        if (loan.status === "Dipinjam") {
          badge =
            lateDays > 0
              ? `<span class="status-badge status-overdue">Terlambat ${lateDays}h</span>`
              : `<span class="status-badge status-borrowed">Dipinjam</span>`;
        }

        return `
          <tr>
            <td class="mono">${escapeHtml(loan.id)}</td>
            <td><strong>${escapeHtml(book ? book.judul : "Buku #" + loan.bookId)}</strong></td>
            <td>${escapeHtml(member ? member.name : loan.memberId)}<br><span class="mono" style="color:#64748b;">${escapeHtml(loan.memberId)}</span></td>
            <td class="mono">${escapeHtml(loan.borrowDate)}</td>
            <td class="mono">${escapeHtml(loan.dueDate)}</td>
            <td>${badge}</td>
            <td class="mono">${formatRupiah(fine)}</td>
            <td class="text-right">
              ${
                loan.status === "Dipinjam"
                  ? `<button type="button" class="btn btn-primary btn-sm" data-action="return" data-loan-id="${escapeHtml(loan.id)}">Proses Kembali</button>`
                  : `<span style="color:#64748b;font-size:12px;">Selesai (${escapeHtml(loan.returnDate || "-")})</span>`
              }
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderMembers() {
    const tbody = document.getElementById("membersTableBody");
    const q = memberQuery.trim().toLowerCase();
    const list = state.members.filter((m) => !q || m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q) || m.prodi.toLowerCase().includes(q));

    tbody.innerHTML = list
      .map((m) => {
        const memberLoans = state.loans.filter((l) => l.memberId === m.id && l.status === "Dipinjam");
        const memberFine = memberLoans.reduce((sum, l) => sum + getLoanFine(l), 0);
        return `
          <tr>
            <td class="mono">${escapeHtml(m.id)}</td>
            <td><strong>${escapeHtml(m.name)}</strong></td>
            <td>${escapeHtml(m.prodi)}</td>
            <td><span class="status-badge status-avail">${escapeHtml(m.status)}</span></td>
            <td>${memberLoans.length} buku</td>
            <td class="mono">${formatRupiah(memberFine)}</td>
          </tr>
        `;
      })
      .join("");
  }

  function updateFineSimulator() {
    const tariff = Math.max(0, Number(document.getElementById("calcTariff").value) || 0);
    state.tariff = tariff;
    saveState();

    const due = document.getElementById("calcDueDate").value;
    const ret = document.getElementById("calcReturnDate").value;
    const lateDays = due && ret ? diffDays(due, ret) : 0;
    const amount = lateDays * tariff;

    const box = document.getElementById("fineCalcResult");
    box.classList.toggle("is-late", lateDays > 0);
    document.getElementById("fineCalcDays").textContent = `${lateDays} hari terlambat`;
    document.getElementById("fineCalcNote").textContent = lateDays > 0 ? `Tarif ${formatRupiah(tariff)} × ${lateDays} hari` : "Dikembalikan tepat waktu";
    document.getElementById("fineCalcAmount").textContent = formatRupiah(amount);

    renderKPIs();
    renderLoans();
    renderMembers();
  }

  function openModal(id) {
    document.getElementById(id).hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  function openBorrowModal(bookId) {
    const book = state.books.find((b) => b.id === bookId);
    if (!book || book.stok <= 0) return;

    document.getElementById("borrowBookId").value = String(book.id);
    document.getElementById("borrowBookSummary").innerHTML = `
      <strong>${escapeHtml(book.judul)}</strong><br>
      <span class="mono">ISBN ${escapeHtml(book.isbn)} · ${escapeHtml(book.rak)} · Sisa stok ${book.stok}</span>
    `;
    const memberSelect = document.getElementById("borrowMember");
    memberSelect.innerHTML = state.members
      .map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)} (${escapeHtml(m.id)})</option>`)
      .join("");

    document.getElementById("borrowDate").value = getTodayIso();
    openModal("borrowModal");
  }

  function openReturnModal(loanId) {
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan || loan.status !== "Dipinjam") return;
    const book = state.books.find((b) => b.id === loan.bookId);
    const member = state.members.find((m) => m.id === loan.memberId);

    document.getElementById("returnLoanId").value = loan.id;
    document.getElementById("returnSummary").innerHTML = `
      <strong>${escapeHtml(book ? book.judul : "Buku")}</strong><br>
      Peminjam: ${escapeHtml(member ? member.name : loan.memberId)}<br>
      <span class="mono">Pinjam: ${loan.borrowDate} · Jatuh Tempo: ${loan.dueDate}</span>
    `;
    const actualInput = document.getElementById("returnActualDate");
    actualInput.value = getTodayIso();
    updateReturnPreview(loan, actualInput.value);
    openModal("returnModal");
  }

  function updateReturnPreview(loan, actualDate) {
    const lateDays = diffDays(loan.dueDate, actualDate);
    const fine = lateDays * state.tariff;
    const preview = document.getElementById("returnFinePreview");
    preview.classList.toggle("is-late", lateDays > 0);
    preview.innerHTML = `
      <div>
        <span class="fine-days">${lateDays} hari terlambat</span>
        <span class="fine-note">${lateDays > 0 ? `Tarif ${formatRupiah(state.tariff)}/hari` : "Bebas denda keterlambatan"}</span>
      </div>
      <strong class="fine-amount">${formatRupiah(fine)}</strong>
    `;
  }

  function renderAll() {
    renderKPIs();
    renderLoanChart();
    renderCatalog();
    renderLoans();
    renderMembers();
  }

  // Init fine simulator defaults
  document.getElementById("calcTariff").value = state.tariff;
  document.getElementById("calcDueDate").value = isoDaysFromToday(-4);
  document.getElementById("calcReturnDate").value = getTodayIso();

  // Events
  document.getElementById("calcTariff").addEventListener("input", updateFineSimulator);
  document.getElementById("calcDueDate").addEventListener("change", updateFineSimulator);
  document.getElementById("calcReturnDate").addEventListener("change", updateFineSimulator);

  document.getElementById("catalogSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById("memberSearch").addEventListener("input", (e) => {
    memberQuery = e.target.value;
    renderMembers();
  });

  document.querySelectorAll(".pill[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pill[data-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderCatalog();
    });
  });

  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("panel-" + tab.dataset.tab).classList.add("active");
    });
  });

  document.addEventListener("click", (e) => {
    const closeId = e.target.getAttribute("data-close-modal");
    if (closeId) {
      closeModal(closeId);
      return;
    }
    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;

    const action = actionBtn.dataset.action;
    if (action === "borrow") {
      openBorrowModal(Number(actionBtn.dataset.bookId));
    } else if (action === "return") {
      openReturnModal(actionBtn.dataset.loanId);
    }
  });

  document.getElementById("returnActualDate").addEventListener("change", (e) => {
    const loanId = document.getElementById("returnLoanId").value;
    const loan = state.loans.find((l) => l.id === loanId);
    if (loan) updateReturnPreview(loan, e.target.value);
  });

  document.getElementById("borrowForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const bookId = Number(document.getElementById("borrowBookId").value);
    const memberId = document.getElementById("borrowMember").value;
    const borrowDate = document.getElementById("borrowDate").value;
    const duration = Number(document.getElementById("borrowDuration").value) || 7;

    const book = state.books.find((b) => b.id === bookId);
    if (!book || book.stok <= 0) return;

    const due = new Date(borrowDate + "T00:00:00");
    due.setDate(due.getDate() + duration);
    const dueIso = due.toISOString().slice(0, 10);

    book.stok -= 1;
    const nextNum = state.loans.length + 1;
    state.loans.unshift({
      id: `PJM-2026-${String(nextNum).padStart(3, "0")}`,
      bookId,
      memberId,
      borrowDate,
      dueDate: dueIso,
      returnDate: null,
      status: "Dipinjam"
    });

    saveState();
    closeModal("borrowModal");
    renderAll();
    showToast(`Berhasil meminjam "${book.judul}".`);
  });

  document.getElementById("returnForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const loanId = document.getElementById("returnLoanId").value;
    const actualDate = document.getElementById("returnActualDate").value;
    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan || loan.status !== "Dipinjam") return;

    const book = state.books.find((b) => b.id === loan.bookId);
    const fine = getLoanFine(loan, actualDate);

    loan.status = "Dikembalikan";
    loan.returnDate = actualDate;
    loan.paidFine = fine;
    if (book) book.stok += 1;

    saveState();
    closeModal("returnModal");
    renderAll();
    showToast(fine > 0 ? `Buku dikembalikan. Denda tercatat ${formatRupiah(fine)}.` : "Buku dikembalikan tepat waktu.");
  });

  document.getElementById("btnAddBook").addEventListener("click", () => {
    document.getElementById("addBookForm").reset();
    document.getElementById("newYear").value = 2025;
    document.getElementById("newStock").value = 3;
    openModal("addBookModal");
  });

  document.getElementById("addBookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newId = state.books.reduce((m, b) => Math.max(m, b.id), 0) + 1;
    const stok = Math.max(1, Number(document.getElementById("newStock").value) || 1);
    const thumbIdx = ((newId - 1) % 20) + 1;
    state.books.unshift({
      id: newId,
      judul: document.getElementById("newTitle").value.trim(),
      pengarang: document.getElementById("newAuthor").value.trim(),
      isbn: document.getElementById("newIsbn").value.trim(),
      rak: document.getElementById("newShelf").value.trim().toUpperCase(),
      tahun: Number(document.getElementById("newYear").value) || 2025,
      stok,
      totalStok: stok,
      thumb: `uploads/thumbs/seed_thumb_${String(thumbIdx).padStart(2, "0")}.jpg`
    });
    saveState();
    closeModal("addBookModal");
    renderAll();
    showToast("Buku baru ditambahkan ke katalog.");
  });

  document.getElementById("btnResetDemo").addEventListener("click", () => {
    state = buildSeedState();
    saveState();
    document.getElementById("calcTariff").value = state.tariff;
    document.getElementById("calcDueDate").value = isoDaysFromToday(-4);
    document.getElementById("calcReturnDate").value = getTodayIso();
    updateFineSimulator();
    renderAll();
    showToast("Data simulasi dikembalikan ke kondisi awal.");
  });

  updateFineSimulator();
  renderAll();
})();
