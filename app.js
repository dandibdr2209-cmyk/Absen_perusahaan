// ==========================================
// STATE MANAGEMENT & CONFIGURATION
// ==========================================

const DEFAULT_EMPLOYEES = [
<<<<<<< HEAD
    { id: "e1", nip: "K-001", name: "Budi Santoso", role: "Manager IT" },
    { id: "e2", nip: "K-002", name: "Siti Rahmawati", role: "HR Specialist" },
    { id: "e3", nip: "K-003", name: "Aditya Pratama", role: "Software Engineer" },
    { id: "e4", nip: "K-004", name: "Dewi Lestari", role: "UI/UX Designer" },
    { id: "e5", nip: "K-005", name: "Rian Hidayat", role: "Staff Keuangan" }
=======
    { id: "e1", nip: "K-001", name: "Rahmat Yusuf", role: "Manager IT" },
    { id: "e2", nip: "K-002", name: "Muhammad Ali Tahir", role: "HR Specialist" },
    { id: "e3", nip: "K-003", name: "Qodir Fabanyo", role: "Software Engineer" },
    { id: "e4", nip: "K-004", name: "Rahmania Redjeb", role: "UI/UX Designer" },
    { id: "e5", nip: "K-005", name: "Ahmad Safi Sau", role: "Staff Keuangan" }
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
];

let state = {
    employees: [],
    attendance: [],
<<<<<<< HEAD
    settings: {
        shiftStart: '08:00',
        shiftTolerance: '08:15',
        shiftEnd: '17:00'
    },
=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    currentTab: 'dashboard',
    selectedReceiptDate: ''
};

// ==========================================
// APP INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initData();
    initClock();
<<<<<<< HEAD
    initTheme();
=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    initEventListeners();
    switchTab('dashboard');
    updateDashboard();
    initReceiptTabDefault();
<<<<<<< HEAD
    initRekapTabDefault();
=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD

    // Load Shift Settings
    const storedSettings = localStorage.getItem('absen_settings');
    if (storedSettings) {
        state.settings = JSON.parse(storedSettings);
    } else {
        localStorage.setItem('absen_settings', JSON.stringify(state.settings));
    }
    
    // Fill Settings Input in Dashboard
    document.getElementById('shift-start').value = state.settings.shiftStart;
    document.getElementById('shift-tolerance').value = state.settings.shiftTolerance;
=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
}

// Save state to LocalStorage
function saveData(key) {
    if (key === 'employees' || !key) {
        localStorage.setItem('absen_employees', JSON.stringify(state.employees));
    }
    if (key === 'attendance' || !key) {
        localStorage.setItem('absen_attendance', JSON.stringify(state.attendance));
    }
<<<<<<< HEAD
    if (key === 'settings' || !key) {
        localStorage.setItem('absen_settings', JSON.stringify(state.settings));
    }
=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
}

// Live Clock
function initClock() {
    const clockEl = document.getElementById('current-datetime');
<<<<<<< HEAD
    
    function updateClock() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
=======

    function updateClock() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        };
        clockEl.textContent = now.toLocaleDateString('id-ID', options).replace(/\./g, ':');
    }
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    updateClock();
    setInterval(updateClock, 1000);
}

<<<<<<< HEAD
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
        // Default to dark or follow system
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

=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    let icon = '';
    if (type === 'success') icon = '✓';
    else if (type === 'error') icon = '✗';
    else if (type === 'warning') icon = '⚠';
<<<<<<< HEAD
    
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);
    
