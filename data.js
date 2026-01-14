/* data.js - Mock Data & Configuration */

// --- UTILITIES FOR GENERATING QUESTIONS ---

const genPersonality = (startId, count) => {
    const questions = [
        "Apakah Anda sering merasa lelah setelah berinteraksi dengan banyak orang dalam waktu lama?",
        "Saat menghadapi masalah, apakah Anda lebih suka menyelesaikannya sendiri atau meminta saran teman?",
        "Apakah Anda orang yang sangat detail dan terorganisir, atau lebih suka melihat gambaran besarnya saja?",
        "Dalam sebuah diskusi, apakah Anda lebih sering mendengarkan atau mendominasi percakapan?",
        "Apakah Anda mudah merasa bosan dengan rutinitas yang itu-itu saja?",
        "Jika ada rencana dadakan di akhir pekan, apakah Anda akan merasa terganggu?",
        "Apakah Anda cenderung mengambil keputusan berdasarkan logika atau perasaan?",
        "Saat menonton film sedih, apakah Anda mudah menangis?",
        "Apakah Anda merasa nyaman menjadi pusat perhatian di pesta?",
        "Apakah Anda orang yang suka memulai percakapan dengan orang asing?",
        "Jika Anda harus bekerja dalam tim, apakah Anda lebih suka menjadi pemimpin atau anggota?",
        "Apakah Anda sering memikirkan kembali kesalahan masa lalu (overthinking)?",
        "Apakah Anda merasa mudah memaafkan orang yang telah menyakiti Anda?",
        "Saat belanja, apakah Anda menawar harga atau langsung membayar sesuai label?",
        "Apakah Anda lebih suka menghabiskan malam minggu dengan membaca buku di rumah daripada pergi keluar?",
        "Apakah Anda sering merasa cemas memikirkan masa depan?",
        "Jika teman Anda terlambat, apakah Anda akan langsung menegurnya?",
        "Apakah Anda suka mencoba makanan baru yang asing bagi Anda?",
        "Apakah Anda orang yang optimis bahwa segala sesuatu akan berjalan baik?",
        "Apakah Anda sulit menolak permintaan tolong dari orang lain (nggak enakan)?",
        "Saat marah, apakah Anda cenderung meledak-ledak atau memendamnya?",
        "Apakah Anda suka merencanakan segala sesuatu jauh-jauh hari?",
        "Apakah Anda merasa energi Anda meningkat saat berada di alam terbuka?",
        "Apakah Anda sering merasa iri dengan pencapaian orang lain di media sosial?",
        "Apakah Anda tipe orang yang 'to the point' atau suka berbasa-basi dulu?",
        "Jika ada konflik, apakah Anda tipe yang menghindar atau langsung menghadapinya?",
        "Apakah Anda merasa mudah bergaul dengan orang yang memiliki pandangan politik berbeda?",
        "Saat bekerja, apakah Anda lebih produktif di suasana sepi atau suasana kafe yang ramai?",
        "Apakah Anda sering melamun tentang hal-hal yang tidak realistis?",
        "Apakah Anda memprioritaskan kesuksesan karir di atas kehidupan pribadi?",
        "Apakah Anda merasa mudah beradaptasi dengan lingkungan baru yang asing?",
        "Apakah Anda sering mengkritik diri sendiri terlalu keras?",
        "Apakah Anda lebih suka hadiah berupa barang atau pengalaman (jalan-jalan)?",
        "Apakah Anda orang yang sangat kompetitif dalam segala hal?",
        "Saat sedih, apakah Anda butuh ditemani atau ingin sendirian?",
        "Apakah Anda sering mengambil resiko besar demi keuntungan besar?",
        "Apakah Anda tipe yang setia pada satu merek produk atau suka gonta-ganti?",
        "Apakah Anda merasa memiliki intuisi (firasat) yang kuat?",
        "Apakah Anda sering menunda-nunda pekerjaan sampai detik terakhir (deadliner)?",
        "Apakah Anda merasa mudah tersinggung dengan candaan orang lain?",
        "Apakah Anda lebih suka berbicara lewat telepon daripada chat/text?",
        "Apakah Anda menjaga kerapian kamar/meja kerja setiap saat?",
        "Apakah Anda percaya pada keberuntungan atau hanya kerja keras?",
        "Apakah Anda orang yang sangat sentimental menyimpan barang kenangan?",
        "Jika ada aturan yang menurut Anda tidak masuk akal, apakah Anda akan melanggarnya?",
        "Apakah Anda sering merasa kesepian meskipun dikelilingi banyak orang?",
        "Apakah Anda lebih menghargai kejujuran yang menyakitkan atau kebohongan putih?",
        "Apakah Anda tipe orang yang bangun pagi-pagi sekali setiap hari?",
        "Apakah Anda merasa hidup Anda saat ini sudah sesuai dengan impian masa kecil?",
        "Apakah Anda siap menerima kritik tanpa merasa diserang secara personal?"
    ];

    return questions.slice(0, count).map((q, i) => ({
        id: `p_${startId + i}`,
        type: 'personality',
        question: q,
        category: 'Kepribadian',
        options: [
            { text: "Sangat Tidak", score: 1 },
            { text: "Tidak", score: 2 },
            { text: "Ya", score: 3 },
            { text: "Sangat Ya", score: 4 }
        ]
    }));
};

