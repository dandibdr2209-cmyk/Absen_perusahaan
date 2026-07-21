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
    settings: {
        shiftStart: '08:00',
        shiftTolerance: '08:15',
        shiftEnd: '17:00'
    },
    currentTab: 'dashboard',
    selectedReceiptDate: ''
};

// ==========================================
// APP INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initData();
    initClock();
    initTheme();
    initEventListeners();
    switchTab('dashboard');
    updateDashboard();
    initReceiptTabDefault();
    initRekapTabDefault();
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

    // Load Shift Settings
    const storedSettings = localStorage.getItem('absen_settings');
    if (storedSettings) {
        state.settings = JSON.parse(storedSettings);
    } else {
        localStorage.setItem('absen_settings', JSON.stringify(state.settings));
    }
    
    // Fill Settings Input in Dashboard
    const shiftStartInput = document.getElementById('shift-start');
    const shiftToleranceInput = document.getElementById('shift-tolerance');
    if (shiftStartInput) shiftStartInput.value = state.settings.shiftStart;
    if (shiftToleranceInput) shiftToleranceInput.value = state.settings.shiftTolerance;
}

// Save state to LocalStorage
function saveData(key) {
    if (key === 'employees' || !key) {
        localStorage.setItem('absen_employees', JSON.stringify(state.employees));
    }
    if (key === 'attendance' || !key) {
        localStorage.setItem('absen_attendance', JSON.stringify(state.attendance));
    }
    if (key === 'settings' || !key) {
        localStorage.setItem('absen_settings', JSON.stringify(state.settings));
    }
}

