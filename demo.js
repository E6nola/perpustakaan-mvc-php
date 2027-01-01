(() => {
  const STORAGE_KEY = "perpustakaan_mvc_demo_v1";

  function toLocalIso(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function isoDaysFromToday(offsetDays) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    return toLocalIso(d);
  }

  function addDaysIso(baseIso, days) {
    if (!baseIso) return "-";
    const d = new Date(baseIso + "T00:00:00");
    if (Number.isNaN(d.getTime())) return "-";
    d.setDate(d.getDate() + days);
    return toLocalIso(d);
  }

  function formatRupiah(num) {
    return "Rp " + Math.round(num).toLocaleString("id-ID");
  }

  function diffDays(dueIso, endIso) {
    if (!dueIso || !endIso) return 0;
    const a = new Date(dueIso + "T00:00:00");
    const b = new Date(endIso + "T00:00:00");
    if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return 0;
    return Math.max(0, Math.round((b - a) / 86400000));
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const SEED_MEMBERS = [
    { id: "A12.2024.07163", name: "Muhammad Sultan Hafidz Herawan", prodi: "Sistem Informasi", status: "Aktif" },
    { id: "A12.2024.07171", name: "Audrey Nabilla Laksono", prodi: "Sistem Informasi", status: "Aktif" },
    { id: "A11.2024.15402", name: "Nadia Kusuma Wardhani", prodi: "Teknik Informatika", status: "Aktif" },
    { id: "A12.2023.06891", name: "Bagas Prakoso", prodi: "Sistem Informasi", status: "Aktif" },
    { id: "B11.2024.09214", name: "Rara Sekar Ayuningtyas", prodi: "Manajemen", status: "Aktif" }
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
      if (!Array.isArray(parsed.books) || !Array.isArray(parsed.loans) || !Array.isArray(parsed.members)) {
        return buildSeedState();
      }
      if (typeof parsed.tariff !== "number" || Number.isNaN(parsed.tariff)) {
        parsed.tariff = 2000;
      }
      return parsed;
    } catch {
      return buildSeedState();
    }
  }

  let state = loadState();
  let currentRole = "admin";
  let activeTab = "catalog";
  let activeFilter = "all";
  let activeLoanFilter = "all";
  let searchQuery = "";
  let memberQuery = "";
  let deskMode = "borrow";
  let selectedBookId = null;
  let pendingDeleteBookId = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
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

  function showToast(msg) {
    const toast = document.getElementById("toast");
    const toastText = document.getElementById("toastText");
    toastText.textContent = msg;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  function showDeskError(msg) {
    const errEl = document.getElementById("deskError");
    errEl.textContent = msg;
    errEl.hidden = false;
    errEl.focus();
  }

  function clearDeskError() {
    const errEl = document.getElementById("deskError");
    errEl.textContent = "";
    errEl.hidden = true;
  }

  function showMemberError(msg) {
    const errEl = document.getElementById("memberFormError");
    errEl.textContent = msg;
    errEl.hidden = false;
    errEl.focus();
  }

  function clearMemberError() {
    const errEl = document.getElementById("memberFormError");
    errEl.textContent = "";
    errEl.hidden = true;
  }

  function renderBroadsheetStats() {
    const totalTitles = state.books.length;
    const availableTitles = state.books.filter((b) => b.stok > 0).length;
    const totalStock = state.books.reduce((sum, b) => sum + b.stok, 0);
    const activeLoans = state.loans.filter((l) => l.status === "Dipinjam");
    const overdueLoans = activeLoans.filter(isLoanOverdue);
    const onTimeLoans = activeLoans.length - overdueLoans.length;
    const totalFine = activeLoans.reduce((sum, l) => sum + getLoanFine(l), 0);

    document.getElementById("kpiTotalStock").textContent = String(totalStock);
    document.getElementById("kpiHeroTag").textContent =
      overdueLoans.length > 0 ? `${overdueLoans.length} TERLAMBAT` : `${activeLoans.length} PINJAM`;
    document.getElementById("kpiTitles").textContent = String(totalTitles);
    document.getElementById("kpiAvailableTitles").textContent = `${availableTitles} judul tersedia`;
    document.getElementById("kpiActiveLoans").textContent = String(activeLoans.length);
    document.getElementById("kpiOverdueCount").textContent = `${overdueLoans.length} terlambat`;
    document.getElementById("kpiTotalFine").textContent = formatRupiah(totalFine);
    document.getElementById("kpiTariffLabel").textContent = state.tariff.toLocaleString("id-ID");

    document.getElementById("tabCatalogCount").textContent = String(totalTitles);
    document.getElementById("tabLoansCount").textContent = String(activeLoans.length);
    document.getElementById("tabMembersCount").textContent = String(state.members.length);

    document.getElementById("pulseActiveCount").textContent = `${activeLoans.length} Aktif`;
    document.getElementById("pulseOverdueCount").textContent = `${overdueLoans.length} Terlambat`;
    document.getElementById("pulseFineTotal").textContent = formatRupiah(totalFine);

    // Swiss Proportional Circulation Tape
    const totalUnits = Math.max(1, totalStock + activeLoans.length);
    const availPct = Math.round((totalStock / totalUnits) * 100);
    const overduePct = Math.round((overdueLoans.length / totalUnits) * 100);
    const borrowedPct = Math.max(0, 100 - availPct - overduePct);

    document.getElementById("tapeSummaryText").textContent =
      `${totalStock} tersedia · ${onTimeLoans} dipinjam · ${overdueLoans.length} terlambat`;

    const segments = [
      { cls: "is-avail", label: "Tersedia", count: totalStock, pct: availPct },
      { cls: "is-borrowed", label: "Dipinjam", count: onTimeLoans, pct: borrowedPct },
      { cls: "is-overdue", label: "Terlambat", count: overdueLoans.length, pct: overduePct }
    ];

    const tapeEl = document.getElementById("circulationTape");
    tapeEl.innerHTML = segments
      .filter((seg) => seg.count > 0)
      .map((seg) => {
        const inlineLabel = seg.pct >= 18 ? `${seg.label} · ${seg.pct}%` : seg.pct >= 10 ? `${seg.pct}%` : "";
        return `<div class="sn-tape-seg ${seg.cls} sn-tabular" style="width:${Math.max(seg.pct, 4)}%" title="${seg.label}: ${seg.count} eksemplar (${seg.pct}%)">${inlineLabel}</div>`;
      })
      .join("");

    document.getElementById("tapeLegend").innerHTML = segments
      .map(
        (seg) => `
        <span class="sn-legend-item">
          <span class="sn-swatch ${seg.cls}" aria-hidden="true"></span>
          <span>${seg.label}: ${seg.count} (${seg.pct}%)</span>
        </span>
      `
      )
      .join("");
  }

  function renderLoanChart() {
    const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
    const baseBorrow = [4, 6, 3, 5, 7, 2, 1];
    const baseReturn = [3, 4, 5, 3, 6, 4, 1];
    const activeCount = state.loans.filter((l) => l.status === "Dipinjam").length;
    const returnedCount = state.loans.filter((l) => l.status === "Dikembalikan").length;
    baseBorrow[6] = Math.max(1, activeCount);
    baseReturn[6] = Math.max(1, returnedCount + 1);

    const totalBorrow = baseBorrow.reduce((a, b) => a + b, 0);
    const totalReturn = baseReturn.reduce((a, b) => a + b, 0);
    document.getElementById("chartTotalCaption").textContent =
      `Total 7 hari: ${totalBorrow} pinjam · ${totalReturn} kembali`;

    const maxVal = Math.max(8, ...baseBorrow, ...baseReturn);
    const W = 620;
    const H = 180;
    const padL = 32;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const groupW = plotW / days.length;

    let markup = "";
    const step = maxVal > 10 ? 4 : 2;
    for (let g = 0; g <= maxVal; g += step) {
      const y = padT + plotH - (g / maxVal) * plotH;
      const strokeColor = g === 0 ? "#1D1D1F" : "#E8E8EC";
      markup += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${strokeColor}" stroke-width="1" />`;
      markup += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#6E6E73">${g}</text>`;
    }

    days.forEach((day, i) => {
      const cx = padL + i * groupW + groupW / 2;
      const bH = (baseBorrow[i] / maxVal) * plotH;
      const rH = (baseReturn[i] / maxVal) * plotH;
      const bY = padT + plotH - bH;
      const rY = padT + plotH - rH;
      markup += `
        <rect x="${(cx - 16).toFixed(1)}" y="${bY.toFixed(1)}" width="14" height="${bH.toFixed(1)}" fill="#1D1D1F">
          <title>${day}: ${baseBorrow[i]} dipinjam</title>
        </rect>
        <rect x="${(cx + 2).toFixed(1)}" y="${rY.toFixed(1)}" width="14" height="${rH.toFixed(1)}" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1">
          <title>${day}: ${baseReturn[i]} dikembalikan</title>
        </rect>
        <text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="500" letter-spacing="0.08em" fill="#1D1D1F">${day.toUpperCase()}</text>
      `;
    });

    document.getElementById("loanChartContainer").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik perbandingan harian buku dipinjam dan dikembalikan selama 7 hari">
        ${markup}
      </svg>
    `;

    document.getElementById("chartTableBody").innerHTML = days
      .map(
        (day, i) => `
        <tr>
          <td>${day}</td>
          <td class="sn-text-right sn-tabular">${baseBorrow[i]}</td>
          <td class="sn-text-right sn-tabular">${baseReturn[i]}</td>
        </tr>
      `
      )
      .join("");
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
      grid.innerHTML = `
        <div class="sn-empty-state">
          <div class="sn-empty-ring" aria-hidden="true"></div>
          <h3 class="sn-empty-title">Koleksi Tidak Ditemukan</h3>
          <p class="sn-empty-desc">Tidak ada judul buku yang sesuai dengan kata kunci atau filter ketersediaan saat ini.</p>
          <button type="button" class="sn-hairline-btn" data-action="reset-filter">Atur Ulang Filter</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((book, idx) => {
        const activeLoans = getActiveLoansForBook(book.id);
        const hasOverdue = activeLoans.some(isLoanOverdue);
        const latestLoan = activeLoans[0];

        let dotClass = "is-nominal";
        let statusClass = "";
        let statusText = "Tersedia";

        if (hasOverdue) {
          dotClass = "is-overdue";
          statusClass = "is-overdue";
          statusText = "Terlambat";
        } else if (book.stok === 0) {
          dotClass = "is-active";
          statusText = "Habis Dipinjam";
        } else if (activeLoans.length > 0) {
          dotClass = "is-active";
          statusText = "Tersedia · Aktif";
        }

        const isSelected = selectedBookId === book.id;
        const priorityAttr = idx < 4 ? 'fetchpriority="high"' : 'decoding="async"';
        const stripClass = book.stok === 0 ? "sn-book-strip is-out" : "sn-book-strip";

        const adminTools =
          currentRole === "admin"
            ? `
              <button type="button" class="sn-icon-action" data-action="edit-book" data-book-id="${book.id}" aria-label="Edit buku ${escapeHtml(book.judul)}" title="Edit buku">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">
                  <path d="M16.5 3.5l4 4L8 20H4v-4L16.5 3.5z"></path>
                </svg>
              </button>
              <button type="button" class="sn-icon-action is-danger" data-action="delete-book" data-book-id="${book.id}" aria-label="Hapus buku ${escapeHtml(book.judul)}" title="Hapus buku">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">
                  <line x1="5" y1="5" x2="19" y2="19"></line>
                  <line x1="19" y1="5" x2="5" y2="19"></line>
                </svg>
              </button>
            `
            : "";

        return `
          <article class="sn-book-tile ${isSelected ? "is-selected" : ""}">
            <div class="sn-book-media">
              <img src="${escapeHtml(book.thumb)}" alt="Sampul ${escapeHtml(book.judul)}" width="240" height="320" class="sn-book-img" ${priorityAttr}>
              <div class="${stripClass}">
                <span class="sn-vertical-rl sn-tabular">${escapeHtml(book.rak)} · ${book.stok}/${book.totalStok}</span>
              </div>
            </div>
            <div class="sn-book-body">
              <div>
                <div class="sn-book-meta-top">
                  <span class="sn-status-pill ${statusClass}">
                    <span class="sn-dot ${dotClass}" aria-hidden="true"></span>
                    ${statusText}
                  </span>
                  <span class="sn-book-year sn-tabular">${book.tahun}</span>
                </div>
                <h3 class="sn-book-title">${escapeHtml(book.judul)}</h3>
                <div class="sn-book-author">${escapeHtml(book.pengarang)}</div>
                <div class="sn-book-isbn sn-tabular">ISBN ${escapeHtml(book.isbn)}</div>
              </div>
              <div class="sn-book-actions">
                <div class="sn-book-btn-group">
                  <button type="button" class="sn-solid-btn sn-btn-compact" data-action="borrow" data-book-id="${book.id}" ${book.stok <= 0 ? "disabled" : ""}>Pinjam</button>
                  ${
                    latestLoan
                      ? `<button type="button" class="sn-hairline-btn sn-btn-compact" data-action="return" data-loan-id="${escapeHtml(latestLoan.id)}">Kembali</button>`
                      : ""
                  }
                </div>
                ${adminTools ? `<div class="sn-book-btn-group">${adminTools}</div>` : ""}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderLoans() {
    const tbody = document.getElementById("loansTableBody");
    const filtered = state.loans
      .filter((loan) => {
        if (activeLoanFilter === "active") return loan.status === "Dipinjam";
        if (activeLoanFilter === "overdue") return isLoanOverdue(loan);
        if (activeLoanFilter === "returned") return loan.status === "Dikembalikan";
        return true;
      })
      .sort((a, b) => (a.status === "Dipinjam" ? -1 : 1));

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center;padding:36px 16px;color:#6E6E73;">
            Tidak ada transaksi sirkulasi pada filter status ini.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered
      .map((loan, idx) => {
        const book = state.books.find((b) => b.id === loan.bookId);
        const member = state.members.find((m) => m.id === loan.memberId);
        const lateDays =
          loan.status === "Dipinjam"
            ? diffDays(loan.dueDate, getTodayIso())
            : diffDays(loan.dueDate, loan.returnDate || loan.dueDate);
        const fine = getLoanFine(loan);
        const isLate = loan.status === "Dipinjam" && lateDays > 0;
        const rowClass = isLate ? "is-attention" : "";

        let statusHtml = `<span class="sn-status-pill"><span class="sn-dot is-nominal" aria-hidden="true"></span>Selesai</span>`;
        if (loan.status === "Dipinjam") {
          statusHtml = isLate
            ? `<span class="sn-status-pill is-overdue"><span class="sn-dot is-overdue" aria-hidden="true"></span>Terlambat ${lateDays}h</span>`
            : `<span class="sn-status-pill"><span class="sn-dot is-active" aria-hidden="true"></span>Dipinjam</span>`;
        }

        const rowNo = String(idx + 1).padStart(2, "0");

        return `
          <tr class="${rowClass}">
            <td class="sn-ledger-num sn-tabular">${rowNo}</td>
            <td class="sn-tabular">${escapeHtml(loan.id)}</td>
            <td>
              <strong>${escapeHtml(book ? book.judul : "Buku #" + loan.bookId)}</strong>
              ${book ? `<span class="sn-ledger-sub sn-tabular">${escapeHtml(book.rak)}</span>` : ""}
            </td>
            <td>
              ${escapeHtml(member ? member.name : loan.memberId)}
              <span class="sn-ledger-sub sn-tabular">${escapeHtml(loan.memberId)}</span>
            </td>
            <td class="sn-tabular">
              ${escapeHtml(loan.borrowDate)}
              <span class="sn-ledger-sub">Tempo ${escapeHtml(loan.dueDate)}</span>
            </td>
            <td>${statusHtml}</td>
            <td class="sn-text-right sn-tabular">${formatRupiah(fine)}</td>
            <td class="sn-text-right">
              ${
                loan.status === "Dipinjam"
                  ? `<button type="button" class="sn-solid-btn sn-btn-compact" data-action="return" data-loan-id="${escapeHtml(loan.id)}">Proses Kembali</button>`
                  : `<span class="sn-ledger-sub sn-tabular">Kembali ${escapeHtml(loan.returnDate || "-")}</span>`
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
    const list = state.members.filter(
      (m) =>
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.prodi.toLowerCase().includes(q)
    );

    if (list.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center;padding:36px 16px;color:#6E6E73;">
            Tidak ada anggota yang sesuai dengan kata kunci pencarian.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = list
      .map((m, idx) => {
        const memberLoans = state.loans.filter((l) => l.memberId === m.id && l.status === "Dipinjam");
        const hasOverdue = memberLoans.some(isLoanOverdue);
        const memberFine = memberLoans.reduce((sum, l) => sum + getLoanFine(l), 0);
        const rowNo = String(idx + 1).padStart(2, "0");

        return `
          <tr class="${hasOverdue ? "is-attention" : ""}">
            <td class="sn-ledger-num sn-tabular">${rowNo}</td>
            <td class="sn-tabular">${escapeHtml(m.id)}</td>
            <td><strong>${escapeHtml(m.name)}</strong></td>
            <td>${escapeHtml(m.prodi)}</td>
            <td>
              <span class="sn-status-pill ${hasOverdue ? "is-overdue" : ""}">
                <span class="sn-dot ${hasOverdue ? "is-overdue" : "is-nominal"}" aria-hidden="true"></span>
                ${hasOverdue ? "Ada Denda" : escapeHtml(m.status)}
              </span>
            </td>
            <td class="sn-text-right sn-tabular">${memberLoans.length} buku</td>
            <td class="sn-text-right sn-tabular">${formatRupiah(memberFine)}</td>
          </tr>
        `;
      })
      .join("");
  }

  function populateDeskSelects() {
    const bookSelect = document.getElementById("borrowBookId");
    const prevBookVal = selectedBookId ? String(selectedBookId) : bookSelect.value;
    const availableBooks = state.books.filter((b) => b.stok > 0);

    if (availableBooks.length === 0) {
      bookSelect.innerHTML = `<option value="">Semua eksemplar sedang dipinjam</option>`;
    } else {
      bookSelect.innerHTML = availableBooks
        .map(
          (b) =>
            `<option value="${b.id}">${escapeHtml(b.judul)} (${escapeHtml(b.rak)} · sisa ${b.stok})</option>`
        )
        .join("");
      if (availableBooks.some((b) => String(b.id) === prevBookVal)) {
        bookSelect.value = prevBookVal;
      }
    }

    const memberSelect = document.getElementById("borrowMember");
    const prevMemberVal = memberSelect.value;
    memberSelect.innerHTML = state.members
      .map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)} (${escapeHtml(m.id)})</option>`)
      .join("");
    if (state.members.some((m) => m.id === prevMemberVal)) {
      memberSelect.value = prevMemberVal;
    }

    const loanSelect = document.getElementById("returnLoanId");
    const prevLoanVal = loanSelect.value;
    const activeLoans = state.loans.filter((l) => l.status === "Dipinjam");
    const loanOptions = activeLoans.map((l) => {
      const book = state.books.find((b) => b.id === l.bookId);
      const late = diffDays(l.dueDate, getTodayIso());
      const lateTag = late > 0 ? ` · terlambat ${late}h` : "";
      return `<option value="${escapeHtml(l.id)}">${escapeHtml(l.id)} · ${escapeHtml(book ? book.judul : "Buku")}${lateTag}</option>`;
    });
    loanOptions.push(`<option value="__sim__">Simulasi Denda Bebas (Tanpa Transaksi)</option>`);
    loanSelect.innerHTML = loanOptions.join("");

    if (prevLoanVal && [...loanSelect.options].some((o) => o.value === prevLoanVal)) {
      loanSelect.value = prevLoanVal;
    } else if (activeLoans.length > 0) {
      loanSelect.value = activeLoans[0].id;
    } else {
      loanSelect.value = "__sim__";
    }
  }

  function syncReturnFieldsFromSelection() {
    const loanId = document.getElementById("returnLoanId").value;
    const dueInput = document.getElementById("calcDueDate");
    const retInput = document.getElementById("calcReturnDate");

    if (loanId && loanId !== "__sim__") {
      const loan = state.loans.find((l) => l.id === loanId);
      if (loan) {
        dueInput.value = loan.dueDate;
        if (!retInput.value) retInput.value = getTodayIso();
      }
    } else {
      if (!dueInput.value) dueInput.value = isoDaysFromToday(-4);
      if (!retInput.value) retInput.value = getTodayIso();
    }
  }

  function updateSummarySlab() {
    const k1 = document.getElementById("sumKey1");
    const v1 = document.getElementById("sumVal1");
    const k2 = document.getElementById("sumKey2");
    const v2 = document.getElementById("sumVal2");
    const k3 = document.getElementById("sumKey3");
    const v3 = document.getElementById("sumVal3");
    const totalLabel = document.getElementById("sumTotalLabel");
    const totalVal = document.getElementById("sumTotalVal");
    const ctaBtn = document.getElementById("deskPrimaryCta");
    const ctaText = document.getElementById("deskPrimaryCtaText");

    totalVal.classList.remove("is-alert");
    ctaBtn.disabled = false;

    const activeLoansCount = state.loans.filter((l) => l.status === "Dipinjam").length;

    if (deskMode === "borrow") {
      const bookId = Number(document.getElementById("borrowBookId").value);
      const memberId = document.getElementById("borrowMember").value;
      const borrowDate = document.getElementById("borrowDate").value || getTodayIso();
      const duration = Number(document.getElementById("borrowDuration").value) || 7;
      const book = state.books.find((b) => b.id === bookId);
      const member = state.members.find((m) => m.id === memberId);

      k1.textContent = "Buku Terpilih";
      v1.textContent = book ? `${book.rak} · ${book.judul.slice(0, 28)}` : "Belum tersedia";
      k2.textContent = "Peminjam";
      v2.textContent = member ? member.name : "-";
      k3.textContent = "Jatuh Tempo";
      v3.textContent = addDaysIso(borrowDate, duration);

      totalLabel.textContent = "Pinjaman Aktif";
      totalVal.textContent = `${activeLoansCount} Aktif`;
      ctaText.textContent = "Catat Peminjaman";
      ctaBtn.disabled = !book || book.stok <= 0;
    } else if (deskMode === "return") {
      const loanId = document.getElementById("returnLoanId").value;
      const tariff = Math.max(0, Number(document.getElementById("calcTariff").value) || 0);
      const dueDate = document.getElementById("calcDueDate").value;
      const returnDate = document.getElementById("calcReturnDate").value;
      const lateDays = diffDays(dueDate, returnDate);
      const fine = lateDays * tariff;

      const isSim = loanId === "__sim__" || !loanId;
      k1.textContent = isSim ? "Mode Kalkulator" : "Kode Transaksi";
      v1.textContent = isSim ? "Simulasi Bebas" : loanId;
      k2.textContent = "Keterlambatan";
      v2.textContent = lateDays > 0 ? `${lateDays} hari terlambat` : "Tepat waktu";
      k3.textContent = "Tarif Harian";
      v3.textContent = `${formatRupiah(tariff)} / hari`;

      totalLabel.textContent = "Estimasi Denda";
      totalVal.textContent = formatRupiah(fine);
      if (lateDays > 0) totalVal.classList.add("is-alert");

      ctaText.textContent = isSim ? "Terapkan Tarif Denda" : "Selesaikan Pengembalian";
    } else {
      const isEditing = Boolean(document.getElementById("editBookId").value);
      const shelfVal = document.getElementById("newShelf").value.trim().toUpperCase() || "RAK-A04";
      const stockVal = Math.max(1, Number(document.getElementById("newStock").value) || 1);
      const totalStock = state.books.reduce((sum, b) => sum + b.stok, 0);

      k1.textContent = "Rak Target";
      v1.textContent = shelfVal;
      k2.textContent = "Total Koleksi";
      v2.textContent = `${state.books.length} judul · ${totalStock} eks`;
      k3.textContent = "Eksemplar Input";
      v3.textContent = `${stockVal} eksemplar`;

      totalLabel.textContent = isEditing ? "Mode Pembaruan" : "Katalog Baru";
      totalVal.textContent = isEditing ? "Edit Judul" : `+${stockVal} Eks`;
      ctaText.textContent = isEditing ? "Perbarui Data Buku" : "Simpan Koleksi Buku";
      ctaBtn.disabled = currentRole !== "admin";
    }
  }

  function setDeskMode(mode, focusDesk = false) {
    deskMode = mode;
    clearDeskError();

    document.querySelectorAll(".sn-desk-tab").forEach((tab) => {
      const active = tab.dataset.deskMode === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    document.getElementById("borrowForm").hidden = mode !== "borrow";
    document.getElementById("returnForm").hidden = mode !== "return";
    document.getElementById("bookForm").hidden = mode !== "book";

    const isEditing = Boolean(document.getElementById("editBookId").value);
    const titleEl = document.getElementById("deskTitle");
    if (mode === "borrow") {
      titleEl.textContent = "Catat Peminjaman";
    } else if (mode === "return") {
      titleEl.textContent = "Pengembalian & Denda";
    } else {
      titleEl.textContent = isEditing ? "Edit Data Koleksi" : "Tambah Koleksi Buku";
    }

    document.getElementById("btnCancelEditBook").hidden = !(mode === "book" && isEditing);
    updateRoleUI();
    updateSummarySlab();

    if (focusDesk && window.innerWidth <= 1120) {
      document.getElementById("deskColumn").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function updateRoleUI() {
    const isAdmin = currentRole === "admin";
    document.querySelectorAll(".sn-role-btn").forEach((btn) => {
      const active = btn.dataset.role === currentRole;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const addMemberBtn = document.getElementById("btnToggleAddMember");
    addMemberBtn.hidden = !isAdmin;
    if (!isAdmin) {
      document.getElementById("addMemberPanel").hidden = true;
      addMemberBtn.setAttribute("aria-expanded", "false");
    }

    const bookNotice = document.getElementById("bookRoleNotice");
    bookNotice.hidden = isAdmin;
    document.querySelectorAll("#bookForm input").forEach((input) => {
      input.disabled = !isAdmin;
    });
  }

  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll(".sn-tab-btn").forEach((t) => {
      const active = t.dataset.tab === tabName;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".sn-tab-panel").forEach((p) => {
      p.classList.toggle("is-active", p.id === "panel-" + tabName);
    });
  }

  function resetBookForm() {
    document.getElementById("editBookId").value = "";
    document.getElementById("bookForm").reset();
    document.getElementById("newYear").value = "2025";
    document.getElementById("newStock").value = "3";
    document.getElementById("btnCancelEditBook").hidden = true;
    if (deskMode === "book") {
      document.getElementById("deskTitle").textContent = "Tambah Koleksi Buku";
    }
    updateSummarySlab();
  }

  function openDeleteDialog(bookId) {
    const book = state.books.find((b) => b.id === bookId);
    if (!book) return;
    pendingDeleteBookId = bookId;
    document.getElementById("deleteDialogBody").textContent =
      `Hapus "${book.judul}" (${book.rak}) dari katalog demo beserta transaksi terkait?`;
    document.getElementById("deleteDialog").hidden = false;
    document.getElementById("btnCancelDelete").focus();
  }

  function closeDeleteDialog() {
    pendingDeleteBookId = null;
    document.getElementById("deleteDialog").hidden = true;
  }

  function renderAll() {
    renderBroadsheetStats();
    renderLoanChart();
    renderCatalog();
    renderLoans();
    renderMembers();
    populateDeskSelects();
    syncReturnFieldsFromSelection();
    updateRoleUI();
    updateSummarySlab();
  }

  function handleBorrowSubmit() {
    clearDeskError();
    const bookId = Number(document.getElementById("borrowBookId").value);
    const memberId = document.getElementById("borrowMember").value;
    const borrowDate = document.getElementById("borrowDate").value;
    const duration = Number(document.getElementById("borrowDuration").value) || 7;

    const book = state.books.find((b) => b.id === bookId);
    if (!book || book.stok <= 0) {
      showDeskError("Pilih buku yang masih memiliki stok tersedia untuk dipinjam.");
      return;
    }
    if (!memberId) {
      showDeskError("Pilih anggota peminjam terlebih dahulu.");
      return;
    }
    if (!borrowDate) {
      showDeskError("Tanggal pinjam wajib diisi.");
      return;
    }

    const dueIso = addDaysIso(borrowDate, duration);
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

    selectedBookId = bookId;
    saveState();
    renderAll();
    showToast(`Peminjaman tercatat untuk "${book.judul}".`);
  }

  function handleReturnSubmit() {
    clearDeskError();
    const loanId = document.getElementById("returnLoanId").value;
    const tariff = Math.max(0, Number(document.getElementById("calcTariff").value) || 0);
    state.tariff = tariff;

    if (!loanId || loanId === "__sim__") {
      saveState();
      renderAll();
      showToast(`Tarif denda diperbarui ke ${formatRupiah(tariff)} / hari.`);
      return;
    }

    const actualDate = document.getElementById("calcReturnDate").value;
    if (!actualDate) {
      showDeskError("Tanggal pengembalian wajib diisi.");
      return;
    }

    const loan = state.loans.find((l) => l.id === loanId);
    if (!loan || loan.status !== "Dipinjam") {
      showDeskError("Transaksi tidak ditemukan atau sudah diselesaikan.");
      return;
    }

    const book = state.books.find((b) => b.id === loan.bookId);
    const fine = getLoanFine(loan, actualDate);

    loan.status = "Dikembalikan";
    loan.returnDate = actualDate;
    loan.paidFine = fine;
    if (book) {
      book.stok += 1;
      if (book.stok > book.totalStok) book.totalStok = book.stok;
    }

    saveState();
    renderAll();
    showToast(
      fine > 0
        ? `Buku dikembalikan. Denda tercatat ${formatRupiah(fine)}.`
        : "Buku dikembalikan tepat waktu tanpa denda."
    );
  }

  function handleBookSubmit() {
    clearDeskError();
    if (currentRole !== "admin") {
      showDeskError("Beralih ke peran Admin untuk menambah atau mengubah koleksi buku.");
      return;
    }

    const editId = Number(document.getElementById("editBookId").value) || 0;
    const judul = document.getElementById("newTitle").value.trim();
    const pengarang = document.getElementById("newAuthor").value.trim();
    const isbn = document.getElementById("newIsbn").value.trim();
    const rak = document.getElementById("newShelf").value.trim().toUpperCase();
    const tahun = Number(document.getElementById("newYear").value);
    const stok = Number(document.getElementById("newStock").value);

    if (!judul || !pengarang || !isbn || !rak) {
      showDeskError("Judul buku, pengarang, ISBN, dan kode rak wajib diisi lengkap.");
      return;
    }
    if (!tahun || tahun < 1950 || tahun > 2030) {
      showDeskError("Tahun terbit harus berada di antara 1950 hingga 2030.");
      return;
    }
    if (!stok || stok < 1 || stok > 99) {
      showDeskError("Stok eksemplar harus bernilai antara 1 hingga 99.");
      return;
    }

    if (editId) {
      const target = state.books.find((b) => b.id === editId);
      if (target) {
        const borrowedCount = getActiveLoansForBook(editId).length;
        target.judul = judul;
        target.pengarang = pengarang;
        target.isbn = isbn;
        target.rak = rak;
        target.tahun = tahun;
        target.stok = stok;
        target.totalStok = Math.max(stok + borrowedCount, stok);
        saveState();
        resetBookForm();
        renderAll();
        showToast(`Data "${judul}" berhasil diperbarui.`);
      }
      return;
    }

    const newId = state.books.reduce((m, b) => Math.max(m, b.id), 0) + 1;
    const thumbIdx = ((newId - 1) % 20) + 1;
    state.books.unshift({
      id: newId,
      judul,
      pengarang,
      isbn,
      rak,
      tahun,
      stok,
      totalStok: stok,
      thumb: `uploads/thumbs/seed_thumb_${String(thumbIdx).padStart(2, "0")}.jpg`
    });

    saveState();
    resetBookForm();
    renderAll();
    showToast(`"${judul}" ditambahkan ke katalog.`);
  }

  // Initialize default dates & values
  document.getElementById("borrowDate").value = getTodayIso();
  document.getElementById("calcTariff").value = String(state.tariff);
  document.getElementById("calcDueDate").value = isoDaysFromToday(-4);
  document.getElementById("calcReturnDate").value = getTodayIso();

  // Role switcher events
  document.querySelectorAll(".sn-role-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentRole = btn.dataset.role;
      renderCatalog();
      updateRoleUI();
      updateSummarySlab();
      showToast(currentRole === "admin" ? "Peran aktif: Admin Perpustakaan." : "Peran aktif: Anggota Peminjam.");
    });
  });

  // Module tabs
  document.querySelectorAll(".sn-tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
  });

  // Desk mode tabs
  document.querySelectorAll(".sn-desk-tab").forEach((tab) => {
    tab.addEventListener("click", () => setDeskMode(tab.dataset.deskMode));
  });

  // Duration circular selectors
  const DURATION_NOTES = {
    3: "Referensi singkat 3 hari kalender.",
    7: "Pinjaman reguler 7 hari kalender.",
    14: "Pinjaman riset atau skripsi 14 hari kalender."
  };

  document.querySelectorAll(".sn-duration-disc").forEach((disc) => {
    disc.addEventListener("click", () => {
      const days = Number(disc.dataset.duration) || 7;
      document.getElementById("borrowDuration").value = String(days);
      document.querySelectorAll(".sn-duration-disc").forEach((d) => {
        const active = d === disc;
        d.classList.toggle("is-active", active);
        d.setAttribute("aria-pressed", String(active));
      });
      document.getElementById("borrowDurationNote").textContent = DURATION_NOTES[days] || "";
      updateSummarySlab();
    });
  });

  // Search & filters
  document.getElementById("catalogSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById("memberSearch").addEventListener("input", (e) => {
    memberQuery = e.target.value;
    renderMembers();
  });

  document.querySelectorAll(".sn-filter-disc[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sn-filter-disc[data-filter]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      activeFilter = btn.dataset.filter;
      renderCatalog();
    });
  });

  document.querySelectorAll(".sn-filter-disc[data-loan-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sn-filter-disc[data-loan-filter]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      activeLoanFilter = btn.dataset.loanFilter;
      renderLoans();
    });
  });

  // Accessible chart table toggle
  document.getElementById("btnToggleChartTable").addEventListener("click", (e) => {
    const wrap = document.getElementById("chartDataTableWrap");
    const isHidden = wrap.hidden;
    wrap.hidden = !isHidden;
    e.currentTarget.setAttribute("aria-expanded", String(isHidden));
    e.currentTarget.textContent = isHidden ? "Tutup Tabel" : "Tabel Data";
  });

  // Live summary sync on composer inputs
  ["borrowBookId", "borrowMember", "borrowDate"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => {
      if (id === "borrowBookId") {
        selectedBookId = Number(document.getElementById("borrowBookId").value) || null;
        renderCatalog();
      }
      updateSummarySlab();
    });
  });

  document.getElementById("returnLoanId").addEventListener("change", () => {
    syncReturnFieldsFromSelection();
    updateSummarySlab();
  });

  document.getElementById("calcTariff").addEventListener("input", () => {
    state.tariff = Math.max(0, Number(document.getElementById("calcTariff").value) || 0);
    saveState();
    renderBroadsheetStats();
    renderLoans();
    renderMembers();
    updateSummarySlab();
  });

  ["calcDueDate", "calcReturnDate", "newShelf", "newStock"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateSummarySlab);
    document.getElementById(id).addEventListener("change", updateSummarySlab);
  });

  // Tri-Band Primary CTA & Form Enter submissions
  document.getElementById("deskPrimaryCta").addEventListener("click", () => {
    if (deskMode === "borrow") handleBorrowSubmit();
    else if (deskMode === "return") handleReturnSubmit();
    else handleBookSubmit();
  });

  document.getElementById("borrowForm").addEventListener("submit", (e) => {
    e.preventDefault();
    handleBorrowSubmit();
  });

  document.getElementById("returnForm").addEventListener("submit", (e) => {
    e.preventDefault();
    handleReturnSubmit();
  });

  document.getElementById("bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    handleBookSubmit();
  });

  document.getElementById("btnCancelEditBook").addEventListener("click", resetBookForm);

  // Inline Member Registration CRUD
  document.getElementById("btnToggleAddMember").addEventListener("click", (e) => {
    const panel = document.getElementById("addMemberPanel");
    const nextOpen = panel.hidden;
    panel.hidden = !nextOpen;
    e.currentTarget.setAttribute("aria-expanded", String(nextOpen));
    clearMemberError();
    if (nextOpen) document.getElementById("memberNim").focus();
  });

  document.getElementById("btnCancelMember").addEventListener("click", () => {
    document.getElementById("addMemberPanel").hidden = true;
    document.getElementById("btnToggleAddMember").setAttribute("aria-expanded", "false");
    document.getElementById("addMemberForm").reset();
    clearMemberError();
  });

  document.getElementById("addMemberForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clearMemberError();
    const id = document.getElementById("memberNim").value.trim().toUpperCase();
    const name = document.getElementById("memberName").value.trim();
    const prodi = document.getElementById("memberProdi").value.trim();

    if (!id || !name || !prodi) {
      showMemberError("ID/NIM, nama lengkap, dan program studi wajib diisi.");
      return;
    }
    if (state.members.some((m) => m.id.toLowerCase() === id.toLowerCase())) {
      showMemberError("ID Anggota atau NIM tersebut sudah terdaftar.");
      return;
    }

    state.members.unshift({ id, name, prodi, status: "Aktif" });
    saveState();
    document.getElementById("addMemberForm").reset();
    document.getElementById("addMemberPanel").hidden = true;
    document.getElementById("btnToggleAddMember").setAttribute("aria-expanded", "false");
    renderAll();
    showToast(`Anggota "${name}" terdaftar dalam sistem.`);
  });

  // Delegated card & ledger actions
  document.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;

    const action = actionBtn.dataset.action;
    if (action === "borrow") {
      const bookId = Number(actionBtn.dataset.bookId);
      selectedBookId = bookId;
      populateDeskSelects();
      document.getElementById("borrowBookId").value = String(bookId);
      setDeskMode("borrow", true);
      renderCatalog();
    } else if (action === "return") {
      const loanId = actionBtn.dataset.loanId;
      populateDeskSelects();
      document.getElementById("returnLoanId").value = loanId;
      syncReturnFieldsFromSelection();
      setDeskMode("return", true);
    } else if (action === "edit-book") {
      const bookId = Number(actionBtn.dataset.bookId);
      const book = state.books.find((b) => b.id === bookId);
      if (!book) return;
      document.getElementById("editBookId").value = String(book.id);
      document.getElementById("newTitle").value = book.judul;
      document.getElementById("newAuthor").value = book.pengarang;
      document.getElementById("newIsbn").value = book.isbn;
      document.getElementById("newShelf").value = book.rak;
      document.getElementById("newYear").value = String(book.tahun);
      document.getElementById("newStock").value = String(Math.max(1, book.stok));
      setDeskMode("book", true);
    } else if (action === "delete-book") {
      openDeleteDialog(Number(actionBtn.dataset.bookId));
    } else if (action === "reset-filter") {
      searchQuery = "";
      activeFilter = "all";
      document.getElementById("catalogSearch").value = "";
      document.querySelectorAll(".sn-filter-disc[data-filter]").forEach((b) => {
        const active = b.dataset.filter === "all";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderCatalog();
    }
  });

  // Destructive delete modal controls
  document.getElementById("btnCancelDelete").addEventListener("click", closeDeleteDialog);
  document.getElementById("btnConfirmDelete").addEventListener("click", () => {
    if (pendingDeleteBookId == null) return;
    const target = state.books.find((b) => b.id === pendingDeleteBookId);
    state.books = state.books.filter((b) => b.id !== pendingDeleteBookId);
    state.loans = state.loans.filter((l) => l.bookId !== pendingDeleteBookId);
    if (selectedBookId === pendingDeleteBookId) selectedBookId = null;
    if (Number(document.getElementById("editBookId").value) === pendingDeleteBookId) {
      resetBookForm();
    }
    saveState();
    closeDeleteDialog();
    renderAll();
    if (target) showToast(`Koleksi "${target.judul}" telah dihapus.`);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !document.getElementById("deleteDialog").hidden) {
      closeDeleteDialog();
    }
  });

  // Reset demo
  document.getElementById("btnResetDemo").addEventListener("click", () => {
    state = buildSeedState();
    selectedBookId = null;
    searchQuery = "";
    memberQuery = "";
    activeFilter = "all";
    activeLoanFilter = "all";
    document.getElementById("catalogSearch").value = "";
    document.getElementById("memberSearch").value = "";
    document.getElementById("calcTariff").value = String(state.tariff);
    document.getElementById("calcDueDate").value = isoDaysFromToday(-4);
    document.getElementById("calcReturnDate").value = getTodayIso();
    document.getElementById("borrowDate").value = getTodayIso();
    resetBookForm();
    saveState();
    renderAll();
    showToast("Data simulasi dikembalikan ke kondisi awal.");
  });

  // Initial render
  renderAll();
})();
