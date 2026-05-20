// Teacher Dashboard - Monitoring, Material Management, and AI Question Generator
import { addNotification } from './app.js';

let activeTab = "monitor"; // "monitor", "materi", or "ai-generator"
let generatedQuestionDraft = null;

export function initTeacherDashboard() {
    renderDashboardLayout();
}

function renderDashboardLayout() {
    const container = document.getElementById("view-container");
    if (!container) return;

    container.innerHTML = `
        <div class="page-view">
            <div class="flex-space">
                <div>
                    <h1 class="section-title">Dashboard Guru Informatika</h1>
                    <p class="section-subtitle">Panel kendali untuk monitoring belajar siswa, manajemen modul materi, dan AI Question Generator.</p>
                </div>
            </div>
            
            <!-- Dashboard Tabs -->
            <div class="auth-role-tabs" style="margin-bottom: 24px;">
                <button class="auth-role-tab ${activeTab === 'monitor' ? 'active' : ''}" id="tab-teacher-monitor">
                    <i data-lucide="users" style="width:16px; height:16px; display:inline-block; margin-right:6px; vertical-align:middle;"></i>
                    Monitor Siswa
                </button>
                <button class="auth-role-tab ${activeTab === 'materi' ? 'active' : ''}" id="tab-teacher-materi">
                    <i data-lucide="book-open" style="width:16px; height:16px; display:inline-block; margin-right:6px; vertical-align:middle;"></i>
                    Manajemen Materi
                </button>
                <button class="auth-role-tab ${activeTab === 'ai-generator' ? 'active' : ''}" id="tab-teacher-ai">
                    <i data-lucide="sparkles" style="width:16px; height:16px; display:inline-block; margin-right:6px; vertical-align:middle;"></i>
                    AI Question Generator
                </button>
            </div>
            
            <!-- Dynamic Content Area -->
            <div id="teacher-tab-content">
                <!-- Rendered dynamically -->
            </div>
        </div>
    `;

    lucide.createIcons();
    
    // Bind Tab Click Handlers
    document.getElementById("tab-teacher-monitor").onclick = () => {
        activeTab = "monitor";
        renderDashboardLayout();
    };
    document.getElementById("tab-teacher-materi").onclick = () => {
        activeTab = "materi";
        renderDashboardLayout();
    };
    document.getElementById("tab-teacher-ai").onclick = () => {
        activeTab = "ai-generator";
        renderDashboardLayout();
    };

    renderActiveTabContent();
}

function renderActiveTabContent() {
    const box = document.getElementById("teacher-tab-content");
    if (!box) return;

    if (activeTab === "monitor") {
        renderMonitorPanel(box);
    } else if (activeTab === "materi") {
        renderMateriPanel(box);
    } else if (activeTab === "ai-generator") {
        renderAIGeneratorPanel(box);
    }
}

