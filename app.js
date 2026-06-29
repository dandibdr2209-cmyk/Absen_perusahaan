// ==========================================
// STATE MANAGEMENT & CONFIGURATION
// ==========================================

const DEFAULT_EMPLOYEES = [
    { id: "e1", nip: "K-001", name: "Rahmat Yusuf", role: "Manager IT" },
    { id: "e2", nip: "K-002", name: "Muhammad Ali Tahir", role: "HR Specialist" },
    { id: "e3", nip: "K-003", name: "Qodir Fabanyo", role: "Software Engineer" },
    { id: "e4", nip: "K-004", name: "Rahmania Redjeb", role: "UI/UX Designer" },
    { id: "e5", nip: "K-005", name: "Ahmad Safi Sau", role: "Staff Keuangan" }
];

let state = {
    employees: [],
    attendance: [],
    currentTab: 'dashboard',
    selectedReceiptDate: ''
};

// ==========================================
// APP INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initData();
    initClock();
    initEventListeners();
    switchTab('dashboard');
    updateDashboard();
    initReceiptTabDefault();
});

// Load data from LocalStorage
function initData() {
    // Load Employees
    const storedEmployees = localStorage.getItem('absen_employees');
    if (storedEmployees) {
        state.employees = JSON.parse(storedEmployees);
    } else {
        state.employees = [...DEFAULT_EMPLOYEES];
        localStorage.setItem('absen_employees', JSON.stringify(state.employees));
    }

    // Load Attendance Logs
    const storedAttendance = localStorage.getItem('absen_attendance');
    if (storedAttendance) {
        state.attendance = JSON.parse(storedAttendance);
    } else {
        state.attendance = [];
        localStorage.setItem('absen_attendance', JSON.stringify(state.attendance));
    }
}

// Save state to LocalStorage
function saveData(key) {
    if (key === 'employees' || !key) {
        localStorage.setItem('absen_employees', JSON.stringify(state.employees));
    }
    if (key === 'attendance' || !key) {
        localStorage.setItem('absen_attendance', JSON.stringify(state.attendance));
    }
}

// Live Clock
function initClock() {
    const clockEl = document.getElementById('current-datetime');

    function updateClock() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        };
        clockEl.textContent = now.toLocaleDateString('id-ID', options).replace(/\./g, ':');
    }

    updateClock();
    setInterval(updateClock, 1000);
}

