// Authentication & User Session Manager
const defaultUsers = [
    { username: "siswa", fullName: "Siswa Informatika", role: "siswa", email: "siswa@smk.edu.id", password: "siswa123", xp: 150, level: 1, badges: ["badge-first"] },
    { username: "guru", fullName: "Pak Budi (Guru Informatika)", role: "guru", email: "guru@smk.edu.id", password: "guru123" },
    { username: "reza", fullName: "Reza Pratama (XI RPL 1)", role: "siswa", email: "reza@smk.edu.id", password: "siswa123", xp: 480, level: 5, badges: ["badge-first", "badge-reader", "badge-coder"] },
    { username: "siti", fullName: "Siti Rahma (XI TKJ 2)", role: "siswa", email: "siti@smk.edu.id", password: "siswa123", xp: 395, level: 4, badges: ["badge-first", "badge-chat"] },
    { username: "dani", fullName: "Muhammad Dani (XI RPL 2)", role: "siswa", email: "dani@smk.edu.id", password: "siswa123", xp: 290, level: 3, badges: ["badge-first", "badge-coder"] },
    { username: "dewi", fullName: "Dewi Lestari (XI MM 1)", role: "siswa", email: "dewi@smk.edu.id", password: "siswa123", xp: 140, level: 2, badges: ["badge-first"] }
];

// Initialize users database in localStorage if not exists
if (!localStorage.getItem("eduai_users")) {
    localStorage.setItem("eduai_users", JSON.stringify(defaultUsers));
}

export function getCurrentUser() {
    const userStr = localStorage.getItem("eduai_current_user");
    return userStr ? JSON.parse(userStr) : null;
}

export function login(usernameOrEmail, password, role) {
    const users = JSON.parse(localStorage.getItem("eduai_users") || "[]");
    const user = users.find(u => 
        (u.username === usernameOrEmail || u.email === usernameOrEmail) && 
        u.password === password && 
        u.role === role
    );

    if (user) {
        // Set user session
        localStorage.setItem("eduai_current_user", JSON.stringify(user));
        
        // If student, load their XP and badges to current session keys
        if (role === "siswa") {
            localStorage.setItem("eduai_xp", (user.xp || 150).toString());
            localStorage.setItem("eduai_unlocked_badges", JSON.stringify(user.badges || ["badge-first"]));
        }
        
        return { success: true, user };
    }
    return { success: false, message: "Kredensial tidak valid atau peran (role) salah." };
}

export function register(fullName, username, email, password, role) {
    const users = JSON.parse(localStorage.getItem("eduai_users") || "[]");
    
    // Check duplication
    if (users.some(u => u.username === username)) {
        return { success: false, message: "Username sudah digunakan." };
    }
    if (users.some(u => u.email === email)) {
        return { success: false, message: "Email sudah digunakan." };
    }

    const newUser = {
        fullName,
        username,
        email,
        password,
        role,
        xp: role === "siswa" ? 0 : undefined,
        level: role === "siswa" ? 1 : undefined,
        badges: role === "siswa" ? [] : undefined
    };

    users.push(newUser);
    localStorage.setItem("eduai_users", JSON.stringify(users));
    return { success: true, message: "Pendaftaran berhasil! Silakan login." };
}

export function logout() {
    // Sync current student's stats to database first
    syncUserStatsToDatabase();
    
    localStorage.removeItem("eduai_current_user");
    // Clear session-level stats
    localStorage.removeItem("eduai_xp");
    localStorage.removeItem("eduai_unlocked_badges");
    localStorage.removeItem("eduai_completed_lessons");
    localStorage.removeItem("eduai_quiz_last_score");
    localStorage.removeItem("eduai_weak_topics");
    localStorage.removeItem("eduai_adaptive_last_topic");
}

export function syncUserStatsToDatabase() {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== "siswa") return;
    
    const xp = parseInt(localStorage.getItem("eduai_xp") || "150");
    const badges = JSON.parse(localStorage.getItem("eduai_unlocked_badges") || "[]");
    
    const users = JSON.parse(localStorage.getItem("eduai_users") || "[]");
    const idx = users.findIndex(u => u.username === currentUser.username);
    
    if (idx !== -1) {
        users[idx].xp = xp;
        users[idx].badges = badges;
        users[idx].level = Math.floor(xp / 100) + 1;
        localStorage.setItem("eduai_users", JSON.stringify(users));
    }
}
