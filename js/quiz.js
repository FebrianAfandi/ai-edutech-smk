// HOTS Quiz Engine with Timer, Scoring, and Adaptive Recommendations & AI Essay Grader
import { kuisSoal } from './data.js';
import { addXp, unlockBadge, completeQuest } from './gamification.js';

let activeQuizType = "mc"; // "mc" (Multiple Choice) or "essay"
let currentQuestionIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = 30; // 30 seconds per PG question
let answersHistory = []; // Tracks which questions were correct/incorrect for analytics

export function initQuiz() {
    renderWelcomeScreen();
}

function renderWelcomeScreen() {
    const container = document.getElementById("view-container");
    if (!container) return;

    container.innerHTML = `
        <div class="page-view">
            <div class="flex-space">
                <div>
                    <h1 class="section-title">Kuis HOTS & AI Essay Grader</h1>
                    <p class="section-subtitle">Uji kemampuan analitis Anda dengan evaluasi adaptif pilihan ganda dan penilaian esai cerdas.</p>
                </div>
            </div>
            
            <div class="quiz-welcome-panel glass-panel">
                <i data-lucide="brain-circuit"></i>
                <h2>Pilih Mode Evaluasi Belajar</h2>
                <p>Format kuis dirancang berdasarkan tingkat kognitif taksonomi Bloom (C4-C6) untuk melatih Computational Thinking siswa SMK.</p>
                
                <div class="quiz-selection-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin:24px 0; width:100%;">
                    <!-- Multiple Choice Card -->
                    <div class="quiz-mode-card glass-panel glass-panel-hover active" id="mode-card-mc" style="cursor:pointer; padding:20px; text-align:left; border: 2px solid var(--accent-purple);">
                        <div class="flex-space" style="margin-bottom:12px;">
                            <i data-lucide="list-checks" style="color:var(--accent-purple); width:28px; height:28px;"></i>
                            <span class="badge-new" style="background:var(--accent-purple)">30 Detik/Soal</span>
                        </div>
                        <h3>Pilihan Ganda HOTS</h3>
                        <p style="font-size:12.5px; color:var(--text-secondary); margin-top:8px;">4 Soal analitis tingkat C4-C5 seputar Pemrograman, Jaringan, CPU, dan Desain Web.</p>
                    </div>
                    
                    <!-- Essay Card -->
                    <div class="quiz-mode-card glass-panel glass-panel-hover" id="mode-card-essay" style="cursor:pointer; padding:20px; text-align:left; border: 2px solid transparent;">
                        <div class="flex-space" style="margin-bottom:12px;">
                            <i data-lucide="sparkles" style="color:var(--accent-teal); width:28px; height:28px;"></i>
                            <span class="badge-new" style="background:var(--accent-teal)">AI EVALUATOR</span>
                        </div>
                        <h3>Uraian (AI Essay Grader)</h3>
                        <p style="font-size:12.5px; color:var(--text-secondary); margin-top:8px;">Soal studi kasus C6 (Menciptakan). Tulis deskripsi kode C++ Anda dan dinilai langsung oleh AI NLP.</p>
                    </div>
                </div>
                
                <button class="btn btn-primary btn-glow" id="start-quiz-btn" style="padding: 12px 32px; font-size:15px;">Mulai Evaluasi</button>
            </div>
        </div>
    `;
    
    lucide.createIcons();
    
    // Switch Mode listener
    const cardMc = document.getElementById("mode-card-mc");
    const cardEssay = document.getElementById("mode-card-essay");
    
    if (cardMc && cardEssay) {
        cardMc.onclick = () => {
            activeQuizType = "mc";
            cardMc.style.borderColor = "var(--accent-purple)";
            cardEssay.style.borderColor = "transparent";
            cardMc.classList.add("active");
            cardEssay.classList.remove("active");
        };
        
        cardEssay.onclick = () => {
            activeQuizType = "essay";
            cardEssay.style.borderColor = "var(--accent-teal)";
            cardMc.style.borderColor = "transparent";
            cardEssay.classList.add("active");
            cardMc.classList.remove("active");
        };
    }
    
    document.getElementById("start-quiz-btn").onclick = () => {
        if (activeQuizType === "mc") {
            startQuizMC();
        } else {
            startQuizEssay();
        }
    };
}

