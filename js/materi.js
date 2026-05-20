// Interactive Materi Viewer with CT tags and Video Embeds
import { addXp, unlockBadge, completeQuest } from './gamification.js';

let activeMateriId = "materi-1";
let searchQuery = "";

// Read syllabus dynamically from localStorage (dynamic sync with teacher additions)
function getMateriSyllabus() {
    return JSON.parse(localStorage.getItem("eduai_materi")) || [];
}

export function initMateri() {
    // Reset query on initialization
    searchQuery = "";
    
    // Ensure activeMateriId is valid
    const syllabus = getMateriSyllabus();
    if (syllabus.length > 0 && !syllabus.some(m => m.id === activeMateriId)) {
        activeMateriId = syllabus[0].id;
    }
    
    renderMateriLayout();
}

function renderMateriLayout() {
    const container = document.getElementById("view-container");
    if (!container) return;

    // Load completed materials array
    const completed = JSON.parse(localStorage.getItem("eduai_completed_lessons") || "[]");
    const syllabus = getMateriSyllabus();

    // Filter syllabus by search query
    const filteredSyllabus = syllabus.filter(m => 
        m.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    container.innerHTML = `
        <div class="page-view materi-container">
            <!-- Left Sidebar -->
            <div class="materi-sidebar glass-panel">
                <h3 class="materi-list-title">Daftar Modul</h3>
                
                <!-- Search Bar -->
                <div class="search-bar-container" style="margin-bottom: 16px;">
                    <div class="search-input-wrapper">
                        <i data-lucide="search"></i>
                        <input type="text" class="search-bar-input" id="materi-search-input" value="${searchQuery}" placeholder="Cari bab atau materi...">
                    </div>
                </div>

                <ul class="materi-group" id="materi-menu-list">
                    ${filteredSyllabus.map(m => {
                        const isDone = completed.includes(m.id);
                        const isActive = m.id === activeMateriId;
                        return `
                            <li>
                                <button class="materi-item-btn ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}" data-id="${m.id}">
                                    <i data-lucide="${isActive ? 'book-open' : 'book'}" class="main-icon"></i>
                                    <span>${m.chapter}</span>
                                    <i data-lucide="${isDone ? 'check-circle' : 'circle'}" class="status-icon"></i>
                                </button>
                            </li>
                        `;
                    }).join('')}
                    
                    ${filteredSyllabus.length === 0 ? `
                        <div style="padding: 20px; text-align: center; color: var(--text-secondary); font-size:12.5px;">
                            Tidak menemukan modul yang cocok.
                        </div>
                    ` : ''}
                </ul>
            </div>
            
            <!-- Right Content view -->
            <div class="materi-content-card glass-panel" id="materi-active-content">
                <!-- Content will load dynamically -->
            </div>
        </div>
    `;

    lucide.createIcons();
    
    // Bind search input
    const searchInput = document.getElementById("materi-search-input");
    if (searchInput) {
        searchInput.focus();
        // Place cursor at the end
        const valLength = searchInput.value.length;
        searchInput.setSelectionRange(valLength, valLength);

        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            // Filter and re-render only the menu layout (keep input focus)
            const completed = JSON.parse(localStorage.getItem("eduai_completed_lessons") || "[]");
            const syllabus = getMateriSyllabus();
            const filtered = syllabus.filter(m => 
                m.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
                m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                m.content.toLowerCase().includes(searchQuery.toLowerCase())
            );

            const listEl = document.getElementById("materi-menu-list");
            if (listEl) {
                listEl.innerHTML = filtered.map(m => {
                    const isDone = completed.includes(m.id);
                    const isActive = m.id === activeMateriId;
                    return `
                        <li>
                            <button class="materi-item-btn ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}" data-id="${m.id}">
                                <i data-lucide="${isActive ? 'book-open' : 'book'}" class="main-icon"></i>
                                <span>${m.chapter}</span>
                                <i data-lucide="${isDone ? 'check-circle' : 'circle'}" class="status-icon"></i>
                            </button>
                        </li>
                    `;
                }).join('') + (filtered.length === 0 ? `
                    <div style="padding: 20px; text-align: center; color: var(--text-secondary); font-size:12.5px;">
                        Tidak menemukan modul yang cocok.
                    </div>
                ` : '');
                lucide.createIcons();
                
                // Re-bind menu clicks
                bindMenuClicks();
            }
        });
    }

    bindMenuClicks();
    renderActiveMateriContent();
}