// --- TAB 1: STUDENT MONITOR PANEL ---
function renderMonitorPanel(box) {
    const studentData = JSON.parse(localStorage.getItem("eduai_student_performances") || "[]");
    
    box.innerHTML = `
        <div class="glass-panel" style="padding: 24px;">
            <div class="flex-space" style="margin-bottom: 20px;">
                <h3>Data Hasil Belajar Siswa</h3>
                <span class="quiz-info-badge" style="background:rgba(139, 92, 246, 0.1); border-color:rgba(139, 92, 246, 0.2); color:var(--accent-purple); font-size:12px;">Total Siswa Terdaftar: ${studentData.length}</span>
            </div>
            
            <div class="table-responsive" style="overflow-x:auto;">
                <table style="width:100%; border-collapse:collapse; text-align:left; font-size:13.5px;">
                    <thead>
                        <tr style="border-bottom: 2px solid var(--border-color); color:var(--text-secondary);">
                            <th style="padding:12px 8px;">Nama Lengkap</th>
                            <th style="padding:12px 8px;">Username</th>
                            <th style="padding:12px 8px; text-align:center;">Modul Selesai</th>
                            <th style="padding:12px 8px; text-align:center;">Skor Kuis PG (HOTS)</th>
                            <th style="padding:12px 8px; text-align:center;">Skor Kuis Esai (AI)</th>
                            <th style="padding:12px 8px;">Aktivitas Terakhir</th>
                            <th style="padding:12px 8px; text-align:center;">Tindakan</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${studentData.map(s => `
                            <tr style="border-bottom: 1px solid var(--border-color);">
                                <td style="padding:16px 8px; font-weight:600;">${s.fullName}</td>
                                <td style="padding:16px 8px; color:var(--text-secondary);">${s.username}</td>
                                <td style="padding:16px 8px; text-align:center; font-weight:700; color:var(--accent-teal);">${s.modulesReadCount} bab</td>
                                <td style="padding:16px 8px; text-align:center;">
                                    <span style="font-weight:700; color:${s.quizMcScore >= 75 ? 'var(--accent-teal)' : 'var(--text-primary)'}">
                                        ${s.quizMcScore}
                                    </span>
                                </td>
                                <td style="padding:16px 8px; text-align:center;">
                                    <span style="font-weight:700; color:${s.quizEssayScore >= 75 ? 'var(--accent-teal)' : 'var(--text-primary)'}">
                                        ${s.quizEssayScore}
                                    </span>
                                </td>
                                <td style="padding:16px 8px; color:var(--text-secondary);">${s.lastActive}</td>
                                <td style="padding:16px 8px; text-align:center;">
                                    <button class="btn btn-secondary btn-reset-student" data-username="${s.username}" style="padding:4px 8px; font-size:11px; color:var(--accent-red); border-color:rgba(239,68,68,0.2);">Reset</button>
                                </td>
                            </tr>
                        `).join('')}
                        
                        ${studentData.length === 0 ? `
                            <tr>
                                <td colspan="7" style="padding:32px; text-align:center; color:var(--text-muted);">
                                    <i data-lucide="users" style="width:36px; height:36px; margin: 0 auto 10px; opacity:0.3; display:block;"></i>
                                    Belum ada data pengerjaan kuis siswa yang terekam di sistem.
                                </td>
                            </tr>
                        ` : ''}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    lucide.createIcons();

    // Reset button handler
    const resetButtons = document.querySelectorAll(".btn-reset-student");
    resetButtons.forEach(btn => {
        btn.onclick = () => {
            const userReset = btn.getAttribute("data-username");
            if (confirm(`Apakah Anda yakin ingin me-reset data nilai kuis untuk siswa "${userReset}"?`)) {
                let currentHistory = JSON.parse(localStorage.getItem("eduai_student_performances") || "[]");
                const matched = currentHistory.find(s => s.username === userReset);
                if (matched) {
                    matched.quizMcScore = 0;
                    matched.quizEssayScore = 0;
                    matched.modulesReadCount = 0;
                    localStorage.setItem("eduai_student_performances", JSON.stringify(currentHistory));
                    addNotification("Data Reset", `Data nilai kuis siswa ${userReset} berhasil di-reset.`, "warning");
                    renderDashboardLayout();
                }
            }
        };
    });
}

// --- TAB 2: MATERIAL PANEL ---
function renderMateriPanel(box) {
    const syllabus = JSON.parse(localStorage.getItem("eduai_materi") || "[]");

    box.innerHTML = `
        <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap: 24px;">
            <!-- Left Side: Modules list -->
            <div class="glass-panel" style="padding:24px;">
                <h3 style="margin-bottom:16px;">Modul Terpublikasi</h3>
                <div style="display:flex; flex-direction:column; gap:12px;">
                    ${syllabus.map(m => `
                        <div class="glass-panel" style="padding:16px; display:flex; justify-content:space-between; align-items:center; background:var(--bg-input);">
                            <div>
                                <span class="quiz-info-badge" style="font-size:10px; padding:2px 6px;">${m.chapter}</span>
                                <h4 style="margin:6px 0; font-size:14px;">${m.title}</h4>
                                <span style="font-size:11px; color:var(--text-secondary);"><i data-lucide="clock" style="width:10px; display:inline-block; margin-right:4px;"></i> ${m.readTime} | Tag: ${m.tag}</span>
                            </div>
                            <button class="btn btn-secondary btn-delete-materi" data-id="${m.id}" style="padding:6px 12px; font-size:11px; color:var(--accent-red); border-color:rgba(239,68,68,0.2);">
                                <i data-lucide="trash-2" style="width:12px; height:12px;"></i>
                            </button>
                        </div>
                    `).join('')}
                    
                    ${syllabus.length === 0 ? `
                        <div style="text-align:center; padding:40px; color:var(--text-muted);">
                            Belum ada modul yang terdaftar. Silakan buat di sebelah kanan.
                        </div>
                    ` : ''}
                </div>
            </div>
            
            <!-- Right Side: Creation form -->
            <div class="glass-panel" style="padding:24px;">
                <h3 style="margin-bottom:16px;">Buat Modul Ajar Baru</h3>
                <form id="form-create-materi">
                    <div class="auth-form-group">
                        <label>Judul Bab (e.g. Bab I: Pemrograman Dasar)</label>
                        <input type="text" id="materi-in-chapter" class="auth-input" placeholder="Masukkan bab" required>
                    </div>
                    
                    <div class="auth-form-group">
                        <label>Judul Detail Materi (e.g. Struktur Larik Array)</label>
                        <input type="text" id="materi-in-title" class="auth-input" placeholder="Masukkan judul" required>
                    </div>
                    
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                        <div class="auth-form-group">
                            <label>Waktu Baca (e.g. 8 menit)</label>
                            <input type="text" id="materi-in-time" class="auth-input" placeholder="8 menit" required>
                        </div>
                        <div class="auth-form-group">
                            <label>Tag Kategori (e.g. Jaringan, Pemrograman)</label>
                            <input type="text" id="materi-in-tag" class="auth-input" placeholder="Pemrograman" required>
                        </div>
                    </div>
                    
                    <div class="auth-form-group">
                        <label>Warna Tag Class (Aesthetics)</label>
                        <select id="materi-in-tagclass" class="auth-input">
                            <option value="materi-tag-coding">Teal / Coding Theme</option>
                            <option value="materi-tag-theory">Purple / Theory Theme</option>
                        </select>
                    </div>
                    
                    <div class="auth-form-group">
                        <label>Link Video YouTube Embed (Opsional)</label>
                        <input type="text" id="materi-in-video" class="auth-input" placeholder="https://www.youtube.com/embed/...">
                    </div>
                    
                    <div class="auth-form-group">
                        <label>Deskripsi Computational Thinking (CT Explainer)</label>
                        <input type="text" id="materi-in-cttitle" class="auth-input" placeholder="Judul Pilar CT (e.g. Pengenalan Pola)" required style="margin-bottom: 6px;">
                        <textarea id="materi-in-ctdesc" class="auth-input" style="min-height:70px;" placeholder="Penjelasan penerapan pilar CT pada materi ini..." required></textarea>
                    </div>
                    
                    <div class="auth-form-group" style="margin-bottom:24px;">
                        <label>Isi Konten Pembelajaran (Mendukung HTML Tag)</label>
                        <textarea id="materi-in-content" class="auth-input" style="min-height:180px; font-family:monospace; font-size:12px;" placeholder="Tulis materi ajar Anda di sini. Gunakan tag <p>, <strong>, <ul>, <li> untuk performa visual optimal." required></textarea>
                    </div>
                    
                    <button type="submit" class="btn btn-primary btn-glow" style="width:100%;">Terbitkan Modul Ajar</button>
                </form>
            </div>
        </div>
    `;

    lucide.createIcons();

    // Form submit listener
    const form = document.getElementById("form-create-materi");
    if (form) {
        form.onsubmit = (e) => {
            e.preventDefault();
            const chapter = document.getElementById("materi-in-chapter").value.trim();
            const title = document.getElementById("materi-in-title").value.trim();
            const readTime = document.getElementById("materi-in-time").value.trim();
            const tag = document.getElementById("materi-in-tag").value.trim();
            const tagClass = document.getElementById("materi-in-tagclass").value;
            const videoEmbed = document.getElementById("materi-in-video").value.trim();
            const ctTitle = document.getElementById("materi-in-cttitle").value.trim();
            const ctDesc = document.getElementById("materi-in-ctdesc").value.trim();
            const content = document.getElementById("materi-in-content").value.trim();

            const newId = "materi-" + (syllabus.length + 1);

            const newModule = {
                id: newId,
                chapter,
                title,
                readTime,
                tag,
                tagClass,
                videoEmbed: videoEmbed || "https://www.youtube.com/embed/a5KYlH5pxvU", // fallback default
                content,
                ctExplainer: {
                    title: ctTitle,
                    desc: ctDesc
                }
            };

            syllabus.push(newModule);
            localStorage.setItem("eduai_materi", JSON.stringify(syllabus));
            addNotification("Modul Baru Terbit", `Materi "${title}" berhasil ditambahkan ke modul kurikulum Informatika.`, "success");
            
            alert("Modul ajar berhasil diterbitkan!");
            renderDashboardLayout();
        };
    }

    // Delete handler
    const deleteBtns = document.querySelectorAll(".btn-delete-materi");
    deleteBtns.forEach(btn => {
        btn.onclick = () => {
            const mId = btn.getAttribute("data-id");
            if (confirm("Apakah Anda yakin ingin menghapus materi ini dari kurikulum?")) {
                let currentSyllabus = JSON.parse(localStorage.getItem("eduai_materi") || "[]");
                currentSyllabus = currentSyllabus.filter(m => m.id !== mId);
                localStorage.setItem("eduai_materi", JSON.stringify(currentSyllabus));
                addNotification("Modul Dihapus", `Modul dengan ID ${mId} telah dihapus.`, "warning");
                renderDashboardLayout();
            }
        };
    });
}

// --- TAB 3: AI QUESTION GENERATOR PANEL ---
function renderAIGeneratorPanel(box) {
    box.innerHTML = `
        <div style="display:grid; grid-template-columns: 1fr 1.2fr; gap:24px;">
            <!-- Setup parameters -->
            <div class="glass-panel" style="padding:24px;">
                <h3 style="margin-bottom:16px;">AI Question Prompter</h3>
                <p style="font-size:12px; color:var(--text-secondary); margin-bottom:16px;">Rancang draf soal kuis HOTS baru secara instan memanfaatkan kecerdasan generatif lokal berbasis aturan.</p>
                
                <div class="auth-form-group">
                    <label>Masukkan Topik / Kata Kunci Soal</label>
                    <input type="text" id="ai-topic-keyword" class="auth-input" placeholder="contoh: looping c++, subnetting IP, cpu cache" required>
                </div>
                
                <div class="auth-form-group">
                    <label>Tipe Pertanyaan</label>
                    <select id="ai-question-type" class="auth-input">
                        <option value="multiple-choice">Pilihan Ganda (HOTS)</option>
                        <option value="essay">Uraian / Essay (AI Graded)</option>
                    </select>
                </div>
                
                <div class="auth-form-group" style="margin-bottom:24px;">
                    <label>Tingkat Kognitif (Bloom Taxonomies)</label>
                    <select id="ai-cognitive-level" class="auth-input">
                        <option value="C4">C4 - Menganalisis (Analysis)</option>
                        <option value="C5">C5 - Mengevaluasi (Evaluation)</option>
                        <option value="C6">C6 - Menciptakan (Synthesis/Creation)</option>
                    </select>
                </div>
                
                <button class="btn btn-primary btn-glow" id="btn-trigger-ai-gen" style="width:100%;">
                    <i data-lucide="sparkles"></i>
                    <span>Generate by AI Heuristics</span>
                </button>
            </div>
            
            <!-- Output Draft Preview -->
            <div class="glass-panel" style="padding:24px;" id="ai-generator-output-card">
                <div style="text-align:center; padding:60px 20px; color:var(--text-muted);" id="ai-gen-empty-state">
                    <i data-lucide="bot" style="width:48px; height:48px; margin:0 auto 16px; opacity:0.3; display:block;"></i>
                    <p>Silakan isi parameter di sebelah kiri lalu klik tombol **Generate** untuk memicu model AI.</p>
                </div>
            </div>
        </div>
    `;

    lucide.createIcons();

    const genBtn = document.getElementById("btn-trigger-ai-gen");
    if (genBtn) {
        genBtn.onclick = () => {
            const keyword = document.getElementById("ai-topic-keyword").value.trim();
            const type = document.getElementById("ai-question-type").value;
            const cogLevel = document.getElementById("ai-cognitive-level").value;

            if (!keyword) {
                alert("Masukkan kata kunci topik terlebih dahulu.");
                return;
            }

            genBtn.disabled = true;
            genBtn.innerHTML = `<i data-lucide="loader" class="spin-icon"></i> <span>Sedang Berpikir (AI Reasoning)...</span>`;
            lucide.createIcons();

            // Display loading process logs in output panel for premium immersive feeling
            const outputCard = document.getElementById("ai-generator-output-card");
            outputCard.innerHTML = `
                <div style="font-family: monospace; font-size:11.5px; line-height: 1.7; color: var(--accent-teal); padding: 12px; background: rgba(0,0,0,0.2); border-radius: 8px;">
                    <div>[system] Inisialisasi Heuristic Prompt Engine...</div>
                    <div style="margin-top:4px;">[process] Scanning local database context for keyword: "${keyword}"</div>
                    <div style="margin-top:4px;">[process] Aligning Cognitive Levels: ${cogLevel}...</div>
                    <div style="margin-top:4px;">[process] Synthesizing question template format: "${type}"...</div>
                    <div style="margin-top:4px; color:var(--accent-purple);">[model-weights] Generating question text, options, and explanation feedback...</div>
                </div>
            `;

            setTimeout(() => {
                const questionDraft = runAIGeneratorHeuristics(keyword, type, cogLevel);
                generatedQuestionDraft = questionDraft;

                // Render Generated result
                outputCard.innerHTML = `
                    <div style="border: 1px dashed var(--accent-teal); padding:16px; border-radius:8px; margin-bottom:16px; background:rgba(20, 184, 166, 0.02)">
                        <div class="flex-space" style="margin-bottom:12px;">
                            <span class="quiz-info-badge" style="background:rgba(20, 184, 166, 0.1); color:var(--accent-teal); margin:0;">AI Hasil: ${questionDraft.category}</span>
                            <span class="badge-new" style="background:var(--accent-purple); font-size:10px;">DRAF SOAL</span>
                        </div>
                        
                        <h4 style="font-size:14px; margin-bottom:12px; line-height:1.5;">${questionDraft.question}</h4>
                        
                        ${questionDraft.type === "multiple-choice" ? `
                            <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:16px;">
                                ${questionDraft.options.map((opt, oIdx) => `
                                    <div style="padding:8px 12px; border-radius:6px; background:var(--bg-input); font-size:12.5px; border:1px solid ${opt.isCorrect ? 'var(--accent-teal)' : 'var(--border-color)'}">
                                        <strong>${["A", "B", "C", "D"][oIdx]}.</strong> ${opt.text} ${opt.isCorrect ? '<span style="color:var(--accent-teal); font-weight:700; float:right;">(BENAR)</span>' : ''}
                                    </div>
                                `).join('')}
                            </div>
                        ` : `
                            <div style="padding:10px; background:var(--bg-input); border-radius:6px; font-size:12.5px; margin-bottom:16px;">
                                <strong>Kata Kunci Penilaian AI (Essay):</strong><br>
                                <span style="color:var(--accent-teal);">${questionDraft.keywords.join(', ')}</span>
                            </div>
                        `}
                        
                        <div style="font-size:12px; color:var(--text-secondary); background:rgba(0,0,0,0.1); padding:10px; border-radius:6px;">
                            <strong>Pembahasan Jawaban:</strong><br>
                            ${questionDraft.explanation}
                        </div>
                    </div>
                    
                    <button class="btn btn-primary btn-glow" id="btn-save-ai-question" style="width:100%;">
                        <i data-lucide="plus-circle"></i>
                        <span>Tambahkan ke Bank Soal Aktif</span>
                    </button>
                `;
                lucide.createIcons();

                // Save button listener
                const saveBtn = document.getElementById("btn-save-ai-question");
                if (saveBtn) {
                    saveBtn.onclick = () => {
                        let activeQuestions = JSON.parse(localStorage.getItem("eduai_kuis_soal") || "[]");
                        const newQuizId = activeQuestions.length + 1;
                        
                        // Set generated draft ID
                        generatedQuestionDraft.id = newQuizId;
                        activeQuestions.push(generatedQuestionDraft);
                        
                        localStorage.setItem("eduai_kuis_soal", JSON.stringify(activeQuestions));
                        addNotification("Soal Kuis Bertambah", `Soal baru buatan AI tentang "${keyword}" ditambahkan ke bank soal.`, "success");
                        
                        alert("Soal berhasil disimpan ke bank soal!");
                        renderDashboardLayout();
                    };
                }

                // Reset prompt button states
                genBtn.disabled = false;
                genBtn.innerHTML = `<i data-lucide="sparkles"></i> <span>Generate by AI Heuristics</span>`;
                lucide.createIcons();

            }, 1500);
        };
    }
}

// Generate heuristic question texts depending on keywords and levels
function runAIGeneratorHeuristics(keyword, type, cogLevel) {
    const key = keyword.toLowerCase();
    let questionText = "";
    let options = [];
    let explanation = "";
    let keywords = [];

    if (type === "multiple-choice") {
        if (key.includes("loop") || key.includes("perulangan") || key.includes("cpp")) {
            questionText = `Diberikan potongan kode perulangan C++ berikut:<br><code style='background:rgba(0,0,0,0.2); padding:2px 6px; border-radius:4px; font-family:monospace;'>for(int i = 0; i < 5; i += 2) { cout << i << " "; }</code><br>Apakah output yang dihasilkan oleh baris perintah tersebut dan berapa kali kode di dalam tubuh perulangan dijalankan?`;
            options = [
                { text: "Output: 0 2 4 , perulangan berjalan 3 kali", isCorrect: true },
                { text: "Output: 0 1 2 3 4 , perulangan berjalan 5 kali", isCorrect: false },
                { text: "Output: 0 2 4 6 , perulangan berjalan 4 kali", isCorrect: false },
                { text: "Output: 2 4 , perulangan berjalan 2 kali", isCorrect: false }
            ];
            explanation = "Analisis: Variabel i diinisialisasi 0. Kondisi i < 5 dipenuhi. Langkah i += 2. Iterasi 1: i=0 cetak '0 ', i naik ke 2. Iterasi 2: i=2 cetak '2 ', i naik ke 4. Iterasi 3: i=4 cetak '4 ', i naik ke 6. Iterasi 4: i=6 kondisi i < 5 tidak dipenuhi, keluar. Total perulangan berjalan 3 kali dengan output: 0 2 4.";
        } else if (key.includes("subnetting") || key.includes("jaringan") || key.includes("ip")) {
            questionText = `Sebuah instansi sekolah ingin membagi segmen jaringan laboratorium komputer dengan IP Address <code style='font-family:monospace;'>192.168.10.0/28</code>. Berapakah subnet mask yang tepat dan berapa jumlah komputer host maksimal yang dapat tersambung di subnet tersebut?`;
            options = [
                { text: "Netmask 255.255.255.240 dengan 14 IP host valid", isCorrect: true },
                { text: "Netmask 255.255.255.192 dengan 62 IP host valid", isCorrect: false },
                { text: "Netmask 255.255.255.224 dengan 30 IP host valid", isCorrect: false },
                { text: "Netmask 255.255.255.248 dengan 6 IP host valid", isCorrect: false }
            ];
            explanation = "Analisis: Prefix /28 memiliki subnet mask biner dengan 28 angka 1 dan 4 angka 0. Subnet mask desimalnya adalah 255.255.255.240. Jumlah IP Address total adalah 2^4 = 16. Dikurangi 2 (Network ID dan Broadcast ID) menghasilkan 14 IP host valid.";
        } else {
            // Generic fallback MCQ
            questionText = `Dalam materi dasar rekayasa Informatika seputar konsep "${keyword}", manakah pernyataan yang paling merefleksikan pilar Computational Thinking Abstraksi?`;
            options = [
                { text: "Mengabaikan detail teknis yang tidak esensial untuk memusatkan perhatian pada pola umum logika proses.", isCorrect: true },
                { text: "Memecah komponen program utama menjadi 5 sub-fungsi mandiri yang lebih kecil.", isCorrect: false },
                { text: "Mengurutkan rangkaian operasi program secara linier dari baris awal ke akhir.", isCorrect: false },
                { text: "Mencari kesamaan visual dan fungsional antara modul saat ini dan modul lama.", isCorrect: false }
            ];
            explanation = `Analisis: Pilar Abstraksi berfokus pada eliminasi informasi atau kerumitan detail yang tidak penting untuk memusatkan konsentrasi pada prinsip esensial pemecahan masalah terkait topik ${keyword}.`;
        }
    } else {
        // Essay Questions Heuristics
        if (key.includes("loop") || key.includes("perulangan") || key.includes("cpp")) {
            questionText = `Jelaskan perbedaan mendasar penggunaan perulangan 'for' dan perulangan 'while' di dalam bahasa C++. Berikan contoh potongan kode program dari masing-masing perulangan tersebut dan jelaskan dekomposisi variabel di dalamnya!`;
            keywords = ["for", "while", "kondisi", "inisialisasi", "increment", "loop", "dekomposisi", "int", "cout", "variabel"];
            explanation = "Analisis Kunci Essay: 1) Perulangan 'for' digunakan ketika jumlah perulangan sudah diketahui pasti (ada inisialisasi, syarat batas, dan increment satu baris). 2) Perulangan 'while' digunakan jika perulangan bergantung pada kondisi boolean tertentu yang belum pasti jumlah iterasinya. 3) Contoh program menyertakan variabel kontrol/counter bertipe data integer (misal int i = 0).";
        } else if (key.includes("subnetting") || key.includes("jaringan") || key.includes("ip")) {
            questionText = `Rancanglah sebuah rencana alokasi IP Address di lab SMK menggunakan teknik subnetting. Jika sekolah memiliki IP utama 192.168.1.0/24 dan ingin membagi menjadi 4 sub-jaringan untuk TKJ, RPL, Multimedia, dan Administrasi, berapakah pembagian prefix CIDR yang tepat dan jelaskan alasannya!`;
            keywords = ["subnetting", "cidr", "prefix", "host", "/26", "255.255.255.192", "ip address", "network", "broadcast", "alokasi"];
            explanation = "Analisis Kunci Essay: 1) Jaringan utama 192.168.1.0/24 memiliki total 256 IP. 2) Dibagi menjadi 4 sub-jaringan setara membutuhkan alokasi 256 / 4 = 64 IP per subnet. 3) Kapasitas 64 IP sesuai dengan prefix /26 (subnet mask 255.255.255.192). 4) Sub-jaringan yang terbentuk: 192.168.1.0/26, 192.168.1.64/26, 192.168.1.128/26, dan 192.168.1.192/26.";
        } else {
            // Generic Essay
            questionText = `Bagaimanakah Anda mengimplementasikan salah satu pilar Computational Thinking pada pembelajaran materi "${keyword}"? Jelaskan langkah pemecahan masalahnya dan sertakan rancangan algoritma singkatnya!`;
            keywords = ["computational thinking", "dekomposisi", "abstraksi", "algoritma", "pola", keyword, "solusi", "proses", "sistem", "analisis"];
            explanation = `Analisis Kunci Essay: Harus mencakup penjelasan minimal satu dari 4 pilar CT (misal: dekomposisi topik ${keyword}), merancang langkah logis secara berurutan (algoritma), dan menyajikan visualisasi solusi masalah.`;
        }
    }

    return {
        id: 0, // set dynamically on save
        type,
        category: `${keyword.substring(0, 15).toUpperCase()} (${cogLevel} - AI Gen)`,
        question: questionText,
        options,
        keywords,
        explanation
    };
}
