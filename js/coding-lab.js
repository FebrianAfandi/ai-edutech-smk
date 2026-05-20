// Virtual Coding Lab Editor, Live Preview, and C++ Simulator
import { completeQuest, unlockBadge } from './gamification.js';

const htmlTemplates = {
    basic: `<!-- Template HTML Dasar -->
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: sans-serif;
            background: #111827;
            color: #fff;
            text-align: center;
            padding-top: 50px;
        }
        h1 {
            color: #3b82f6;
        }
    </style>
</head>
<body>
    <h1>Halo Informatika SMK!</h1>
    <p>Selamat datang di Virtual Code Lab. Silakan modifikasi kode ini dan klik Run.</p>
</body>
</html>`,
    card: `<!-- Template Kartu Profil Sekolah Glassmorphism -->
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            background: linear-gradient(135deg, #0f172a, #1e1b4b);
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        .card {
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 30px;
            border-radius: 20px;
            width: 320px;
            text-align: center;
            color: white;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        .logo {
            background: #8b5cf6;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 16px;
            font-weight: bold;
            font-size: 20px;
        }
        h2 { margin: 10px 0; font-size: 22px; }
        p { color: #cbd5e1; font-size: 14px; line-height: 1.5; }
        .tag {
            display: inline-block;
            background: rgba(59, 130, 246, 0.2);
            color: #60a5fa;
            border-radius: 20px;
            padding: 4px 12px;
            font-size: 11px;
            font-weight: bold;
            margin-top: 10px;
        }
    </style>
</head>
<body>
    <div class="card">
        <div class="logo">SMK</div>
        <h2>SMK Negeri Hebat</h2>
        <p>Unggul dalam Teknologi, Terdepan dalam Rekayasa Perangkat Lunak dan Jaringan.</p>
        <span class="tag">Informatika</span>
    </div>
</body>
</html>`,
    hierarchy: `<!-- Template Eksperimen Visual Hierarchy -->
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            background-color: #f8fafc;
            color: #334155;
            font-family: Arial, sans-serif;
            padding: 40px;
        }
        .badge {
            background-color: #ef4444;
            color: white;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: bold;
            text-transform: uppercase;
        }
        h1 {
            font-size: 36px;
            margin-top: 10px;
            color: #0f172a;
        }
        .desc {
            font-size: 16px;
            color: #64748b;
            line-height: 1.6;
            max-width: 600px;
        }
        .btn-cta {
            display: inline-block;
            background: #2563eb;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: bold;
            margin-top: 15px;
            box-shadow: 0 4px 10px rgba(37,99,235,0.3);
        }
    </style>
</head>
<body>
    <span class="badge">Penting!</span>
    <h1>Visual Hierarchy Menuntun Arah Pandang</h1>
    <p class="desc">
        Ini adalah contoh visual hierarchy. Teks Heading 1 (judul) adalah elemen terbesar, disusul teks deskripsi. 
        Tombol CTA berwarna biru mencolok untuk menarik perhatian mata secara instan.
    </p>
    <a href="#" class="btn-cta">Daftar Sekarang</a>
</body>
</html>`
};

const cppTemplates = {
    hello: `// Program C++ Hello World
#include <iostream>
using namespace std;

int main() {
    cout << "Halo Siswa Informatika SMK!" << endl;
    cout << "Selamat belajar pemrograman C++." << endl;
    return 0;
}`,
    input_output: `// Program C++ Input Output Interaktif
#include <iostream>
#include <string>
using namespace std;

int main() {
    string nama;
    int umur;
    
    cout << "Masukkan nama Anda: ";
    cin >> nama;
    
    cout << "Masukkan umur Anda: ";
    cin >> umur;
    
    cout << "\\n--- Hasil Output ---" << endl;
    cout << "Halo " << nama << ", tahun depan umurmu adalah " << (umur + 1) << " tahun!" << endl;
    
    return 0;
}`,
    loop_array: `// Program C++ Perulangan dan Array
#include <iostream>
using namespace std;

int main() {
    int nilai[] = {80, 90, 85, 95, 75};
    int total = 0;
    
    cout << "Daftar nilai praktik siswa:" << endl;
    for(int i = 0; i < 5; i++) {
        cout << "Nilai ke-" << (i + 1) << ": " << nilai[i] << endl;
        total += nilai[i];
    }
    
    double rata_rata = total / 5.0;
    cout << "\\nRata-rata Nilai: " << rata_rata << endl;
    
    return 0;
}`
};