const genIQ = (startId, count) => {
    const list = [];
    for (let i = 0; i < count; i++) {
        let qText, cat, opts;
        const type = i % 5;

        if (type === 0) {
            const start = Math.floor(Math.random() * 20);
            const step = Math.floor(Math.random() * 5) + 2;
            const seq = [start, start + step, start + step * 2, start + step * 3];
            const ans = start + step * 4;
            qText = `Lengkapi pola: ${seq.join(", ")} ...?`;
            cat = 'Numerik';
            opts = [ans, ans - 1, ans + 2, ans + 10].map(val => ({ text: val.toString(), score: val === ans ? 5 : 0 }));
        }
        else if (type === 1) {
            const a = Math.floor(Math.random() * 50) + 10;
            const b = Math.floor(Math.random() * 40) + 5;
            const ans = a + b - 5;
            qText = `Hitunglah: ${a} + ${b} - 5 = ...`;
            cat = 'Berhitung';
            opts = [ans, ans + 5, ans - 2, ans + 10].map(val => ({ text: val.toString(), score: val === ans ? 5 : 0 }));
        }
        else if (type === 2) {
            qText = `Manakah angka yang GANJIL dari pilihan berikut?`;
            cat = 'Logika';
            const correct = (Math.floor(Math.random() * 10) * 2) + 1;
            const w1 = (Math.floor(Math.random() * 10) * 2);
            const w2 = (Math.floor(Math.random() * 10) * 2) + 4;
            const w3 = (Math.floor(Math.random() * 10) * 2) + 10;
            opts = [{ text: correct, score: 5 }, { text: w1, score: 0 }, { text: w2, score: 0 }, { text: w3, score: 0 }];
        }
        else if (type === 3) {
            const words = [
                { q: "BESAR", a: "AGUNG", w: ["KECIL", "SEMPIT", "LEMAH"] },
                { q: "CERDAS", a: "PINTAR", w: ["BODOH", "LAMBAT", "MALAS"] },
                { q: "CEPAT", a: "KILAT", w: ["LAMBAT", "PELAN", "SANTAI"] },
                { q: "KAYA", a: "BERADA", w: ["MISKIN", "SUSAH", "KURANG"] }
            ];
            const w = words[i % words.length];
            qText = `Sinonim dari kata "${w.q}" adalah...`;
            cat = 'Verbal';
            opts = [{ text: w.a, score: 5 }, ...w.w.map(s => ({ text: s, score: 0 }))];
        }
        else {
            qText = "Jika KOTAK = 5 huruf, LINGKARAN = 9 huruf. Maka SEGITIGA = ...";
            cat = 'Analogi';
            opts = [{ text: "8", score: 5 }, { text: "6", score: 0 }, { text: "9", score: 0 }, { text: "10", score: 0 }];
        }
        opts.sort(() => 0.5 - Math.random());

        list.push({
            id: `iq_${startId + i}`,
            type: 'iq',
            question: qText,
            category: cat,
            options: opts
        });
    }
    return list;
};

