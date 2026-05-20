// Core App Router & Global State Controller
import { getXp, getLevel, unlockBadge, renderDailyChallenges } from './gamification.js';
import { initMateri } from './materi.js';
import { initChatbot } from './chatbot.js';
import { initQuiz } from './quiz.js';
import { initCodingLab } from './coding-lab.js';
import { initStats } from './stats.js';
import { dummyLeaderboard, badgesList, dailyQuests } from './data.js';
import { getCurrentUser, login, register, logout, syncUserStatsToDatabase } from './auth.js';
import { initTeacherDashboard } from './teacher.js';

// Setup App State Variables
const routes = {
    landing: renderLandingPage,
    login: renderLoginPage,
    register: renderRegisterPage,
    teacher: initTeacherDashboard,
    dashboard: renderDashboardPage,
    materi: initMateri,
    chatbot: renderChatbotPage,
    kuis: initQuiz,
    "coding-lab": renderCodingLabPage,
    stats: initStats
};

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // 1. Theme Configuration Initialization
    initTheme();

    // 2. Load Stats in Header
    updateHeaderStats();

    // 3. Setup Hash Router
    window.addEventListener("hashchange", handleRouting);
    window.addEventListener("load", handleRouting);

    // 4. Sidebar Responsive Toggler
    const menuBtn = document.getElementById("sidebar-toggle");
    const sidebar = document.getElementById("sidebar");
    
    if (menuBtn && sidebar) {
        menuBtn.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
        
        // Auto-close sidebar on link click (mobile responsive)
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                sidebar.classList.remove("open");
            });
        });
    }

    // 5. Initialize Notifications System
    initNotifications();

    // 6. Trigger First Visit Badge Unlock (only if logged in as student)
    const user = getCurrentUser();
    if (user && user.role === "siswa" && localStorage.getItem("eduai_first_visit") !== "true") {
        localStorage.setItem("eduai_first_visit", "true");
        setTimeout(() => {
            unlockBadge("badge-first");
            addNotification("Lencana Terbuka", "Selamat! Lencana 'Inisiasi Awal' berhasil dibuka.", "success");
        }, 1500);
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem("eduai_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("eduai_theme", newTheme);
        });
    }
}

export function updateHeaderStats() {
    const xpVal = getXp();
    const lvlVal = getLevel(xpVal);

    const xpText = document.getElementById("user-xp");
    const lvlText = document.getElementById("user-level");

    if (xpText) xpText.textContent = xpVal;
    if (lvlText) lvlText.textContent = lvlVal;
}

function handleRouting() {
    // Read hash without the '#/' prefix
    let hash = window.location.hash.substring(2);
    
    // Default fallback
    if (!hash || hash === "") {
        hash = "landing";
        window.location.hash = "#/landing";
    }

    const activeRouteKey = hash.split("?")[0];
    
    // Auth logic & routing guard
    const user = getCurrentUser();
    
    // Handle Logout
    if (activeRouteKey === "logout") {
        logout();
        window.location.hash = "#/landing";
        return;
    }

    // Guard: Redirect non-logged in users
    if (!user && !["landing", "login", "register"].includes(activeRouteKey)) {
        window.location.hash = "#/login";
        return;
    }

    // Guard: Prevent logged in users from visiting login/register
    if (user && ["login", "register"].includes(activeRouteKey)) {
        if (user.role === "guru") {
            window.location.hash = "#/teacher";
        } else {
            window.location.hash = "#/dashboard";
        }
        return;
    }

    // Guard: Prevent students from accessing teacher dashboard
    if (user && user.role === "siswa" && activeRouteKey === "teacher") {
        window.location.hash = "#/dashboard";
        return;
    }

    // Adjust Shell UI (sidebar, header, footer) visibility based on page type
    updateLayoutVisibility(activeRouteKey, user);

    // Sync student profile stats to dynamic users database
    if (user && user.role === "siswa") {
        syncUserStatsToDatabase();
    }

    // Load matching renderer
    const renderer = routes[activeRouteKey];
    if (renderer) {
        renderer();
        updateActiveMenuClass(activeRouteKey);
        updateHeaderStats();
    } else {
        // Fallback to dashboard
        if (user && user.role === "guru") {
            window.location.hash = "#/teacher";
        } else {
            window.location.hash = "#/dashboard";
        }
    }
}