// Live Clock
function initClock() {
    const clockEl = document.getElementById('current-datetime');
    if (!clockEl) return;
    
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

// Theme Handling
function initTheme() {
    const savedTheme = localStorage.getItem('absen_theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let activeTheme = 'dark';
    if (savedTheme === 'light') {
        activeTheme = 'light';
        document.body.classList.add('light-theme');
    } else if (savedTheme === 'dark') {
        activeTheme = 'dark';
        document.body.classList.remove('light-theme');
    } else {
        // Follow system
        if (!systemPrefersDark) {
            activeTheme = 'light';
            document.body.classList.add('light-theme');
        } else {
            activeTheme = 'dark';
            document.body.classList.remove('light-theme');
        }
    }
    setThemeIconsVisibility(activeTheme);
}

function toggleTheme() {
    const isLight = document.body.classList.toggle('light-theme');
    const newTheme = isLight ? 'light' : 'dark';
    localStorage.setItem('absen_theme', newTheme);
    setThemeIconsVisibility(newTheme);
    showToast(`Tema ${newTheme === 'light' ? 'Terang' : 'Gelap'} diaktifkan.`, 'success');
}

function setThemeIconsVisibility(theme) {
    const sunIcons = document.querySelectorAll('.sun-icon');
    const moonIcons = document.querySelectorAll('.moon-icon');
    
    if (theme === 'light') {
        sunIcons.forEach(i => i.style.display = 'none');
        moonIcons.forEach(i => i.style.display = 'block');
    } else {
        sunIcons.forEach(i => i.style.display = 'block');
        moonIcons.forEach(i => i.style.display = 'none');
    }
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
    if (!container) return;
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
// NAVIGATION (TAB SWITCHING & LISTENERS)
// ==========================================
function initEventListeners() {
    // Desktop Menu items click
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Mobile Bottom Nav items click
    document.querySelectorAll('.mobile-bottom-nav .nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Theme toggle buttons click
    const desktopThemeToggle = document.getElementById('btn-theme-toggle-desktop');
    const mobileThemeToggle = document.getElementById('btn-theme-toggle-mobile');
    if (desktopThemeToggle) desktopThemeToggle.addEventListener('click', toggleTheme);
    if (mobileThemeToggle) mobileThemeToggle.addEventListener('click', toggleTheme);

    // Quick Absen Button on header
    const quickAbsenBtn = document.getElementById('btn-quick-absen');
    if (quickAbsenBtn) {
        quickAbsenBtn.addEventListener('click', () => {
            switchTab('dashboard');
            const quickPanel = document.getElementById('quick-absen-panel');
            if (quickPanel) quickPanel.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Form Quick Absen submit
    const quickAbsenForm = document.getElementById('form-quick-absen');
    if (quickAbsenForm) quickAbsenForm.addEventListener('submit', handleAddAttendance);

    // Tipe Absen form switcher (Masuk vs Keluar)
    document.querySelectorAll('input[name="tipe-absen"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const detailSection = document.getElementById('section-detail-masuk');
            if (detailSection) {
                if (e.target.value === 'Keluar') {
                    detailSection.style.display = 'none';
                } else {
                    detailSection.style.display = 'block';
                }
            }
            updateEmployeeSelectOptions();
        });
    });

    // Status Kehadiran switcher (Hadir vs Sakit/Izin/Alpa)
    document.querySelectorAll('input[name="status-kehadiran"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const modeKerjaGroup = document.getElementById('form-group-mode-kerja');
            if (modeKerjaGroup) {
                if (e.target.value !== 'Hadir') {
                    modeKerjaGroup.style.display = 'none';
                } else {
                    modeKerjaGroup.style.display = 'block';
                }
            }
        });
    });

    // Shift Settings Save Button
    const saveShiftBtn = document.getElementById('btn-save-shift');
    if (saveShiftBtn) saveShiftBtn.addEventListener('click', handleSaveShiftSettings);

    // Form Karyawan submit
    const karyawanForm = document.getElementById('form-karyawan');
    if (karyawanForm) karyawanForm.addEventListener('submit', handleSaveKaryawan);
    
    // Cancel Edit Karyawan
    const cancelKaryawanBtn = document.getElementById('btn-cancel-karyawan');
    if (cancelKaryawanBtn) cancelKaryawanBtn.addEventListener('click', resetKaryawanForm);

    // Search Log Absensi
    const searchLogInput = document.getElementById('search-log');
    if (searchLogInput) searchLogInput.addEventListener('input', renderAttendanceLogs);

    // Reset Logs Button
    const resetLogsBtn = document.getElementById('btn-reset-logs');
    if (resetLogsBtn) resetLogsBtn.addEventListener('click', handleResetLogs);

    // Monthly Rekap Filter
    const filterRekapBulan = document.getElementById('filter-rekap-bulan');
    if (filterRekapBulan) filterRekapBulan.addEventListener('change', renderRekapBulanan);

    // Monthly Rekap Download CSV
    const unduhRekapBtn = document.getElementById('btn-unduh-rekap');
    if (unduhRekapBtn) unduhRekapBtn.addEventListener('click', exportRekapToCSV);

    // Receipt Date filter change
    const filterStrukTanggal = document.getElementById('filter-struk-tanggal');
    if (filterStrukTanggal) {
        filterStrukTanggal.addEventListener('change', (e) => {
            state.selectedReceiptDate = e.target.value;
            renderReceipt();
        });
    }

    // Receipt print & download buttons
    const cetakStrukBtn = document.getElementById('btn-cetak-struk');
    const unduhPdfBtn = document.getElementById('btn-unduh-pdf');
    const unduhStrukBtn = document.getElementById('btn-unduh-struk');
    
    if (cetakStrukBtn) cetakStrukBtn.addEventListener('click', () => window.print());
    if (unduhPdfBtn) unduhPdfBtn.addEventListener('click', downloadReceiptAsPdf);
    if (unduhStrukBtn) unduhStrukBtn.addEventListener('click', downloadReceiptAsTxt);

    // Export Data JSON
    const exportJsonBtn = document.getElementById('btn-export-json');
    if (exportJsonBtn) exportJsonBtn.addEventListener('click', exportDataToJSON);

    // Import Data JSON trigger & execution
    const triggerImportBtn = document.getElementById('btn-trigger-import');
    const importFileInput = document.getElementById('import-file-input');
    if (triggerImportBtn && importFileInput) {
        triggerImportBtn.addEventListener('click', () => {
            importFileInput.click();
        });
        importFileInput.addEventListener('change', importDataFromJSON);
    }
}

function switchTab(tabId) {
    state.currentTab = tabId;
    
    // Update Desktop menu buttons visual state
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
        if (item.getAttribute('data-tab') === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update Mobile bottom nav buttons visual state
    document.querySelectorAll('.mobile-bottom-nav .nav-item').forEach(item => {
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
            panel.classList.remove('active');
        }
    });

    // Update Header Title
    const titleEl = document.getElementById('page-title');
    const headerBtn = document.getElementById('btn-quick-absen');
    
    if (titleEl) {
        if (tabId === 'dashboard') {
            titleEl.textContent = 'Dashboard';
            if (headerBtn) headerBtn.style.display = 'inline-flex';
            updateDashboard();
        } else if (tabId === 'absensi') {
            titleEl.textContent = 'Log Absensi';
            if (headerBtn) headerBtn.style.display = 'inline-flex';
            renderAttendanceLogs();
        } else if (tabId === 'rekap') {
            titleEl.textContent = 'Rekap Bulanan';
            if (headerBtn) headerBtn.style.display = 'none';
            renderRekapBulanan();
        } else if (tabId === 'karyawan') {
            titleEl.textContent = 'Manajemen Karyawan';
            if (headerBtn) headerBtn.style.display = 'none';
            renderEmployees();
        } else if (tabId === 'struk') {
            titleEl.textContent = 'Laporan Cetak';
            if (headerBtn) headerBtn.style.display = 'none';
            renderReceipt();
        }
    }
}

// ==========================================
// TAB 1: DASHBOARD LOGIC & SHIFTS
// ==========================================
function handleSaveShiftSettings() {
    const shiftStartVal = document.getElementById('shift-start').value;
    const shiftToleranceVal = document.getElementById('shift-tolerance').value;
    
    if (!shiftStartVal || !shiftToleranceVal) {
        showToast('Mohon isi jam shift kerja dengan lengkap!', 'error');
        return;
    }
    
    state.settings.shiftStart = shiftStartVal;
    state.settings.shiftTolerance = shiftToleranceVal;
    
    saveData('settings');
    updateDashboard();
    showToast('Pengaturan Jam Kerja (Shift) berhasil diperbarui!', 'success');
}

function updateDashboard() {
    const todayStr = getLocalDateString();
    const todayLogs = state.attendance.filter(log => log.date === todayStr);
    const totalEmployees = state.employees.length;

    const statTotalEl = document.getElementById('stat-total-karyawan');
    if (statTotalEl) statTotalEl.textContent = totalEmployees;

    // Filter counts
    const hadirCount = todayLogs.filter(log => log.status === 'Hadir').length;
    const sakitIzinCount = todayLogs.filter(log => log.status === 'Sakit' || log.status === 'Izin').length;

    // "Belum Absen Masuk" - employees who have no entry in todayLogs
    const loggedEmployeeIds = todayLogs.map(log => log.employeeId);
    const belumAbsenEmployees = state.employees.filter(emp => !loggedEmployeeIds.includes(emp.id));
    const belumAbsenCount = belumAbsenEmployees.length;

    // Update statistics counters
    const statHadirEl = document.getElementById('stat-hadir');
    const statSakitIzinEl = document.getElementById('stat-sakit-izin');
    const statBelumAbsenEl = document.getElementById('stat-belum-absen');
    
    if (statHadirEl) statHadirEl.textContent = hadirCount;
    if (statSakitIzinEl) statSakitIzinEl.textContent = sakitIzinCount;
    if (statBelumAbsenEl) statBelumAbsenEl.textContent = belumAbsenCount;

    // Attendance Rate (Hadir / Total Employees)
    let rate = 0;
    if (totalEmployees > 0) {
        rate = Math.round((hadirCount / totalEmployees) * 100);
    }
    
    const attendancePercentageEl = document.getElementById('attendance-percentage');
    if (attendancePercentageEl) attendancePercentageEl.textContent = `${rate}%`;
    
    // Update SVG Progress Ring
    const circle = document.getElementById('progress-ring-value');
    if (circle) {
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        const offset = circumference - (rate / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }

    // Update Dashboard "Siapa yang belum absen masuk?"
    const container = document.getElementById('container-belum-absen');
    const badgeCount = document.getElementById('badge-belum-absen-count');
    if (badgeCount) badgeCount.textContent = `${belumAbsenCount} Orang`;

    if (container) {
        if (belumAbsenCount === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon text-emerald">✓</div>
                    <p>Hebat! Semua karyawan telah absen masuk hari ini.</p>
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
    }

    // Refresh Quick Absen Select Options
    updateEmployeeSelectOptions();
}

function updateEmployeeSelectOptions() {
    const selectEl = document.getElementById('select-karyawan');
    if (!selectEl) return;
    
    selectEl.innerHTML = '<option value="" disabled selected>-- Pilih Karyawan --</option>';
    
    const todayStr = getLocalDateString();
    const tipeAbsenRadio = document.querySelector('input[name="tipe-absen"]:checked');
    const tipeAbsen = tipeAbsenRadio ? tipeAbsenRadio.value : 'Masuk';
    
    if (tipeAbsen === 'Masuk') {
        const todayLogs = state.attendance.filter(log => log.date === todayStr);
        const loggedEmployeeIds = todayLogs.map(log => log.employeeId);
        const eligible = state.employees.filter(emp => !loggedEmployeeIds.includes(emp.id));
        
        eligible.forEach(emp => {
            const option = document.createElement('option');
            option.value = emp.id;
            option.textContent = `${emp.name} (${emp.nip} - ${emp.role})`;
            selectEl.appendChild(option);
        });
    } else {
        // Clock Out: employees who logged today with status = 'Hadir' but have no clockOut time yet
        const eligibleLogs = state.attendance.filter(log => log.date === todayStr && log.status === 'Hadir' && !log.clockOut);
        
        eligibleLogs.forEach(log => {
            const option = document.createElement('option');
            option.value = log.employeeId;
            option.textContent = `${log.name} (${log.nip} - masuk jam ${log.clockIn})`;
            selectEl.appendChild(option);
        });
    }
}

function quickSelectEmployee(empId) {
    const masukRadio = document.querySelector('input[name="tipe-absen"][value="Masuk"]');
    if (masukRadio) masukRadio.checked = true;
    
    const detailSection = document.getElementById('section-detail-masuk');
    if (detailSection) detailSection.style.display = 'block';
    
    updateEmployeeSelectOptions();
    
    const selectEl = document.getElementById('select-karyawan');
    if (selectEl) {
        selectEl.value = empId;
        selectEl.focus();
    }
    
    const quickPanel = document.getElementById('quick-absen-panel');
    if (quickPanel) quickPanel.scrollIntoView({ behavior: 'smooth' });
}

function handleAddAttendance(e) {
    e.preventDefault();
    
    const tipeAbsenRadio = document.querySelector('input[name="tipe-absen"]:checked');
    const tipeAbsen = tipeAbsenRadio ? tipeAbsenRadio.value : 'Masuk';
    const empId = document.getElementById('select-karyawan').value;
    const note = document.getElementById('absen-keterangan').value.trim();
    
    if (!empId) {
        showToast('Silakan pilih karyawan terlebih dahulu!', 'error');
        return;
    }

    const todayStr = getLocalDateString();
    const now = new Date();
    const currentTimeStr = getLocalTimeString(now);

    if (tipeAbsen === 'Masuk') {
        const statusRadio = document.querySelector('input[name="status-kehadiran"]:checked');
        const status = statusRadio ? statusRadio.value : 'Hadir';
        
        const workModeRadio = document.querySelector('input[name="mode-kerja"]:checked');
        const workMode = status === 'Hadir' && workModeRadio ? workModeRadio.value : '-';
        
        const employee = state.employees.find(emp => emp.id === empId);
        if (!employee) return;

        // Check duplicate check-in
        const alreadyLogged = state.attendance.some(log => log.date === todayStr && log.employeeId === empId);
        if (alreadyLogged) {
            showToast('Karyawan ini sudah absen masuk hari ini!', 'warning');
            return;
        }

        // Late detection logic
        let isLate = false;
        if (status === 'Hadir') {
            const [tolH, tolM] = state.settings.shiftTolerance.split(':').map(Number);
            const checkInH = now.getHours();
            const checkInM = now.getMinutes();
            if ((checkInH * 60 + checkInM) > (tolH * 60 + tolM)) {
                isLate = true;
            }
        }

        const newLog = {
            id: 'log_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
            date: todayStr,
            time: currentTimeStr, 
            clockIn: currentTimeStr,
            clockOut: null,
            employeeId: empId,
            nip: employee.nip,
            name: employee.name,
            role: employee.role,
            status: status,
            workMode: workMode,
            isLate: isLate,
            note: note
        };

        state.attendance.push(newLog);
        saveData('attendance');
        showToast(`Absen Masuk ${employee.name} (${status} - ${workMode}) berhasil disimpan! ${isLate ? '[TERLAMBAT]' : ''}`, isLate ? 'warning' : 'success');
        
    } else {
        // Absen Keluar (Clock Out)
        const logIndex = state.attendance.findIndex(log => log.date === todayStr && log.employeeId === empId && log.status === 'Hadir');
        if (logIndex === -1) {
            showToast('Karyawan belum mencatatkan Absen Masuk dengan status Hadir hari ini!', 'error');
            return;
        }

        const existingLog = state.attendance[logIndex];
        if (existingLog.clockOut) {
            showToast('Karyawan sudah mencatatkan Absen Keluar hari ini!', 'warning');
            return;
        }

        existingLog.clockOut = currentTimeStr;
        if (note) {
            existingLog.note = existingLog.note ? `${existingLog.note} | Pulang: ${note}` : `Pulang: ${note}`;
        }

        state.attendance[logIndex] = existingLog;
        saveData('attendance');
        showToast(`Absen Keluar ${existingLog.name} jam ${currentTimeStr} berhasil disimpan!`, 'success');
    }

    // Reset Form
    const quickForm = document.getElementById('form-quick-absen');
    if (quickForm) {
        quickForm.reset();
        const defaultMasukRadio = document.querySelector('input[name="tipe-absen"][value="Masuk"]');
        if (defaultMasukRadio) defaultMasukRadio.checked = true;
        
        const detailSection = document.getElementById('section-detail-masuk');
        if (detailSection) detailSection.style.display = 'block';
        
        const defaultHadirRadio = document.querySelector('input[name="status-kehadiran"][value="Hadir"]');
        if (defaultHadirRadio) defaultHadirRadio.checked = true;
        
        const modeKerjaGroup = document.getElementById('form-group-mode-kerja');
        if (modeKerjaGroup) modeKerjaGroup.style.display = 'block';
    }
    
    updateDashboard();
}

// ==========================================
// TAB 2: LOG ABSENSI LOGIC
// ==========================================
function renderAttendanceLogs() {
    const tbody = document.getElementById('tbody-logs');
    if (!tbody) return;
    
    const searchLogInput = document.getElementById('search-log');
    const searchVal = searchLogInput ? searchLogInput.value.toLowerCase() : '';
    const todayStr = getLocalDateString();
    
    let filteredLogs = state.attendance.filter(log => log.date === todayStr);
    
    if (searchVal) {
        filteredLogs = filteredLogs.filter(log => 
            log.name.toLowerCase().includes(searchVal) || 
            log.nip.toLowerCase().includes(searchVal) ||
            log.role.toLowerCase().includes(searchVal)
        );
    }

    // Sort by log time descending
    filteredLogs.sort((a, b) => b.clockIn.localeCompare(a.clockIn));

    if (filteredLogs.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-8 opacity-50">
                    ${searchVal ? 'Pencarian tidak ditemukan.' : 'Belum ada data absensi tercatat hari ini.'}
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filteredLogs.map(log => {
        let statusBadgeClass = 'bg-rose';
        if (log.status === 'Hadir') {
            statusBadgeClass = log.isLate ? 'bg-amber' : 'bg-emerald';
        } else if (log.status === 'Sakit') statusBadgeClass = 'bg-amber';
        else if (log.status === 'Izin') statusBadgeClass = 'bg-blue';

        const statusDisplay = log.status === 'Hadir' && log.isLate ? 'Hadir (Terlambat)' : log.status;
        const clockOutDisplay = log.clockOut ? `<span class="font-mono">${log.clockOut}</span>` : '<span class="badge bg-rose opacity-75">Belum Pulang</span>';
        
        let workModeBadgeClass = 'bg-outline';
        if (log.workMode === 'WFO') workModeBadgeClass = 'bg-blue';
        if (log.workMode === 'WFH') workModeBadgeClass = 'bg-emerald';

        return `
            <tr>
                <td class="font-bold">${log.nip}</td>
                <td>${log.name}</td>
                <td class="font-mono">${log.clockIn}</td>
                <td>${log.status === 'Hadir' ? clockOutDisplay : '-'}</td>
                <td><span class="badge ${statusBadgeClass}">${statusDisplay}</span></td>
                <td>${log.status === 'Hadir' ? `<span class="badge ${workModeBadgeClass}">${log.workMode}</span>` : '-'}</td>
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
    if (confirm('Apakah Anda yakin ingin menghapus catatan absensi ini?')) {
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

    if (confirm('PERINGATAN: Apakah Anda yakin me-reset SEMUA log absensi hari ini?')) {
        state.attendance = state.attendance.filter(log => log.date !== todayStr);
        saveData('attendance');
        
        renderAttendanceLogs();
        updateDashboard();
        showToast('Semua absensi hari ini berhasil di-reset.', 'success');
    }
}

// ==========================================
// TAB 3: REKAP BULANAN LOGIC
// ==========================================
function initRekapTabDefault() {
    const todayStr = getLocalDateString();
    const currentMonth = todayStr.substring(0, 7); // YYYY-MM
    const filterRekapBulan = document.getElementById('filter-rekap-bulan');
    if (filterRekapBulan) filterRekapBulan.value = currentMonth;
}

function calculateEmployeeStatsForMonth(empId, filterMonth) {
    const monthLogs = state.attendance.filter(log => log.employeeId === empId && log.date.startsWith(filterMonth));
    
    const hadir = monthLogs.filter(log => log.status === 'Hadir').length;
    const sakit = monthLogs.filter(log => log.status === 'Sakit').length;
    const izin = monthLogs.filter(log => log.status === 'Izin').length;
    const alpa = monthLogs.filter(log => log.status === 'Alpa').length;
    const terlambat = monthLogs.filter(log => log.status === 'Hadir' && log.isLate).length;
    
    let totalMinutes = 0;
    monthLogs.forEach(log => {
        if (log.clockIn && log.clockOut) {
            const [inH, inM] = log.clockIn.split(':').map(Number);
            const [outH, outM] = log.clockOut.split(':').map(Number);
            const diff = (outH * 60 + outM) - (inH * 60 + inM);
            if (diff > 0) totalMinutes += diff;
        }
    });
    const totalHours = (totalMinutes / 60).toFixed(1);
    
    const loggedDays = hadir + sakit + izin + alpa;
    const activeRate = loggedDays > 0 ? Math.round((hadir / loggedDays) * 100) : 0;
    
    return { hadir, sakit, izin, alpa, terlambat, totalHours, activeRate };
}

function renderRekapBulanan() {
    const tbody = document.getElementById('tbody-rekap');
    if (!tbody) return;
    
    const filterRekapBulan = document.getElementById('filter-rekap-bulan');
    const filterMonth = filterRekapBulan && filterRekapBulan.value ? filterRekapBulan.value : getLocalDateString().substring(0, 7);
    
    if (state.employees.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-8 opacity-50">Belum ada karyawan terdaftar.</td>
            </tr>
        `;
        return;
    }

    const sortedEmployees = [...state.employees].sort((a, b) => a.nip.localeCompare(b.nip));

    tbody.innerHTML = sortedEmployees.map(emp => {
        const stats = calculateEmployeeStatsForMonth(emp.id, filterMonth);
        return `
            <tr>
                <td class="font-bold">${emp.nip}</td>
                <td>${emp.name}</td>
                <td class="text-emerald font-bold">${stats.hadir}</td>
                <td>${stats.sakit}</td>
                <td>${stats.izin}</td>
                <td class="text-rose">${stats.alpa}</td>
                <td class="text-amber font-bold">${stats.terlambat}</td>
                <td class="font-mono">${stats.totalHours} Jam</td>
                <td class="text-right font-bold">${stats.activeRate}%</td>
            </tr>
        `;
    }).join('');
}

function exportRekapToCSV() {
    const filterRekapBulan = document.getElementById('filter-rekap-bulan');
    const filterMonth = filterRekapBulan && filterRekapBulan.value ? filterRekapBulan.value : getLocalDateString().substring(0, 7);
    
    let csv = "NIP,Nama Karyawan,Hadir,Sakit,Izin,Alpa,Terlambat,Total Jam Kerja (Jam),Keaktifan (%)\n";
    
    const sortedEmployees = [...state.employees].sort((a, b) => a.nip.localeCompare(b.nip));
    sortedEmployees.forEach(emp => {
        const stats = calculateEmployeeStatsForMonth(emp.id, filterMonth);
        csv += `"${emp.nip}","${emp.name}",${stats.hadir},${stats.sakit},${stats.izin},${stats.alpa},${stats.terlambat},${stats.totalHours},"${stats.activeRate}%"\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = `Rekap_Absensi_${filterMonth}.csv`;
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showToast(`Rekap bulanan ${filterMonth} berhasil diekspor ke file CSV!`, 'success');
}

// ==========================================
// TAB 4: KARYAWAN MANAGEMENT LOGIC
// ==========================================
function renderEmployees() {
    const tbody = document.getElementById('tbody-karyawan');
    if (!tbody) return;
    
    const badgeCount = document.getElementById('badge-total-karyawan');
    if (badgeCount) badgeCount.textContent = `${state.employees.length} Orang`;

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

    const isNipExists = state.employees.some(emp => emp.nip.toLowerCase() === nip.toLowerCase() && emp.id !== editId);
    if (isNipExists) {
        showToast(`NIP "${nip}" sudah terdaftar!`, 'error');
        return;
    }

    if (editId) {
        const empIndex = state.employees.findIndex(emp => emp.id === editId);
        if (empIndex > -1) {
            state.employees[empIndex] = { ...state.employees[empIndex], nip, name, role };
            
            // Sync today logs names/details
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

    const formTitle = document.getElementById('form-karyawan-title');
    const editIdInput = document.getElementById('karyawan-edit-id');
    const nipInput = document.getElementById('karyawan-nip');
    const nameInput = document.getElementById('karyawan-nama');
    const roleInput = document.getElementById('karyawan-jabatan');
    const submitBtn = document.getElementById('btn-submit-karyawan');
    const cancelBtn = document.getElementById('btn-cancel-karyawan');
    
    if (formTitle) formTitle.textContent = 'Edit Data Karyawan';
    if (editIdInput) editIdInput.value = employee.id;
    if (nipInput) nipInput.value = employee.nip;
    if (nameInput) nameInput.value = employee.name;
    if (roleInput) roleInput.value = employee.role;

    if (submitBtn) submitBtn.querySelector('span').textContent = 'Simpan';
    if (cancelBtn) cancelBtn.style.display = 'inline-flex';
    
    if (nameInput) nameInput.focus();
}

function deleteEmployee(empId) {
    const employee = state.employees.find(emp => emp.id === empId);
    if (!employee) return;

    if (confirm(`Apakah Anda yakin menghapus karyawan "${employee.name}"? Semua log kehadirannya akan dihapus.`)) {
        state.employees = state.employees.filter(emp => emp.id !== empId);
        saveData('employees');

        state.attendance = state.attendance.filter(log => log.employeeId !== empId);
        saveData('attendance');

        renderEmployees();
        updateDashboard();
        showToast(`Karyawan ${employee.name} berhasil dihapus.`, 'success');
    }
}

function resetKaryawanForm() {
    const form = document.getElementById('form-karyawan');
    if (form) form.reset();
    
    const editIdInput = document.getElementById('karyawan-edit-id');
    const formTitle = document.getElementById('form-karyawan-title');
    const submitBtn = document.getElementById('btn-submit-karyawan');
    const cancelBtn = document.getElementById('btn-cancel-karyawan');
    
    if (editIdInput) editIdInput.value = '';
    if (formTitle) formTitle.textContent = 'Tambah Karyawan Baru';
    if (submitBtn) submitBtn.querySelector('span').textContent = 'Tambah';
    if (cancelBtn) cancelBtn.style.display = 'none';
}

// ==========================================
// TAB 5: LAPORAN CETAK & GENERATOR LOGIC
// ==========================================
function initReceiptTabDefault() {
    const todayStr = getLocalDateString();
    state.selectedReceiptDate = todayStr;
    const filterStrukTanggal = document.getElementById('filter-struk-tanggal');
    if (filterStrukTanggal) filterStrukTanggal.value = todayStr;
}

function renderReceipt() {
    const receiptDate = state.selectedReceiptDate || getLocalDateString();
    
    const receiptDateEl = document.getElementById('receipt-date');
    if (receiptDateEl) receiptDateEl.textContent = `TANGGAL LAPORAN: ${formatIndoDate(receiptDate)}`;
    
    // Get logs for the selected date
    const dateLogs = state.attendance.filter(log => log.date === receiptDate);
    const totalEmployees = state.employees.length;

    // Filter counts
    const hadirCount = dateLogs.filter(log => log.status === 'Hadir').length;
    const sakitCount = dateLogs.filter(log => log.status === 'Sakit').length;
    const izinCount = dateLogs.filter(log => log.status === 'Izin').length;
    const alpaCount = dateLogs.filter(log => log.status === 'Alpa').length;
    
    const loggedEmployeeIds = dateLogs.map(log => log.employeeId);
    const belumAbsenEmployees = state.employees.filter(emp => !loggedEmployeeIds.includes(emp.id));
    const belumCount = belumAbsenEmployees.length;

    // Update receipt statistics
    const rStatTotal = document.getElementById('receipt-stat-total');
    const rStatHadir = document.getElementById('receipt-stat-hadir');
    const rStatSakit = document.getElementById('receipt-stat-sakit');
    const rStatIzin = document.getElementById('receipt-stat-izin');
    const rStatAlpa = document.getElementById('receipt-stat-alpa');
    const rStatBelum = document.getElementById('receipt-stat-belum');
    
    if (rStatTotal) rStatTotal.textContent = totalEmployees;
    if (rStatHadir) rStatHadir.textContent = hadirCount;
    if (rStatSakit) rStatSakit.textContent = sakitCount;
    if (rStatIzin) rStatIzin.textContent = izinCount;
    if (rStatAlpa) rStatAlpa.textContent = alpaCount;
    if (rStatBelum) rStatBelum.textContent = belumCount;

    // Update "Belum Absen Masuk Hari Ini" section on Receipt
    const belumListEl = document.getElementById('receipt-list-belum');
    if (belumListEl) {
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
    }

    // Update "Output Keseluruhan (Log)" section on Receipt
    const semuaListEl = document.getElementById('receipt-list-semua');
    if (semuaListEl) {
        if (dateLogs.length === 0) {
            semuaListEl.innerHTML = '<div class="receipt-row opacity-75 text-center" style="grid-column: span 3; display:block;"><span>BELUM ADA DATA ABSEN</span></div>';
        } else {
            const sortedLogs = [...dateLogs].sort((a, b) => a.clockIn.localeCompare(b.clockIn));
            semuaListEl.innerHTML = sortedLogs.map(log => {
                let stsLetter = 'H';
                if (log.status === 'Sakit') stsLetter = 'S';
                else if (log.status === 'Izin') stsLetter = 'I';
                else if (log.status === 'Alpa') stsLetter = 'A';

                let modeLetter = log.status === 'Hadir' ? log.workMode : '-';
                let clockOutTime = log.clockOut || 'Belum Pulang';
                
                let nameDisplay = log.name;
                if (nameDisplay.length > 20) nameDisplay = nameDisplay.substring(0, 18) + '..';

                return `
                    <div class="receipt-table-row">
                        <span>${nameDisplay} (${log.nip})</span>
                        <span>${log.clockIn} - ${clockOutTime}</span>
                        <span class="text-right">${stsLetter} | ${modeLetter}</span>
                    </div>
                `;
            }).join('');
        }
    }

    // Update Print details & Signature Date
    const now = new Date();
    const receiptTimeEl = document.getElementById('receipt-time');
    if (receiptTimeEl) receiptTimeEl.textContent = `TANGGAL CETAK  : ${formatIndoDate(getLocalDateString())} | ${getLocalTimeString(now)} WIB`;
    
    const signatureDateEl = document.getElementById('signature-date');
    if (signatureDateEl) {
        const [year, month, day] = receiptDate.split('-');
        const dateObj = new Date(year, month - 1, day);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        signatureDateEl.textContent = dateObj.toLocaleDateString('id-ID', options);
    }
    
    // Barcode formatting
    const dateFormatted = receiptDate.replace(/-/g, '');
    const barcodeStr = `ABS-${dateFormatted}-${dateLogs.length}`;
    const barcodeNumEl = document.getElementById('receipt-barcode-number');
    if (barcodeNumEl) barcodeNumEl.textContent = barcodeStr;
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

    const lineSeparator = "===================================================================================\n";
    const thinSeparator = "-----------------------------------------------------------------------------------\n";
    
    let txt = "";
    txt += lineSeparator;
    txt += "                             LAPORAN KEHADIRAN HARIAN                              \n";
    txt += "                                  PT. BADAR JAYA                                   \n";
    txt += "                Gedung Badar Tower Lt. 5, Jakarta | Telp: (021) 555-0999           \n";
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
    
    txt += "DAFTAR KARYAWAN BELUM ABSEN MASUK:\n";
    if (belumCount === 0) {
        txt += "- NIHIL (Semua Karyawan Telah Absen Masuk) -\n";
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
    txt += `No.  NIP        Nama Karyawan             Masuk   Pulang        Status   Mode   Keterangan\n`;
    txt += "-----------------------------------------------------------------------------------\n";
    
    if (dateLogs.length === 0) {
        txt += "                      TIDAK ADA LOG KEHADIRAN UNTUK HARI INI                       \n";
    } else {
        const sortedLogs = [...dateLogs].sort((a, b) => a.clockIn.localeCompare(b.clockIn));
        sortedLogs.forEach((log, idx) => {
            const num = `${idx + 1}.`.padEnd(5);
            let nameDisplay = log.name;
            if (nameDisplay.length > 24) nameDisplay = nameDisplay.substring(0, 22) + "..";

            let clockOutTime = log.clockOut || "Belum Pulang";
            let statusText = log.isLate ? "Late" : log.status;
            let noteDisplay = log.note || "-";
            if (noteDisplay.length > 20) noteDisplay = noteDisplay.substring(0, 18) + "..";

            txt += `${num}${log.nip.padEnd(11)}${nameDisplay.padEnd(26)}${log.clockIn.padEnd(8)}${clockOutTime.padEnd(14)}${statusText.padEnd(9)}${log.workMode.padEnd(7)}${noteDisplay}\n`;
        });
    }
    
    txt += lineSeparator;
    
    // Signature long date
    const [year, month, day] = receiptDate.split('-');
    const dateObj = new Date(year, month - 1, day);
    const indoOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const formattedIndoLongDate = dateObj.toLocaleDateString('id-ID', indoOptions);
    
    txt += `                                                   Jakarta, ${formattedIndoLongDate}\n`;
    txt += `                                                   Mengetahui,\n`;
    txt += `                                                   Kepala Personalia\n\n\n\n`;
    txt += `                                                   ( _____________________ )\n`;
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
        
        const opt = {
            margin:       [15, 15, 15, 15], 
            filename:     `Laporan_Kehadiran_${receiptDate}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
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
        version: "1.1",
        exportDate: new Date().toISOString(),
        settings: state.settings,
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
            
            if (!data.employees || !Array.isArray(data.employees) || !data.attendance || !Array.isArray(data.attendance)) {
                throw new Error("Format file cadangan tidak valid!");
            }

            if (confirm(`Apakah Anda yakin ingin memulihkan data?`)) {
                state.employees = data.employees;
                state.attendance = data.attendance;
                if (data.settings) {
                    state.settings = data.settings;
                }
                
                saveData('employees');
                saveData('attendance');
                saveData('settings');
                
                // Refresh active tab views
                switchTab(state.currentTab);
                initReceiptTabDefault();
                initRekapTabDefault();
                
                showToast('Data berhasil dipulihkan dari file cadangan!', 'success');
            }
        } catch (err) {
            showToast(`Gagal mengimpor data: ${err.message}`, 'error');
        }
        
        e.target.value = '';
    };
    reader.readAsText(file);
}