const genAptitude = (startId, count) => {
    const scenarios = [
        "Anda melihat mesin kopi rusak. Apa yang Anda lakukan? (Memperbaiki sendiri)",
        "Ada diskusi tentang teori alam semesta. Anda? (Sangat antusias mendengarkan)",
        "Teman sedang sedih. Anda? (Mendengarkan curhatnya berjam-jam)",
        "Melihat lukisan abstrak di galeri. Anda? (Mencoba menafsirkan maknanya)",
        "Diminta menjadi ketua panitia 17-an. Anda? (Langsung menerima tantangan)",
        "Mengisi waktu luang dengan? (Membaca tentang penemuan teknologi baru)",
        "Anda lebih suka bekerja di? (Laboratorium yang tenang)",
        "Pelajaran favorit masa sekolah? (Matematika / Fisika)",
        "Pelajaran favorit masa sekolah? (Seni Budaya)",
        "Pelajaran favorit masa sekolah? (Sosiologi / Bahasa)",
        "Jika punya uang 1 Miliar, Anda akan? (Mendirikan Startup Bisnis)",
        "Jika punya uang 1 Miliar, Anda akan? (Membangun Sekolah Gratis)",
        "Jika punya uang 1 Miliar, Anda akan? (Keliling dunia memotret momen)",
        "Anda lebih suka hadiah berupa? (Gadget canggih terbaru)",
        "Anda lebih suka hadiah berupa? (Alat lukis lengkap)",
        "Cita-cita masa kecil? (Menjadi dokter/penolong)",
        "Cita-cita masa kecil? (Menjadi pilot/masinis)",
        "Lebih suka menonton film genre? (Dokumenter sains)",
        "Lebih suka menonton film genre? (Drama kemanusiaan)",
        "Lebih suka menonton film genre? (Sci-Fi / Futuristik)",
        "Saat melihat data berantakan, Anda? (Langsung merapikannya di Excel)",
        "Saat melihat ruangan berantakan, Anda? (Mendesain ulang tata letaknya)",
        "Topik obrolan paling seru? (Masalah politik dan ekonomi)",
        "Topik obrolan paling seru? (Masalah perasaan dan hubungan)",
        "Topik obrolan paling seru? (Gadget dan spesifikasi mesin)",
        "Anda merasa bangga jika? (Berhasil membuat orang tertawa)",
        "Anda merasa bangga jika? (Berhasil memecahkan kode rumit)",
        "Anda merasa bangga jika? (Karya seni Anda dipuji)",
        "Bekerja di luar ruangan atau di dalam? (Luar ruangan, fisik aktif)",
        "Bekerja di luar ruangan atau di dalam? (Dalam ruangan, AC dingin)",
        "Anda lebih suka menjadi? (Arsitek)",
        "Anda lebih suka menjadi? (Psikolog)",
        "Anda lebih suka menjadi? (Akuntan)",
        "Anda lebih suka menjadi? (Jurnalis)",
        "Anda lebih suka menjadi? (Programmer)",
        "Anda lebih suka menjadi? (Desainer Grafis)",
        "Anda lebih suka menjadi? (Manajer Pemasaran)",
        "Gaya belajar Anda? (Mempraktekkan langsung)",
        "Gaya belajar Anda? (Membaca buku tebal)",
        "Gaya belajar Anda? (Diskusi kelompok)",
        "Anda lebih suka tugas yang? (Jelas instruksinya)",
        "Anda lebih suka tugas yang? (Bebas kreasinya)",
        "Anda lebih suka tugas yang? (Melibatkan banyak orang)",
        "Saat ada peraturan baru, Anda? (Menganalisis dampaknya)",
        "Saat ada peraturan baru, Anda? (Langsung mematuhinya)",
        "Pencapaian terbesar adalah? (Menemukan inovasi)",
        "Pencapaian terbesar adalah? (Membantu ribuan orang)",
        "Pencapaian terbesar adalah? (Menjadi kaya raya)",
        "Pencapaian terbesar adalah? (Membuat mahakarya abadi)",
        "Sifat dominan Anda? (Logis dan Analitis)"
    ];

    return scenarios.slice(0, count).map((text, i) => ({
        id: `ap_${startId + i}`,
        type: 'aptitude',
        question: text,
        category: 'Minat',
        options: [
            { text: "Tidak Gue Banget", score: 1 },
            { text: "Biasa Saja", score: 2 },
            { text: "Lumayan", score: 3 },
            { text: "Gue Banget!", score: 4 }
        ]
    }));
};