let activeLanguage = "html";
let cppInputState = {
    active: false,
    queue: [],
    inputsCollected: [],
    step: 0,
    code: ""
};

export function initCodingLab() {
    const langSelect = document.getElementById("code-lang-select");
    const select = document.getElementById("code-template-select");
    const textarea = document.getElementById("code-editor-textarea");
    const runBtn = document.getElementById("code-run-btn");
    
    if (!textarea || !runBtn) return;
    
    // Set initial configuration
    activeLanguage = langSelect ? langSelect.value : "html";
    loadTemplatesInSelect();
    
    if (!textarea.value) {
        textarea.value = htmlTemplates.basic;
    }

    if (langSelect) {
        langSelect.addEventListener("change", () => {
            activeLanguage = langSelect.value;
            loadTemplatesInSelect();
            
            // Switch layout on preview pane
            const container = document.getElementById("coding-lab-preview-container");
            const previewTitle = document.getElementById("preview-pane-run-title");
            const langTitle = document.getElementById("editor-pane-lang-title");
            
            if (activeLanguage === "html") {
                if (langTitle) langTitle.textContent = "Editor Code (HTML)";
                if (previewTitle) previewTitle.innerHTML = `<i data-lucide="eye" class="text-xp"></i> Live Browser Preview`;
                container.innerHTML = `<iframe class="preview-iframe" id="code-preview-frame"></iframe>`;
                textarea.value = htmlTemplates.basic;
                runHTMLCode();
            } else {
                if (langTitle) langTitle.textContent = "Editor Code (C++)";
                if (previewTitle) previewTitle.innerHTML = `<i data-lucide="terminal" class="text-xp"></i> Terminal Console Output`;
                container.innerHTML = `
                    <div class="terminal-container">
                        <div class="terminal-header">
                            <span class="terminal-dot red"></span>
                            <span class="terminal-dot yellow"></span>
                            <span class="terminal-dot green"></span>
                            <span class="terminal-title">C++ Compiler Simulation (GNU G++)</span>
                        </div>
                        <div class="terminal-body" id="cpp-terminal-output">
                            <span class="terminal-line text-muted">Silakan klik "Run Code" untuk melakukan kompilasi program C++.</span>
                        </div>
                        <div class="terminal-input-wrapper hidden" id="cpp-terminal-input-wrapper">
                            <span class="terminal-prompt">&gt;</span>
                            <input type="text" class="terminal-input" id="cpp-terminal-input" placeholder="Masukkan input lalu tekan Enter...">
                        </div>
                    </div>
                `;
                textarea.value = cppTemplates.hello;
                clearTerminal();
            }
            lucide.createIcons();
        });
    }
    
    if (select) {
        select.onchange = () => {
            const templateKey = select.value;
            if (activeLanguage === "html") {
                if (htmlTemplates[templateKey]) {
                    textarea.value = htmlTemplates[templateKey];
                    runHTMLCode();
                }
            } else {
                if (cppTemplates[templateKey]) {
                    textarea.value = cppTemplates[templateKey];
                    clearTerminal();
                    printTerminalLine("Template dimuat. Klik 'Run Code' untuk menjalankan.", "info");
                }
            }
        };
    }
    
    runBtn.onclick = () => {
        if (activeLanguage === "html") {
            runHTMLCode();
        } else {
            runCPPCode();
        }
        
        // Trigger Gamification Quest & Badges
        completeQuest("quest-code");
        unlockBadge("badge-coder");
    };

    // Initial render
    if (activeLanguage === "html") {
        runHTMLCode();
    }
}

