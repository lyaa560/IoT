// State Management
const state = {
    sensorData: {
        suhu: 28,
        kelembaban: 65,
        levelTandonUtama: 75,
        levelTandonTanaman: 60
    },
    devices: {
        pompaAir: { status: false, auto: true },
        pompaTandonTanaman: { status: false, auto: true },
        pompaTandonUtama: { status: false, auto: true },
        lampu: { status: false, auto: true }
    }
};

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const navBtns = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeControls();
    startSensorSimulation();
    updateUI();
});

// Navigation
function initializeNavigation() {
    // Menu toggle for mobile
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Navigation buttons
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetPage = btn.dataset.page;
            
            // Update active nav button
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Show target page
            pages.forEach(page => {
                if (page.id === `${targetPage}-page`) {
                    page.classList.add('active');
                } else {
                    page.classList.remove('active');
                }
            });
            
            // Close mobile menu
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    });
}

// Controls
function initializeControls() {
    // Toggle device on/off
    const toggleBtns = document.querySelectorAll('.btn-toggle');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const device = btn.dataset.device;
            state.devices[device].status = !state.devices[device].status;
            state.devices[device].auto = false; // Switch to manual when toggled
            updateUI();
        });
    });

    // Toggle auto/manual mode
    const modeBtns = document.querySelectorAll('.btn-mode');
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const device = btn.dataset.device;
            state.devices[device].auto = !state.devices[device].auto;
            updateUI();
        });
    });
}

// Sensor Simulation
function startSensorSimulation() {
    setInterval(() => {
        // Simulate sensor data changes
        state.sensorData.suhu = (26 + Math.random() * 6).toFixed(1);
        state.sensorData.kelembaban = Math.floor(60 + Math.random() * 20);
        state.sensorData.levelTandonUtama = Math.floor(50 + Math.random() * 40);
        state.sensorData.levelTandonTanaman = Math.floor(40 + Math.random() * 50);
        
        // Apply auto mode logic
        applyAutoMode();
        updateUI();
    }, 3000);
}

// Auto Mode Logic
function applyAutoMode() {
    // Pompa penyiraman - activate if temperature > 30
    if (state.devices.pompaAir.auto) {
        state.devices.pompaAir.status = state.sensorData.suhu > 30;
    }
    
    // Pompa tandon tanaman - activate if level < 30% or > 90%
    if (state.devices.pompaTandonTanaman.auto) {
        if (state.sensorData.levelTandonTanaman < 30) {
            state.devices.pompaTandonTanaman.status = true;
        } else if (state.sensorData.levelTandonTanaman > 90) {
            state.devices.pompaTandonTanaman.status = false;
        }
    }
    
    // Pompa tandon utama - activate if level < 30% or > 90%
    if (state.devices.pompaTandonUtama.auto) {
        if (state.sensorData.levelTandonUtama < 30) {
            state.devices.pompaTandonUtama.status = true;
        } else if (state.sensorData.levelTandonUtama > 90) {
            state.devices.pompaTandonUtama.status = false;
        }
    }
    
    // Lampu - activate if humidity < 65%
    if (state.devices.lampu.auto) {
        state.devices.lampu.status = state.sensorData.kelembaban < 65;
    }
}

// Update UI
function updateUI() {
    updateSensorDisplay();
    updateVisualization();
    updateDeviceCards();
}

// Update Sensor Display
function updateSensorDisplay() {
    // Temperature
    document.getElementById('suhu-value').textContent = `${state.sensorData.suhu}°C`;
    document.getElementById('suhu-text').textContent = `${state.sensorData.suhu}°C`;
    const suhuStatus = document.getElementById('suhu-status');
    if (state.sensorData.suhu > 30) {
        suhuStatus.textContent = '🔴 Suhu tinggi - Pompa aktif';
    } else {
        suhuStatus.textContent = '✅ Suhu normal';
    }
    
    // Humidity
    document.getElementById('kelembaban-value').textContent = state.sensorData.kelembaban;
    
    // Tandon Utama
    document.getElementById('tandon-utama-value').textContent = `${state.sensorData.levelTandonUtama}%`;
    document.getElementById('tandon-utama-text').textContent = `${state.sensorData.levelTandonUtama}%`;
    document.getElementById('tandon-utama-progress').style.width = `${state.sensorData.levelTandonUtama}%`;
    const tandonUtamaStatus = document.getElementById('tandon-utama-status');
    if (state.sensorData.levelTandonUtama < 30) {
        tandonUtamaStatus.textContent = '🔴 Air rendah - Pompa aktif';
    } else if (state.sensorData.levelTandonUtama > 90) {
        tandonUtamaStatus.textContent = '✅ Air penuh';
    } else {
        tandonUtamaStatus.textContent = '✅ Level normal';
    }
    
    // Tandon Tanaman
    document.getElementById('tandon-tanaman-value').textContent = `${state.sensorData.levelTandonTanaman}%`;
    document.getElementById('tandon-tanaman-text').textContent = `${state.sensorData.levelTandonTanaman}%`;
    document.getElementById('tandon-tanaman-progress').style.width = `${state.sensorData.levelTandonTanaman}%`;
    const tandonTanamanStatus = document.getElementById('tandon-tanaman-status');
    if (state.sensorData.levelTandonTanaman < 30) {
        tandonTanamanStatus.textContent = '🔴 Air rendah - Pompa aktif';
    } else if (state.sensorData.levelTandonTanaman > 90) {
        tandonTanamanStatus.textContent = '✅ Air penuh';
    } else {
        tandonTanamanStatus.textContent = '✅ Level normal';
    }
    
    // Lampu
    document.getElementById('lampu-value').textContent = state.devices.lampu.status ? 'HIDUP' : 'MATI';
    document.getElementById('lampu-mode').textContent = state.devices.lampu.auto ? 'Mode Auto' : 'Mode Manual';
    const lampuIcon = document.getElementById('lampu-icon');
    if (state.devices.lampu.status) {
        lampuIcon.style.color = '#eab308';
    } else {
        lampuIcon.style.color = '#d1d5db';
    }
    const lampuStatus = document.getElementById('lampu-status');
    if (state.sensorData.kelembaban < 65) {
        lampuStatus.textContent = '🔴 Kelembaban rendah';
    } else {
        lampuStatus.textContent = '✅ Kelembaban normal';
    }
}