// Helper for Logic - NEW: Brain Teasers & Riddles
const genLogic = (startId, count) => {
    const riddles = [
        { q: "Ayah Rini punya 5 anak: Nana, Nini, Nunu, Nene. Siapa anak kelima?", a: "Rini", w: ["Nono", "Nanya", "Rina"] },
        { q: "Jika Anda menyalip orang di posisi ke-2 dalam lomba lari, Anda sekarang posisi...", a: "Ke-2", w: ["Ke-1", "Ke-3", "Ke-4"] },
        { q: "Bulan apa yang memiliki 28 hari?", a: "Semua bulan", w: ["Februari saja", "Maret", "Tidak ada"] },
        { q: "Apa yang naik tapi tidak pernah turun?", a: "Umur", w: ["Gaji", "Air hujan", "Pesawat"] },
        { q: "Saya punya leher tapi tidak punya kepala. Apakah saya?", a: "Baju", w: ["Botol", "Jerapah", "Orang"] },
        { q: "Semakin banyak yang diambil, semakin besar ia menjadi. Apa itu?", a: "Lubang", w: ["Hutang", "Balon", "Nafsu makan"] },
        { q: "Apa yang bisa dipegang tangan kanan tapi tidak bisa dipegang tangan kiri?", a: "Siku kiri", w: ["Kaki kanan", "Telinga kiri", "Hidung"] },
        { q: "Jika 3 kucing butuh 3 menit untuk menangkap 3 tikus, berapa menit 100 kucing menangkap 100 tikus?", a: "3 Menit", w: ["100 Menit", "300 Menit", "1 Menit"] },
        { q: "Ibu Budi membeli 5 apel. Dimakan Budi 1, sisa berapa?", a: "4", w: ["5", "3", "0"] },
        { q: "Benda apa yang jika dipecahkan baru bisa digunakan?", a: "Telur", w: ["Kaca", "Piring", "Kayu"] },

        { q: "Mana yang lebih berat: 1 kg kapas atau 1 kg besi?", a: "Sama berat", w: ["Besi", "Kapas", "Tidak tahu"] },
        { q: "Anda masuk ruangan gelap. Ada lilin, kompor minyak, dan lampu petromak. Anda hanya punya 1 korek. Mana yang dinyalakan dulu?", a: "Korek api", w: ["Lilin", "Kompor", "Lampu"] },
        { q: "Hewan apa yang kakinya di kepala?", a: "Kutu Rambut", w: ["Gurita", "Udang", "Laba-laba"] },
        { q: "Milik Anda, tapi lebih sering digunakan orang lain. Apa itu?", a: "Nama", w: ["Uang", "Baju", "Wajah"] },
        { q: "Apa yang punya banyak gigi tapi tidak bisa menggigit?", a: "Resleting/Sisir", w: ["Hiu", "Nenek", "Gergaji"] },
        { q: "Jika kemarin lusa adalah Senin, maka besok adalah hari...", a: "Kamis", w: ["Rabu", "Jumat", "Selasa"] },
        { q: "Ada di awal 'Pagi' tapi tidak ada di 'Siang'. Ada di akhir 'Atap'. Apa saya?", a: "Huruf P", w: ["Matahari", "Huruf A", "Awan"] },
        { q: "Pintu apa yang didorong sepuluh orang pun tidak akan terbuka?", a: "Pintu yang tulisannya TARIK", w: ["Pintu besi", "Pintu hati", "Pintu terkunci"] },
        { q: "Budi tidur jam 8 malam dan menyetel alarm jam 9 pagi. Berapa jam Budi tidur?", a: "1 Jam (jika alarm jam beker analog)", w: ["13 Jam", "8 Jam", "12 Jam"] },
        { q: "Siapa suami dari nenek kamu?", a: "Kakek", w: ["Ayah", "Paman", "Kakak"] },

        // Adding Logical Series & Deduction
        { q: "A = 1, B = 2, C = 3. Maka H = ...", a: "8", w: ["7", "9", "6"] },
        { q: "Lengkapi deret: 1, 1, 2, 3, 5, 8, ... (Fibonacci)", a: "13", w: ["11", "12", "15"] },
        { q: "Lengkapi deret: J, F, M, A, M, ... (Bulan)", a: "J (Juni)", w: ["A (Agustus)", "I (Indah)", "S (Sept)"] },
        { q: "Merah : Berhenti = Hijau : ...", a: "Jalan", w: ["Rumput", "Segar", "Lari"] },
        { q: "Dokter : Pasien = Guru : ...", a: "Murid", w: ["Sekolah", "Papan tulis", "Buku"] },

        // More Lateral Thinking
        { q: "Seseorang kehujanan tapi rambutnya tidak basah. Kenapa?", a: "Dia botak", w: ["Dia pakai helm", "Dia lari cepat", "Dia bohong"] },
        { q: "Apa yang punya mata tapi tidak bisa melihat?", a: "Jarum / Badai", w: ["Patung", "Kluk", "Orang buta"] },
        { q: "Benda apa yang selalu datang tapi tidak pernah tiba?", a: "Hari esok", w: ["Paket", "Gaji", "Masa lalu"] },
        { q: "Jika 1 = 5, 2 = 25, 3 = 125, 4 = 625, Maka 5 = ...", a: "1 (Logika Kebalikan)", w: ["3125", "25", "0"] },
        { q: "Seorang petani punya 17 domba. Semua mati kecuali 9. Berapa yang hidup?", a: "9", w: ["8", "0", "17"] },

        { q: "Rumah merah di jalan kiri, rumah biru di jalan kanan. Dimana rumah putih?", a: "Di Washington DC", w: ["Di tengah", "Di belakang merah", "Tidak ada"] },
        { q: "Apa yang bisa diisi dengan tangan kosong?", a: "Sarung tangan", w: ["Ember", "Botol", "Saku"] },
        { q: "Benda apa yang saat dijemur basah?", a: "Es Batu / Keringat", w: ["Baju", "Handuk", "Air"] },
        { q: "Budi, Anto, dan Wati adalah nama anak Pak Rahmat. Siapa nama ayahnya?", a: "Pak Rahmat", w: ["Tidak disebutkan", "Budi", "Anto"] },
        { q: "Apa yang harus dipecahkan sebelum dimakan?", a: "Telur", w: ["Piring", "Meja", "Kelapa"] },
        { q: "Apa yang selalu bertambah dan tidak pernah berkurang?", a: "Usia", w: ["Uman", "Tinggi badan", "Berat badan"] },
        { q: "Ia punya kaki 4 di pagi hari, 2 di siang hari, 3 di sore hari. Siapa dia?", a: "Manusia", w: ["Monster", "Kuda", "Kucing"] },
        { q: "Apa yang ada di ujung langit?", a: "Huruf T", w: ["Bintang", "Awan", "Surga"] },
        { q: "Jika dibutuhkan 10 menit untuk merebus 1 telur, berapa lama merebus 5 telur bersamaan?", a: "10 Menit", w: ["50 Menit", "5 Menit", "1 Menit"] },
        { q: "Apa yang dimiliki kucing tapi tidak dimiliki hewan lain?", a: "Anak kucing", w: ["Cakar", "Kumis", "Ekor"] },

        { q: "Lengkapi: S, S, R, K, J, S, ...", a: "M (Minggu)", w: ["S (Senin)", "K (Kamis)", "R (Rabu)"] },
        { q: "1, 2, 4, 8, 16, ...", a: "32", w: ["30", "24", "20"] },
        { q: "Apa yang bisa keliling dunia tapi tetap di pojok?", a: "Perangko", w: ["Pesawat", "Koper", "Internet"] },
        { q: "Apa yang lebih ringan dari bulu tapi tak ada yang kuat menahannya lama?", a: "Napas", w: ["Kapas", "Asap", "Air"] },
        { q: "Apa beda burung dengan kipas angin?", a: "Burung bisa kipas-kipas", w: ["Sama saja", "Kipas angin dingin", "Baling-baling"] },
        { q: "Kenapa orang takut hujan?", a: "Karena hujan air", w: ["Basah", "Sakit", "Petir"] },
        { q: "Apa bahasa Balinya sapi?", a: "Mooh (Suara)", w: ["Sapi", "Lembu", "Banteng"] },
        { q: "Awan apa yang bikin senang?", a: "Awanna be with you", w: ["Awan cerah", "Awan mendung", "Awan putih"] },
        { q: "Kenapa air laut asin?", a: "Karena garamnya larut", w: ["Keringat ikan", "Ada ikannya", "Takdir"] },
        { q: "Apa yang jauh di mata dekat di hati?", a: "Empedu", w: ["Pacar", "Keluarga", "Tuhan"] }
    ];

    // Ensure we have 50 items by repeating or cycling if list < 50, but I wrote exactly 50 here.
    const finalList = riddles.length < 50
        ? [...riddles, ...riddles].slice(0, 50)
        : riddles.slice(0, 50);

    return finalList.map((r, i) => {
        // Shuffle options manually for each question instance
        const options = [
            { text: r.a, score: 5 },
            { text: r.w[0], score: 0 },
            { text: r.w[1], score: 0 },
            { text: r.w[2], score: 0 }
        ].sort(() => 0.5 - Math.random());

        return {
            id: `lg_${startId + i}`,
            type: 'logic',
            question: r.q,
            category: 'Teka-Teki',
            options: options
        };
    });
};