=======

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    // Automatically remove after animation completes
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// ==========================================
<<<<<<< HEAD
// NAVIGATION (TAB SWITCHING & LISTENERS)
// ==========================================
function initEventListeners() {
    // Desktop Menu items click
=======
// NAVIGATION (TAB SWITCHING)
// ==========================================
function initEventListeners() {
    // Menu items click
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

<<<<<<< HEAD
    // Mobile Bottom Nav items click
    document.querySelectorAll('.mobile-bottom-nav .nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Theme toggle buttons click
    document.getElementById('btn-theme-toggle-desktop').addEventListener('click', toggleTheme);
    document.getElementById('btn-theme-toggle-mobile').addEventListener('click', toggleTheme);

=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    // Quick Absen Button on header
    document.getElementById('btn-quick-absen').addEventListener('click', () => {
        switchTab('dashboard');
        // Scroll to form
        document.getElementById('quick-absen-panel').scrollIntoView({ behavior: 'smooth' });
    });

    // Form Quick Absen submit
    document.getElementById('form-quick-absen').addEventListener('submit', handleAddAttendance);

<<<<<<< HEAD
    // Tipe Absen form switcher (Masuk vs Keluar)
    document.querySelectorAll('input[name="tipe-absen"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const detailSection = document.getElementById('section-detail-masuk');
            if (e.target.value === 'Keluar') {
                detailSection.style.display = 'none';
            } else {
                detailSection.style.display = 'block';
            }
            updateEmployeeSelectOptions();
        });
    });

    // Status Kehadiran switcher (Hadir vs Sakit/Izin/Alpa)
    document.querySelectorAll('input[name="status-kehadiran"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const modeKerjaGroup = document.getElementById('form-group-mode-kerja');
            if (e.target.value !== 'Hadir') {
                modeKerjaGroup.style.display = 'none';
            } else {
                modeKerjaGroup.style.display = 'block';
            }
        });
    });

    // Shift Settings Save Button
    document.getElementById('btn-save-shift').addEventListener('click', handleSaveShiftSettings);

    // Form Karyawan submit
    document.getElementById('form-karyawan').addEventListener('submit', handleSaveKaryawan);
    
=======
    // Form Karyawan submit
    document.getElementById('form-karyawan').addEventListener('submit', handleSaveKaryawan);

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    // Cancel Edit Karyawan
    document.getElementById('btn-cancel-karyawan').addEventListener('click', resetKaryawanForm);

    // Search Log Absensi
    document.getElementById('search-log').addEventListener('input', renderAttendanceLogs);

    // Reset Logs Button
    document.getElementById('btn-reset-logs').addEventListener('click', handleResetLogs);

<<<<<<< HEAD
    // Monthly Rekap Filter
    document.getElementById('filter-rekap-bulan').addEventListener('change', renderRekapBulanan);

    // Monthly Rekap Download CSV
    document.getElementById('btn-unduh-rekap').addEventListener('click', exportRekapToCSV);