// Update Visualization
function updateVisualization() {
    // Update tandon fill levels
    const tandonUtamaFill = document.getElementById('tandon-utama-fill');
    const tandonUtamaHeight = 80 * (state.sensorData.levelTandonUtama / 100);
    tandonUtamaFill.setAttribute('y', 200 - tandonUtamaHeight);
    tandonUtamaFill.setAttribute('height', tandonUtamaHeight);
    
    const tandonTanamanFill = document.getElementById('tandon-tanaman-fill');
    const tandonTanamanHeight = 80 * (state.sensorData.levelTandonTanaman / 100);
    tandonTanamanFill.setAttribute('y', 200 - tandonTanamanHeight);
    tandonTanamanFill.setAttribute('height', tandonTanamanHeight);
    
    // Show/hide device indicators
    document.getElementById('pompa-air-indicator').style.display = 
        state.devices.pompaAir.status ? 'block' : 'none';
    document.getElementById('pompa-tanaman-indicator').style.display = 
        state.devices.pompaTandonTanaman.status ? 'block' : 'none';
    document.getElementById('pompa-utama-indicator').style.display = 
        state.devices.pompaTandonUtama.status ? 'block' : 'none';
    document.getElementById('lampu-indicator').style.display = 
        state.devices.lampu.status ? 'block' : 'none';
}

// Update Device Cards
function updateDeviceCards() {
    Object.keys(state.devices).forEach(deviceName => {
        const device = state.devices[deviceName];
        const deviceCard = document.getElementById(`device-${deviceName}`);
        const statusValue = document.getElementById(`status-${deviceName}`);
        const toggleBtn = deviceCard.querySelector('.btn-toggle');
        const modeBtn = deviceCard.querySelector('.btn-mode');
        
        // Update card active state
        if (device.status) {
            deviceCard.classList.add('active');
            deviceCard.classList.add(`device-${deviceName}`);
        } else {
            deviceCard.classList.remove('active');
        }
        
        // Update status text
        if (deviceName === 'lampu') {
            statusValue.textContent = device.status ? '● HIDUP - Menerangi' : '○ MATI';
        } else {
            statusValue.textContent = device.status ? '● AKTIF - ' + getDeviceAction(deviceName) : '○ STANDBY';
        }
        
        if (device.status) {
            statusValue.style.fontWeight = '600';
            if (deviceName === 'pompaAir') statusValue.style.color = '#3b82f6';
            else if (deviceName === 'pompaTandonTanaman') statusValue.style.color = '#0ea5e9';
            else if (deviceName === 'pompaTandonUtama') statusValue.style.color = '#06b6d4';
            else if (deviceName === 'lampu') statusValue.style.color = '#eab308';
        } else {
            statusValue.style.color = '#6b7280';
        }
        
        // Update toggle button
        if (device.status) {
            toggleBtn.textContent = '✓ ON';
            toggleBtn.classList.add('active');
        } else {
            toggleBtn.textContent = 'OFF';
            toggleBtn.classList.remove('active');
        }
        
        // Update mode button
        if (device.auto) {
            modeBtn.textContent = '🤖 AUTO';
            modeBtn.classList.add('active');
        } else {
            modeBtn.textContent = '👤 MANUAL';
            modeBtn.classList.remove('active');
        }
    });
}

// Helper function
function getDeviceAction(deviceName) {
    const actions = {
        'pompaAir': 'Menyiram',
        'pompaTandonTanaman': 'Mengisi',
        'pompaTandonUtama': 'Mengisi'
    };
    return actions[deviceName] || '';
}

// === MENU TITIK TIGA ===
const moreMenu = document.getElementById("moreMenu");
if (moreMenu) {
    moreMenu.addEventListener("click", () => {
        moreMenu.classList.toggle("active");
    });
}

// === FUNGSI GANTI HALAMAN UNTUK MENU TITIK TIGA ===
function showPage(name) {
    navBtns.forEach(b => b.classList.remove("active"));
    if (name === "dashboard") {
        document.querySelector('[data-page="dashboard"]').classList.add("active");
    } else {
        document.querySelector('[data-page="riwayat"]').classList.add("active");
    }

    pages.forEach(p => p.classList.remove("active"));
    document.getElementById(name + "-page").classList.add("active");
}

function saveLampSchedule() {
    const onTime = document.getElementById('lamp-on-time').value;
    const offTime = document.getElementById('lamp-off-time').value;

    if (!onTime || !offTime) {
        alert("Isi jam nyala dan jam mati terlebih dahulu!");
        return;
    }

    localStorage.setItem("lampOn", onTime);
    localStorage.setItem("lampOff", offTime);

    document.getElementById("lamp-schedule-info").textContent =
        `Lampu akan menyala pada ${onTime} dan mati pada ${offTime}`;
}