// --- CONSTRUCTION OF TEST DATA ---

const TEST_DATA = {
    personality: [
        ...genPersonality(1, 50)
    ],
    iq: [
        ...genIQ(1, 50)
    ],
    aptitude: [
        ...genAptitude(1, 50)
    ],
    logic: [
        ...genLogic(1, 50)
    ]
};

const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "123"
};

// Interpretation Logic
const getResultInterpretation = (score, type) => {
    // Current app.js scales 10 questions score (*5) to match this 200-250 range.

    if (type === 'iq') {
        if (score >= 200) return { category: "IQ Superior (Genius)", desc: "Kapasitas intelektual Anda luar biasa tinggi." };
        if (score >= 150) return { category: "IQ Tinggi", desc: "Anda memiliki kemampuan analisis yang sangat baik." };
        if (score >= 100) return { category: "IQ Rata-rata", desc: "Kemampuan logika Anda standarnya baik." };
        return { category: "Perlu Latihan", desc: "Disarankan untuk lebih sering melatih otak dengan teka-teki." };
    }

    if (type === 'logic') {
        if (score >= 200) return { category: "Master Logika", desc: "Anda bisa berpikir 'out of the box' dan sangat cerdas!" };
        if (score >= 100) return { category: "Logika Baik", desc: "Anda mengerti logika dasar dan teka-teki umum." };
        return { category: "Logika Polos", desc: "Anda mungkin terlalu jujur atau berpikir terlalu lurus." };
    }

    if (type === 'aptitude') {
        if (score <= 80) return { category: "Tipe Realistis (Teknikal)", desc: "Anda berbakat di bidang mesin, alat, dan pekerjaan fisik." };
        if (score <= 120) return { category: "Tipe Investigatif (Pemikir)", desc: "Anda cocok menjadi peneliti, analis, atau ilmuwan." };
        if (score <= 160) return { category: "Tipe Artistik (Seni)", desc: "Anda memiliki jiwa seni yang tinggi, cocok di desain atau sastra." };
        return { category: "Tipe Sosial & Enterprising", desc: "Anda cocok bekerja dengan orang banyak, pengaruh, dan kepemimpinan." };
    }

    // Default: Personality
    if (score <= 120) return { category: "Introvert", desc: "Anda cenderung memproses hal secara internal dan menikmati kesendirian." };
    if (score <= 160) return { category: "Ambivert", desc: "Anda fleksibel, bisa menjadi pendengar baik maupun pembicara aktif." };
    return { category: "Ekstrovert", desc: "Anda mendapatkan energi dari interaksi sosial dan dunia luar." };
};