function bindMenuClicks() {
    const menuButtons = document.querySelectorAll(".materi-item-btn");
    menuButtons.forEach(btn => {
        btn.onclick = () => {
            activeMateriId = btn.getAttribute("data-id");
            renderMateriLayout();
        };
    });
}

function renderActiveMateriContent() {
    const contentBox = document.getElementById("materi-active-content");
    if (!contentBox) return;

    const syllabus = getMateriSyllabus();
    const materi = syllabus.find(m => m.id === activeMateriId);
    
    if (!materi) {
        contentBox.innerHTML = `
            <div style="padding: 40px; text-align: center; color: var(--text-secondary);">
                <i data-lucide="book-open" style="width: 48px; height: 48px; margin-bottom: 16px; opacity: 0.3;"></i>
                <p>Pilih modul di sebelah kiri untuk mulai membaca.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    const completed = JSON.parse(localStorage.getItem("eduai_completed_lessons") || "[]");
    const isCompleted = completed.includes(materi.id);

    contentBox.innerHTML = `
        <div class="materi-meta-tags">
            <span class="${materi.tagClass || 'materi-tag-ct'}">
                <i data-lucide="brain"></i>
                <span>${materi.tag}</span>
            </span>
            <span class="materi-tag-ct" style="background:rgba(20,184,166,0.08); border-color:rgba(20,184,166,0.2); color:var(--accent-teal)">
                <i data-lucide="clock"></i>
                <span>${materi.readTime}</span>
            </span>
        </div>
        
        <h2 class="materi-title-main">${materi.title}</h2>
        
        <div class="materi-body-text">
            ${materi.content}
        </div>
        
        <!-- Video Embed section -->
        ${materi.videoEmbed ? `
        <div class="video-container-wrapper">
            <iframe src="${materi.videoEmbed}" title="${materi.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        ` : ''}
        
        <!-- Computational Thinking Explainer Box -->
        <div class="ct-explainer-box">
            <div class="ct-explainer-title">
                <i data-lucide="info"></i>
                <span>${materi.ctExplainer.title}</span>
            </div>
            <p class="ct-explainer-desc">${materi.ctExplainer.desc}</p>
        </div>
        
        <div class="materi-footer">
            <span style="font-size:12px; color:var(--text-secondary)">
                ${isCompleted ? '<span style="color:var(--accent-teal); font-weight:700;"><i data-lucide="check" style="display:inline-block; width:14px; margin-right:4px;"></i> Selesai Dibaca</span>' : 'Belum dibaca'}
            </span>
            
            <button class="btn ${isCompleted ? 'btn-secondary' : 'btn-primary btn-glow'}" id="materi-complete-btn" ${isCompleted ? 'disabled' : ''}>
                <i data-lucide="award"></i>
                <span>${isCompleted ? 'Sudah Menyelesaikan' : 'Selesai Membaca & Ambil +20 XP'}</span>
            </button>
        </div>
    `;

    lucide.createIcons();

    const completeBtn = document.getElementById("materi-complete-btn");
    if (completeBtn && !isCompleted) {
        completeBtn.onclick = () => {
            markMateriCompleted(materi.id);
        };
    }
}

function markMateriCompleted(materiId) {
    let completed = JSON.parse(localStorage.getItem("eduai_completed_lessons") || "[]");
    if (!completed.includes(materiId)) {
        completed.push(materiId);
        localStorage.setItem("eduai_completed_lessons", JSON.stringify(completed));
    }
    
    // Add XP points
    addXp(20, "Menyelesaikan Modul Belajar");
    
    // Trigger Daily quest completion
    completeQuest("quest-read");
    
    // Check if ALL materials are read for Teori Badge
    const syllabus = getMateriSyllabus();
    if (completed.length === syllabus.length) {
        unlockBadge("badge-reader");
    }
    
    // Refresh UI
    renderMateriLayout();
}
