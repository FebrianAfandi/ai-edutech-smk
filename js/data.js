// Data Modul Materi Kurikulum Informatika SMK & Computational Thinking (CT)
const materiSyllabusRaw = [
    {
        id: "materi-1",
        chapter: "Pemrograman Dasar",
        title: "Konsep Dasar Algoritma dan Struktur Data Array",
        tag: "Computational Thinking: Decomposition",
        tagClass: "materi-tag-ct",
        readTime: "8 Menit",
        content: `
            <p><strong>Dekomposisi dalam Pemrograman:</strong> Saat membangun program komputer, kita seringkali dihadapkan pada masalah yang sangat besar. Dekomposisi adalah proses memecah masalah besar tersebut menjadi sub-masalah yang lebih kecil dan mudah dikelola.</p>
            
            <p>Sebagai contoh, ketika Anda ingin membuat aplikasi kasir toko swalayan, Anda membaginya menjadi modul-modul kecil:</p>
            <ul>
                <li>Modul input pemindaian barcode barang.</li>
                <li>Modul kalkulasi diskon belanja.</li>
                <li>Modul pemrosesan struk dan metode pembayaran.</li>
            </ul>

            <p><strong>Apa itu Struktur Data Array?</strong></p>
            <p>Array adalah variabel khusus yang dapat menyimpan lebih dari satu nilai dalam satu waktu secara berurutan di dalam memori. Bayangkan Array seperti sebuah loker loket penyimpanan barang yang diberi nomor indeks dari 0 hingga N-1.</p>
            
            <pre style="background:#090d16; color:#a5b4fc; padding:12px; border-radius:8px; font-family:monospace; margin:16px 0;">
// Deklarasi Array di JavaScript
let siswaInformatika = ["Budi", "Siti", "Andi", "Rani"];
console.log(siswaInformatika[0]); // Output: Budi
            </pre>
            
            <p>Dengan Array, kita dapat melakukan efisiensi kode tanpa mendefinisikan puluhan variabel yang sejenis secara manual. Hal ini mempermudah sistem dalam mengindeks data secara cepat.</p>
        `,
        ctExplainer: {
            title: "Penerapan Dekomposisi (Decomposition)",
            desc: "Sebelum mulai menulis kode, siswa diajak memecah logika penyimpanan data. Mengapa kita butuh Array daripada membuat variabel biasa secara berulang-ulang? Memecah data nama siswa menjadi satu struktur data tunggal merupakan bentuk dekomposisi struktur data."
        },
        videoEmbed: "https://www.youtube.com/embed/K3R2p1YKL90"
    },
    {
        id: "materi-2",
        chapter: "Jaringan Komputer",
        title: "Arsitektur Subnetting IP Address",
        tag: "Computational Thinking: Pattern Recognition",
        tagClass: "materi-tag-ct",
        readTime: "10 Menit",
        content: `
            <p><strong>Pengenalan Pola (Pattern Recognition) dalam Jaringan:</strong> Jaringan komputer bekerja dengan mengelompokkan ribuan komputer menggunakan format alamat biner IP Address. Melalui pengenalan pola, kita dapat mendeteksi rentang segmen jaringan secara instan tanpa perlu menghitung satu-persatu secara manual.</p>
            
            <p>IP Address versi 4 terdiri dari 32-bit bilangan biner yang dibagi menjadi 4 oktet. Pembagian ini memunculkan subnet mask yang membagi jaringan menjadi dua bagian utama:</p>
            <ul>
                <li><strong>Network ID:</strong> Identitas kelompok jaringan (seperti nama jalan perumahan).</li>
                <li><strong>Host ID:</strong> Identitas spesifik komputer di jaringan tersebut (seperti nomor rumah).</li>
            </ul>

            <p><strong>Teknik Subnetting Classless Inter-Domain Routing (CIDR):</strong></p>
            <p>Dalam skala sekolah kejuruan, subnetting digunakan untuk membagi bandwidth dan hak akses secara aman. Misalnya, memisahkan jaringan Lab Komputer, jaringan Guru, dan jaringan Wi-Fi Siswa secara terstruktur menggunakan prefix CIDR seperti <code>/24</code> atau <code>/26</code>.</p>
            
            <p>Pola Subnetting <code>/26</code> selalu menghasilkan 4 subnet dengan masing-masing berisi 64 total IP address (62 host yang dapat digunakan). Pengenalan pola kelipatan 64 inilah yang mempercepat proses konfigurasi admin jaringan SMK.</p>
        `,
        ctExplainer: {
            title: "Penerapan Pengenalan Pola (Pattern Recognition)",
            desc: "Siswa mengamati tabel biner subnetting dan mengenali pola kelipatan pangkat 2 (2, 4, 8, 16, 32, 64, 128, 256) untuk memetakan kapasitas host secara adaptif di setiap segmen jaringan."
        },
        videoEmbed: "https://www.youtube.com/embed/s_MPmHwjcyU"
    },
    {
        id: "materi-3",
        chapter: "Sistem Komputer",
        title: "Siklus Fetch-Decode-Execute CPU",
        tag: "Computational Thinking: Abstraction",
        tagClass: "materi-tag-ct",
        readTime: "7 Menit",
        content: `
            <p><strong>Abstraksi (Abstraction) pada Sistem Komputer:</strong> Kita sebagai pengguna hanya melihat monitor yang menyala atau menekan tombol di keyboard. Namun, secara internal, Central Processing Unit (CPU) melakukan operasi mikro-komputasi biner yang sangat rumit. Abstraksi menyembunyikan detail fisik elektronika yang kompleks dan fokus pada model logika kerjanya.</p>
            
            <p>Siklus kerja internal CPU terdiri dari tiga tahap berulang yang sangat cepat:</p>
            <ol>
                <li><strong>Fetch (Ambil):</strong> Mengambil baris instruksi dari memori utama (RAM) menuju register instruksi CPU.</li>
                <li><strong>Decode (Terjemahkan):</strong> Unit kontrol menerjemahkan instruksi biner tersebut untuk mendeteksi operasi aritmatika atau logika apa yang perlu dipicu.</li>
                <li><strong>Execute (Jalankan):</strong> Unit Aritmatika dan Logika (ALU) memproses data tersebut, lalu menyimpannya kembali ke register atau RAM.</li>
            </ol>

            <p>Dengan memahami abstraksi ini, kita dapat merancang sistem operasi dan algoritma pemrograman yang kompatibel dengan arsitektur hardware modern.</p>
        `,
        ctExplainer: {
            title: "Penerapan Abstraksi (Abstraction)",
            desc: "Menyaring kompleksitas kelistrikan sirkuit gerbang logika transistor dan memodelkannya sebagai siklus logis Fetch-Decode-Execute yang mudah divisualisasikan oleh siswa."
        },
        videoEmbed: "https://www.youtube.com/embed/Z5JC9Ve1sfI"
    },
    {
        id: "materi-4",
        chapter: "Desain Grafis / UI-UX",
        title: "Prinsip Visual Hierarchy dan Teori Warna",
        tag: "Computational Thinking: Algorithms",
        tagClass: "materi-tag-ct",
        readTime: "9 Menit",
        content: `
            <p><strong>Algoritma Desain Tata Letak (Visual Layout Algorithm):</strong> Mendesain antarmuka aplikasi atau website bukan hanya tentang seni estetika, melainkan tentang menyusun tata letak secara logis agar mata pembaca bergerak mengikuti alur informasi yang benar. Ini adalah bentuk penerapan algoritma visual.</p>
            
            <p>Terdapat prinsip utama dalam visual hierarchy:</p>
            <ul>
                <li><strong>Skala Ukuran (Size):</strong> Elemen terpenting dibuat berukuran paling besar (Heading 1).</li>
                <li><strong>Kontras Warna (Color & Contrast):</strong> Menggunakan warna komplementer atau neon violet untuk tombol Call-To-Action (CTA) agar langsung terlihat di latar belakang gelap.</li>
                <li><strong>Kedekatan (Proximity):</strong> Menyatukan elemen teks deskripsi dekat dengan tombol pemicunya.</li>
            </ul>

            <p><strong>Teori Warna Digital (RGB & HSL):</strong></p>
            <p>Dalam mendesain web modern, skema HSL (Hue, Saturation, Lightness) mempermudah pembuatan tema gelap dan terang karena tingkat kontras dapat dihitung secara matematis menggunakan script CSS variabel secara dinamis.</p>
        `,
        ctExplainer: {
            title: "Penerapan Desain Algoritmis (Algorithms)",
            desc: "Membangun antarmuka secara algoritmik dari atas ke bawah (F-Shape pattern atau Z-Shape pattern) untuk mengontrol urutan pandangan mata pengguna aplikasi."
        },
        videoEmbed: "https://www.youtube.com/embed/a5KYlH5pxvU"
    }
];