// Data Store Helper
const DataStore = {
    getQuestions: (type = 'personality') => {
        const stored = localStorage.getItem('mm_questions_' + type);

        // AUTO-FIX Check
        if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed.length < 20 && TEST_DATA[type] && TEST_DATA[type].length >= 50) {
                localStorage.removeItem('mm_questions_' + type);
                return TEST_DATA[type];
            }
            // Check for Logic "Template" questions to force refresh for Logic too
            if (type === 'logic' && parsed[0]?.question.includes("Semua yang")) {
                localStorage.removeItem('mm_questions_' + type);
                return TEST_DATA[type];
            }
            return parsed;
        }

        return TEST_DATA[type] || [];
    },
    saveQuestions: (questions, type = 'personality') => {
        localStorage.setItem('mm_questions_' + type, JSON.stringify(questions));
    },
    getUsers: () => {
        const stored = localStorage.getItem('mm_users');
        return stored ? JSON.parse(stored) : [];
    },
    saveUserResult: (user) => {
        const users = DataStore.getUsers();
        users.push({
            ...user,
            date: new Date().toLocaleDateString()
        });
        localStorage.setItem('mm_users', JSON.stringify(users));
    },
    getAdminCredentials: () => {
        const stored = localStorage.getItem('mm_admin_creds');
        return stored ? JSON.parse(stored) : ADMIN_CREDENTIALS;
    },
    saveAdminCredentials: (creds) => {
        localStorage.setItem('mm_admin_creds', JSON.stringify(creds));
    },
    resetAdminCredentials: () => {
        localStorage.removeItem('mm_admin_creds');
    },
    getMessages: () => {
        const stored = localStorage.getItem('mm_messages');
        if (stored) return JSON.parse(stored);

        return [{
            id: 1700000000000,
            date: new Date().toLocaleDateString(),
            name: "Budi (Contoh)",
            email: "budi@contoh.com",
            msg: "Halo, ini contoh pesan."
        }];
    },
    saveMessage: (msg) => {
        const messages = DataStore.getMessages();
        messages.push({
            id: Date.now(),
            date: new Date().toLocaleDateString(),
            ...msg
        });
        localStorage.setItem('mm_messages', JSON.stringify(messages));
    },
    deleteMessage: (id) => {
        const messages = DataStore.getMessages().filter(m => m.id !== id);
        localStorage.setItem('mm_messages', JSON.stringify(messages));
    }
};