// --- PILIHAN GANDA (MC) ENGINE ---
function startQuizMC() {
    currentQuestionIndex = 0;
    score = 0;
    answersHistory = [];
    renderActiveQuestionMC();
}

function renderActiveQuestionMC() {
    const container = document.getElementById("view-container");
    if (!container) return;

    // Filter MC questions
    const mcQuestions = kuisSoal.filter(q => q.type === "multiple-choice");
    const question = mcQuestions[currentQuestionIndex];
    const totalQuestions = mcQuestions.length;
    const progressPct = ((currentQuestionIndex) / totalQuestions) * 100;

    container.innerHTML = `
        <div class="page-view">
            <div class="flex-space">
                <div>
                    <h1 class="section-title">Evaluasi Kognitif Kuis</h1>
                    <p class="section-subtitle">Analisis sistem dan rancang jawaban yang paling logis.</p>
                </div>
            </div>
            
            <div class="quiz-active-card glass-panel">
                <div class="quiz-meta-header">
                    <span class="quiz-info-badge">${question.category}</span>
                    <span class="quiz-info-badge">Soal ${currentQuestionIndex + 1} dari ${totalQuestions}</span>
                    <div class="quiz-timer-box" id="quiz-timer">
                        <i data-lucide="clock"></i>
                        <span>30s</span>
                    </div>
                </div>
                
                <div class="quiz-progress-bar-wrapper">
                    <div class="quiz-progress-bar-fill" style="width: ${progressPct}%"></div>
                </div>
                
                <div class="quiz-question-box">
                    <h3>${question.question}</h3>
                </div>
                
                <div class="quiz-options-list">
                    ${question.options.map((opt, idx) => {
                        const prefixes = ["A", "B", "C", "D"];
                        return `
                            <button class="quiz-option-btn" data-index="${idx}">
                                <span class="option-prefix">${prefixes[idx]}</span>
                                <span>${opt.text}</span>
                            </button>
                        `;
                    }).join('')}
                </div>
                
                <div id="quiz-feedback-container"></div>
                
                <div class="flex-space" style="justify-content: flex-end; margin-top:20px;">
                    <button class="btn btn-primary hidden" id="quiz-next-btn">
                        <span>Lanjut</span>
                        <i data-lucide="arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    lucide.createIcons();
    
    // Start Timer
    startTimer();
    
    // Attach choice actions
    const optionButtons = document.querySelectorAll(".quiz-option-btn");
    optionButtons.forEach(btn => {
        btn.onclick = () => {
            handleAnswerMC(parseInt(btn.getAttribute("data-index")));
        };
    });
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    const timerBox = document.getElementById("quiz-timer");
    const timerText = timerBox ? timerBox.querySelector("span") : null;
    
    if (timerText) timerText.textContent = `${timeLeft}s`;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        if (timerText) timerText.textContent = `${timeLeft}s`;
        
        if (timeLeft <= 10 && timerBox) {
            timerBox.classList.add("warning");
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleAnswerMC(-1); // Timeout, counts as incorrect
        }
    }, 1000);
}

function handleAnswerMC(selectedIndex) {
    clearInterval(timerInterval);
    
    const mcQuestions = kuisSoal.filter(q => q.type === "multiple-choice");
    const question = mcQuestions[currentQuestionIndex];
    const optionButtons = document.querySelectorAll(".quiz-option-btn");
    const feedbackContainer = document.getElementById("quiz-feedback-container");
    const nextBtn = document.getElementById("quiz-next-btn");
    
    // Disable all options
    optionButtons.forEach(btn => {
        btn.disabled = true;
        const optIdx = parseInt(btn.getAttribute("data-index"));
        
        if (question.options[optIdx].isCorrect) {
            btn.classList.add("correct");
        }
        if (optIdx === selectedIndex && !question.options[optIdx].isCorrect) {
            btn.classList.add("wrong");
        }
    });
    
    const isCorrect = selectedIndex !== -1 && question.options[selectedIndex].isCorrect;
    
    if (isCorrect) {
        score += 25; // 25 XP per correct answer (max 100)
        answersHistory.push({ id: question.id, correct: true, category: question.category });
        addXp(25, `Kuis HOTS: Jawaban Benar`);
    } else {
        answersHistory.push({ id: question.id, correct: false, category: question.category });
    }
    
    // Display Feedback
    if (feedbackContainer) {
        feedbackContainer.innerHTML = `
            <div class="quiz-feedback-box ${isCorrect ? 'correct' : 'incorrect'}">
                <div class="feedback-title">
                    <i data-lucide="${isCorrect ? 'check-circle' : 'alert-circle'}"></i>
                    <span>${isCorrect ? 'Analisis Jawaban Tepat' : 'Analisis Jawaban Kurang Tepat'}</span>
                </div>
                <div class="feedback-desc">
                    ${question.explanation}
                </div>
            </div>
        `;
        lucide.createIcons();
    }
    
    // Show Next Button
    if (nextBtn) {
        nextBtn.classList.remove("hidden");
        nextBtn.onclick = () => {
            currentQuestionIndex++;
            if (currentQuestionIndex < mcQuestions.length) {
                renderActiveQuestionMC();
            } else {
                renderResultsScreenMC();
            }
        };
    }
}

function renderResultsScreenMC() {
    const container = document.getElementById("view-container");
    if (!container) return;
    
    const finalScore = score;
    const isPerfect = finalScore === 100;
    
    // Save quiz results locally for adaptive learning recommendations
    localStorage.setItem("eduai_quiz_last_score", finalScore.toString());
    
    // Determine weak topics for adaptive feedback
    let weakTopics = [];
    answersHistory.forEach(history => {
        if (!history.correct) {
            weakTopics.push(history.category.split(" (")[0]);
        }
    });
    
    localStorage.setItem("eduai_weak_topics", JSON.stringify(weakTopics));
    
    // Sync to teacher profile metrics
    saveStudentProgressToStorage("mc", finalScore);

    // Badge Unlocks Checks
    if (isPerfect) {
        unlockBadge("badge-quiz");
        completeQuest("quest-quiz");
    }

    // Adaptive Recommendation HTML block
    let recommendationHTML = "";
    if (weakTopics.length > 0) {
        recommendationHTML = `
            <div class="adaptive-recom-card-quiz">
                <div class="recom-quiz-title">
                    <i data-lucide="info"></i>
                    <span>Rekomendasi Adaptif AI untuk Anda</span>
                </div>
                <p class="recom-quiz-desc">Berdasarkan pola kesalahan kuis, sistem mendeteksi kelemahan pada materi: <strong>${weakTopics.join(', ')}</strong>. Disarankan untuk berdiskusi dengan AI Chat Simulator atau membuka modul terkait.</p>
            </div>
        `;
    } else {
        recommendationHTML = `
            <div class="adaptive-recom-card-quiz" style="border-color: rgba(20, 184, 166, 0.25); background: rgba(20, 184, 166, 0.04)">
                <div class="recom-quiz-title" style="color: var(--accent-teal)">
                    <i data-lucide="sparkles"></i>
                    <span>Analisis Kompetensi Unggul</span>
                </div>
                <p class="recom-quiz-desc" style="color: var(--text-primary)">Luar biasa! Anda telah menguasai seluruh konsep Computational Thinking di kurikulum Informatika ini. Cobalah kembangkan proyek web Anda di <strong>Virtual Code Lab</strong>.</p>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="page-view">
            <div class="flex-space">
                <div>
                    <h1 class="section-title">Hasil Evaluasi Kuis</h1>
                    <p class="section-subtitle">Grafik analisis performa berpikir komputasional siswa.</p>
                </div>
            </div>
            
            <div class="quiz-results-panel glass-panel">
                <div class="results-graphic">
                    <svg width="140" height="140" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" stroke="var(--border-color)" stroke-width="8" fill="none" />
                        <circle cx="50" cy="50" r="40" stroke="var(--accent-purple)" stroke-width="8" fill="none" 
                            stroke-dasharray="251.2" 
                            stroke-dashoffset="${251.2 - (251.2 * finalScore) / 100}" 
                            stroke-linecap="round"
                            transform="rotate(-90 50 50)" />
                    </svg>
                    <div class="results-score-text">
                        ${finalScore}
                        <small>Skor</small>
                    </div>
                </div>
                
                <h3 class="results-feedback-eval">
                    ${isPerfect ? 'Performa Berpikir Sempurna!' : finalScore >= 50 ? 'Kerja Bagus, Terus Tingkatkan!' : 'Ayo Belajar Lagi!'}
                </h3>
                
                <p class="results-eval-desc">Anda menjawab dengan benar sebanyak <strong>${finalScore / 25}</strong> dari 4 soal HOTS.</p>
                
                ${recommendationHTML}
                
                <div class="results-actions">
                    <button class="btn btn-secondary" id="quiz-back-btn">Kembali ke Menu</button>
                    <button class="btn btn-primary" id="quiz-stats-btn">Lihat Statistik Belajar</button>
                </div>
            </div>
        </div>
    `;
    
    lucide.createIcons();
    
    document.getElementById("quiz-back-btn").onclick = () => {
        renderWelcomeScreen();
    };
    
    document.getElementById("quiz-stats-btn").onclick = () => {
        window.location.hash = "#/stats";
    };
}

// --- ESSAY (AI EVALUATOR) ENGINE ---
function startQuizEssay() {
    currentQuestionIndex = 0;
    renderActiveQuestionEssay();
}

function renderActiveQuestionEssay() {
    const container = document.getElementById("view-container");
    if (!container) return;

    // Filter Essay questions
    const essayQuestions = kuisSoal.filter(q => q.type === "essay");
    const question = essayQuestions[currentQuestionIndex];
    const totalQuestions = essayQuestions.length;

    container.innerHTML = `
        <div class="page-view">
            <div class="flex-space">
                <div>
                    <h1 class="section-title">AI Essay Grader (Uraian HOTS)</h1>
                    <p class="section-subtitle">Evaluasi pemahaman konsep rekayasa komputasi dan implementasi algoritma.</p>
                </div>
            </div>
            
            <div class="quiz-active-card glass-panel" style="max-width: 800px; margin: 0 auto;">
                <div class="quiz-meta-header">
                    <span class="quiz-info-badge" style="background: rgba(20, 184, 166, 0.1); border-color: rgba(20, 184, 166, 0.2); color: var(--accent-teal);">${question.category}</span>
                    <span class="quiz-info-badge">Soal ${currentQuestionIndex + 1} dari ${totalQuestions}</span>
                    <div class="quiz-timer-box" style="border-color: rgba(20, 184, 166, 0.25);">
                        <i data-lucide="sparkles" style="color: var(--accent-teal);"></i>
                        <span style="color: var(--accent-teal);">AI Evaluator</span>
                    </div>
                </div>
                
                <div class="quiz-question-box" style="margin: 24px 0 16px;">
                    <h3 style="font-size:16.5px; line-height: 1.6;">${question.question}</h3>
                </div>
                
                <div class="auth-form-group" style="margin-bottom: 20px;">
                    <label for="essay-answer-input" style="font-weight: 600; font-size:13px; display:block; margin-bottom:8px;">Jawaban Anda (Penjelasan & Blok Kode Program):</label>
                    <textarea id="essay-answer-input" class="auth-input" style="min-height: 220px; font-family: 'Consolas', monospace; font-size: 13.5px; line-height: 1.6; padding: 16px; background: var(--bg-input); border-color: var(--border-color); resize: vertical;" placeholder="Tuliskan jawaban Anda di sini...
Contoh sintaks C++:
#include <iostream>
int main() { ... }"></textarea>
                </div>
                
                <div id="essay-ai-feedback-container"></div>
                
                <div class="flex-space" style="justify-content: flex-end; margin-top:20px; gap: 12px;">
                    <button class="btn btn-secondary" id="essay-back-welcome-btn">Kembali</button>
                    <button class="btn btn-primary btn-glow" id="essay-evaluate-btn">
                        <i data-lucide="sparkles"></i>
                        <span>Evaluasi Jawaban AI</span>
                    </button>
                    <button class="btn btn-primary hidden" id="essay-next-btn">Selesai</button>
                </div>
            </div>
        </div>
    `;
    
    lucide.createIcons();
    
    document.getElementById("essay-back-welcome-btn").onclick = () => {
        renderWelcomeScreen();
    };

    const evaluateBtn = document.getElementById("essay-evaluate-btn");
    const nextBtn = document.getElementById("essay-next-btn");
    
    evaluateBtn.onclick = () => {
        const studentAnswer = document.getElementById("essay-answer-input").value.trim();
        if (!studentAnswer) {
            alert("Tuliskan jawaban Anda terlebih dahulu.");
            return;
        }
        
        evaluateBtn.disabled = true;
        evaluateBtn.innerHTML = `<i data-lucide="loader" class="spin-icon"></i> <span>Menganalisis Jawaban...</span>`;
        lucide.createIcons();

        // Simulate AI NLP evaluation processing
        setTimeout(() => {
            const result = performAIEssayGrading(studentAnswer, question.keywords);
            
            // Render Feedback
            const feedbackContainer = document.getElementById("essay-ai-feedback-container");
            if (feedbackContainer) {
                feedbackContainer.innerHTML = `
                    <div class="quiz-feedback-box success" style="border-color: rgba(20, 184, 166, 0.25); background: rgba(20, 184, 166, 0.05); margin-top: 24px; padding: 20px;">
                        <div class="feedback-title" style="color: var(--accent-teal); font-size:15px; margin-bottom:12px;">
                            <i data-lucide="bot"></i>
                            <span>Evaluator AI NLP Deskriptif</span>
                        </div>
                        <div class="flex-space" style="margin-bottom: 16px;">
                            <div>
                                <span style="font-size:12px; color:var(--text-secondary);">Skor Akurasi Jawaban</span>
                                <div style="font-size:32px; font-weight:800; color:var(--accent-teal);">${result.score} <span style="font-size:16px; font-weight:400; color:var(--text-secondary);">/ 100</span></div>
                            </div>
                            <div style="text-align: right;">
                                <span style="font-size:12px; color:var(--text-secondary);">Status Hasil</span>
                                <div style="font-weight:700; color:${result.score >= 70 ? 'var(--accent-teal)' : 'var(--accent-purple)'}">${result.status}</div>
                            </div>
                        </div>
                        <div class="feedback-desc" style="color: var(--text-primary); font-size: 13.5px; line-height: 1.6; border-top:1px dashed var(--border-color); padding-top:12px;">
                            <strong>Feedback Kualitatif AI:</strong><br>
                            <p style="margin: 6px 0 14px;">${result.feedback}</p>
                            <strong>Kata Kunci Konseptual Terdeteksi:</strong><br>
                            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
                                ${question.keywords.map(kw => {
                                    const detected = result.detectedKeywords.includes(kw);
                                    return `
                                        <span class="quiz-info-badge" style="margin:0; background:${detected ? 'rgba(20, 184, 166, 0.12)' : 'rgba(255,255,255,0.02)'}; border-color:${detected ? 'var(--accent-teal)' : 'var(--border-color)'}; color:${detected ? 'var(--accent-teal)' : 'var(--text-muted)'}">
                                            ${detected ? '✓' : '✗'} ${kw}
                                        </span>
                                    `;
                                }).join('')}
                            </div>
                            <div style="margin-top:16px; font-size:12px; color:var(--text-secondary); background:rgba(0,0,0,0.1); padding:10px; border-radius:6px;">
                                <strong>Kunci Jawaban Peneliti:</strong><br>
                                ${question.explanation}
                            </div>
                        </div>
                    </div>
                `;
                lucide.createIcons();
            }

            // Grant XP points based on score
            const xpGained = Math.round(result.score * 0.4); // max 40 XP
            addXp(xpGained, `Evaluasi AI Essay (Skor: ${result.score})`);

            // Sync score to teacher metrics database
            saveStudentProgressToStorage("essay", result.score);

            evaluateBtn.classList.add("hidden");
            if (nextBtn) {
                nextBtn.classList.remove("hidden");
                nextBtn.onclick = () => {
                    renderWelcomeScreen();
                };
            }
        }, 1200);
    };
}

function performAIEssayGrading(answer, targetKeywords) {
    const cleaned = answer.toLowerCase();
    
    // 1. Keyword check
    const detectedKeywords = [];
    targetKeywords.forEach(kw => {
        if (cleaned.includes(kw.toLowerCase())) {
            detectedKeywords.push(kw);
        }
    });

    const keywordPct = detectedKeywords.length / targetKeywords.length;
    
    // 2. Score calculation
    let baseScore = Math.round(keywordPct * 60); // Keywords count for 60 points
    
    // Code block check (+20 points)
    let hasCodeBlock = false;
    if (cleaned.includes("for") && (cleaned.includes("cout") || cleaned.includes("printf") || cleaned.includes("print")) && (cleaned.includes("int ") || cleaned.includes("i =") || cleaned.includes("i="))) {
        hasCodeBlock = true;
        baseScore += 20;
    }
    
    // Length / explanation check (+20 points)
    let isDetailed = false;
    if (cleaned.length > 120) {
        isDetailed = true;
        baseScore += 20;
    }

    // Ensure range limits
    const finalScore = Math.min(100, Math.max(0, baseScore));

    // 3. Status selection
    let status = "Kurang Kompeten";
    let feedback = "";
    if (finalScore >= 85) {
        status = "Sangat Kompeten";
        feedback = "Luar biasa! Analisis dekomposisi variabel dan penulisan logika perulangan C++ Anda sudah sangat presisi. Variabel inisialisasi counter dan increment teridentifikasi dengan tepat, serta alur algoritmanya terjelaskan secara logis.";
    } else if (finalScore >= 60) {
        status = "Kompeten";
        feedback = "Kerja bagus. Logika dasar perulangan sudah terlihat, namun Anda perlu menyempurnakan aspek penjelasan dekomposisi variabel atau menjelaskan alur kerjanya dengan lebih runtut. Pastikan sintaks C++ seperti ';' dan variabel counter terdefinisi dengan jelas.";
    } else {
        feedback = "Tanggapan Anda masih terlalu singkat atau belum menyentuh kata kunci penting. Coba jelaskan secara rinci deklarasi perulangan 'for', inisialisasi counter genap dari angka 2, serta batas perulangan hingga 10.";
    }

    return {
        score: finalScore,
        status,
        feedback,
        detectedKeywords
    };
}

// Sync scores to local student performance record
function saveStudentProgressToStorage(type, scoreValue) {
    const user = JSON.parse(localStorage.getItem("eduai_current_user"));
    if (!user || user.role !== "siswa") return;

    let history = JSON.parse(localStorage.getItem("eduai_student_performances") || "[]");
    
    // Check if user entry exists
    let studentRecord = history.find(s => s.username === user.username);
    if (!studentRecord) {
        studentRecord = {
            username: user.username,
            fullName: user.fullName,
            email: user.email,
            quizMcScore: 0,
            quizEssayScore: 0,
            lastActive: new Date().toLocaleDateString("id-ID"),
            modulesReadCount: 0
        };
        history.push(studentRecord);
    }

    if (type === "mc") {
        studentRecord.quizMcScore = Math.max(studentRecord.quizMcScore, scoreValue);
    } else if (type === "essay") {
        studentRecord.quizEssayScore = Math.max(studentRecord.quizEssayScore, scoreValue);
    }

    const completed = JSON.parse(localStorage.getItem("eduai_completed_lessons") || "[]");
    studentRecord.modulesReadCount = completed.length;
    studentRecord.lastActive = new Date().toLocaleDateString("id-ID");

    localStorage.setItem("eduai_student_performances", JSON.stringify(history));
}