function updateLayoutVisibility(activeRouteKey, user) {
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.getElementById("main-content");
    const topHeader = document.querySelector(".top-header");
    const footer = document.querySelector(".footer-modern");
    
    const isFullscreenPage = ["landing", "login", "register"].includes(activeRouteKey);
    
    if (isFullscreenPage) {
        if (sidebar) sidebar.style.display = "none";
        if (mainContent) mainContent.style.marginLeft = "0";
        if (topHeader) topHeader.style.display = "none";
        if (footer) footer.style.display = "none";
    } else {
        if (sidebar) sidebar.style.display = "flex";
        if (topHeader) topHeader.style.display = "flex";
        if (footer) footer.style.display = "flex";
        
        // Handle responsive margin
        const handleResize = () => {
            if (window.innerWidth > 1024 && !["landing", "login", "register"].includes(window.location.hash.substring(2).split("?")[0])) {
                if (mainContent) mainContent.style.marginLeft = "280px";
            } else {
                if (mainContent) mainContent.style.marginLeft = "0";
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize(); // trigger initial layout sizing

        // Update profile card in sidebar
        if (user) {
            const userNameEl = document.querySelector(".sidebar-user-card .user-name");
            const userRoleEl = document.querySelector(".sidebar-user-card .user-role");
            const userAvatarEl = document.querySelector(".sidebar-user-card .user-avatar");
            
            if (userNameEl) userNameEl.textContent = user.fullName;
            if (userRoleEl) userRoleEl.textContent = user.role === "guru" ? "Guru Informatika" : "Adaptive Learner";
            if (userAvatarEl) {
                userAvatarEl.textContent = user.fullName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
            }

            // Show/hide logout and teacher sidebar links
            const teacherLink = document.getElementById("nav-item-teacher");
            const logoutLink = document.getElementById("nav-item-logout");
            
            if (logoutLink) logoutLink.classList.remove("hidden");
            if (teacherLink) {
                if (user.role === "guru") {
                    teacherLink.classList.remove("hidden");
                } else {
                    teacherLink.classList.add("hidden");
                }
            }

            // Hide student links for Guru
            document.querySelectorAll(".sidebar-nav li").forEach(li => {
                const link = li.querySelector("a");
                if (link) {
                    const page = link.getAttribute("data-page");
                    if (["dashboard", "materi", "chatbot", "kuis", "coding-lab", "stats"].includes(page)) {
                        if (user.role === "guru") {
                            li.classList.add("hidden");
                        } else {
                            li.classList.remove("hidden");
                        }
                    }
                }
            });

            // If user is a teacher, hide gamification stats in header
            const headerStats = document.getElementById("trigger-daily-challenge");
            if (headerStats) {
                if (user.role === "guru") {
                    headerStats.style.display = "none";
                } else {
                    headerStats.style.display = "flex";
                }
            }
        }
    }
}

function updateActiveMenuClass(activePageKey) {
    const links = document.querySelectorAll(".nav-link");
    links.forEach(link => {
        const page = link.getAttribute("data-page");
        if (page === activePageKey) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

// --- NOTIFICATIONS MANAGEMENT SYSTEM ---
export function initNotifications() {
    const defaultNotifs = [
        { id: "notif-1", title: "Selamat Belajar!", desc: "Selamat datang di platform EduAI Informatika SMK. Mulailah mengumpulkan XP hari ini!", time: "Sistem", read: false, type: "info" }
    ];
    if (!localStorage.getItem("eduai_notifications")) {
        localStorage.setItem("eduai_notifications", JSON.stringify(defaultNotifs));
    }

    const bellContainer = document.getElementById("notification-bell-container");
    const notifBtn = document.getElementById("notification-btn");
    const notifDropdown = document.getElementById("notification-dropdown");
    const clearBtn = document.getElementById("notif-clear-btn");

    if (notifBtn && notifDropdown) {
        notifBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            notifDropdown.classList.toggle("hidden");
            // Mark all as read when opening dropdown
            if (!notifDropdown.classList.contains("hidden")) {
                markAllNotificationsAsRead();
            }
        });
        
        // Close on clicking outside
        document.addEventListener("click", () => {
            notifDropdown.classList.add("hidden");
        });
        notifDropdown.addEventListener("click", (e) => {
            e.stopPropagation();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            localStorage.setItem("eduai_notifications", JSON.stringify([]));
            renderNotificationsList();
            updateNotificationBadge();
        });
    }

    renderNotificationsList();
    updateNotificationBadge();
}

export function addNotification(title, desc, type = "info") {
    let notifs = JSON.parse(localStorage.getItem("eduai_notifications") || "[]");
    const newNotif = {
        id: "notif-" + Date.now(),
        title,
        desc,
        time: "Baru saja",
        read: false,
        type
    };
    notifs.unshift(newNotif);
    localStorage.setItem("eduai_notifications", JSON.stringify(notifs));
    renderNotificationsList();
    updateNotificationBadge();
}

function markAllNotificationsAsRead() {
    let notifs = JSON.parse(localStorage.getItem("eduai_notifications") || "[]");
    notifs.forEach(n => n.read = true);
    localStorage.setItem("eduai_notifications", JSON.stringify(notifs));
    updateNotificationBadge();
    
    // Update visual count immediately
    const badge = document.getElementById("notification-count");
    if (badge) {
        badge.textContent = "0";
        badge.classList.add("hidden");
    }
}

function renderNotificationsList() {
    const listContainer = document.getElementById("notification-list");
    if (!listContainer) return;

    const notifs = JSON.parse(localStorage.getItem("eduai_notifications") || "[]");
    if (notifs.length === 0) {
        listContainer.innerHTML = `
            <div class="notif-empty">
                <i data-lucide="bell-off" style="width:24px; height:24px; color:var(--text-muted); margin-bottom:8px;"></i>
                <p>Tidak ada notifikasi belajar</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    listContainer.innerHTML = notifs.map(n => {
        let iconName = "bell";
        if (n.type === "success") iconName = "award";
        if (n.type === "warning") iconName = "alert-triangle";
        if (n.type === "ai") iconName = "bot";

        return `
            <div class="notif-item ${n.read ? '' : 'unread'}">
                <div class="notif-icon-wrapper">
                    <i data-lucide="${iconName}"></i>
                </div>
                <div class="notif-content">
                    <span class="notif-title">${n.title}</span>
                    <span class="notif-desc">${n.desc}</span>
                    <span class="notif-time">${n.time}</span>
                </div>
            </div>
        `;
    }).join("");
    
    lucide.createIcons();
}

function updateNotificationBadge() {
    const badge = document.getElementById("notification-count");
    if (!badge) return;

    const notifs = JSON.parse(localStorage.getItem("eduai_notifications") || "[]");
    const unreadCount = notifs.filter(n => !n.read).length;

    if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.classList.remove("hidden");
    } else {
        badge.textContent = "0";
        badge.classList.add("hidden");
    }
}

// --- RENDER LOGIN & REGISTER PAGES ---
function renderLoginPage() {
    const container = document.getElementById("view-container");
    if (!container) return;

    container.innerHTML = `
        <div class="auth-container">
            <div class="auth-card glass-panel">
                <div class="auth-header">
                    <h2>Masuk ke EduAI</h2>
                    <p>Silakan masuk untuk mengakses materi dan analitik belajar AI</p>
                </div>
                
                <div class="auth-error-msg" id="auth-error"></div>
                
                <div class="auth-role-tabs">
                    <button class="auth-role-tab active" id="btn-role-siswa">Siswa</button>
                    <button class="auth-role-tab" id="btn-role-guru">Guru</button>
                </div>
                
                <form id="auth-login-form">
                    <div class="auth-form-group">
                        <label for="login-username">Username atau Email</label>
                        <input type="text" id="login-username" class="auth-input" placeholder="Masukkan username/email" required>
                    </div>
                    
                    <div class="auth-form-group" style="margin-bottom: 24px;">
                        <label for="login-password">Password</label>
                        <input type="password" id="login-password" class="auth-input" placeholder="Masukkan password" required>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-glow" style="width:100%;">Masuk Sekarang</button>
                </form>
                
                <div class="auth-footer">
                    <span>Belum punya akun? <a href="#/register">Daftar di sini</a></span>
                </div>
            </div>
        </div>
    `;

    // Role tabs logic
    let selectedRole = "siswa";
    const btnSiswa = document.getElementById("btn-role-siswa");
    const btnGuru = document.getElementById("btn-role-guru");
    const errorEl = document.getElementById("auth-error");

    if (btnSiswa && btnGuru) {
        btnSiswa.addEventListener("click", () => {
            selectedRole = "siswa";
            btnSiswa.classList.add("active");
            btnGuru.classList.remove("active");
            errorEl.style.display = "none";
        });
        btnGuru.addEventListener("click", () => {
            selectedRole = "guru";
            btnGuru.classList.add("active");
            btnSiswa.classList.remove("active");
            errorEl.style.display = "none";
        });
    }

    // Submit handler
    const form = document.getElementById("auth-login-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const usernameInput = document.getElementById("login-username").value.trim();
            const passwordInput = document.getElementById("login-password").value;
            
            const res = login(usernameInput, passwordInput, selectedRole);
            if (res.success) {
                if (res.user.role === "guru") {
                    window.location.hash = "#/teacher";
                } else {
                    window.location.hash = "#/dashboard";
                }
            } else {
                errorEl.textContent = res.message;
                errorEl.style.display = "block";
            }
        });
    }
}

function renderRegisterPage() {
    const container = document.getElementById("view-container");
    if (!container) return;

    container.innerHTML = `
        <div class="auth-container">
            <div class="auth-card glass-panel" style="max-width: 480px;">
                <div class="auth-header">
                    <h2>Daftar Akun Baru</h2>
                    <p>Buat profil Anda untuk mulai belajar dengan pemantauan AI</p>
                </div>
                
                <div class="auth-error-msg" id="auth-error"></div>
                
                <div class="auth-role-tabs">
                    <button class="auth-role-tab active" id="btn-reg-role-siswa">Siswa</button>
                    <button class="auth-role-tab" id="btn-reg-role-guru">Guru</button>
                </div>
                
                <form id="auth-register-form">
                    <div class="auth-form-group">
                        <label for="reg-fullname">Nama Lengkap</label>
                        <input type="text" id="reg-fullname" class="auth-input" placeholder="Masukkan nama lengkap" required>
                    </div>
                    
                    <div class="auth-form-group">
                        <label for="reg-username">Username</label>
                        <input type="text" id="reg-username" class="auth-input" placeholder="Buat username unik" required>
                    </div>
                    
                    <div class="auth-form-group">
                        <label for="reg-email">Email Sekolah / Pribadi</label>
                        <input type="email" id="reg-email" class="auth-input" placeholder="contoh: siswa@smk.edu.id" required>
                    </div>
                    
                    <div class="auth-form-group" style="margin-bottom: 24px;">
                        <label for="reg-password">Password</label>
                        <input type="password" id="reg-password" class="auth-input" placeholder="Minimal 6 karakter" required>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-glow" style="width:100%;">Daftar Akun</button>
                </form>
                
                <div class="auth-footer">
                    <span>Sudah memiliki akun? <a href="#/login">Masuk di sini</a></span>
                </div>
            </div>
        </div>
    `;

    let selectedRole = "siswa";
    const btnSiswa = document.getElementById("btn-reg-role-siswa");
    const btnGuru = document.getElementById("btn-reg-role-guru");
    const errorEl = document.getElementById("auth-error");

    if (btnSiswa && btnGuru) {
        btnSiswa.addEventListener("click", () => {
            selectedRole = "siswa";
            btnSiswa.classList.add("active");
            btnGuru.classList.remove("active");
            errorEl.style.display = "none";
        });
        btnGuru.addEventListener("click", () => {
            selectedRole = "guru";
            btnGuru.classList.add("active");
            btnSiswa.classList.remove("active");
            errorEl.style.display = "none";
        });
    }

    const form = document.getElementById("auth-register-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const fullName = document.getElementById("reg-fullname").value.trim();
            const username = document.getElementById("reg-username").value.trim();
            const email = document.getElementById("reg-email").value.trim();
            const password = document.getElementById("reg-password").value;

            if (password.length < 6) {
                errorEl.textContent = "Password harus minimal 6 karakter.";
                errorEl.style.display = "block";
                return;
            }

            const res = register(fullName, username, email, password, selectedRole);
            if (res.success) {
                alert(res.message);
                window.location.hash = "#/login";
            } else {
                errorEl.textContent = res.message;
                errorEl.style.display = "block";
            }
        });
    }
}

// VIEW RENDERERS:

// 1. Landing Page Renderer
function renderLandingPage() {
    const container = document.getElementById("view-container");
    if (!container) return;

    container.innerHTML = `
        <div class="page-view">
            <!-- Hero Layout -->
            <section class="landing-hero glass-panel">
                <div>
                    <div class="hero-tag">
                        <i data-lucide="sparkles"></i>
                        <span>Implementasi Media AI & Computational Thinking</span>
                    </div>
                    <h1 class="hero-title">Metode Pembelajaran Informatika SMK Berbasis Edu-AI</h1>
                    <p class="hero-desc">Platform pembelajaran interaktif tanpa database yang didesain untuk meningkatkan motivasi belajar siswa SMK. Mengintegrasikan kurikulum merdeka informatika dengan asisten kecerdasan buatan, evaluasi HOTS, dan gamifikasi adaptif.</p>
                    <div class="hero-buttons">
                        <a href="#/login" class="btn btn-primary btn-glow">Mulai Belajar</a>
                    </div>
                </div>
                
                <div class="hero-artwork">
                    <div class="ai-glow-orb"></div>
                    <svg class="hero-svg-container" width="220" height="220" viewBox="0 0 200 200">
                        <defs>
                            <linearGradient id="grad-logo" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:var(--accent-purple);stop-opacity:1" />
                                <stop offset="100%" style="stop-color:var(--accent-blue);stop-opacity:1" />
                            </linearGradient>
                        </defs>
                        <!-- Circuit Brain vector representation -->
                        <rect x="20" y="20" width="160" height="160" rx="30" fill="url(#grad-logo)" opacity="0.15" />
                        <rect x="40" y="40" width="120" height="120" rx="20" fill="url(#grad-logo)" opacity="0.3" />
                        <!-- Core Node -->
                        <circle cx="100" cy="100" r="24" fill="url(#grad-logo)" />
                        <circle cx="100" cy="100" r="12" fill="#ffffff" opacity="0.9" />
                        <!-- Network branches -->
                        <line x1="100" y1="40" x2="100" y2="76" stroke="var(--accent-teal)" stroke-width="4" stroke-linecap="round" />
                        <line x1="100" y1="124" x2="100" y2="160" stroke="var(--accent-teal)" stroke-width="4" stroke-linecap="round" />
                        <line x1="40" y1="100" x2="76" y2="100" stroke="var(--accent-teal)" stroke-width="4" stroke-linecap="round" />
                        <line x1="124" y1="100" x2="160" y2="100" stroke="var(--accent-teal)" stroke-width="4" stroke-linecap="round" />
                        
                        <!-- Peripheral nodes -->
                        <circle cx="100" cy="40" r="8" fill="var(--accent-teal)" />
                        <circle cx="100" cy="160" r="8" fill="var(--accent-teal)" />
                        <circle cx="40" cy="100" r="8" fill="var(--accent-teal)" />
                        <circle cx="160" cy="100" r="8" fill="var(--accent-teal)" />
                    </svg>
                </div>
            </section>

            <!-- Stats Showcase -->
            <div class="stats-grid-row">
                <div class="stat-card-large glass-panel glass-panel-hover">
                    <div class="stat-val">SMART</div>
                    <div class="stat-lbl">Cerdas</div>
                </div>
                <div class="stat-card-large glass-panel glass-panel-hover">
                    <div class="stat-val">ADAPTIVE</div>
                    <div class="stat-lbl">Adaptif</div>
                </div>
                <div class="stat-card-large glass-panel glass-panel-hover">
                    <div class="stat-val">INTERACTIVE</div>
                    <div class="stat-lbl">Interaktif</div>
                </div>
                <div class="stat-card-large glass-panel glass-panel-hover">
                    <div class="stat-val">INNOVATIVE</div>
                    <div class="stat-lbl">Inovatif</div>
                </div>
            </div>

            <!-- Research Framework cards -->
            <section class="research-highlights">
                <h3 class="highlights-title"><i data-lucide="book-open" class="text-level"></i> 3 Pilar Novelty Penelitian</h3>
                
                <div class="research-cards-grid">
                    <div class="research-card glass-panel">
                        <div class="research-card-icon"><i data-lucide="shield-check"></i></div>
                        <h4 class="research-card-title">Asisten Adaptif Mandiri</h4>
                        <p class="research-card-desc">Asisten AI Chat Simulator terintegrasi membantu memecahkan kebuntuan siswa tanpa perlu koneksi API eksternal.</p>
                    </div>
                    <div class="research-card glass-panel">
                        <div class="research-card-icon"><i data-lucide="award"></i></div>
                        <h4 class="research-card-title">Skema Gamifikasi Visual</h4>
                        <p class="research-card-desc">Sistem Leveling dan Lencana (Badge) yang mengadopsi teori motivasi intrinsik (Self-Determination Theory) untuk belajar mandiri.</p>
                    </div>
                    <div class="research-card glass-panel">
                        <div class="research-card-icon"><i data-lucide="code"></i></div>
                        <h4 class="research-card-title">Virtual Sandbox Lab</h4>
                        <p class="research-card-desc">Praktik coding HTML/CSS secara instan di dalam browser, melatih kemampuan Computational Thinking secara langsung.</p>
                    </div>
                </div>
            </section>
        </div>
    `;

    lucide.createIcons();
}

// 2. Dashboard Page Renderer
function renderDashboardPage() {
    const container = document.getElementById("view-container");
    if (!container) return;

    // Load dynamic syllabus content length
    const materi = JSON.parse(localStorage.getItem("eduai_materi")) || [];
    const completed = JSON.parse(localStorage.getItem("eduai_completed_lessons") || "[]");
    const completionPct = materi.length ? Math.round((completed.length / materi.length) * 100) : 0;
    const xpVal = getXp();
    const lvlVal = getLevel(xpVal);
    const prevLevelLimit = (lvlVal - 1) * 100;
    const currentLevelProgress = xpVal - prevLevelLimit;

    // Load unlocked badges
    const unlockedBadges = JSON.parse(localStorage.getItem("eduai_unlocked_badges") || "[]");

    // Dynamic Adaptive Recommendation Text
    const lastChatTopic = localStorage.getItem("eduai_adaptive_last_topic") || "";
    let adaptiveText = "";
    
    if (lastChatTopic) {
        adaptiveText = `Detektor Minat AI: Anda baru saja membahas topik <strong>${lastChatTopic}</strong> di Simulator Chatbot. Disarankan untuk memantapkan pemahaman Anda dengan membuka modul terkait.`;
    } else if (completionPct === 0) {
        adaptiveText = "Detektor Kemajuan: Anda baru memulai! Silakan buka modul <strong>Pemrograman Dasar: Array</strong> untuk mengumpulkan XP pertama Anda.";
    } else {
        adaptiveText = "Detektor Kemajuan: Tingkatkan pemetaan berpikir Anda dengan mengerjakan <strong>Kuis HOTS Evaluatif</strong> pada panel atas.";
    }

    container.innerHTML = `
        <div class="page-view dashboard-grid">
            <!-- Left Column -->
            <div class="dashboard-left">
                <!-- Adaptive Recommendation Header -->
                <div class="adaptive-recommendation-panel glass-panel">
                    <div class="recom-header">
                        <i data-lucide="bot"></i>
                        <span>AI Adaptive Recommendation Engine</span>
                    </div>
                    <div class="recom-body">
                        <div class="recom-content">
                            <p>${adaptiveText}</p>
                        </div>
                        <a href="#/materi" class="btn btn-primary" style="padding: 8px 16px; font-size:12px;">Buka Modul</a>
                    </div>
                </div>

                <!-- Progress Block -->
                <div class="dashboard-progress-section glass-panel">
                    <div class="progress-header">
                        <div class="progress-text-info">
                            <h3>Performa Belajar Siswa</h3>
                            <p style="font-size:12px; color:var(--text-secondary)">Modul Informatika Terlalui</p>
                        </div>
                        <div class="progress-pct-bubble">${completionPct}% Selesai</div>
                    </div>
                    <div class="progress-bar-large-wrapper">
                        <div class="progress-bar-large-fill" style="width: ${completionPct}%"></div>
                    </div>
                    <div class="progress-meta-text">
                        <span>${completed.length} dari ${materi.length} Bab Pembelajaran</span>
                        <span>Level Belajar: Lv.${lvlVal}</span>
                    </div>
                </div>

                <!-- Interactive Menu Cards -->
                <div class="menu-cards-grid">
                    <div class="menu-card glass-panel glass-panel-hover" onclick="window.location.hash='#/materi'">
                        <div class="menu-card-icon-title">
                            <div class="menu-card-icon"><i data-lucide="book-open"></i></div>
                            <h4 class="menu-card-title">Materi Interaktif</h4>
                        </div>
                        <p class="menu-card-desc">Pelajari dasar pemrograman, jaringan komputer, CPU, dan UI/UX dengan visualisasi Computational Thinking.</p>
                    </div>

                    <div class="menu-card glass-panel glass-panel-hover" onclick="window.location.hash='#/chatbot'">
                        <div class="menu-card-icon-title">
                            <div class="menu-card-icon"><i data-lucide="message-square-code"></i></div>
                            <h4 class="menu-card-title">AI Chat Simulator</h4>
                        </div>
                        <p class="menu-card-desc">Simulasi asisten tutor pintar. Ajukan pertanyaan seputar pelajaran informatika secara instan.</p>
                    </div>

                    <div class="menu-card glass-panel glass-panel-hover" onclick="window.location.hash='#/kuis'">
                        <div class="menu-card-icon-title">
                            <div class="menu-card-icon"><i data-lucide="brain-circuit"></i></div>
                            <h4 class="menu-card-title">Kuis HOTS</h4>
                        </div>
                        <p class="menu-card-desc">Asah logika analitik C4-C6 dengan pengerjaan berwaktu dan evaluasi umpan balik instan.</p>
                    </div>

                    <div class="menu-card glass-panel glass-panel-hover" onclick="window.location.hash='#/coding-lab'">
                        <div class="menu-card-icon-title">
                            <div class="menu-card-icon"><i data-lucide="terminal"></i></div>
                            <h4 class="menu-card-title">Virtual Code Lab</h4>
                        </div>
                        <p class="menu-card-desc">Sandbox editor tanpa compiler eksternal untuk melatih rekayasa tag HTML/CSS langsung.</p>
                    </div>
                </div>
            </div>

            <!-- Right Column -->
            <div class="dashboard-right">
                <!-- Gamification Card -->
                <div class="dashboard-gamify-card glass-panel">
                    <div class="gamify-header">
                        <div class="gamify-title">
                            <i data-lucide="award" class="text-level"></i>
                            <span>Lencana Belajar Anda</span>
                        </div>
                        <span class="gamify-level-badge">Level ${lvlVal}</span>
                    </div>

                    <!-- XP Tracker -->
                    <div class="gamify-xp-track">
                        <div class="xp-numbers">
                            <span>Progress Level</span>
                            <span>${currentLevelProgress} / 100 XP</span>
                        </div>
                        <div class="xp-bar-wrapper">
                            <div class="xp-bar-fill" style="width: ${currentLevelProgress}%"></div>
                        </div>
                    </div>

                    <!-- Badges Mini grid -->
                    <div class="badges-showcase-title">Pencapaian Unlocked</div>
                    <div class="badges-mini-grid">
                        ${badgesList.map(badge => {
                            const isUnlocked = unlockedBadges.includes(badge.id);
                            let itemIcon = "lock";
                            if (isUnlocked) {
                                if (badge.icon === "rocket") itemIcon = "rocket";
                                if (badge.icon === "book-open") itemIcon = "book-open";
                                if (badge.icon === "messages-square") itemIcon = "messages-square";
                                if (badge.icon === "zap") itemIcon = "zap";
                                if (badge.icon === "terminal") itemIcon = "terminal";
                                if (badge.icon === "shield-check") itemIcon = "shield-check";
                            }
                            return `
                                <div class="badge-mini-item ${isUnlocked ? 'unlocked' : ''}">
                                    <i data-lucide="${itemIcon}"></i>
                                    <div class="badge-tooltip">
                                        <strong>${badge.name}</strong>
                                        <span>${isUnlocked ? badge.desc : 'Lencana Terkunci'}</span>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>

                    <!-- Daily Challenges Box -->
                    <div class="badges-showcase-title">Daily Challenge</div>
                    <div id="dashboard-daily-quests-container">
                        <!-- Rendered by method -->
                    </div>
                </div>

                <!-- Motivation box -->
                <div class="motivation-card glass-panel">
                    <i data-lucide="quote" class="motivation-icon"></i>
                    <div class="motivation-content">
                        <h4>Motivasi Belajar Informatika</h4>
                        <p>"Teknologi tidak akan menggantikan guru hebat, namun teknologi di tangan guru hebat akan bersifat transformasional." – George Couros</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    lucide.createIcons();
    
    // Render Daily checklist
    renderDashboardDailyQuests();
}

function renderDashboardDailyQuests() {
    const box = document.getElementById("dashboard-daily-quests-container");
    if (!box) return;

    const questsHTML = dailyQuests.map(quest => {
        const isDone = localStorage.getItem(`quest_${quest.id}_done`) === "true";
        return `
            <div class="daily-quest-item ${isDone ? 'completed' : ''}" style="padding: 8px 0;">
                <div class="quest-checkbox" style="width:14px; height:14px; font-size:8px;">
                    ${isDone ? '<i data-lucide="check" style="width:10px; height:10px;"></i>' : ''}
                </div>
                <div class="quest-info">
                    <div class="quest-desc" style="font-size:11.5px;">${quest.desc}</div>
                </div>
                <div class="quest-reward" style="font-size:10px;">+${quest.points} XP</div>
            </div>
        `;
    }).join('');

    box.innerHTML = questsHTML;
    lucide.createIcons();
}

// 3. Chatbot View Shell
function renderChatbotPage() {
    const container = document.getElementById("view-container");
    if (!container) return;

    container.innerHTML = `
        <div class="page-view">
            <div class="flex-space">
                <div>
                    <h1 class="section-title">AI Chat Simulator</h1>
                    <p class="section-subtitle">Diskusikan tugas atau materi Informatika dengan asisten kecerdasan buatan.</p>
                </div>
            </div>
            
            <div class="chatbot-container glass-panel">
                <!-- Sidebar Topics -->
                <div class="chatbot-sidebar">
                    <div class="chatbot-sidebar-title">Kategori Materi</div>
                    <button class="chatbot-topic-btn active" data-prompt="Jelaskan mengenai array dan indeks di pemrograman">
                        <i data-lucide="code"></i>
                        <span>Pemrograman</span>
                    </button>
                    <button class="chatbot-topic-btn" data-prompt="Bagaimana cara kerja subnet mask IP Address?">
                        <i data-lucide="network"></i>
                        <span>Jaringan Komputer</span>
                    </button>
                    <button class="chatbot-topic-btn" data-prompt="Apa saja siklus Fetch-Decode-Execute CPU?">
                        <i data-lucide="cpu"></i>
                        <span>Sistem Komputer</span>
                    </button>
                    <button class="chatbot-topic-btn" data-prompt="Prinsip dasar visual hierarchy UI/UX">
                        <i data-lucide="palette"></i>
                        <span>Desain Grafis</span>
                    </button>
                </div>
                
                <!-- Main Chat Pane -->
                <div class="chatbot-main">
                    <div class="chatbot-chat-header">
                        <div class="chatbot-ai-avatar">AI</div>
                        <div class="chatbot-ai-info">
                            <h4>EduAI Tutor SMK</h4>
                            <div class="chatbot-ai-status">Aktif & Mensimulasikan NLP</div>
                        </div>
                    </div>
                    
                    <!-- Chat box list -->
                    <div class="chatbot-messages-list" id="chatbot-messages-list">
                        <!-- Loaded dynamically -->
                    </div>
                    
                    <!-- Chips Suggestions -->
                    <div class="chatbot-suggestions">
                        <span class="suggestion-chip">Apa itu Computational Thinking?</span>
                        <span class="suggestion-chip">Bagaimana cara dekomposisi data?</span>
                        <span class="suggestion-chip">Apa beda /24 dan /26?</span>
                        <span class="suggestion-chip">Belajar HTML & CSS</span>
                    </div>
                    
                    <!-- Input Bar -->
                    <div class="chatbot-input-panel">
                        <input type="text" class="chatbot-input-box" id="chatbot-input-box" placeholder="Ketik pertanyaan informatika Anda di sini...">
                        <button class="chatbot-send-btn" id="chatbot-send-btn">
                            <i data-lucide="send" style="width:18px; height:18px;"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    lucide.createIcons();
    initChatbot();
}

// 4. Virtual Coding Lab Page Shell
function renderCodingLabPage() {
    const container = document.getElementById("view-container");
    if (!container) return;

    container.innerHTML = `
        <div class="page-view">
            <div class="flex-space">
                <div>
                    <h1 class="section-title">Virtual Sandbox Lab</h1>
                    <p class="section-subtitle">Eksperimen kode HTML/CSS atau kode program C++ secara langsung.</p>
                </div>
            </div>
            
            <div class="coding-lab-grid">
                <!-- Editor Pane -->
                <div class="editor-pane glass-panel">
                    <div class="editor-header">
                        <div class="pane-title">
                            <i data-lucide="file-code" class="text-level"></i>
                            <span id="editor-pane-lang-title">Editor Code (HTML)</span>
                        </div>
                        <div style="display:flex; gap:10px; align-items:center;">
                            <select class="editor-template-select" id="code-lang-select" style="background:rgba(139, 92, 246, 0.1); border-color:var(--accent-purple); color:var(--accent-purple); padding:4px 10px;">
                                <option value="html">HTML & CSS</option>
                                <option value="cpp">C++ Programming</option>
                            </select>
                            <select class="editor-template-select" id="code-template-select">
                                <option value="basic">HTML Dasar</option>
                                <option value="card">Glassmorphic Card</option>
                                <option value="hierarchy">Visual Hierarchy</option>
                            </select>
                        </div>
                    </div>
                    <div class="editor-body">
                        <textarea class="code-textarea" id="code-editor-textarea" spellcheck="false" placeholder="Ketik kode program di sini..."></textarea>
                    </div>
                </div>
                
                <!-- Preview Pane -->
                <div class="preview-pane glass-panel">
                    <div class="preview-header">
                        <div class="pane-title">
                            <i data-lucide="eye" class="text-xp"></i>
                            <span id="preview-pane-run-title">Live Browser Preview</span>
                        </div>
                        <button class="btn btn-primary" id="code-run-btn" style="padding: 6px 14px; font-size:12px;">
                            <i data-lucide="play" style="width:12px; height:12px;"></i>
                            <span>Run Code</span>
                        </button>
                    </div>
                    <div class="preview-body" id="coding-lab-preview-container">
                        <iframe class="preview-iframe" id="code-preview-frame"></iframe>
                    </div>
                </div>
            </div>
        </div>
    `;

    lucide.createIcons();
    initCodingLab();
}