// Data Soal Kuis HOTS (Higher-Order Thinking Skills)
// Level Kognitif: C4 (Menganalisis), C5 (Mengevaluasi), C6 (Menciptakan)
const kuisSoalRaw = [
    {
        id: 1,
        type: "multiple-choice",
        category: "Pemrograman Dasar (C4 - Analisis)",
        question: "Diberikan potongan kode JavaScript berikut:<br><code style='background:rgba(0,0,0,0.2); padding:2px 6px; border-radius:4px; font-family:monospace;'>let data = [10, 20, 30, 40];<br>data[1] = data[2] + data[3];<br>data.push(data[0] + 5);</code><br>Berapakah nilai akhir dari indeks terakhir array <code style='font-family:monospace;'>data</code> dan berapa panjang elemen array sekarang?",
        options: [
            { text: "Nilai 75, Panjang 5 elemen", isCorrect: false },
            { text: "Nilai 15, Panjang 5 elemen", isCorrect: true },
            { text: "Nilai 35, Panjang 4 elemen", isCorrect: false },
            { text: "Nilai 70, Panjang 4 elemen", isCorrect: false }
        ],
        explanation: "Analisis langkah per langkah: 1) Awalnya data = [10, 20, 30, 40]. 2) Baris kedua mengubah indeks ke-1 menjadi: data[2] + data[3] = 30 + 40 = 70. Array menjadi [10, 70, 30, 40]. 3) Baris ketiga melakukan push(), menambah data baru di akhir array. Nilainya adalah data[0] + 5 = 10 + 5 = 15. Array akhir menjadi [10, 70, 30, 40, 15]. Nilai indeks terakhir adalah 15 dan panjang array menjadi 5."
    },
    {
        id: 2,
        type: "multiple-choice",
        category: "Jaringan Komputer (C5 - Evaluasi)",
        question: "Sebuah Lab Komputer SMK membutuhkan konfigurasi jaringan untuk menampung maksimal 55 komputer client. Manakah pilihan subnet mask prefix CIDR yang paling efisien dan meminimalkan pemborosan alokasi IP Address?",
        options: [
            { text: "/24 (Subnet mask 255.255.255.0) dengan 254 IP Host", isCorrect: false },
            { text: "/27 (Subnet mask 255.255.255.224) dengan 30 IP Host", isCorrect: false },
            { text: "/26 (Subnet mask 255.255.255.192) dengan 62 IP Host", isCorrect: true },
            { text: "/25 (Subnet mask 255.255.255.128) dengan 126 IP Host", isCorrect: false }
        ],
        explanation: "Evaluasi kebutuhan: Kebutuhan maksimal adalah 55 host. 1) Prefix /26 menghasilkan 64 total IP. Dikurangi 1 Network ID dan 1 Broadcast ID, menyisakan 62 IP valid untuk Host (Cukup untuk 55 client dengan cadangan 7 IP). 2) Prefix /27 hanya menghasilkan 30 host (tidak cukup). 3) Prefix /25 menghasilkan 126 host (terlalu banyak pemborosan). Maka /26 adalah yang paling efisien."
    },
    {
        id: 3,
        type: "multiple-choice",
        category: "Sistem Komputer (C4 - Analisis)",
        question: "Saat menjalankan program komputasi yang berat di lab sekolah, komputer tiba-tiba melambat drastis. Berdasarkan analisis siklus CPU Fetch-Decode-Execute, di manakah letak bottleneck utama jika kapasitas RAM terisi penuh 98% namun utilisasi Core CPU hanya 15%?",
        options: [
            { text: "Bottleneck pada tahap Decode, karena ALU gagal mendeteksi kode biner sistem.", isCorrect: false },
            { text: "Bottleneck pada tahap Fetch, karena CPU harus menunggu instruksi diambil dari virtual memory (harddisk) yang jauh lebih lambat daripada RAM.", isCorrect: true },
            { text: "Bottleneck pada tahap Execute, karena clock speed CPU melambat akibat panas berlebih.", isCorrect: false },
            { text: "Bottleneck pada bus alamat (Address Bus), karena kabel data sirkuit fisik terbakar.", isCorrect: false }
        ],
        explanation: "Analisis Kasus: RAM terisi penuh 98% memaksa sistem operasi melakukan paging/swapping menggunakan memori virtual pada harddisk/SSD. CPU (utilisasi 15%) menghabiskan sebagian besar waktunya menunggu instruksi dikirim dari media penyimpanan sekunder yang lambat ke register (tahap Fetch), sehingga memicu penurunan kinerja drastis."
    },
    {
        id: 4,
        type: "multiple-choice",
        category: "Desain Grafis (C5 - Evaluasi)",
        question: "Anda sedang mendesain halaman Landing Page untuk promosi penerimaan siswa baru SMK. Ketika diuji, banyak pengunjung gagal menemukan tombol pendaftaran utama. Manakah rekomendasi perbaikan visual hierarchy yang paling tepat?",
        options: [
            { text: "Memperbesar semua teks di halaman agar terlihat jelas.", isCorrect: false },
            { text: "Membuat tombol pendaftaran berwarna neon kontras (misal ungu/teal) dengan ruang kosong (white space) yang cukup di sekitarnya, serta menaruhnya di area atas pola baca Z-Shape.", isCorrect: true },
            { text: "Menambahkan gambar ilustrasi berukuran besar tepat di samping tombol pendaftaran agar mata berfokus ke gambar.", isCorrect: false },
            { text: "Menghapus menu navigasi atas agar pengunjung langsung meng-scroll ke bawah.", isCorrect: false }
        ],
        explanation: "Evaluasi prinsip tata letak: Memaksimalkan visual hierarchy melibatkan penonjolan kontras (warna neon di atas background gelap), memberikan ruang kosong agar elemen tidak tenggelam, dan menempatkan elemen penting di posisi strategis sesuai natural eye-movement (Z-pattern dari kiri atas ke kanan bawah) agar menarik perhatian secara instan."
    },
    {
        id: 5,
        type: "essay",
        category: "Pemrograman C++ (C6 - Menciptakan)",
        question: "Rancanglah sebuah kode C++ sederhana untuk mencetak bilangan genap dari 2 hingga 10 menggunakan perulangan <code style='background:rgba(0,0,0,0.2); padding:2px 6px; border-radius:4px; font-family:monospace;'>for</code>. Jelaskan dekomposisi variabel yang digunakan dan alur logikanya!",
        explanation: "Analisis solusi C++: 1) Dekomposisi variabel: Butuh variabel counter bertipe integer, misalnya <code style='font-family:monospace;'>int i</code>. 2) Alur perulangan: Inisialisasi <code style='font-family:monospace;'>i = 2</code>, kondisi batas <code style='font-family:monospace;'>i <= 10</code>, dan langkah increment <code style='font-family:monospace;'>i += 2</code>. Di dalam perulangan, gunakan <code style='font-family:monospace;'>cout << i</code> untuk mencetak nilai. Alternatifnya, gunakan perulangan dari 1 sampai 10 dan periksa kondisi genap dengan operator modulo <code style='font-family:monospace;'>i % 2 == 0</code>.",
        keywords: ["for", "int", "cout", "i += 2", "i <= 10", "genap", "dekomposisi", "i % 2", "modulo", "loop"]
    }
];