// Get Date String (YYYY-MM-DD) based on local timezone
function getLocalDateString(dateObj = new Date()) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Formatting Date to Indonesian style (DD-MM-YYYY)
function formatIndoDate(dateStr) {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}-${month}-${year}`;
}

// Get Time String (HH:MM)
function getLocalTimeString(dateObj = new Date()) {
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = '';
    if (type === 'success') icon = '✓';
    else if (type === 'error') icon = '✗';
    else if (type === 'warning') icon = '⚠';

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    // Automatically remove after animation completes
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// ==========================================
// NAVIGATION (TAB SWITCHING)
// ==========================================
function initEventListeners() {
    // Menu items click
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Quick Absen Button on header
    document.getElementById('btn-quick-absen').addEventListener('click', () => {
        switchTab('dashboard');
        // Scroll to form
        document.getElementById('quick-absen-panel').scrollIntoView({ behavior: 'smooth' });
    });

    // Form Quick Absen submit
    document.getElementById('form-quick-absen').addEventListener('submit', handleAddAttendance);

    // Form Karyawan submit
    document.getElementById('form-karyawan').addEventListener('submit', handleSaveKaryawan);

    // Cancel Edit Karyawan
    document.getElementById('btn-cancel-karyawan').addEventListener('click', resetKaryawanForm);

    // Search Log Absensi
    document.getElementById('search-log').addEventListener('input', renderAttendanceLogs);

    // Reset Logs Button
    document.getElementById('btn-reset-logs').addEventListener('click', handleResetLogs);

    // Receipt Date filter change
    document.getElementById('filter-struk-tanggal').addEventListener('change', (e) => {
        state.selectedReceiptDate = e.target.value;
        renderReceipt();
    });

    // Receipt print & download buttons
    document.getElementById('btn-cetak-struk').addEventListener('click', () => window.print());
    document.getElementById('btn-unduh-pdf').addEventListener('click', downloadReceiptAsPdf);
    document.getElementById('btn-unduh-struk').addEventListener('click', downloadReceiptAsTxt);

    // Export Data JSON
    document.getElementById('btn-export-json').addEventListener('click', exportDataToJSON);

    // Import Data JSON trigger & execution
    document.getElementById('btn-trigger-import').addEventListener('click', () => {
        document.getElementById('import-file-input').click();
    });
    document.getElementById('import-file-input').addEventListener('change', importDataFromJSON);
}

function switchTab(tabId) {
    state.currentTab = tabId;

    // Update menu buttons visual state
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
        if (item.getAttribute('data-tab') === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update panel panels visibility
    document.querySelectorAll('.tab-panel').forEach(panel => {
        if (panel.id === `tab-${tabId}`) {
            panel.classList.add('active');
        } else {
            panel.classList.remove('remove'); // remove active
            panel.classList.remove('active');
        }
    });

    // Update Header Title
    const titleEl = document.getElementById('page-title');
    const headerBtn = document.getElementById('btn-quick-absen');

    if (tabId === 'dashboard') {
        titleEl.textContent = 'Dashboard';
        headerBtn.style.display = 'inline-flex';
        updateDashboard();
    } else if (tabId === 'absensi') {
        titleEl.textContent = 'Log Absensi';
        headerBtn.style.display = 'inline-flex';
        renderAttendanceLogs();
    } else if (tabId === 'karyawan') {
        titleEl.textContent = 'Manajemen Karyawan';
        headerBtn.style.display = 'none';
        renderEmployees();
    } else if (tabId === 'struk') {
        titleEl.textContent = 'Laporan Cetak';
        headerBtn.style.display = 'none';
        renderReceipt();
    }
}

// ==========================================
// TAB 1: DASHBOARD LOGIC
// ==========================================
function updateDashboard() {
    const todayStr = getLocalDateString();

    // Get logs for today
    const todayLogs = state.attendance.filter(log => log.date === todayStr);

    // Total employees
    const totalEmployees = state.employees.length;
    document.getElementById('stat-total-karyawan').textContent = totalEmployees;

    // Filter counts
    const hadirCount = todayLogs.filter(log => log.status === 'Hadir').length;
    const sakitIzinCount = todayLogs.filter(log => log.status === 'Sakit' || log.status === 'Izin').length;
    const alpaCount = todayLogs.filter(log => log.status === 'Alpa').length;

    // "Belum Absen" means employees that DO NOT have any log (Hadir/Sakit/Izin/Alpa) today
    const loggedEmployeeIds = todayLogs.map(log => log.employeeId);
    const belumAbsenEmployees = state.employees.filter(emp => !loggedEmployeeIds.includes(emp.id));
    const belumAbsenCount = belumAbsenEmployees.length;

    // Update statistics counters
    document.getElementById('stat-hadir').textContent = hadirCount;
    document.getElementById('stat-sakit-izin').textContent = sakitIzinCount;
    document.getElementById('stat-belum-absen').textContent = belumAbsenCount;

    // Update attendance rate percentage
    let rate = 0;
    if (totalEmployees > 0) {
        // Attendance rate counts present + sick/permit as valid statuses, or just present?
        // Let's count 'Hadir' (present) as the primary attendance percentage
        rate = Math.round((hadirCount / totalEmployees) * 100);
    }

    document.getElementById('attendance-percentage').textContent = `${rate}%`;

    // Update SVG Progress Ring
    const circle = document.getElementById('progress-ring-value');
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;

    const offset = circumference - (rate / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // Update Minimallist "Siapa yang belum absen"
    const container = document.getElementById('container-belum-absen');
    const badgeCount = document.getElementById('badge-belum-absen-count');

    badgeCount.textContent = `${belumAbsenCount} Orang`;

    if (belumAbsenCount === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon text-emerald">✓</div>
                <p>Hebat! Semua karyawan telah mencatatkan kehadirannya hari ini.</p>
            </div>
        `;
    } else {
        container.innerHTML = belumAbsenEmployees.map(emp => `
            <div class="employee-row-min">
                <div class="emp-min-info">
                    <h4>${emp.name}</h4>
                    <p>${emp.nip} • ${emp.role}</p>
                </div>
                <button onclick="quickSelectEmployee('${emp.id}')" class="btn btn-outline btn-xs">Absen</button>
            </div>
        `).join('');
    }

    // Update Dropdown Karyawan in form
    const selectEl = document.getElementById('select-karyawan');
    selectEl.innerHTML = '<option value="" disabled selected>-- Pilih Karyawan --</option>';

    belumAbsenEmployees.forEach(emp => {
        const option = document.createElement('option');
        option.value = emp.id;
        option.textContent = `${emp.name} (${emp.nip} - ${emp.role})`;
        selectEl.appendChild(option);
    });
}

