/* app.js - Main Application Logic */

const app = {
    // State
    state: {
        currentUser: null,
        currentTestType: 'personality',
        currentQuestions: [],
        currentQuestionIndex: 0,
        score: 0,
        answers: [], // { questionId, score }
        timerInterval: null,
        timerSeconds: 0,
        isAdminLoggedIn: false
    },

    init: () => {
        app.showPage('home');
        // Check if admin was logged in? No, separate session for security demo.
    },

    // Navigation / Router
    showPage: (pageId) => {
        // Hide all pages
        document.querySelectorAll('.page-section').forEach(el => {
            el.classList.remove('active');
            el.classList.add('hidden');
            el.style.display = 'none';
        });

        // Show target page
        const target = document.getElementById(pageId);
        if (target) {
            target.style.display = 'block';
            // Force redraw/reflow if needed, but usually not
            setTimeout(() => {
                target.classList.remove('hidden');
                target.classList.add('active');
            }, 10);
            window.scrollTo(0, 0);
        }

        // Update Nav
        document.querySelectorAll('.nav-links a').forEach(el => el.classList.remove('active'));
    },

    /* --- TEST FLOW --- */

    startTestFlow: () => {
        app.showPage('user-entry');
    },

    submitUserData: () => {
        const name = document.getElementById('userName').value;
        const age = document.getElementById('userAge').value;
        const type = document.getElementById('testType').value;

        if (name && age && type) {
            app.state.currentUser = { name, age, testType: type };
            app.state.currentTestType = type;
            app.startTest();
        } else {
            alert("Mohon lengkapi data diri Anda!");
        }
    },

    submitContactForm: () => {
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const msg = document.getElementById('contactMessage').value;

        if (name && email && msg) {
            DataStore.saveMessage({ name, email, msg });
            alert("Terima kasih! Pesan Anda telah kami terima.");
            // Reset form
            document.getElementById('contactName').value = '';
            document.getElementById('contactEmail').value = '';
            document.getElementById('contactMessage').value = '';
        } else {
            alert("Mohon lengkapi semua kolom!");
        }
    },

    startTest: () => {
        app.state.currentQuestionIndex = 0;
        app.state.score = 0;
        app.state.answers = [];
        app.state.timerSeconds = 0;

        // Get all questions from pool
        const allQuestions = DataStore.getQuestions(app.state.currentTestType);

        // Shuffle and pick 10
        const shuffled = allQuestions.sort(() => 0.5 - Math.random());
        app.state.currentQuestions = shuffled.slice(0, 10);

        app.showPage('test-interface');
        app.loadQuestion();
        app.startTimer();
    },

    startTimer: () => {
        if (app.state.timerInterval) clearInterval(app.state.timerInterval);
        app.state.timerInterval = setInterval(() => {
            app.state.timerSeconds++;
            const mins = Math.floor(app.state.timerSeconds / 60).toString().padStart(2, '0');
            const secs = (app.state.timerSeconds % 60).toString().padStart(2, '0');
            document.getElementById('timer').innerText = `${mins}:${secs}`;
        }, 1000);
    },

    loadQuestion: () => {
        // use local subset of questions
        const questions = app.state.currentQuestions;
        const currentQ = questions[app.state.currentQuestionIndex];

        if (!currentQ) {
            app.finishTest();
            return;
        }

        // Update UI
        document.getElementById('question-counter').innerText = `Soal ${app.state.currentQuestionIndex + 1} dari ${questions.length}`;
        document.getElementById('question-text').innerText = currentQ.question;

        // Update Progress Bar
        const progress = ((app.state.currentQuestionIndex) / questions.length) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;

        // Render Options
        const container = document.getElementById('options-container');
        container.innerHTML = '';

        currentQ.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt.text;
            btn.onclick = () => app.selectOption(idx, opt.score, btn);
            container.appendChild(btn);
        });

        // Controls
        document.getElementById('prevBtn').disabled = app.state.currentQuestionIndex === 0;
    },

    selectOption: (index, score, btnElement) => {
        // UI
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btnElement.classList.add('selected');

        // Save Answer
        app.state.answers[app.state.currentQuestionIndex] = score;
    },

    nextQuestion: () => {
        if (app.state.answers[app.state.currentQuestionIndex] === undefined) {
            alert("Pilih jawaban terlebih dahulu!");
            return;
        }

        app.state.currentQuestionIndex++;
        app.loadQuestion();
    },

    prevQuestion: () => {
        if (app.state.currentQuestionIndex > 0) {
            app.state.currentQuestionIndex--;
            app.loadQuestion();
        }
    },

    finishTest: () => {
        clearInterval(app.state.timerInterval);

        // Calculate Score
        const totalScore = app.state.answers.reduce((a, b) => a + b, 0);
        app.state.score = totalScore;

        // Get Interpretation
        // NOTE: Score is now based on 10 questions. Max Score = 40 (Personality/Aptitude) or 50 (IQ/Logic).
        // BUT data.js `getResultInterpretation` expects range based on 50 questions (Max ~200).
        // We need to scale the current score to match the expected range in data.js to reuse that logic,
        // OR update data.js. Safer to scale here: (CurrentScore / MaxCurrent) * MaxReference

        // Current Max: 10 * 4 = 40 (approx for personality). Data.js expects 50 * 4 = 200. Factor = 5.
        // For IQ: 10 * 5 = 50. Data.js expects 50 * 5 = 250. Factor = 5.

        const scaledScore = totalScore * 5;
        const result = getResultInterpretation(scaledScore, app.state.currentTestType);

        // Save Result
        DataStore.saveUserResult({
            ...app.state.currentUser,
            testType: app.state.currentTestType,
            score: totalScore,
            resultCategory: result.category,
            totalTime: app.state.timerSeconds
        });

        // Show Result Page
        document.getElementById('final-score').innerText = totalScore;
        document.getElementById('result-category').innerText = result.category;
        document.getElementById('result-desc').innerText = result.desc;

        app.showPage('result-page');
    },

    /* --- ADMIN FLOW --- */

    loginAdmin: () => {
        try {
            const pInput = document.getElementById('adminPassword');
            const p = pInput.value.trim();
            const creds = DataStore.getAdminCredentials();

            // Fallback if creds logic fails (e.g. broken localStorage)
            const validPass = (creds && creds.password) ? creds.password : "123";

            if (p === validPass) {
                app.state.isAdminLoggedIn = true;
                app.showPage('admin-dashboard');
                // Use setTimeout to ensure DOM is ready/visible before operations
                setTimeout(() => {
                    app.loadAdminData();
                }, 50);
            } else {
                alert("Password salah! (Default: 123)");
            }
        } catch (error) {
            console.error("Login Error:", error);
            alert("Terjadi kesalahan saat login: " + error.message);
        }
    },

    changeAdminPassword: () => {
        const newPass = document.getElementById('newAdminPassword').value;
        if (newPass) {
            DataStore.saveAdminCredentials({
                password: newPass
            });
            alert("Password berhasil diubah! Silakan login kembali nanti dengan password baru.");
            document.getElementById('newAdminPassword').value = '';
        }
    },

    resetAdminPassword: () => {
        if (confirm("Kembalikan password ke default (123)?")) {
            DataStore.resetAdminCredentials();
            alert("Password dikembalikan ke default: 123");
        }
    },

    logoutAdmin: () => {
        app.state.isAdminLoggedIn = false;
        app.showPage('home');
    },

    showAdminTab: (tabName) => {
        document.querySelectorAll('.admin-tab').forEach(el => el.classList.add('hidden'));
        document.querySelectorAll('.sidebar li').forEach(el => el.classList.remove('active-tab'));

        // Activate
        const tab = document.getElementById(`admin-${tabName}`);
        if (tab) tab.classList.remove('hidden');

        // Highlight sidebar (simple match)
        const listItems = document.querySelectorAll('.sidebar li');
        if (tabName === 'questions') listItems[0].classList.add('active-tab');
        if (tabName === 'users') listItems[1].classList.add('active-tab');
        if (tabName === 'messages') listItems[2].classList.add('active-tab');
        if (tabName === 'settings') listItems[3].classList.add('active-tab');
    },

    loadAdminData: () => {
        // Load Questions based on filter or default
        const filterEl = document.getElementById('adminQuestionFilter');
        // Default to personality if element not yet ready (though it should be)
        const type = filterEl ? filterEl.value : 'personality';

        const questions = DataStore.getQuestions(type);
        const qBody = document.getElementById('question-table-body');
        qBody.innerHTML = questions.map((q, i) => `
            <tr>
                <td>${i + 1}</td>
                <td>${q.question}</td>
                <td>${q.category}</td>
                <td>
                    <button class="btn-sm btn-secondary" onclick="app.editQuestion('${q.id}')">Edit</button>
                    <button class="btn-sm btn-secondary" style="color:red" onclick="app.deleteQuestion('${q.id}')">Hapus</button>
                </td>
            </tr>
        `).join('');

        // Load Users
        const users = DataStore.getUsers();
        const uBody = document.getElementById('user-table-body');
        uBody.innerHTML = users.map(u => `
            <tr>
                <td>${u.date}</td>
                <td>${u.name}</td>
                <td>${u.age}</td>
                <td>${u.testType || '-'}</td>
                <td>${u.score}</td>
                <td>${u.resultCategory}</td>
            </tr>
        `).join('');

        // Load Messages
        const messages = DataStore.getMessages();
        const mBody = document.getElementById('message-table-body');
        if (mBody) {
            mBody.innerHTML = messages.map(m => `
                <tr>
                    <td>${m.date}</td>
                    <td>${m.name}</td>
                    <td>${m.email}</td>
                    <td>${m.msg}</td>
                    <td>
                        <button class="btn-sm btn-secondary" style="color:red" onclick="app.deleteMessage(${m.id})">Hapus</button>
                    </td>
                </tr>
            `).join('');
        }
    },

    deleteMessage: (id) => {
        if (confirm("Hapus pesan ini?")) {
            DataStore.deleteMessage(id);
            app.loadAdminData();
        }
    },

    deleteQuestion: (id) => {
        if (confirm("Yakin ingin menghapus soal ini?")) {
            const type = document.getElementById('adminQuestionFilter').value;
            const questions = DataStore.getQuestions(type).filter(q => q.id !== id);
            DataStore.saveQuestions(questions, type);
            app.loadAdminData();
        }
    },

    /* --- EDIT/ADD MODAL LOGIC --- */

    editQuestion: (id) => {
        const type = document.getElementById('adminQuestionFilter').value;
        const questions = DataStore.getQuestions(type);
        const q = questions.find(x => x.id === id);
        if (!q) return;

        document.getElementById('modalTitle').innerText = "Edit Soal";
        document.getElementById('editQuestionId').value = q.id;
        document.getElementById('editQuestionText').value = q.question;
        document.getElementById('editQuestionCategory').value = q.category;

        const container = document.getElementById('editOptionsContainer');
        container.innerHTML = '';
        q.options.forEach(opt => {
            app.addOptionInput(opt.text, opt.score);
        });

        document.getElementById('questionModal').style.display = 'flex';
    },

    addQuestionModal: () => {
        const type = document.getElementById('adminQuestionFilter').value;
        const typeLabels = {
            'personality': 'Kepribadian',
            'iq': 'Numerik', // Default category suggestion
            'aptitude': 'Minat',
            'logic': 'Logika'
        };

        document.getElementById('modalTitle').innerText = "Tambah Soal Baru";
        document.getElementById('editQuestionId').value = ""; // Empty ID for new
        document.getElementById('editQuestionText').value = "";
        document.getElementById('editQuestionCategory').value = typeLabels[type] || 'Umum';

        const container = document.getElementById('editOptionsContainer');
        container.innerHTML = '';
        // Add 4 default empty options
        for (let i = 0; i < 4; i++) app.addOptionInput("", 0); // Default score 0

        document.getElementById('questionModal').style.display = 'flex';
    },

    addOptionInput: (text = "", score = "") => {
        const container = document.getElementById('editOptionsContainer');
        const div = document.createElement('div');
        div.className = 'option-edit-row';
        div.innerHTML = `
            <input type="text" placeholder="Teks Jawaban" class="form-control" value="${text}" required>
            <input type="number" placeholder="Skor" class="form-control" value="${score}" required>
            <button type="button" class="btn-sm btn-secondary" style="color:red" onclick="this.parentElement.remove()">X</button>
        `;
        container.appendChild(div);
    },

    closeModal: () => {
        document.getElementById('questionModal').style.display = 'none';
    },

    saveQuestion: () => {
        const id = document.getElementById('editQuestionId').value;
        const text = document.getElementById('editQuestionText').value;
        const category = document.getElementById('editQuestionCategory').value;

        // Use the current filter as the target type for saving
        const type = document.getElementById('adminQuestionFilter').value;
        let questions = DataStore.getQuestions(type);

        // Collect options
        const options = [];
        document.querySelectorAll('.option-edit-row').forEach(row => {
            const inputs = row.querySelectorAll('input');
            options.push({
                text: inputs[0].value,
                score: parseInt(inputs[1].value)
            });
        });

        // Removed redundant declaration

        if (id) {
            // Edit existing
            const index = questions.findIndex(q => q.id == id);
            if (index !== -1) {
                questions[index] = { ...questions[index], question: text, category, options };
            }
        } else {
            // Add new
            const newId = questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 1;
            questions.push({ id: newId, question: text, category, options });
        }

        DataStore.saveQuestions(questions, type);
        app.closeModal();
        app.loadAdminData();
        alert("Data berhasil disimpan!");
    },

    exportData: () => {
        const users = DataStore.getUsers();

        // Construct HTML content for Word
        let html = `
            <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
            <head><meta charset='utf-8'><title>Data Peserta</title></head>
            <body>
            <h2 style="text-align: center; font-family: sans-serif;">Laporan Data Peserta MindTest</h2>
            <p style="text-align: center; font-family: sans-serif; color: #666;">Dicetak pada: ${new Date().toLocaleString()}</p>
            <br>
            <table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; width: 100%; font-family: sans-serif;">
                <thead>
                    <tr style="background-color: #4F46E5; color: white;">
                        <th>Tanggal</th>
                        <th>Nama</th>
                        <th>Usia</th>
                        <th>Jenis Tes</th>
                        <th>Skor</th>
                        <th>Hasil (Kategori)</th>
                    </tr>
                </thead>
                <tbody>
        `;

        users.forEach(u => {
            html += `
                <tr>
                    <td>${u.date}</td>
                    <td>${u.name}</td>
                    <td>${u.age}</td>
                    <td>${u.testType || 'Kepribadian'}</td>
                    <td>${u.score}</td>
                    <td>${u.resultCategory}</td>
                </tr>
            `;
        });

        html += `</tbody></table></body></html>`;

        // Create Blob with Word MIME type
        const blob = new Blob([html], { type: 'application/vnd.ms-word' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        // Using .doc extension (HTML format compatible with Word)
        a.download = 'Laporan_Peserta_Psikotes.doc';
        a.click();
    }
};

// Start App
document.addEventListener('DOMContentLoaded', app.init);
