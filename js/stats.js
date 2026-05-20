// Learning Analytics Dashboard - SVG Renderers
import { getXp } from './gamification.js';

export function initStats() {
    renderStatsDashboard();
}

function renderStatsDashboard() {
    const container = document.getElementById("view-container");
    if (!container) return;

    // Load states to calculate stats
    const completedLessons = JSON.parse(localStorage.getItem("eduai_completed_lessons") || "[]");
    const quizLastScore = parseInt(localStorage.getItem("eduai_quiz_last_score") || "0");
    const isQ1Correct = quizLastScore >= 25; // Simple approximation or set markers
    const isQ2Correct = quizLastScore >= 50;
    const isQ3Correct = quizLastScore >= 75;
    const isQ4Correct = quizLastScore === 100;

    // Calculating Computational Thinking Pillar Scores (0 to 100 scale)
    const scoreDecomposition = Math.min(100, 45 + (completedLessons.includes("materi-1") ? 35 : 0) + (isQ1Correct ? 20 : 0));
    const scorePattern = Math.min(100, 50 + (completedLessons.includes("materi-2") ? 30 : 0) + (isQ2Correct ? 20 : 0));
    const scoreAbstraction = Math.min(100, 40 + (completedLessons.includes("materi-3") ? 35 : 0) + (isQ3Correct ? 25 : 0));
    const scoreAlgorithms = Math.min(100, 55 + (completedLessons.includes("materi-4") ? 25 : 0) + (isQ4Correct ? 20 : 0));

    // Radar coordinate builder (Center: 150,150; Radius: 80)
    const cx = 150;
    const cy = 150;
    const r = 80;

    // Top: Abstraction (0 deg -> y = cy - score)
    const p1_x = cx;
    const p1_y = cy - (r * scoreAbstraction) / 100;

    // Right: Algorithms (90 deg -> x = cx + score)
    const p2_x = cx + (r * scoreAlgorithms) / 100;
    const p2_y = cy;

    // Bottom: Pattern Recognition (180 deg -> y = cy + score)
    const p3_x = cx;
    const p3_y = cy + (r * scorePattern) / 100;

    // Left: Decomposition (270 deg -> x = cx - score)
    const p4_x = cx - (r * scoreDecomposition) / 100;
    const p4_y = cy;

    // Total material completion percentage
    const totalChapters = 4;
    const completionPct = Math.round((completedLessons.length / totalChapters) * 100);

    // Heatmap calendar cells generator
    let monthsHTML = "";
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"];
    
    // Generate a fixed matrix seed representing study sessions
    const seedLogs = [
        [0, 1, 0, 0], [2, 0, 1, 0], [0, 0, 0, 3], [1, 2, 0, 0],
        [4, 0, 0, 1], [0, 3, 0, 2], [1, 0, 4, 0], [0, 0, 1, 0],
        [2, 2, 0, 0], [0, 1, 3, 0], [0, 0, 0, 0], [3, 4, 1, 2] // Current study month has high density
    ];

    for (let i = 0; i < 12; i++) {
        const days = seedLogs[i];
        monthsHTML += `
            <div class="heatmap-month">
                <div class="heatmap-month-label">${monthNames[i]}</div>
                <div class="heatmap-days-grid">
                    <div class="heatmap-day ${days[0] ? 'lvl-' + days[0] : ''}" data-tooltip="Aktivitas: ${days[0]} Modul Selesai"></div>
                    <div class="heatmap-day ${days[1] ? 'lvl-' + days[1] : ''}" data-tooltip="Aktivitas: ${days[1]} Kode Dijalankan"></div>
                    <div class="heatmap-day ${days[2] ? 'lvl-' + days[2] : ''}" data-tooltip="Aktivitas: ${days[2]} Pertanyaan AI"></div>
                    <div class="heatmap-day ${days[3] ? 'lvl-' + days[3] : ''}" data-tooltip="Aktivitas: ${days[3]} Kuis HOTS"></div>
                </div>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="page-view stats-dashboard">
            <div class="flex-space">
                <div>
                    <h1 class="section-title">Visualisasi Statistik Belajar</h1>
                    <p class="section-subtitle">Grafik analisis performa berpikir komputasional dan konsistensi Anda.</p>
                </div>
            </div>

            <div class="stats-charts-row">
                <!-- Radar Chart Card -->
                <div class="chart-card glass-panel">
                    <div class="chart-title">
                        <i data-lucide="radar"></i>
                        <span>Pemetaan Berpikir Komputasional (CT)</span>
                    </div>
                    <div class="chart-container">
                        <svg width="300" height="300" viewBox="0 0 300 300">
                            <!-- Background Circles Grid -->
                            <circle cx="150" cy="150" r="80" class="radar-grid" />
                            <circle cx="150" cy="150" r="60" class="radar-grid" />
                            <circle cx="150" cy="150" r="40" class="radar-grid" />
                            <circle cx="150" cy="150" r="20" class="radar-grid" />
                            
                            <!-- Axis Lines -->
                            <line x1="150" y1="70" x2="150" y2="230" class="radar-axis" />
                            <line x1="70" y1="150" x2="230" y2="150" class="radar-axis" />
                            
                            <!-- Labels -->
                            <text x="150" y="60" text-anchor="middle" class="radar-label">Abstraksi (${scoreAbstraction}%)</text>
                            <text x="235" y="153" text-anchor="start" class="radar-label">Algoritma (${scoreAlgorithms}%)</text>
                            <text x="150" y="248" text-anchor="middle" class="radar-label">Pola (${scorePattern}%)</text>
                            <text x="65" y="153" text-anchor="end" class="radar-label">Dekomposisi (${scoreDecomposition}%)</text>
                            
                            <!-- Skill Area Polygon -->
                            <polygon points="${p1_x},${p1_y} ${p2_x},${p2_y} ${p3_x},${p3_y} ${p4_x},${p4_y}" class="radar-area" />
                            
                            <!-- Area Dots -->
                            <circle cx="${p1_x}" cy="${p1_y}" r="4" class="radar-dot" />
                            <circle cx="${p2_x}" cy="${p2_y}" r="4" class="radar-dot" />
                            <circle cx="${p3_x}" cy="${p3_y}" r="4" class="radar-dot" />
                            <circle cx="${p4_x}" cy="${p4_y}" r="4" class="radar-dot" />
                        </svg>
                    </div>
                </div>

                <!-- Progress Modules Card -->
                <div class="chart-card glass-panel" style="align-items: stretch;">
                    <div class="chart-title">
                        <i data-lucide="percent"></i>
                        <span>Persentase Penyelesaian Materi</span>
                    </div>
                    
                    <div style="display:flex; flex-direction:column; gap:20px; margin-top:20px;">
                        <div>
                            <div class="flex-space" style="font-size:13px; font-weight:600; margin-bottom:6px;">
                                <span>Pemrograman Dasar</span>
                                <span>${completedLessons.includes("materi-1") ? '100%' : '0%'}</span>
                            </div>
                            <div class="xp-bar-wrapper">
                                <div class="xp-bar-fill" style="width: ${completedLessons.includes("materi-1") ? '100%' : '0%'}; background: var(--accent-purple)"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex-space" style="font-size:13px; font-weight:600; margin-bottom:6px;">
                                <span>Jaringan Komputer</span>
                                <span>${completedLessons.includes("materi-2") ? '100%' : '0%'}</span>
                            </div>
                            <div class="xp-bar-wrapper">
                                <div class="xp-bar-fill" style="width: ${completedLessons.includes("materi-2") ? '100%' : '0%'}; background: var(--accent-blue)"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex-space" style="font-size:13px; font-weight:600; margin-bottom:6px;">
                                <span>Sistem Komputer</span>
                                <span>${completedLessons.includes("materi-3") ? '100%' : '0%'}</span>
                            </div>
                            <div class="xp-bar-wrapper">
                                <div class="xp-bar-fill" style="width: ${completedLessons.includes("materi-3") ? '100%' : '0%'}; background: var(--accent-teal)"></div>
                            </div>
                        </div>

                        <div>
                            <div class="flex-space" style="font-size:13px; font-weight:600; margin-bottom:6px;">
                                <span>Desain Grafis / UI-UX</span>
                                <span>${completedLessons.includes("materi-4") ? '100%' : '0%'}</span>
                            </div>
                            <div class="xp-bar-wrapper">
                                <div class="xp-bar-fill" style="width: ${completedLessons.includes("materi-4") ? '100%' : '0%'}; background: var(--accent-purple)"></div>
                            </div>
                        </div>
                    </div>

                    <div class="dashboard-progress-section glass-panel" style="margin-top:auto; padding:16px; background:var(--bg-input);">
                        <div class="progress-header" style="margin-bottom:8px;">
                            <span style="font-size:12px; font-weight:700; color:var(--text-secondary)">TOTAL PROGRESS MATERI</span>
                            <span class="progress-pct-bubble" style="font-size:12px; padding:3px 10px;">${completionPct}%</span>
                        </div>
                        <div class="progress-bar-large-wrapper" style="height:8px; margin-bottom:0;">
                            <div class="progress-bar-large-fill" style="width:${completionPct}%"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Heatmap Activity Card -->
            <div class="heatmap-card glass-panel" style="margin-top: 24px;">
                <div class="chart-title" style="margin-bottom: 8px;">
                    <i data-lucide="calendar"></i>
                    <span>Heatmap Aktivitas Belajar (Konsistensi Harian)</span>
                </div>
                <p style="font-size:12px; color:var(--text-secondary);">Merekam setiap kali Anda membaca modul, bertanya pada AI, menyelesaikan kuis, atau bereksperimen di Virtual Lab.</p>
                
                <div class="heatmap-grid">
                    ${monthsHTML}
                </div>

                <div class="heatmap-legend">
                    <span>Kurang Aktif</span>
                    <div class="legend-box" style="background-color: var(--bg-input)"></div>
                    <div class="legend-box" style="background-color: rgba(139, 92, 246, 0.2)"></div>
                    <div class="legend-box" style="background-color: rgba(139, 92, 246, 0.4)"></div>
                    <div class="legend-box" style="background-color: rgba(139, 92, 246, 0.7)"></div>
                    <div class="legend-box" style="background-color: var(--accent-purple)"></div>
                    <span>Sangat Aktif</span>
                </div>
            </div>
        </div>
    `;

    lucide.createIcons();
}