function quickSelectEmployee(empId) {
    const selectEl = document.getElementById('select-karyawan');
    selectEl.value = empId;
    // Focus on select or status
    selectEl.focus();
    // Scroll to quick absen panel
    document.getElementById('quick-absen-panel').scrollIntoView({ behavior: 'smooth' });
}

function handleAddAttendance(e) {
    e.preventDefault();

    const empId = document.getElementById('select-karyawan').value;
    const status = document.querySelector('input[name="status-kehadiran"]:checked').value;
    const note = document.getElementById('absen-keterangan').value.trim();

    if (!empId) {
        showToast('Silakan pilih karyawan terlebih dahulu!', 'error');
        return;
    }

    const employee = state.employees.find(emp => emp.id === empId);
    if (!employee) {
        showToast('Karyawan tidak ditemukan!', 'error');
        return;
    }

    const todayStr = getLocalDateString();

    // Check double entry just in case
    const alreadyLogged = state.attendance.some(log => log.date === todayStr && log.employeeId === empId);
    if (alreadyLogged) {
        showToast('Karyawan ini sudah absen hari ini!', 'warning');
        return;
    }

    // Create log
    const now = new Date();
    const newLog = {
        id: 'log_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        date: todayStr,
        time: getLocalTimeString(now),
        employeeId: empId,
        nip: employee.nip,
        name: employee.name,
        role: employee.role,
        status: status,
        note: note
    };

    state.attendance.push(newLog);
    saveData('attendance');

    // Reset Form
    document.getElementById('form-quick-absen').reset();
    document.querySelector('input[name="status-kehadiran"][value="Hadir"]').checked = true;

    updateDashboard();
    showToast(`Absensi ${employee.name} (${status}) berhasil disimpan!`, 'success');
}