=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
    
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
=======

    // Update menu buttons visual state
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
=======
            panel.classList.remove('remove'); // remove active
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
            panel.classList.remove('active');
        }
    });

    // Update Header Title
    const titleEl = document.getElementById('page-title');
    const headerBtn = document.getElementById('btn-quick-absen');
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    if (tabId === 'dashboard') {
        titleEl.textContent = 'Dashboard';
        headerBtn.style.display = 'inline-flex';
        updateDashboard();
    } else if (tabId === 'absensi') {
        titleEl.textContent = 'Log Absensi';
        headerBtn.style.display = 'inline-flex';
        renderAttendanceLogs();
<<<<<<< HEAD
    } else if (tabId === 'rekap') {
        titleEl.textContent = 'Rekap Bulanan';
        headerBtn.style.display = 'none';
        renderRekapBulanan();
=======
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
// TAB 1: DASHBOARD LOGIC & SHIFTS
// ==========================================
function handleSaveShiftSettings() {
    const shiftStart = document.getElementById('shift-start').value;
    const shiftTolerance = document.getElementById('shift-tolerance').value;
    
    if (!shiftStart || !shiftTolerance) {
        showToast('Mohon isi jam shift kerja dengan lengkap!', 'error');
        return;
    }
    
    state.settings.shiftStart = shiftStart;
    state.settings.shiftTolerance = shiftTolerance;
    
    saveData('settings');
    updateDashboard();
    showToast('Pengaturan Jam Kerja (Shift) berhasil diperbarui!', 'success');
}

function updateDashboard() {
    const todayStr = getLocalDateString();
    
    // Get logs for today
    const todayLogs = state.attendance.filter(log => log.date === todayStr);
=======
// TAB 1: DASHBOARD LOGIC
// ==========================================
function updateDashboard() {
    const todayStr = getLocalDateString();

    // Get logs for today
    const todayLogs = state.attendance.filter(log => log.date === todayStr);

    // Total employees
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    const totalEmployees = state.employees.length;
    document.getElementById('stat-total-karyawan').textContent = totalEmployees;

    // Filter counts
    const hadirCount = todayLogs.filter(log => log.status === 'Hadir').length;
    const sakitIzinCount = todayLogs.filter(log => log.status === 'Sakit' || log.status === 'Izin').length;
<<<<<<< HEAD

    // "Belum Absen Masuk" - employees who have no entry in todayLogs
=======
    const alpaCount = todayLogs.filter(log => log.status === 'Alpa').length;

    // "Belum Absen" means employees that DO NOT have any log (Hadir/Sakit/Izin/Alpa) today
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    const loggedEmployeeIds = todayLogs.map(log => log.employeeId);
    const belumAbsenEmployees = state.employees.filter(emp => !loggedEmployeeIds.includes(emp.id));
    const belumAbsenCount = belumAbsenEmployees.length;

    // Update statistics counters
    document.getElementById('stat-hadir').textContent = hadirCount;
    document.getElementById('stat-sakit-izin').textContent = sakitIzinCount;
    document.getElementById('stat-belum-absen').textContent = belumAbsenCount;

<<<<<<< HEAD
    // Attendance Rate (Hadir / Total Employees)
    let rate = 0;
    if (totalEmployees > 0) {
        rate = Math.round((hadirCount / totalEmployees) * 100);
    }
    document.getElementById('attendance-percentage').textContent = `${rate}%`;
    
=======
    // Update attendance rate percentage
    let rate = 0;
    if (totalEmployees > 0) {
        // Attendance rate counts present + sick/permit as valid statuses, or just present?
        // Let's count 'Hadir' (present) as the primary attendance percentage
        rate = Math.round((hadirCount / totalEmployees) * 100);
    }

    document.getElementById('attendance-percentage').textContent = `${rate}%`;

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    // Update SVG Progress Ring
    const circle = document.getElementById('progress-ring-value');
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
<<<<<<< HEAD
    
    const offset = circumference - (rate / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // Update Dashboard "Siapa yang belum absen masuk?"
    const container = document.getElementById('container-belum-absen');
    const badgeCount = document.getElementById('badge-belum-absen-count');
=======

    const offset = circumference - (rate / 100) * circumference;
    circle.style.strokeDashoffset = offset;

    // Update Minimallist "Siapa yang belum absen"
    const container = document.getElementById('container-belum-absen');
    const badgeCount = document.getElementById('badge-belum-absen-count');

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    badgeCount.textContent = `${belumAbsenCount} Orang`;

    if (belumAbsenCount === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon text-emerald">✓</div>
<<<<<<< HEAD
                <p>Hebat! Semua karyawan telah absen masuk hari ini.</p>
=======
                <p>Hebat! Semua karyawan telah mencatatkan kehadirannya hari ini.</p>
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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

<<<<<<< HEAD
    // Refresh Quick Absen Select Options
    updateEmployeeSelectOptions();
}

function updateEmployeeSelectOptions() {
    const selectEl = document.getElementById('select-karyawan');
    selectEl.innerHTML = '<option value="" disabled selected>-- Pilih Karyawan --</option>';
    
    const todayStr = getLocalDateString();
    const tipeAbsen = document.querySelector('input[name="tipe-absen"]:checked').value;
    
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
    // Select Absen Masuk as default
    document.querySelector('input[name="tipe-absen"][value="Masuk"]').checked = true;
    document.getElementById('section-detail-masuk').style.display = 'block';
    
    updateEmployeeSelectOptions();
    
    const selectEl = document.getElementById('select-karyawan');
    selectEl.value = empId;
    selectEl.focus();
=======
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
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    document.getElementById('quick-absen-panel').scrollIntoView({ behavior: 'smooth' });
}

function handleAddAttendance(e) {
    e.preventDefault();
<<<<<<< HEAD
    
    const tipeAbsen = document.querySelector('input[name="tipe-absen"]:checked').value;
    const empId = document.getElementById('select-karyawan').value;
    const note = document.getElementById('absen-keterangan').value.trim();
    
=======

    const empId = document.getElementById('select-karyawan').value;
    const status = document.querySelector('input[name="status-kehadiran"]:checked').value;
    const note = document.getElementById('absen-keterangan').value.trim();

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    if (!empId) {
        showToast('Silakan pilih karyawan terlebih dahulu!', 'error');
        return;
    }

<<<<<<< HEAD
    const todayStr = getLocalDateString();
    const now = new Date();
    const currentTimeStr = getLocalTimeString(now);

    if (tipeAbsen === 'Masuk') {
        const status = document.querySelector('input[name="status-kehadiran"]:checked').value;
        const workMode = status === 'Hadir' ? document.querySelector('input[name="mode-kerja"]:checked').value : '-';
        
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
            time: currentTimeStr, // check-in log reference time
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
    document.getElementById('form-quick-absen').reset();
    document.querySelector('input[name="tipe-absen"][value="Masuk"]').checked = true;
    document.getElementById('section-detail-masuk').style.display = 'block';
    document.querySelector('input[name="status-kehadiran"][value="Hadir"]').checked = true;
    document.getElementById('form-group-mode-kerja').style.display = 'block';
    
    updateDashboard();
=======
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
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
}

// ==========================================
// TAB 2: LOG ABSENSI LOGIC
// ==========================================
function renderAttendanceLogs() {
    const tbody = document.getElementById('tbody-logs');
    const searchVal = document.getElementById('search-log').value.toLowerCase();
<<<<<<< HEAD
    const todayStr = getLocalDateString();
    
    let filteredLogs = state.attendance.filter(log => log.date === todayStr);
    
    if (searchVal) {
        filteredLogs = filteredLogs.filter(log => 
            log.name.toLowerCase().includes(searchVal) || 
=======

    const todayStr = getLocalDateString();

    // Filter for today and search term
    let filteredLogs = state.attendance.filter(log => log.date === todayStr);

    if (searchVal) {
        filteredLogs = filteredLogs.filter(log =>
            log.name.toLowerCase().includes(searchVal) ||
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
            log.nip.toLowerCase().includes(searchVal) ||
            log.role.toLowerCase().includes(searchVal)
        );
    }

    // Sort by log time descending
<<<<<<< HEAD
    filteredLogs.sort((a, b) => b.clockIn.localeCompare(a.clockIn));
=======
    filteredLogs.sort((a, b) => b.time.localeCompare(a.time));
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb

    if (filteredLogs.length === 0) {
        tbody.innerHTML = `
            <tr>
<<<<<<< HEAD
                <td colspan="8" class="text-center py-8 opacity-50">
=======
                <td colspan="7" class="text-center py-8 opacity-50">
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
                    ${searchVal ? 'Pencarian tidak ditemukan.' : 'Belum ada data absensi tercatat hari ini.'}
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = filteredLogs.map(log => {
<<<<<<< HEAD
        let statusBadgeClass = 'bg-rose';
        if (log.status === 'Hadir') {
            statusBadgeClass = log.isLate ? 'bg-amber' : 'bg-emerald';
        } else if (log.status === 'Sakit') statusBadgeClass = 'bg-amber';
        else if (log.status === 'Izin') statusBadgeClass = 'bg-blue';

        const statusDisplay = log.status === 'Hadir' && log.isLate ? 'Hadir (Telambat)' : log.status;
        const clockOutDisplay = log.clockOut ? `<span class="font-mono">${log.clockOut}</span>` : '<span class="badge bg-rose opacity-75">Belum Pulang</span>';
        
        let workModeBadgeClass = 'bg-outline';
        if (log.workMode === 'WFO') workModeBadgeClass = 'bg-blue';
        if (log.workMode === 'WFH') workModeBadgeClass = 'bg-emerald';
=======
        let statusBadgeClass = '';
        if (log.status === 'Hadir') statusBadgeClass = 'bg-emerald';
        else if (log.status === 'Sakit') statusBadgeClass = 'bg-amber';
        else if (log.status === 'Izin') statusBadgeClass = 'bg-blue';
        else if (log.status === 'Alpa') statusBadgeClass = 'bg-rose';
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb

        return `
            <tr>
                <td class="font-bold">${log.nip}</td>
                <td>${log.name}</td>
<<<<<<< HEAD
                <td class="font-mono">${log.clockIn}</td>
                <td>${log.status === 'Hadir' ? clockOutDisplay : '-'}</td>
                <td><span class="badge ${statusBadgeClass}">${statusDisplay}</span></td>
                <td>${log.status === 'Hadir' ? `<span class="badge ${workModeBadgeClass}">${log.workMode}</span>` : '-'}</td>
=======
                <td>${log.role}</td>
                <td class="font-mono">${log.time}</td>
                <td><span class="badge ${statusBadgeClass}">${log.status}</span></td>
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
    if (confirm('Apakah Anda yakin ingin menghapus catatan absensi ini?')) {
        state.attendance = state.attendance.filter(log => log.id !== logId);
        saveData('attendance');
        
=======
    if (confirm('Apakah Anda yakin ingin menghapus catatan absensi ini? Karyawan akan dikembalikan ke daftar belum absen.')) {
        state.attendance = state.attendance.filter(log => log.id !== logId);
        saveData('attendance');

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
        renderAttendanceLogs();
        updateDashboard();
        showToast('Catatan absensi berhasil dihapus.', 'success');
    }
}

function handleResetLogs() {
    const todayStr = getLocalDateString();
    const todayLogs = state.attendance.filter(log => log.date === todayStr);
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    if (todayLogs.length === 0) {
        showToast('Tidak ada logs absensi hari ini yang perlu di-reset.', 'warning');
        return;
    }

<<<<<<< HEAD
    if (confirm('PERINGATAN: Apakah Anda yakin me-reset SEMUA log absensi hari ini?')) {
        state.attendance = state.attendance.filter(log => log.date !== todayStr);
        saveData('attendance');
        
=======
    if (confirm('PERINGATAN: Apakah Anda yakin ingin me-reset SEMUA log absensi hari ini? Tindakan ini tidak bisa dibatalkan.')) {
        state.attendance = state.attendance.filter(log => log.date !== todayStr);
        saveData('attendance');

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
        renderAttendanceLogs();
        updateDashboard();
        showToast('Semua absensi hari ini berhasil di-reset.', 'success');
    }
}

// ==========================================
<<<<<<< HEAD
// TAB 3: REKAP BULANAN LOGIC
// ==========================================
function initRekapTabDefault() {
    const todayStr = getLocalDateString();
    const currentMonth = todayStr.substring(0, 7); // YYYY-MM
    document.getElementById('filter-rekap-bulan').value = currentMonth;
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
    const filterMonth = document.getElementById('filter-rekap-bulan').value || getLocalDateString().substring(0, 7);
    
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
    const filterMonth = document.getElementById('filter-rekap-bulan').value || getLocalDateString().substring(0, 7);
    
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
=======
// TAB 3: KARYAWAN MANAGEMENT LOGIC
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
// ==========================================
function renderEmployees() {
    const tbody = document.getElementById('tbody-karyawan');
    const badgeCount = document.getElementById('badge-total-karyawan');
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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

<<<<<<< HEAD
=======
    // Sort by NIP or ID
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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

<<<<<<< HEAD
    const isNipExists = state.employees.some(emp => emp.nip.toLowerCase() === nip.toLowerCase() && emp.id !== editId);
    if (isNipExists) {
        showToast(`NIP "${nip}" sudah terdaftar!`, 'error');
=======
    // Validasi NIP duplikat
    const isNipExists = state.employees.some(emp => emp.nip.toLowerCase() === nip.toLowerCase() && emp.id !== editId);
    if (isNipExists) {
        showToast(`NIP "${nip}" sudah terdaftar untuk karyawan lain!`, 'error');
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
        return;
    }

    if (editId) {
<<<<<<< HEAD
        const empIndex = state.employees.findIndex(emp => emp.id === editId);
        if (empIndex > -1) {
            state.employees[empIndex] = { ...state.employees[empIndex], nip, name, role };
            
            // Sync today logs names/details
=======
        // Edit Mode
        const empIndex = state.employees.findIndex(emp => emp.id === editId);
        if (empIndex > -1) {
            // Update employee
            state.employees[empIndex] = {...state.employees[empIndex], nip, name, role };

            // Sync current logs of today (so the names in the current view match if changed)
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
=======
        // Add Mode
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
    
=======

    // Focus first field
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    document.getElementById('karyawan-nama').focus();
}

function deleteEmployee(empId) {
    const employee = state.employees.find(emp => emp.id === empId);
    if (!employee) return;

<<<<<<< HEAD
    if (confirm(`Apakah Anda yakin menghapus karyawan "${employee.name}"? Semua log kehadirannya akan dihapus.`)) {
        state.employees = state.employees.filter(emp => emp.id !== empId);
        saveData('employees');

=======
    if (confirm(`Apakah Anda yakin ingin menghapus karyawan "${employee.name}"? Semua log absensi karyawan ini di masa lalu juga akan dihapus.`)) {
        // Remove employee
        state.employees = state.employees.filter(emp => emp.id !== empId);
        saveData('employees');

        // Clean up attendance logs
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
        state.attendance = state.attendance.filter(log => log.employeeId !== empId);
        saveData('attendance');

        renderEmployees();
        updateDashboard();
<<<<<<< HEAD
        showToast(`Karyawan ${employee.name} berhasil dihapus.`, 'success');
=======
        showToast(`Karyawan ${employee.name} beserta log absensinya telah dihapus.`, 'success');
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
// TAB 5: LAPORAN CETAK & GENERATOR LOGIC
=======
// TAB 4: STRUK HARIAN & GENERATOR LOGIC
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
// ==========================================
function initReceiptTabDefault() {
    const todayStr = getLocalDateString();
    state.selectedReceiptDate = todayStr;
    document.getElementById('filter-struk-tanggal').value = todayStr;
}

function renderReceipt() {
    const receiptDate = state.selectedReceiptDate || getLocalDateString();
<<<<<<< HEAD
    
    document.getElementById('receipt-date').textContent = `TANGGAL LAPORAN: ${formatIndoDate(receiptDate)}`;
    
=======

    // Date displays
    document.getElementById('receipt-date').textContent = `TANGGAL LAPORAN: ${formatIndoDate(receiptDate)}`;

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    // Get logs for the selected date
    const dateLogs = state.attendance.filter(log => log.date === receiptDate);
    const totalEmployees = state.employees.length;

<<<<<<< HEAD
    // Filter counts
=======
    // Filter counts for statistics
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    const hadirCount = dateLogs.filter(log => log.status === 'Hadir').length;
    const sakitCount = dateLogs.filter(log => log.status === 'Sakit').length;
    const izinCount = dateLogs.filter(log => log.status === 'Izin').length;
    const alpaCount = dateLogs.filter(log => log.status === 'Alpa').length;
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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

<<<<<<< HEAD
    // Update "Belum Absen Masuk Hari Ini" section on Receipt
=======
    // Update "Belum Absen Hari Ini" section on Receipt
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
        semuaListEl.innerHTML = '<div class="receipt-row opacity-75 text-center" style="grid-column: span 3; display:block;"><span>BELUM ADA DATA ABSEN</span></div>';
    } else {
        const sortedLogs = [...dateLogs].sort((a, b) => a.clockIn.localeCompare(b.clockIn));
        semuaListEl.innerHTML = sortedLogs.map(log => {
=======
        semuaListEl.innerHTML = '<div class="receipt-row opacity-75 text-center" style="grid-column: span 3; display:block;"><span>BELUM ADA DATA</span></div>';
    } else {
        // Sort logs by time
        const sortedLogs = [...dateLogs].sort((a, b) => a.time.localeCompare(b.time));
        semuaListEl.innerHTML = sortedLogs.map(log => {
            // Get single letter representation for status
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
            let stsLetter = 'H';
            if (log.status === 'Sakit') stsLetter = 'S';
            else if (log.status === 'Izin') stsLetter = 'I';
            else if (log.status === 'Alpa') stsLetter = 'A';

<<<<<<< HEAD
            let modeLetter = log.status === 'Hadir' ? log.workMode : '-';
            let clockOutTime = log.clockOut || 'Belum Pulang';
            
            // Format name NIP
            let nameDisplay = log.name;
            if (nameDisplay.length > 20) nameDisplay = nameDisplay.substring(0, 18) + '..';
=======
            // Show name and status
            let nameDisplay = log.name;
            if (nameDisplay.length > 22) nameDisplay = nameDisplay.substring(0, 20) + '..';
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb

            return `
                <div class="receipt-table-row">
                    <span>${nameDisplay} (${log.nip})</span>
<<<<<<< HEAD
                    <span>${log.clockIn} - ${clockOutTime}</span>
                    <span class="text-right">${stsLetter} | ${modeLetter}</span>
=======
                    <span>${log.time}</span>
                    <span class="text-right">${stsLetter}</span>
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
                </div>
            `;
        }).join('');
    }

<<<<<<< HEAD
    // Update Print details & Signature Date
    const now = new Date();
    document.getElementById('receipt-time').textContent = `TANGGAL CETAK  : ${formatIndoDate(getLocalDateString())} | ${getLocalTimeString(now)} WIB`;
    
=======
    // Update Print details, dynamic Signature Date, & Document Code
    const now = new Date();
    document.getElementById('receipt-time').textContent = `TANGGAL CETAK  : ${formatIndoDate(getLocalDateString())} | ${getLocalTimeString(now)} WIB`;

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    const signatureDateEl = document.getElementById('signature-date');
    if (signatureDateEl) {
        const [year, month, day] = receiptDate.split('-');
        const dateObj = new Date(year, month - 1, day);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        signatureDateEl.textContent = dateObj.toLocaleDateString('id-ID', options);
    }
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    const loggedEmployeeIds = dateLogs.map(log => log.employeeId);
    const belumAbsenEmployees = state.employees.filter(emp => !loggedEmployeeIds.includes(emp.id));
    const belumCount = belumAbsenEmployees.length;

<<<<<<< HEAD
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
    
=======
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

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    const dateFormatted = receiptDate.replace(/-/g, '');
    const barcodeStr = `ABS-${dateFormatted}-${dateLogs.length}`;
    txt += `Kode Dokumen    : ${barcodeStr}\n`;
    txt += thinSeparator;
<<<<<<< HEAD
    
=======

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    txt += "RINGKASAN KEHADIRAN KARYAWAN:\n";
    txt += `- Total Karyawan      : ${totalEmployees} Orang\n`;
    txt += `- Hadir (Present)     : ${hadirCount} Orang\n`;
    txt += `- Sakit (Sick)        : ${sakitCount} Orang\n`;
    txt += `- Izin (Permit)       : ${izinCount} Orang\n`;
    txt += `- Alpa (Absent)       : ${alpaCount} Orang\n`;
    txt += `- Belum Absen         : ${belumCount} Orang\n`;
    txt += thinSeparator;
<<<<<<< HEAD
    
    txt += "DAFTAR KARYAWAN BELUM ABSEN MASUK:\n";
    if (belumCount === 0) {
        txt += "- NIHIL (Semua Karyawan Telah Absen Masuk) -\n";
=======

    txt += "DAFTAR KARYAWAN BELUM ABSEN:\n";
    if (belumCount === 0) {
        txt += "- NIHIL (Semua Karyawan Telah Absen) -\n";
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    } else {
        belumAbsenEmployees.forEach((emp, idx) => {
            const num = `${idx + 1}.`.padEnd(4);
            const role = emp.role.length > 20 ? emp.role.substring(0, 18) + ".." : emp.role;
            const name = emp.name.length > 24 ? emp.name.substring(0, 22) + ".." : emp.name;
            txt += `${num} ${emp.nip.padEnd(10)} ${name.padEnd(26)} [${role}]\n`;
        });
    }
    txt += thinSeparator;
<<<<<<< HEAD
    
    txt += "DAFTAR LOG KEHADIRAN (OUTPUT KESELURUHAN):\n";
    txt += `No.  NIP        Nama Karyawan             Masuk   Pulang        Status   Mode   Keterangan\n`;
    txt += "-----------------------------------------------------------------------------------\n";
    
    if (dateLogs.length === 0) {
        txt += "                      TIDAK ADA LOG KEHADIRAN UNTUK HARI INI                       \n";
    } else {
        const sortedLogs = [...dateLogs].sort((a, b) => a.clockIn.localeCompare(b.clockIn));
=======

    txt += "DAFTAR LOG KEHADIRAN (OUTPUT KESELURUHAN):\n";
    txt += `No.  NIP        Nama Karyawan             Jam    Status   Keterangan\n`;
    txt += "--------------------------------------------------------------------\n";

    if (dateLogs.length === 0) {
        txt += "              TIDAK ADA LOG KEHADIRAN UNTUK HARI INI                \n";
    } else {
        const sortedLogs = [...dateLogs].sort((a, b) => a.time.localeCompare(b.time));
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
        sortedLogs.forEach((log, idx) => {
            const num = `${idx + 1}.`.padEnd(5);
            let nameDisplay = log.name;
            if (nameDisplay.length > 24) nameDisplay = nameDisplay.substring(0, 22) + "..";

<<<<<<< HEAD
            let clockOutTime = log.clockOut || "Belum Pulang";
            let statusText = log.isLate ? "Late" : log.status;
            let noteDisplay = log.note || "-";
            if (noteDisplay.length > 20) noteDisplay = noteDisplay.substring(0, 18) + "..";

            txt += `${num}${log.nip.padEnd(11)}${nameDisplay.padEnd(26)}${log.clockIn.padEnd(8)}${clockOutTime.padEnd(14)}${statusText.padEnd(9)}${log.workMode.padEnd(7)}${noteDisplay}\n`;
        });
    }
    
    txt += lineSeparator;
    
=======
            let noteDisplay = log.note || "-";
            if (noteDisplay.length > 20) noteDisplay = noteDisplay.substring(0, 18) + "..";

            txt += `${num}${log.nip.padEnd(11)}${nameDisplay.padEnd(26)}${log.time.padEnd(7)}${log.status.padEnd(9)}${noteDisplay}\n`;
        });
    }

    txt += lineSeparator;

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    // Formatting Indonesian signature date
    const [year, month, day] = receiptDate.split('-');
    const dateObj = new Date(year, month - 1, day);
    const indoOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const formattedIndoLongDate = dateObj.toLocaleDateString('id-ID', indoOptions);
<<<<<<< HEAD
    
    txt += `                                                   Jakarta, ${formattedIndoLongDate}\n`;
    txt += `                                                   Mengetahui,\n`;
    txt += `                                                   Kepala Personalia\n\n\n\n`;
    txt += `                                                   ( _____________________ )\n`;
=======

    txt += `                                           Jakarta, ${formattedIndoLongDate}\n`;
    txt += `                                           Mengetahui,\n`;
    txt += `                                           Kepala Personalia\n\n\n\n`;
    txt += `                                           ( _____________________ )\n`;
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
        
<<<<<<< HEAD
=======
        // Configuration options for html2pdf
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
        const opt = {
            margin:       [15, 15, 15, 15], // 15mm margins
            filename:     `Laporan_Kehadiran_${receiptDate}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
<<<<<<< HEAD
=======
        // Generate PDF and Save
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
=======
        // Fallback if the script failed to load (offline or CDN blocked)
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
        version: "1.1",
        exportDate: new Date().toISOString(),
        settings: state.settings,
        employees: state.employees,
        attendance: state.attendance
    }, null, 2);
    
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
=======
        version: "1.0",
        exportDate: new Date().toISOString(),
        employees: state.employees,
        attendance: state.attendance
    }, null, 2);

    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
    link.href = url;
    link.download = `backup_absensi_perusahaan_${getLocalDateString()}.json`;
    document.body.appendChild(link);
    link.click();
<<<<<<< HEAD
    
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
=======

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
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
<<<<<<< HEAD
            
=======

            // Basic structure validation
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
            if (!data.employees || !Array.isArray(data.employees) || !data.attendance || !Array.isArray(data.attendance)) {
                throw new Error("Format file cadangan tidak valid!");
            }

<<<<<<< HEAD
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
                
=======
            if (confirm(`Apakah Anda yakin ingin memulihkan data? Ini akan menimpa seluruh data karyawan (${data.employees.length} orang) dan log absensi (${data.attendance.length} record) saat ini.`)) {
                state.employees = data.employees;
                state.attendance = data.attendance;

                saveData('employees');
                saveData('attendance');

                // Refresh active tab views
                switchTab(state.currentTab);
                initReceiptTabDefault();

>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
                showToast('Data berhasil dipulihkan dari file cadangan!', 'success');
            }
        } catch (err) {
            showToast(`Gagal mengimpor data: ${err.message}`, 'error');
        }
<<<<<<< HEAD
        
=======

        // Reset file input value so same file can be selected again
>>>>>>> b36843189a9040a0ef87a4c38d83e96db8cdeaeb
        e.target.value = '';
    };
    reader.readAsText(file);
}