function loadTemplatesInSelect() {
    const select = document.getElementById("code-template-select");
    if (!select) return;
    
    select.innerHTML = "";
    if (activeLanguage === "html") {
        select.innerHTML = `
            <option value="basic">HTML Dasar</option>
            <option value="card">Glassmorphic Card</option>
            <option value="hierarchy">Visual Hierarchy</option>
        `;
    } else {
        select.innerHTML = `
            <option value="hello">Hello World</option>
            <option value="input_output">Input / Output</option>
            <option value="loop_array">Array & Loop</option>
        `;
    }
}

function runHTMLCode() {
    const textarea = document.getElementById("code-editor-textarea");
    const iframe = document.getElementById("code-preview-frame");
    
    if (!textarea || !iframe) return;
    const code = textarea.value;
    
    try {
        const doc = iframe.contentDocument || iframe.contentWindow.document;
        doc.open();
        doc.write(code);
        doc.close();
    } catch (e) {
        console.error("Gagal menulis preview HTML: ", e);
    }
}

// C++ Simulator Engine
function runCPPCode() {
    const textarea = document.getElementById("code-editor-textarea");
    if (!textarea) return;
    
    const code = textarea.value;
    clearTerminal();
    printTerminalLine("g++ -o main.exe main.cpp", "command");
    printTerminalLine("Melakukan kompilasi file source code...", "info");
    
    // Heuristic syntax checks
    setTimeout(() => {
        const errors = checkCPPSyntax(code);
        if (errors.length > 0) {
            printTerminalLine("Kompilasi GAGAL! Terdeteksi syntax error:", "error");
            errors.forEach(err => {
                printTerminalLine(err, "error");
            });
            return;
        }
        
        printTerminalLine("Kompilasi sukses. Menjalankan main.exe...", "success");
        printTerminalLine("----------------------------------------", "muted");
        
        // Start interpreter simulation
        interpretCPPCode(code);
    }, 500);
}

function checkCPPSyntax(code) {
    const errors = [];
    
    // 1. Missing include iostream
    if (!code.includes("#include <iostream>")) {
        errors.push("main.cpp:1:2: error: #include <iostream> is required for input/output");
    }
    
    // 2. Missing main function
    if (!code.includes("main()")) {
        errors.push("main.cpp: error: undefined reference to 'main' (fungsi main() tidak ditemukan)");
    }
    
    // 3. Semicolon check (basic checker for typical code lines)
    const lines = code.split("\n");
    lines.forEach((line, index) => {
        const trimmed = line.trim();
        if (trimmed.length === 0 || trimmed.startsWith("//") || trimmed.startsWith("#") || trimmed.startsWith("using namespace")) return;
        
        // Skip header function declaration, brackets
        if (trimmed.endsWith("{") || trimmed.endsWith("}") || trimmed.endsWith(")") || trimmed.includes("int main")) return;
        
        // If line contains variables, cout, cin, return but no semicolon, report error
        if ((trimmed.includes("cout") || trimmed.includes("cin") || trimmed.includes("return") || trimmed.includes("int ") || trimmed.includes("string ") || trimmed.includes("double ")) && !trimmed.endsWith(";")) {
            errors.push(`main.cpp: In function 'int main()':`);
            errors.push(`main.cpp:${index + 1}: error: expected ';' before token`);
        }
    });

    // 4. Braces matching check
    const openBraces = (code.match(/{/g) || []).length;
    const closeBraces = (code.match(/}/g) || []).length;
    if (openBraces !== closeBraces) {
        errors.push(`main.cpp: error: expected '}' at the end of input (kurung kurawal tidak berpasangan)`);
    }
    
    return errors;
}