// ==========================================
// TAB 2: LOG ABSENSI LOGIC
// ==========================================
function renderAttendanceLogs() {
    const tbody = document.getElementById('tbody-logs');
    const searchVal = document.getElementById('search-log').value.toLowerCase();

    const todayStr = getLocalDateString();

    // Filter for today and search term
    let filteredLogs = state.attendance.filter(log => log.date === todayStr);

    if (searchVal) {
        filteredLogs = filteredLogs.filter(log =>
            log.name.toLowerCase().includes(searchVal) ||
            log.nip.toLowerCase().includes(searchVal) ||
            log.role.toLowerCase().includes(searchVal)
        );
    }

    // Sort by log time descending
    filteredLogs.sort((a, b) => b.time.localeCompare(a.time));

    if (filteredLogs.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-8 opacity-50">
                    ${searchVal ? 'Pencarian tidak ditemukan.' : 'Belum ada data absensi tercatat hari ini.'}
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filteredLogs.map(log => {
        let statusBadgeClass = '';
        if (log.status === 'Hadir') statusBadgeClass = 'bg-emerald';
        else if (log.status === 'Sakit') statusBadgeClass = 'bg-amber';
        else if (log.status === 'Izin') statusBadgeClass = 'bg-blue';
        else if (log.status === 'Alpa') statusBadgeClass = 'bg-rose';

        return `
            <tr>
                <td class="font-bold">${log.nip}</td>
                <td>${log.name}</td>
                <td>${log.role}</td>
                <td class="font-mono">${log.time}</td>
                <td><span class="badge ${statusBadgeClass}">${log.status}</span></td>
                <td class="opacity-75">${log.note || '-'}</td>
                <td class="text-right">
                    <button onclick="deleteAttendanceLog('${log.id}')" class="btn btn-outline-rose btn-xs">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function deleteAttendanceLog(logId) {
    if (confirm('Apakah Anda yakin ingin menghapus catatan absensi ini? Karyawan akan dikembalikan ke daftar belum absen.')) {
        state.attendance = state.attendance.filter(log => log.id !== logId);
        saveData('attendance');

        renderAttendanceLogs();
        updateDashboard();
        showToast('Catatan absensi berhasil dihapus.', 'success');
    }
}

function handleResetLogs() {
    const todayStr = getLocalDateString();
    const todayLogs = state.attendance.filter(log => log.date === todayStr);

    if (todayLogs.length === 0) {
        showToast('Tidak ada logs absensi hari ini yang perlu di-reset.', 'warning');
        return;
    }

    if (confirm('PERINGATAN: Apakah Anda yakin ingin me-reset SEMUA log absensi hari ini? Tindakan ini tidak bisa dibatalkan.')) {
        state.attendance = state.attendance.filter(log => log.date !== todayStr);
        saveData('attendance');

        renderAttendanceLogs();
        updateDashboard();
        showToast('Semua absensi hari ini berhasil di-reset.', 'success');
    }
}

// ==========================================
// TAB 3: KARYAWAN MANAGEMENT LOGIC
// ==========================================
function renderEmployees() {
    const tbody = document.getElementById('tbody-karyawan');
    const badgeCount = document.getElementById('badge-total-karyawan');

    badgeCount.textContent = `${state.employees.length} Orang`;

    if (state.employees.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center py-8 opacity-50">
                    Belum ada karyawan terdaftar. Tambahkan menggunakan form di sebelah kiri.
                </td>
            </tr>
        `;
        return;
    }

    // Sort by NIP or ID
    const sortedEmployees = [...state.employees].sort((a, b) => a.nip.localeCompare(b.nip));

    tbody.innerHTML = sortedEmployees.map(emp => `
        <tr>
            <td class="font-bold">${emp.nip}</td>
            <td>${emp.name}</td>
            <td>${emp.role}</td>
            <td class="text-right">
                <div class="actions-cell">
                    <button onclick="editEmployee('${emp.id}')" class="btn btn-outline btn-xs">Edit</button>
                    <button onclick="deleteEmployee('${emp.id}')" class="btn btn-outline-rose btn-xs">Hapus</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function handleSaveKaryawan(e) {
    e.preventDefault();

    const editId = document.getElementById('karyawan-edit-id').value;
    const nip = document.getElementById('karyawan-nip').value.trim();
    const name = document.getElementById('karyawan-nama').value.trim();
    const role = document.getElementById('karyawan-jabatan').value.trim();

    // Validasi NIP duplikat
    const isNipExists = state.employees.some(emp => emp.nip.toLowerCase() === nip.toLowerCase() && emp.id !== editId);
    if (isNipExists) {
        showToast(`NIP "${nip}" sudah terdaftar untuk karyawan lain!`, 'error');
        return;
    }

    if (editId) {
        // Edit Mode
        const empIndex = state.employees.findIndex(emp => emp.id === editId);
        if (empIndex > -1) {
            // Update employee
            state.employees[empIndex] = {...state.employees[empIndex], nip, name, role };

            // Sync current logs of today (so the names in the current view match if changed)
            const todayStr = getLocalDateString();
            state.attendance.forEach((log, idx) => {
                if (log.employeeId === editId && log.date === todayStr) {
                    state.attendance[idx].name = name;
                    state.attendance[idx].nip = nip;
                    state.attendance[idx].role = role;
                }
            });
            saveData('attendance');
            saveData('employees');
            showToast(`Data karyawan ${name} berhasil diperbarui!`, 'success');
        }
    } else {
        // Add Mode
        const newEmp = {
            id: 'emp_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
            nip,
            name,
            role
        };
        state.employees.push(newEmp);
        saveData('employees');
        showToast(`Karyawan ${name} berhasil ditambahkan!`, 'success');
    }

    resetKaryawanForm();
    renderEmployees();
    updateDashboard();
}

function editEmployee(empId) {
    const employee = state.employees.find(emp => emp.id === empId);
    if (!employee) return;

    document.getElementById('form-karyawan-title').textContent = 'Edit Data Karyawan';
    document.getElementById('karyawan-edit-id').value = employee.id;
    document.getElementById('karyawan-nip').value = employee.nip;
    document.getElementById('karyawan-nama').value = employee.name;
    document.getElementById('karyawan-jabatan').value = employee.role;

    document.getElementById('btn-submit-karyawan').querySelector('span').textContent = 'Simpan';
    document.getElementById('btn-cancel-karyawan').style.display = 'inline-flex';

    // Focus first field
    document.getElementById('karyawan-nama').focus();
}

function deleteEmployee(empId) {
    const employee = state.employees.find(emp => emp.id === empId);
    if (!employee) return;

    if (confirm(`Apakah Anda yakin ingin menghapus karyawan "${employee.name}"? Semua log absensi karyawan ini di masa lalu juga akan dihapus.`)) {
        // Remove employee
        state.employees = state.employees.filter(emp => emp.id !== empId);
        saveData('employees');

        // Clean up attendance logs
        state.attendance = state.attendance.filter(log => log.employeeId !== empId);
        saveData('attendance');

        renderEmployees();
        updateDashboard();
        showToast(`Karyawan ${employee.name} beserta log absensinya telah dihapus.`, 'success');
    }
}

function resetKaryawanForm() {
    document.getElementById('form-karyawan').reset();
    document.getElementById('karyawan-edit-id').value = '';
    document.getElementById('form-karyawan-title').textContent = 'Tambah Karyawan Baru';
    document.getElementById('btn-submit-karyawan').querySelector('span').textContent = 'Tambah';
    document.getElementById('btn-cancel-karyawan').style.display = 'none';
}

// ==========================================
// TAB 4: STRUK HARIAN & GENERATOR LOGIC
// ==========================================
function initReceiptTabDefault() {
    const todayStr = getLocalDateString();
    state.selectedReceiptDate = todayStr;
    document.getElementById('filter-struk-tanggal').value = todayStr;
}

function renderReceipt() {
    const receiptDate = state.selectedReceiptDate || getLocalDateString();

    // Date displays
    document.getElementById('receipt-date').textContent = `TANGGAL LAPORAN: ${formatIndoDate(receiptDate)}`;

    // Get logs for the selected date
    const dateLogs = state.attendance.filter(log => log.date === receiptDate);
    const totalEmployees = state.employees.length;

    // Filter counts for statistics
    const hadirCount = dateLogs.filter(log => log.status === 'Hadir').length;
    const sakitCount = dateLogs.filter(log => log.status === 'Sakit').length;
    const izinCount = dateLogs.filter(log => log.status === 'Izin').length;
    const alpaCount = dateLogs.filter(log => log.status === 'Alpa').length;

    const loggedEmployeeIds = dateLogs.map(log => log.employeeId);
    const belumAbsenEmployees = state.employees.filter(emp => !loggedEmployeeIds.includes(emp.id));
    const belumCount = belumAbsenEmployees.length;

    // Update receipt statistics
    document.getElementById('receipt-stat-total').textContent = totalEmployees;
    document.getElementById('receipt-stat-hadir').textContent = hadirCount;
    document.getElementById('receipt-stat-sakit').textContent = sakitCount;
    document.getElementById('receipt-stat-izin').textContent = izinCount;
    document.getElementById('receipt-stat-alpa').textContent = alpaCount;
    document.getElementById('receipt-stat-belum').textContent = belumCount;

    // Update "Belum Absen Hari Ini" section on Receipt
    const belumListEl = document.getElementById('receipt-list-belum');
    if (belumCount === 0) {
        belumListEl.innerHTML = '<div class="receipt-row opacity-75"><span>- NIHIL -</span></div>';
    } else {
        belumListEl.innerHTML = belumAbsenEmployees.map(emp => `
            <div class="receipt-row">
                <span>- ${emp.name}</span>
                <span>${emp.role.substring(0, 20)}</span>
            </div>
        `).join('');
    }

    // Update "Output Keseluruhan (Log)" section on Receipt
    const semuaListEl = document.getElementById('receipt-list-semua');
    if (dateLogs.length === 0) {
        semuaListEl.innerHTML = '<div class="receipt-row opacity-75 text-center" style="grid-column: span 3; display:block;"><span>BELUM ADA DATA</span></div>';
    } else {
        // Sort logs by time
        const sortedLogs = [...dateLogs].sort((a, b) => a.time.localeCompare(b.time));
        semuaListEl.innerHTML = sortedLogs.map(log => {
            // Get single letter representation for status
            let stsLetter = 'H';
            if (log.status === 'Sakit') stsLetter = 'S';
            else if (log.status === 'Izin') stsLetter = 'I';
            else if (log.status === 'Alpa') stsLetter = 'A';

            // Show name and status
            let nameDisplay = log.name;
            if (nameDisplay.length > 22) nameDisplay = nameDisplay.substring(0, 20) + '..';

            return `
                <div class="receipt-table-row">
                    <span>${nameDisplay} (${log.nip})</span>
                    <span>${log.time}</span>
                    <span class="text-right">${stsLetter}</span>
                </div>
            `;
        }).join('');
    }

    // Update Print details, dynamic Signature Date, & Document Code
    const now = new Date();
    document.getElementById('receipt-time').textContent = `TANGGAL CETAK  : ${formatIndoDate(getLocalDateString())} | ${getLocalTimeString(now)} WIB`;

    const signatureDateEl = document.getElementById('signature-date');
    if (signatureDateEl) {
        const [year, month, day] = receiptDate.split('-');
        const dateObj = new Date(year, month - 1, day);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        signatureDateEl.textContent = dateObj.toLocaleDateString('id-ID', options);
    }

    // Barcode formatting: ABS-YYYYMMDD-COUNT
    const dateFormatted = receiptDate.replace(/-/g, '');
    const barcodeStr = `ABS-${dateFormatted}-${dateLogs.length}`;
    document.getElementById('receipt-barcode-number').textContent = barcodeStr;
}

// Generate Report content as formatted Plain Text for file download (Document Layout)
function generateReceiptText() {
    const receiptDate = state.selectedReceiptDate || getLocalDateString();
    const dateLogs = state.attendance.filter(log => log.date === receiptDate);
    const totalEmployees = state.employees.length;

    const hadirCount = dateLogs.filter(log => log.status === 'Hadir').length;
    const sakitCount = dateLogs.filter(log => log.status === 'Sakit').length;
    const izinCount = dateLogs.filter(log => log.status === 'Izin').length;
    const alpaCount = dateLogs.filter(log => log.status === 'Alpa').length;

    const loggedEmployeeIds = dateLogs.map(log => log.employeeId);
    const belumAbsenEmployees = state.employees.filter(emp => !loggedEmployeeIds.includes(emp.id));
    const belumCount = belumAbsenEmployees.length;

    const lineSeparator = "====================================================================\n";
    const thinSeparator = "--------------------------------------------------------------------\n";

    let txt = "";
    txt += lineSeparator;
    txt += "                     LAPORAN KEHADIRAN HARIAN                       \n";
    txt += "                          PT. BADAR JAYA                            \n";
    txt += "        Gedung Badar Tower Lt. 5, Jakarta | Telp: (021) 555-0999    \n";
    txt += lineSeparator;
    txt += `Tanggal Laporan : ${formatIndoDate(receiptDate)}\n`;

    const now = new Date();
    const timeFormatted = `${getLocalTimeString(now)}:${String(now.getSeconds()).padStart(2, '0')}`;
    txt += `Tanggal Cetak   : ${formatIndoDate(getLocalDateString())} | ${timeFormatted} WIB\n`;

    const dateFormatted = receiptDate.replace(/-/g, '');
    const barcodeStr = `ABS-${dateFormatted}-${dateLogs.length}`;
    txt += `Kode Dokumen    : ${barcodeStr}\n`;
    txt += thinSeparator;

    txt += "RINGKASAN KEHADIRAN KARYAWAN:\n";
    txt += `- Total Karyawan      : ${totalEmployees} Orang\n`;
    txt += `- Hadir (Present)     : ${hadirCount} Orang\n`;
    txt += `- Sakit (Sick)        : ${sakitCount} Orang\n`;
    txt += `- Izin (Permit)       : ${izinCount} Orang\n`;
    txt += `- Alpa (Absent)       : ${alpaCount} Orang\n`;
    txt += `- Belum Absen         : ${belumCount} Orang\n`;
    txt += thinSeparator;

    txt += "DAFTAR KARYAWAN BELUM ABSEN:\n";
    if (belumCount === 0) {
        txt += "- NIHIL (Semua Karyawan Telah Absen) -\n";
    } else {
        belumAbsenEmployees.forEach((emp, idx) => {
            const num = `${idx + 1}.`.padEnd(4);
            const role = emp.role.length > 20 ? emp.role.substring(0, 18) + ".." : emp.role;
            const name = emp.name.length > 24 ? emp.name.substring(0, 22) + ".." : emp.name;
            txt += `${num} ${emp.nip.padEnd(10)} ${name.padEnd(26)} [${role}]\n`;
        });
    }
    txt += thinSeparator;

    txt += "DAFTAR LOG KEHADIRAN (OUTPUT KESELURUHAN):\n";
    txt += `No.  NIP        Nama Karyawan             Jam    Status   Keterangan\n`;
    txt += "--------------------------------------------------------------------\n";

    if (dateLogs.length === 0) {
        txt += "              TIDAK ADA LOG KEHADIRAN UNTUK HARI INI                \n";
    } else {
        const sortedLogs = [...dateLogs].sort((a, b) => a.time.localeCompare(b.time));
        sortedLogs.forEach((log, idx) => {
            const num = `${idx + 1}.`.padEnd(5);
            let nameDisplay = log.name;
            if (nameDisplay.length > 24) nameDisplay = nameDisplay.substring(0, 22) + "..";

            let noteDisplay = log.note || "-";
            if (noteDisplay.length > 20) noteDisplay = noteDisplay.substring(0, 18) + "..";

            txt += `${num}${log.nip.padEnd(11)}${nameDisplay.padEnd(26)}${log.time.padEnd(7)}${log.status.padEnd(9)}${noteDisplay}\n`;
        });
    }

    txt += lineSeparator;

    // Formatting Indonesian signature date
    const [year, month, day] = receiptDate.split('-');
    const dateObj = new Date(year, month - 1, day);
    const indoOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const formattedIndoLongDate = dateObj.toLocaleDateString('id-ID', indoOptions);

    txt += `                                           Jakarta, ${formattedIndoLongDate}\n`;
    txt += `                                           Mengetahui,\n`;
    txt += `                                           Kepala Personalia\n\n\n\n`;
    txt += `                                           ( _____________________ )\n`;
    txt += lineSeparator;

    return txt;
}

// Download formatted report as plain text file (.txt)
function downloadReceiptAsTxt() {
    const textData = generateReceiptText();
    const receiptDate = state.selectedReceiptDate || getLocalDateString();

    const blob = new Blob([textData], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `Laporan_Kehadiran_${receiptDate}.txt`;
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Laporan kehadiran tanggal ${formatIndoDate(receiptDate)} berhasil diunduh!`, 'success');
}

// Download report as PDF document (.pdf) using html2pdf.js with print fallback
function downloadReceiptAsPdf() {
    const element = document.getElementById('printable-receipt');
    const receiptDate = state.selectedReceiptDate || getLocalDateString();
    
    if (typeof html2pdf !== 'undefined') {
        showToast('Sedang membuat file PDF...', 'warning');
        
        // Configuration options for html2pdf
        const opt = {
            margin:       [15, 15, 15, 15], // 15mm margins
            filename:     `Laporan_Kehadiran_${receiptDate}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
        // Generate PDF and Save
        html2pdf().set(opt).from(element).save()
            .then(() => {
                showToast(`Laporan PDF tanggal ${formatIndoDate(receiptDate)} berhasil diunduh!`, 'success');
            })
            .catch(err => {
                showToast('Gagal membuat PDF, membuka dialog cetak browser.', 'error');
                console.error(err);
                window.print();
            });
    } else {
        // Fallback if the script failed to load (offline or CDN blocked)
        showToast('Fitur unduh PDF instan memerlukan internet. Membuka dialog cetak browser (pilih "Simpan sebagai PDF").', 'warning');
        setTimeout(() => {
            window.print();
        }, 1500);
    }
}

// ==========================================
// BACKUP & RESTORE DATA (JSON EXPORT/IMPORT)
// ==========================================

// Export state as a downloadable JSON file
function exportDataToJSON() {
    const dataStr = JSON.stringify({
        version: "1.0",
        exportDate: new Date().toISOString(),
        employees: state.employees,
        attendance: state.attendance
    }, null, 2);

    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `backup_absensi_perusahaan_${getLocalDateString()}.json`;
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Seluruh data absensi & karyawan berhasil diekspor!', 'success');
}

// Import state from a local JSON file
function importDataFromJSON(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const data = JSON.parse(evt.target.result);

            // Basic structure validation
            if (!data.employees || !Array.isArray(data.employees) || !data.attendance || !Array.isArray(data.attendance)) {
                throw new Error("Format file cadangan tidak valid!");
            }

            if (confirm(`Apakah Anda yakin ingin memulihkan data? Ini akan menimpa seluruh data karyawan (${data.employees.length} orang) dan log absensi (${data.attendance.length} record) saat ini.`)) {
                state.employees = data.employees;
                state.attendance = data.attendance;

                saveData('employees');
                saveData('attendance');

                // Refresh active tab views
                switchTab(state.currentTab);
                initReceiptTabDefault();

                showToast('Data berhasil dipulihkan dari file cadangan!', 'success');
            }
        } catch (err) {
            showToast(`Gagal mengimpor data: ${err.message}`, 'error');
        }

        // Reset file input value so same file can be selected again
        e.target.value = '';
    };
    reader.readAsText(file);
}