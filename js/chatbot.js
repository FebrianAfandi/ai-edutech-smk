// Chatbot AI Simulator Interface Logic
import { chatbotDatabase } from './data.js';
import { completeQuest, unlockBadge } from './gamification.js';

let questionCount = parseInt(localStorage.getItem("eduai_chat_questions_count") || "0");

export function initChatbot() {
    const list = document.getElementById("chatbot-messages-list");
    const input = document.getElementById("chatbot-input-box");
    const sendBtn = document.getElementById("chatbot-send-btn");
    const suggestionChips = document.querySelectorAll(".suggestion-chip");
    const topicButtons = document.querySelectorAll(".chatbot-topic-btn");

    if (!list) return;

    // Reset Chat list if it has no children (initial load)
    if (list.children.length === 0) {
        // Send initial greeting
        const randGreeting = chatbotDatabase.greetings[Math.floor(Math.random() * chatbotDatabase.greetings.length)];
        appendMessage("ai", randGreeting);
    }

    // Attach Input events
    if (input) {
        input.onkeydown = (e) => {
            if (e.key === "Enter") handleUserSend();
        };
    }

    if (sendBtn) {
        sendBtn.onclick = () => handleUserSend();
    }

    // Attach suggestions
    suggestionChips.forEach(chip => {
        chip.onclick = () => {
            if (input) {
                input.value = chip.textContent;
                handleUserSend();
            }
        };
    });

    // Sidebar topic filters
    topicButtons.forEach(btn => {
        btn.onclick = () => {
            topicButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const prompt = btn.getAttribute("data-prompt");
            if (input && prompt) {
                input.value = prompt;
                handleUserSend();
            }
        };
    });
}

function handleUserSend() {
    const input = document.getElementById("chatbot-input-box");
    if (!input || !input.value.trim()) return;

    const messageText = input.value.trim();
    input.value = ""; // clear input

    // Append User Message
    appendMessage("user", messageText);

    // Increment question count for badge unlocking
    questionCount++;
    localStorage.setItem("eduai_chat_questions_count", questionCount.toString());
    if (questionCount >= 3) {
        unlockBadge("badge-chat");
    }

    // Complete Daily quest for chatting
    completeQuest("quest-chat");

    // Scroll to bottom
    scrollToBottom();

    // Show Typing Indicator
    showTypingIndicator();

    // Simulate AI response delay
    setTimeout(() => {
        removeTypingIndicator();
        const aiResponse = computeResponse(messageText);
        appendMessage("ai", aiResponse);
        scrollToBottom();
        
        // Dynamic adaptive updates - save last chat category
        saveLastChatTopic(messageText);
    }, 1200);
}

function appendMessage(sender, text) {
    const list = document.getElementById("chatbot-messages-list");
    if (!list) return;

    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    
    const avatarInitials = sender === "ai" ? "AI" : "ME";
    
    bubble.innerHTML = `
        <div class="chat-avatar">
            ${avatarInitials}
        </div>
        <div class="chat-text">
            ${text}
        </div>
    `;

    list.appendChild(bubble);
}

function showTypingIndicator() {
    const list = document.getElementById("chatbot-messages-list");
    if (!list) return;

    const indicator = document.createElement("div");
    indicator.className = "chat-bubble ai typing-indicator-bubble";
    indicator.innerHTML = `
        <div class="chat-avatar">AI</div>
        <div class="chat-text">
            <div class="typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        </div>
    `;
    indicator.id = "chatbot-typing-indicator";
    list.appendChild(indicator);
    scrollToBottom();
}

function removeTypingIndicator() {
    const indicator = document.getElementById("chatbot-typing-indicator");
    if (indicator) indicator.remove();
}

function scrollToBottom() {
    const list = document.getElementById("chatbot-messages-list");
    if (list) {
        list.scrollTop = list.scrollHeight;
    }
}

function computeResponse(query) {
    const cleaned = query.toLowerCase();
    
    // Find matching keyword rule
    for (const rule of chatbotDatabase.keywords) {
        for (const key of rule.keys) {
            if (cleaned.includes(key)) {
                return rule.response;
            }
        }
    }

    // Default Fallback
    const fallbacks = chatbotDatabase.fallback;
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

function saveLastChatTopic(query) {
    const cleaned = query.toLowerCase();
    let detectedTopic = "";
    
    if (cleaned.includes("array") || cleaned.includes("program") || cleaned.includes("variabel")) {
        detectedTopic = "Pemrograman Dasar";
    } else if (cleaned.includes("subnet") || cleaned.includes("jaringan") || cleaned.includes("ip")) {
        detectedTopic = "Jaringan Komputer";
    } else if (cleaned.includes("cpu") || cleaned.includes("fetch") || cleaned.includes("hardware")) {
        detectedTopic = "Sistem Komputer";
    } else if (cleaned.includes("desain") || cleaned.includes("hierarchy") || cleaned.includes("warna")) {
        detectedTopic = "Desain Grafis";
    }
    
    if (detectedTopic) {
        localStorage.setItem("eduai_adaptive_last_topic", detectedTopic);
    }
}