// Initialize dynamic databases in localStorage
if (!localStorage.getItem("eduai_materi")) {
    localStorage.setItem("eduai_materi", JSON.stringify(materiSyllabusRaw));
}
if (!localStorage.getItem("eduai_kuis_soal")) {
    localStorage.setItem("eduai_kuis_soal", JSON.stringify(kuisSoalRaw));
}

// Export variables loaded dynamically from localStorage so imports get the stored state
export const materiSyllabus = JSON.parse(localStorage.getItem("eduai_materi")) || materiSyllabusRaw;
export const kuisSoal = JSON.parse(localStorage.getItem("eduai_kuis_soal")) || kuisSoalRaw;

// Helper to update active export copies (in case local storage is modified directly in current tab)
export function syncDataFromStorage() {
    return {
        materi: JSON.parse(localStorage.getItem("eduai_materi")) || materiSyllabusRaw,
        quiz: JSON.parse(localStorage.getItem("eduai_kuis_soal")) || kuisSoalRaw
    };
}

// Database Chatbot AI Simulator - Predefined Intelligent Rules
export const chatbotDatabase = {
    greetings: [
        "Halo! Saya EduAI Assistant. Ada yang bisa saya bantu terkait pelajaran Informatika SMK hari ini?",
        "Selamat datang! Saya di sini siap mendampingi Anda belajar Pemrograman, Jaringan, Sistem Komputer, dan Desain Grafis. Mau mulai membahas materi apa?",
        "Hai! Yuk tingkatkan Computational Thinking kita hari ini. Ajukan pertanyaan seputar tugas Informatika Anda!"
    ],
    fallback: [
        "Pertanyaan yang bagus! Namun, fokus simulasi pembelajaran saya mencakup **Pemrograman Dasar**, **Jaringan Komputer**, **Sistem Komputer**, dan **Desain Grafis**.<br><br>Coba tanyakan kata kunci seperti: <em>'apa itu array'</em>, <em>'bagaimana cara subnetting'</em>, <em>'jelaskan siklus CPU'</em>, atau <em>'prinsip desain grafis'</em>.",
        "Maaf, saya belum memahami konteks tersebut karena batasan simulasi offline. Sebagai asisten Informatika SMK, mari kita berdiskusi tentang penulisan kode HTML, subnet mask, diagram CPU, atau visual hierarchy!",
        "Hmm, saya tidak menemukan materi itu di database lokal platform. Bagaimana jika kita bahas implementasi *Computational Thinking* pada materi Pemrograman Dasar saja?"
    ],
    keywords: [
        {
            keys: ["array", "larik", "index", "indeks", "push", "pop"],
            response: "<strong>Simuliasi AI - Topik: Pemrograman Dasar</strong><br><br><strong>Array</strong> adalah struktur data linear yang digunakan untuk menyimpan kumpulan data dengan tipe sejenis dalam memori secara berurutan. <br><br>Setiap data di dalam array diidentifikasi dengan angka penunjuk yang disebut <strong>indeks</strong> (dimulai dari 0).<br>Contoh metode penting JavaScript:<br>• <code>push()</code>: Menambah elemen baru ke akhir array.<br>• <code>pop()</code>: Menghapus elemen terakhir dari array.<br><br><em>Apakah Anda ingin mencoba menulis kode Array di fitur <strong>Virtual Code Lab</strong>?</em>"
        },
        {
            keys: ["subnetting", "ip address", "ip", "cidr", "prefix", "netmask", "subnet"],
            response: "<strong>Simuliasi AI - Topik: Jaringan Komputer</strong><br><br><strong>Subnetting</strong> adalah teknik membagi satu jaringan fisik besar menjadi beberapa sub-jaringan yang lebih kecil (subnet).<br><br>Manfaat subnetting:<br>1. Mengurangi kemacetan lalu lintas data (domain broadcast lebih kecil).<br>2. Meningkatkan keamanan akses data.<br>3. Menghemat ruang alokasi IP Address.<br><br>Prefix CIDR (seperti <code>/24</code>) menentukan jumlah bit biner Network ID. Semakin besar angka prefix, semakin sedikit kapasitas jumlah komputer client (Host ID) di dalamnya."
        },
        {
            keys: ["cpu", "fetch", "decode", "execute", "alu", "otak komputer", "hardware"],
            response: "<strong>Simuliasi AI - Topik: Sistem Komputer</strong><br><br>Komponen CPU memproses seluruh perintah menggunakan siklus <strong>Fetch-Decode-Execute</strong>:<br><br>1. <strong>Fetch:</strong> Mengambil data/instruksi dari RAM.<br>2. <strong>Decode:</strong> Menerjemahkan pola biner instruksi.<br>3. <strong>Execute:</strong> Menjalankan aksi fisik di dalam sirkuit ALU.<br><br>Siklus ini berjalan miliaran kali dalam satu detik (diukur dalam Hertz/GHz) untuk menghasilkan respons aplikasi yang lancar."
        },
        {
            keys: ["desain", "desain grafis", "hierarchy", "warna", "rgb", "hsl", "visual", "kontras"],
            response: "<strong>Simuliasi AI - Topik: Desain Grafis / UI-UX</strong><br><br>Untuk membuat tampilan web yang memikat (seperti aplikasi ini), desainer menerapkan prinsip <strong>Visual Hierarchy</strong>:<br><br>1. <strong>Focal Point:</strong> Memilih satu elemen terpenting untuk dilihat pertama kali (menggunakan warna menyala).<br>2. <strong>Contrast:</strong> Perbedaan kontras warna teks dan latar belakang (penting untuk aksesibilitas kontras AA/AAA).<br>3. <strong>White Space:</strong> Jarak bersih antar elemen untuk mencegah tampilan terkesan penuh sesak.<br><br>Warna digital menggunakan format <strong>RGB</strong> (Red, Green, Blue) atau <strong>HSL</strong> (Hue, Saturation, Lightness)."
        },
        {
            keys: ["computational thinking", "ct", "dekomposisi", "abstraksi", "pola", "algoritma"],
            response: "<strong>Simuliasi AI - Landasan Penelitian Akademis</strong><br><br><strong>Computational Thinking (Berpikir Komputasional)</strong> adalah metode pemecahan masalah dengan mengadopsi cara kerja ilmuwan komputer. Terdiri dari 4 pilar utama:<br><br>• <strong>Dekomposisi:</strong> Memecah masalah kompleks.<br>• <strong>Pengenalan Pola:</strong> Mencari kesamaan antar kasus.<br>• <strong>Abstraksi:</strong> Membuang detail yang tidak penting untuk fokus pada inti.<br>• <strong>Algoritma:</strong> Merancang langkah terstruktur untuk solusi.<br><br>Metode ini terbukti meningkatkan kemampuan analitik siswa SMK secara signifikan!"
        },
        {
            keys: ["html", "css", "coding", "editor", "web", "belajar coding"],
            response: "<strong>Simuliasi AI - Belajar Menulis Kode Web</strong><br><br>Untuk merancang website, kita membutuhkan:<br>• <strong>HTML (HyperText Markup Language):</strong> Sebagai struktur rangka halaman.<br>• <strong>CSS (Cascading Style Sheets):</strong> Sebagai penghias estetika tampilan.<br><br>Silakan navigasikan menu ke <strong>Virtual Code Lab</strong> untuk mencoba menulis kode langsung dan melihat hasilnya secara real-time!"
        }
    ]
};

