// Gamification State & Reward Manager
import { dailyQuests, badgesList, dummyLeaderboard } from './data.js';

export function getXp() {
    let xp = localStorage.getItem("eduai_xp");
    if (xp === null) {
        localStorage.setItem("eduai_xp", "150");
        return 150;
    }
    return parseInt(xp);
}

export function getLevel(xpVal = null) {
    const xp = xpVal !== null ? xpVal : getXp();
    // Formula: level = floor(xp / 100) + 1
    return Math.floor(xp / 100) + 1;
}

export function addXp(amount, reason = "") {
    const oldXp = getXp();
    const newXp = oldXp + amount;
    localStorage.setItem("eduai_xp", newXp.toString());
    
    // Update Header UI Elements
    const xpEl = document.getElementById("user-xp");
    const lvlEl = document.getElementById("user-level");
    if (xpEl) xpEl.textContent = newXp;
    
    const oldLevel = getLevel(oldXp);
    const newLevel = getLevel(newXp);
    if (lvlEl) lvlEl.textContent = newLevel;
    
    // Show feedback toast
    showToast(`+${amount} XP Diperoleh`, reason || "Aktivitas Belajar");
    
    // Check for level up
    if (newLevel > oldLevel) {
        triggerLevelUpModal(newLevel);
    }
    
    // Update dashboard and stats if we are on those pages
    triggerPageElementsUpdate();
    
    return { xp: newXp, level: newLevel };
}

function triggerLevelUpModal(newLevel) {
    const modal = document.getElementById("modal-achievement");
    const title = document.getElementById("achievement-title");
    const desc = document.getElementById("achievement-desc");
    const iconContainer = document.getElementById("achievement-icon-container");
    const rewards = document.getElementById("achievement-rewards");
    
    if (modal && title && desc && iconContainer && rewards) {
        iconContainer.innerHTML = `<i data-lucide="sparkles" style="width:38px; height:38px;"></i>`;
        title.textContent = `Level Up!`;
        desc.textContent = `Selamat! Anda naik ke Level ${newLevel}. Kognitif computational thinking Anda meningkat!`;
        rewards.innerHTML = `<span>+Bonus Badge Baru Tersedia</span>`;
        
        modal.classList.remove("hidden");
        lucide.createIcons();
    }
}

export function unlockBadge(badgeId) {
    let unlocked = JSON.parse(localStorage.getItem("eduai_unlocked_badges") || "[]");
    if (unlocked.includes(badgeId)) return;
    
    unlocked.push(badgeId);
    localStorage.setItem("eduai_unlocked_badges", JSON.stringify(unlocked));
    
    const badge = badgesList.find(b => b.id === badgeId);
    if (!badge) return;
    
    // Show Badge Modal
    const modal = document.getElementById("modal-achievement");
    const title = document.getElementById("achievement-title");
    const desc = document.getElementById("achievement-desc");
    const iconContainer = document.getElementById("achievement-icon-container");
    const rewards = document.getElementById("achievement-rewards");
    
    if (modal && title && desc && iconContainer && rewards) {
        let lucideIcon = "award";
        if (badge.icon === "rocket") lucideIcon = "rocket";
        if (badge.icon === "book-open") lucideIcon = "book-open";
        if (badge.icon === "messages-square") lucideIcon = "messages-square";
        if (badge.icon === "zap") lucideIcon = "zap";
        if (badge.icon === "terminal") lucideIcon = "terminal";
        if (badge.icon === "shield-check") lucideIcon = "shield-check";
        
        iconContainer.innerHTML = `<i data-lucide="${lucideIcon}" style="width:38px; height:38px;"></i>`;
        title.textContent = `Badge Unlocked: ${badge.name}!`;
        desc.textContent = badge.desc;
        rewards.innerHTML = `<span>+${badge.xpReward} XP Reward</span>`;
        
        modal.classList.remove("hidden");
        lucide.createIcons();
    }
    
    addXp(badge.xpReward, `Membuka Pencapaian: ${badge.name}`);
}

export function completeQuest(questId) {
    const key = `quest_${questId}_done`;
    if (localStorage.getItem(key) === "true") return; // already done
    
    localStorage.setItem(key, "true");
    const quest = dailyQuests.find(q => q.id === questId);
    if (quest) {
        addXp(quest.points, `Menyelesaikan Quest: ${quest.desc}`);
    }
}

export function showToast(title, body) {
    const container = document.getElementById("game-toast-container");
    if (!container) return;
    
    const toast = document.createElement("div");
    toast.className = "toast-alert glass-panel";
    toast.innerHTML = `
        <div class="toast-icon">
            <i data-lucide="zap"></i>
        </div>
        <div class="toast-text">
            <strong>${title}</strong>
            <span>${body}</span>
        </div>
    `;
    
    container.appendChild(toast);
    lucide.createIcons();
    
    // Auto-remove toast
    setTimeout(() => {
        toast.style.animation = "slideIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) reverse";
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

export function renderDailyChallenges() {
    const listContainer = document.getElementById("daily-challenges-list");
    if (!listContainer) return;
    
    listContainer.innerHTML = dailyQuests.map(quest => {
        const isDone = localStorage.getItem(`quest_${quest.id}_done`) === "true";
        return `
            <div class="daily-quest-item ${isDone ? 'completed' : ''}">
                <div class="quest-checkbox">
                    ${isDone ? '<i data-lucide="check" style="width:12px; height:12px;"></i>' : ''}
                </div>
                <div class="quest-info">
                    <div class="quest-desc">${quest.desc}</div>
                </div>
                <div class="quest-reward">+${quest.points} XP</div>
            </div>
        `;
    }).join('');
    
    lucide.createIcons();
}

function triggerPageElementsUpdate() {
    // Dynamically trigger page redraws if corresponding DOM sections exist
    const xpNumbersText = document.querySelector(".xp-numbers span");
    const xpFill = document.querySelector(".xp-bar-fill");
    
    if (xpNumbersText && xpFill) {
        const xp = getXp();
        const level = getLevel(xp);
        const prevLevelXpLimit = (level - 1) * 100;
        const relativeXp = xp - prevLevelXpLimit;
        
        xpNumbersText.textContent = `${relativeXp} / 100 XP`;
        xpFill.style.width = `${relativeXp}%`;
    }
}

// Initialize floating trigger click
document.addEventListener("DOMContentLoaded", () => {
    const trigger = document.getElementById("trigger-daily-challenge");
    if (trigger) {
        trigger.addEventListener("click", () => {
            renderDailyChallenges();
            document.getElementById("modal-daily").classList.remove("hidden");
        });
    }
});