function interpretCPPCode(code) {
    cppInputState = {
        active: false,
        queue: [],
        inputsCollected: [],
        step: 0,
        code: code
    };

    // Scan for inputs (cin >>)
    const hasCin = code.includes("cin >>");
    
    if (code.includes("input_output")) {
        // Run interactive prompt for the specific template
        cppInputState.active = true;
        cppInputState.queue = ["nama", "umur"];
        promptForTerminalInput("Masukkan nama Anda: ");
    } else if (hasCin) {
        // Generic input scan for custom user coding
        cppInputState.active = true;
        cppInputState.queue = ["input-1"];
        promptForTerminalInput("Masukkan input program Anda: ");
    } else {
        // Simple static templates output (Hello world or loop array)
        if (code.includes("nilai[]") || code.includes("rata_rata")) {
            // Loop & Array template output
            printTerminalLine("Daftar nilai praktik siswa:");
            printTerminalLine("Nilai ke-1: 80");
            printTerminalLine("Nilai ke-2: 90");
            printTerminalLine("Nilai ke-3: 85");
            printTerminalLine("Nilai ke-4: 95");
            printTerminalLine("Nilai ke-5: 75");
            printTerminalLine("");
            printTerminalLine("Rata-rata Nilai: 85", "success");
        } else {
            // Hello World output
            printTerminalLine("Halo Siswa Informatika SMK!", "success");
            printTerminalLine("Selamat belajar pemrograman C++.");
        }
        
        printTerminalLine("----------------------------------------", "muted");
        printTerminalLine("Process exited with status code 0.", "muted");
    }
}

function promptForTerminalInput(promptText) {
    printTerminalInline(promptText);
    const wrapper = document.getElementById("cpp-terminal-input-wrapper");
    const input = document.getElementById("cpp-terminal-input");
    
    if (wrapper && input) {
        wrapper.classList.remove("hidden");
        input.value = "";
        input.focus();
        
        // Remove older listener just in case
        input.onkeydown = null;
        
        input.onkeydown = (e) => {
            if (e.key === "Enter") {
                const userVal = input.value.trim();
                wrapper.classList.add("hidden");
                
                // Echo the input back on the terminal
                printTerminalLine(userVal, "success");
                cppInputState.inputsCollected.push(userVal);
                
                // Continue simulation
                handleCPPInputStep();
            }
        };
    }
}

function handleCPPInputStep() {
    cppInputState.step++;
    
    if (cppInputState.queue.length === 2 && cppInputState.step === 1) {
        // Next step is collecting age (umur)
        promptForTerminalInput("Masukkan umur Anda: ");
    } else {
        // Output result
        printTerminalLine("");
        printTerminalLine("--- Hasil Output ---", "info");
        
        if (cppInputState.queue.length === 2) {
            const nama = cppInputState.inputsCollected[0] || "Siswa";
            const umurVal = parseInt(cppInputState.inputsCollected[1]) || 16;
            printTerminalLine(`Halo ${nama}, tahun depan umurmu adalah ${umurVal + 1} tahun!`, "success");
        } else {
            const inputVal = cppInputState.inputsCollected[0] || "";
            printTerminalLine(`Input yang Anda masukkan: ${inputVal}`, "success");
            printTerminalLine("Program berhasil dieksekusi dengan argumen tersebut.");
        }
        
        printTerminalLine("----------------------------------------", "muted");
        printTerminalLine("Process exited with status code 0.", "muted");
        cppInputState.active = false;
    }
}

// Terminal helper methods
function clearTerminal() {
    const term = document.getElementById("cpp-terminal-output");
    if (term) term.innerHTML = "";
}

function printTerminalLine(text, type = "normal") {
    const term = document.getElementById("cpp-terminal-output");
    if (!term) return;
    
    const line = document.createElement("div");
    line.className = `terminal-line ${type}`;
    line.textContent = text;
    term.appendChild(line);
    term.scrollTop = term.scrollHeight;
}

function printTerminalInline(text) {
    const term = document.getElementById("cpp-terminal-output");
    if (!term) return;
    
    const span = document.createElement("span");
    span.className = "terminal-line inline";
    span.textContent = text;
    term.appendChild(span);
    term.scrollTop = term.scrollHeight;
}