// Gamification Daily Quests & Configurations
export const dailyQuests = [
    { id: "quest-read", desc: "Membaca 1 Modul Materi Interaktif", points: 20, storageKey: "quest_read_done" },
    { id: "quest-chat", desc: "Mengajukan Pertanyaan di AI Chat Simulator", points: 15, storageKey: "quest_chat_done" },
    { id: "quest-quiz", desc: "Menjawab Kuis HOTS & Dapat Skor 100", points: 40, storageKey: "quest_quiz_done" },
    { id: "quest-code", desc: "Menjalankan Kode Pertama di Virtual Code Lab", points: 25, storageKey: "quest_code_done" }
];

// Badge Achievements Configuration
export const badgesList = [
    { id: "badge-first", name: "Inisiasi Awal", desc: "Mulai belajar di platform EduAI", icon: "rocket", xpReward: 20 },
    { id: "badge-reader", name: "Kolektor Teori", desc: "Menyelesaikan membaca seluruh modul pembelajaran", icon: "book-open", xpReward: 50 },
    { id: "badge-chat", name: "AI Navigator", desc: "Bertanya 3 kali pada AI Chat Simulator", icon: "messages-square", xpReward: 30 },
    { id: "badge-quiz", name: "HOTS Champion", desc: "Mendapatkan nilai sempurna di Kuis HOTS", icon: "zap", xpReward: 60 },
    { id: "badge-coder", name: "Code Warrior", desc: "Berhasil melakukan kompilasi kode di Virtual Lab", icon: "terminal", xpReward: 40 },
    { id: "badge-perfect", name: "Master CT", desc: "Memiliki keaktifan belajar harian penuh", icon: "shield-check", xpReward: 100 }
];

// Dummy Leaderboard Data for Gamification Social Aspect
export const dummyLeaderboard = [
    { rank: 1, name: "Reza Pratama (XI RPL 1)", level: 5, xp: 480, avatar: "RP" },
    { rank: 2, name: "Siti Rahma (XI TKJ 2)", level: 4, xp: 395, avatar: "SR" },
    { rank: 3, name: "Muhammad Dani (XI RPL 2)", level: 3, xp: 290, avatar: "MD" },
    { rank: 4, name: "Anda (Siswa Informatika)", level: 1, xp: 150, avatar: "SMK", isUser: true },
    { rank: 5, name: "Dewi Lestari (XI MM 1)", level: 2, xp: 140, avatar: "DL" }
];
