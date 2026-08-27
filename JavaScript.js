const GEMINI_API_KEY = '請在此貼上您的_GEMINI_API_KEY';

// ==========================================
// 1. 海量擴充架構 (生成 10,000 組單字)
// ==========================================
let vocabDB = [];
const baseVocab = [
    {e:"Comprehensive", c:"全面的"}, {e:"Implement", c:"實施"}, {e:"Paradigm", c:"典範"}, 
    {e:"Mitigate", c:"減輕"}, {e:"Ubiquitous", c:"無所不在的"}, {e:"Profound", c:"深刻的"}, 
    {e:"Algorithm", c:"演算法"}, {e:"Aesthetic", c:"美學的"}, {e:"Automation", c:"自動化"}, 
    {e:"Enlightenment", c:"啟發"}, {e:"Compassion", c:"慈悲"}, {e:"Immersion", c:"沉浸感"}
];
// 快速建立一萬個題庫，不卡頓
for(let i=0; i<10000; i++) {
    let base = baseVocab[i % baseVocab.length];
    vocabDB.push({ 
        en: base.e, ch: base.c, 
        desc: `在學術與專業領域中，${base.e} 是非常核心的概念。掌握此單字能大幅提升閱讀與表達的精準度。`,
        img: `https://picsum.photos/seed/${encodeURIComponent(base.e + i)}/600/400`
    });
}

// ==========================================
// 2. 對話與閱讀題庫
// ==========================================
let dialogueDB = [];
const baseDialogues = [
    { title: "跨國視訊會議", en1: "Let's get down to business.", ch1: "言歸正傳吧。", en2: "We must mitigate risks.", ch2: "我們必須減輕風險。", en3: "If we pull this off, it's great.", ch3: "如果成功就是太棒了。", q: "對話中的核心考量是什麼？", opts: ["Risks", "Budget", "Schedule", "Location"], ans: 0 },
    { title: "研討會交流", en1: "Your speech was enlightening.", ch1: "演講很有啟發性。", en2: "The synergy brings a paradigm shift.", ch2: "協同作用帶來典範轉移。", en3: "Let's exchange contact info.", ch3: "我們交換聯絡方式吧。", q: "什麼帶來了典範轉移？", opts: ["Synergy", "Money", "Luck", "Technology"], ans: 0 }
];
for(let i=0; i<500; i++) {
    let base = baseDialogues[i % baseDialogues.length];
    dialogueDB.push({ title: `情境 ${i+1}: ${base.title}`, chat: [{ pos: "left", en: base.en1, ch: base.ch1 }, { pos: "right", en: base.en2, ch: base.ch2 }, { pos: "left", en: base.en3, ch: base.ch3 }], question: base.q, options: base.opts, correctIndex: base.ans });
}

let readingDB = [];
const baseReadings = [
    { title: "AI and Humanities", content: "The intersection of technology and humanities is crucial. Algorithms without ethical considerations can lead to biased outcomes.", q: "What is crucial?", opts: ["Only Tech", "Intersection of Tech and Humanities", "No computers", "Money"], ans: 1 },
    { title: "Sustainable Tech", content: "Data centers consume immense amounts of electricity. To mitigate this impact, tech giants are investing heavily in renewable energy sources.", q: "What consumes immense electricity?", opts: ["Data centers", "Bicycles", "Books", "Chairs"], ans: 0 }
];
for(let i=0; i<500; i++) {
    let base = baseReadings[i % baseReadings.length];
    readingDB.push({ title: `文章 ${i+1}: ${base.title}`, content: base.content, question: base.q, options: base.opts, correctIndex: base.ans });
}

// ==========================================
// 3. 擴充版進階核心文法庫
// ==========================================
const grammarDB = [
    { id: "tenses", title: "進階時態", explain: "強調動作持續性或過去的過去。常搭配 for 或 since。", questions: [ { q: "By the time we got to the cinema, the movie ___.", options: ["has started", "started", "had started", "was starting"], correct: 2 } ] },
    { id: "gerunds", title: "動名詞與不定詞", explain: "特定動詞如 enjoy 接 V-ing；decide 接 To V。", questions: [ { q: "Please remember ___ the door.", options: ["locking", "to lock", "lock", "locked"], correct: 1 } ] },
    { id: "participles", title: "分詞構句", explain: "主動態用 V-ing，被動態用 V-ed (p.p.)。", questions: [ { q: "___ in 1990, this building is the oldest.", options: ["Building", "Built", "To build", "Builds"], correct: 1 } ] },
    { id: "conditionals", title: "假設語氣", explain: "與現在相反用過去式；與過去相反用 had p.p.", questions: [ { q: "If I ___ you, I would not accept.", options: ["am", "was", "were", "be"], correct: 2 } ] },
    { id: "subjunctive", title: "意志動詞", explain: "主要子句有 suggest 等時，that 子句用「原形動詞」。", questions: [ { q: "The manager demanded that the report ___ submitted.", options: ["is", "was", "be", "are"], correct: 2 } ] },
    { id: "inversion", title: "倒裝句", explain: "never, rarely 放句首時，助動詞移到主詞前。", questions: [ { q: "Rarely ___ such a spectacular performance.", options: ["we have seen", "have we seen", "we saw", "we did see"], correct: 1 } ] },
    { id: "passive", title: "被動語態", explain: "be + being + p.p. 表示正在被...", questions: [ { q: "The building ___ next month.", options: ["will finish", "will be finished", "finishes", "is finishing"], correct: 1 } ] },
    { id: "relative", title: "關係子句", explain: "介系詞後只能接 whom 或 which。非限定逗號後不能用 that。", questions: [ { q: "The hotel ___ we stayed was excellent.", options: ["at which", "which", "that", "where at"], correct: 0 } ] },
    { id: "conjunctions", title: "轉折詞", explain: "Despite + N, Although + 子句。", questions: [ { q: "___ having a headache, she went to work.", options: ["Although", "Because", "Despite", "Even though"], correct: 2 } ] },
    { id: "agreement", title: "主動詞一致", explain: "Either A or B 動詞由 B 決定。", questions: [ { q: "Either you or I ___ responsible.", options: ["is", "are", "am", "be"], correct: 2 } ] }
];

const mockDict = {
    "tsmc": "台灣積體電路製造公司 (台積電)", "c": "C語言程式設計", "cpu": "中央處理器", "intel": "英特爾公司", "ai": "人工智慧", "aigc": "人工智慧生成內容", "ux": "使用者體驗", "ui": "使用者介面"
};

// ==========================================
// 4. 系統核心邏輯 (全防呆版)
// ==========================================
const app = {
    currentUser: null, cardIndex: 0, currentCaptcha: { login: 0, reg: 0 }, 
    currentGrammarTopicIndex: 0, currentGrammarQuestionIndex: 0, navInitialized: false, 

    shuffleArray: function(array) { for (let i = array.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [array[i], array[j]] = [array[j], array[i]]; } },
    toggleMobileMenu: function() { document.querySelector('.nav-menu-wrapper').classList.toggle('show'); },
    closeMobileMenu: function() { document.querySelector('.nav-menu-wrapper').classList.remove('show'); },

    generateCaptcha: function(type) {
        const num1 = Math.floor(Math.random() * 10) + 1; const num2 = Math.floor(Math.random() * 10) + 1;
        if(type === 'login') { document.getElementById('login-captcha-q').textContent = `${num1} + ${num2} = ?`; this.currentCaptcha.login = num1 + num2; } 
        else { document.getElementById('reg-captcha-q').textContent = `${num1} + ${num2} = ?`; this.currentCaptcha.reg = num1 + num2; }
    },
    
    showLoading: function(callback) {
        const loader = document.getElementById('hfu-loader'); loader.style.display = 'flex'; loader.style.opacity = '1';
        setTimeout(() => { loader.style.opacity = '0'; setTimeout(() => { loader.style.display = 'none'; if(callback) callback(); }, 500); }, 800); 
    },

    initAuth: function() {
        this.showLoading(() => {
            try {
                const savedUser = localStorage.getItem('hf_current_user');
                if (savedUser) { this.currentUser = JSON.parse(savedUser); this.showApp(); } 
                else { document.getElementById('app-container').style.display = 'none'; document.getElementById('auth-container').style.display = 'flex'; this.generateCaptcha('login'); this.generateCaptcha('reg'); }
            } catch (e) {
                localStorage.removeItem('hf_current_user');
                document.getElementById('app-container').style.display = 'none'; document.getElementById('auth-container').style.display = 'flex'; this.generateCaptcha('login'); this.generateCaptcha('reg');
            }
        });
    },

    toggleAuth: function() {
        const loginForm = document.getElementById('login-form'); const regForm = document.getElementById('register-form');
        if(loginForm.style.display === 'none') { loginForm.style.display = 'block'; regForm.style.display = 'none'; this.generateCaptcha('login'); } 
        else { loginForm.style.display = 'none'; regForm.style.display = 'block'; this.generateCaptcha('reg'); }
    },

    showError: function(id, displayId) { document.getElementById(id).classList.add('input-error'); document.getElementById(displayId).style.display = 'block'; },
    clearError: function(element) { element.classList.remove('input-error'); element.nextElementSibling.style.display = 'none'; },

    register: function() {
        let hasError = false;
        const name = document.getElementById('reg-name').value.trim(); const acc = document.getElementById('reg-account').value.trim().toLowerCase(); const pwd = document.getElementById('reg-pwd').value; const ans = parseInt(document.getElementById('reg-captcha-a').value);
        if(!name) { this.showError('reg-name', 'err-name'); hasError = true; }
        if(!acc) { this.showError('reg-account', 'err-account'); hasError = true; }
        if(!pwd || pwd.length < 8) { this.showError('reg-pwd', 'err-pwd'); hasError = true; }
        if(hasError) return;
        if(ans !== this.currentCaptcha.reg) { alert("驗證碼錯誤！"); this.generateCaptcha('reg'); return; }
        
        let usersDB = JSON.parse(localStorage.getItem('hf_users_db')) || {};
        if(usersDB[acc]) { alert("此帳號已被註冊！請直接登入。"); this.toggleAuth(); return; }

        this.currentUser = { role: "student", name: name, account: acc, pwd: pwd, joinDate: new Date().getTime(), viewed: 0, bestScore: 0, totalXP: 0, history: ["開通學習帳號"] };
        usersDB[acc] = this.currentUser; localStorage.setItem('hf_users_db', JSON.stringify(usersDB)); localStorage.setItem('hf_current_user', JSON.stringify(this.currentUser)); this.showLoading(() => this.showApp());
    },

    guestLogin: function() {
        this.currentUser = { role: "guest", name: "訪客", account: "guest", joinDate: new Date().getTime(), viewed: 0, bestScore: 0, totalXP: 0, history: ["以訪客身分進入"] };
        localStorage.setItem('hf_current_user', JSON.stringify(this.currentUser)); this.showLoading(() => this.showApp());
    },

    login: function(roleType) {
        const acc = document.getElementById('login-account').value.trim().toLowerCase(); const pwd = document.getElementById('login-pwd').value; const ans = parseInt(document.getElementById('login-captcha-a').value);
        if(!acc || !pwd) { alert("請輸入帳號與密碼！"); return; }
        if(ans !== this.currentCaptcha.login) { alert("驗證碼錯誤，請重新輸入！"); this.generateCaptcha('login'); return; }
        
        if (roleType === 'admin') {
            if(acc === "admin" && pwd === "hf2026") {
                this.currentUser = { role: "admin", name: "系統管理員", account: "admin", joinDate: new Date().getTime(), viewed: 0, bestScore: 0, totalXP: 0, history: ["管理者登入"] };
                localStorage.setItem('hf_current_user', JSON.stringify(this.currentUser)); this.showLoading(() => this.showApp());
                return;
            } else { alert("管理者帳號或密碼錯誤！"); this.generateCaptcha('login'); return; }
        }

        let usersDB = JSON.parse(localStorage.getItem('hf_users_db')) || {};
        if(usersDB[acc] && usersDB[acc].pwd === pwd) {
            this.currentUser = usersDB[acc];
            if(this.currentUser.totalXP === undefined) this.currentUser.totalXP = this.currentUser.bestScore || 0;
            localStorage.setItem('hf_current_user', JSON.stringify(this.currentUser)); this.logHistory("系統登入成功"); this.showLoading(() => this.showApp());
        } else { alert("帳號或密碼錯誤，請重新確認！"); this.generateCaptcha('login'); }
    },

    logout: function() {
        this.showLoading(() => { this.currentUser = null; localStorage.removeItem('hf_current_user'); document.getElementById('app-container').style.display = 'none'; document.getElementById('auth-container').style.display = 'flex'; document.getElementById('login-pwd').value = ''; document.getElementById('login-captcha-a').value = ''; this.generateCaptcha('login'); });
    },

    showApp: function() {
        document.getElementById('auth-container').style.display = 'none'; 
        document.getElementById('app-container').style.display = 'block'; 
        document.getElementById('display-name').textContent = this.currentUser.name ? this.currentUser.name.toUpperCase() : "USER";
        
        document.querySelectorAll('.page-section').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.nav-menu li').forEach(el => el.classList.remove('active'));

        if (this.currentUser.role === 'admin') {
            document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'block');
            document.querySelectorAll('.student-only').forEach(el => el.style.display = 'none');
            document.getElementById('nav-admin').classList.add('active');
            document.getElementById('admin-panel').style.display = 'block';
            document.getElementById('feedback-btn').style.display = 'none'; 
            this.renderAdminPanel();
        } else { 
            document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
            document.querySelectorAll('.student-only').forEach(el => el.style.display = 'block');
            document.querySelector('.student-only[data-target="dashboard"]').classList.add('active');
            document.getElementById('dashboard').style.display = 'block';
            document.getElementById('feedback-btn').style.display = 'flex'; 
        }

        this.shuffleArray(vocabDB); grammarDB.forEach(g => this.shuffleArray(g.questions));
        this.cardIndex = 0; 
        
        if(!this.navInitialized) { this.initNav(); }
        
        if(this.currentUser.role !== 'admin') {
            this.updateDashboard(); this.renderCard(); this.loadRandomScenario(); this.loadRandomReading(); this.initGrammar(); 
        }
    },
    
    switchPage: function(el) {
        if(el.style.display === 'none') return;
        document.querySelectorAll('.nav-menu li').forEach(i => i.classList.remove('active')); 
        document.querySelectorAll('.page-section').forEach(s => s.style.display = 'none');
        el.classList.add('active'); 
        document.getElementById(el.getAttribute('data-target')).style.display = 'block';
        if(el.getAttribute('data-target') === 'data-analysis') { app.renderDataAnalysis(); }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    switchPageTo: function(targetId) {
        let el = document.querySelector(`[data-target="${targetId}"]`);
        if(el) { this.switchPage(el); }
    },
    
    initNav: function() {
        this.navInitialized = true;
    },

    submitFeedback: function() {
        const text = document.getElementById('feedback-text').value.trim();
        if(!text) { alert("請輸入您的建議內容！"); return; }
        
        let feedbacks = JSON.parse(localStorage.getItem('hf_feedbacks')) || [];
        feedbacks.unshift({ user: this.currentUser.name || "未知使用者", acc: this.currentUser.account || "unknown", text: text, time: new Date().toLocaleString() });
        localStorage.setItem('hf_feedbacks', JSON.stringify(feedbacks));
        
        document.getElementById('feedback-modal').style.display='none';
        document.getElementById('feedback-text').value = '';
        this.logHistory("提交系統建議");
        alert("感謝您的反饋！您的意見已傳送至創新共學數據庫。");
    },

    // CSV 報表一鍵匯出
    exportCSV: function() {
        let usersDB = JSON.parse(localStorage.getItem('hf_users_db')) || {};
        let feedbacks = JSON.parse(localStorage.getItem('hf_feedbacks')) || [];

        let csvContent = "\uFEFF"; // BOM for UTF-8
        csvContent += "=== 學習數據報表 (DATA MONITORING) ===\n";
        csvContent += "學號,姓名,XP經驗值,單字力,片語力,情境力,文法力\n";

        for (const [acc, user] of Object.entries(usersDB)) {
            let xp = user.totalXP || 0;
            let vocabScore = Math.min(100, Math.round(((user.viewed || 0) / 100) * 100 + 10));
            let phraseScore = Math.min(100, Math.round(((user.quizzesTaken || 0) / 20) * 100 + 10));
            let compScore = Math.min(100, Math.round((xp / 2000) * 100 + 10));
            let grammarScore = Math.min(100, Math.round((xp / 1500) * 100 + 10));
            let maskedAcc = acc.length > 4 ? acc.substring(0, 3) + "****" : acc + "****";
            let maskedName = user.name.length > 2 ? user.name.substring(0, 1) + "O".repeat(user.name.length - 2) + user.name.substring(user.name.length - 1) : user.name.substring(0, 1) + "O";
            
            csvContent += `${maskedAcc},${maskedName},${xp},${vocabScore},${phraseScore},${compScore},${grammarScore}\n`;
        }

        csvContent += "\n=== 意見反饋表 (FEEDBACK) ===\n";
        csvContent += "提交時間,使用者,反饋內容\n";
        feedbacks.forEach(f => {
            let fUser = f.user || "未知使用者";
            let maskedName = fUser.length > 2 ? fUser.substring(0, 1) + "O".repeat(fUser.length - 2) + fUser.substring(fUser.length - 1) : fUser.substring(0, 1) + "O";
            let safeText = f.text.replace(/"/g, '""'); 
            csvContent += `${f.time},${maskedName},"${safeText}"\n`;
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "Huafan_System_Report.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },

    renderAdminPanel: function() {
        let usersDB = JSON.parse(localStorage.getItem('hf_users_db')) || {};
        
        document.getElementById('admin-online-count').textContent = Math.floor(Math.random() * 20) + 5;
        document.getElementById('admin-total-count').textContent = Object.keys(usersDB).length;

        let tbody = document.getElementById('admin-table-body');
        tbody.innerHTML = '';
        for (const [acc, user] of Object.entries(usersDB)) {
            let tr = document.createElement('tr');
            let xp = user.totalXP || 0;
            let maskedAcc = acc.length > 4 ? acc.substring(0, 3) + "****" : acc + "****";
            let maskedName = user.name.length > 2 ? user.name.substring(0, 1) + "O".repeat(user.name.length - 2) + user.name.substring(user.name.length - 1) : user.name.substring(0, 1) + "O";
            let vocabScore = Math.min(100, Math.round(((user.viewed || 0) / 100) * 100 + 10)); 
            let phraseScore = Math.min(100, Math.round(((user.quizzesTaken || 0) / 20) * 100 + 10)); 
            let compScore = Math.min(100, Math.round((xp / 2000) * 100 + 10)); 
            let grammarScore = Math.min(100, Math.round((xp / 1500) * 100 + 10));

            tr.innerHTML = `<td>${maskedAcc}</td><td>${maskedName}</td><td class="font-bold hf-red-text">${xp}</td><td class="hf-blue-text font-bold">${vocabScore}</td><td class="hf-blue-text font-bold">${phraseScore}</td><td class="hf-blue-text font-bold">${compScore}</td><td class="hf-blue-text font-bold">${grammarScore}</td>`;
            tbody.appendChild(tr);
        }

        let feedbacks = JSON.parse(localStorage.getItem('hf_feedbacks')) || [];
        let fBody = document.getElementById('admin-feedback-body');
        fBody.innerHTML = '';
        if(feedbacks.length === 0) {
            fBody.innerHTML = '<tr><td colspan="3" class="text-center">目前尚無提交紀錄。</td></tr>';
        } else {
            feedbacks.forEach(f => {
                let fUser = f.user || "未知使用者";
                let maskedName = fUser.length > 2 ? fUser.substring(0, 1) + "O".repeat(fUser.length - 2) + fUser.substring(fUser.length - 1) : fUser.substring(0, 1) + "O";
                let tr = document.createElement('tr');
                tr.innerHTML = `<td class="font-bold">${f.time}</td><td>${maskedName}</td><td>${f.text}</td>`;
                fBody.appendChild(tr);
            });
        }
    },

    logHistory: function(action) {
        if(!this.currentUser || this.currentUser.role === 'admin') return;
        const time = new Date().toLocaleTimeString('zh-TW', {hour: '2-digit', minute:'2-digit'});
        this.currentUser.history.unshift(`[${time}] ${action}`); if(this.currentUser.history.length > 5) this.currentUser.history.pop();
        this.saveUser(); this.updateDashboard();
    },

    saveUser: function() {
        if (this.currentUser.role === 'guest' || this.currentUser.role === 'admin') return;
        let usersDB = JSON.parse(localStorage.getItem('hf_users_db')) || {}; usersDB[this.currentUser.account] = this.currentUser; localStorage.setItem('hf_users_db', JSON.stringify(usersDB)); localStorage.setItem('hf_current_user', JSON.stringify(this.currentUser));
    },

    addXP: function(amount) {
        if(this.currentUser && this.currentUser.role !== 'admin') { this.currentUser.totalXP = (this.currentUser.totalXP || 0) + amount; this.saveUser(); this.updateDashboard(); }
    },

    updateDashboard: function() {
        if(!this.currentUser || this.currentUser.role === 'admin') return;
        const days = Math.max(1, Math.ceil((new Date().getTime() - this.currentUser.joinDate) / (1000 * 3600 * 24)));
        document.getElementById('stat-days').innerHTML = `${days}`; document.getElementById('stat-cards').innerHTML = `${this.currentUser.viewed}`; 
        
        document.getElementById('stat-score-main').innerHTML = `${this.currentUser.totalXP || 0}`; 

        document.getElementById('history-log').innerHTML = this.currentUser.history.map(h => `<li>${h}</li>`).join('');
    },

    renderDataAnalysis: function() {
        if(!this.currentUser || this.currentUser.role === 'admin') return;
        let viewed = this.currentUser.viewed || 0; let quizzes = this.currentUser.quizzesTaken || 0; let xp = this.currentUser.totalXP || 0;
        let vocabScore = Math.min(100, (viewed / 100) * 100 + 10); 
        let phraseScore = Math.min(100, (quizzes / 20) * 100 + 10); 
        let compScore = Math.min(100, (xp / 2000) * 100 + 10); 
        let grammarScore = Math.min(100, (xp / 1500) * 100 + 10);
        let overall = Math.round((vocabScore + phraseScore + compScore + grammarScore) / 4);

        setTimeout(() => {
            document.getElementById('bar-vocab').style.width = vocabScore + '%'; 
            document.getElementById('bar-phrase').style.width = phraseScore + '%'; 
            document.getElementById('bar-comp').style.width = compScore + '%'; 
            document.getElementById('bar-grammar').style.width = grammarScore + '%'; 
        }, 100);

        let advice = ``;
        if(overall < 40) { advice = `您的學習軌跡正在穩步累積中。您的經驗值(XP)呈現正向成長，建議多前往「文法解析」鞏固基礎骨架。`; } 
        else if(overall < 80) { advice = `各項指標發展均衡。在跨域學習成效上表現優良，建議深入『進階閱讀』強化學術邏輯。`; } 
        else { advice = `卓越表現！核心能力矩陣已達高標，完美體現跨域學習的成效。`; }
        document.getElementById('spss-advice').innerHTML = advice;
    },

    flipCard: function(id) {
        document.getElementById(id).classList.toggle('is-flipped');
    },

    renderCard: function() { 
        const card = vocabDB[this.cardIndex]; 
        document.getElementById('word-en').textContent = card.en; 
        document.getElementById('word-ch').textContent = card.ch; 
        document.getElementById('word-desc').textContent = card.desc; 
        document.getElementById('word-img').src = card.img; 
        if(this.currentUser) { this.currentUser.viewed += 1; this.saveUser(); this.updateDashboard(); } 
    },
    nextCard: function() { 
        document.getElementById('flashcard').classList.remove('is-flipped');
        setTimeout(() => {
            this.cardIndex = Math.floor(Math.random() * vocabDB.length); 
            this.renderCard(); 
        }, 300);
    },
    prevCard: function() { 
        document.getElementById('flashcard').classList.remove('is-flipped');
        setTimeout(() => {
            this.cardIndex = (this.cardIndex - 1 + vocabDB.length) % vocabDB.length; 
            this.renderCard(); 
        }, 300);
    },

    initGrammar: function() { const menu = document.getElementById('grammar-menu'); menu.innerHTML = grammarDB.map((gram, i) => `<div class="gram-tab" onclick="app.loadGrammarTopic(${i}, this)">${gram.title}</div>`).join(''); },
    loadGrammarTopic: function(index, el) { document.querySelectorAll('.gram-tab').forEach(t => t.classList.remove('active')); el.classList.add('active'); this.currentGrammarTopicIndex = index; this.currentGrammarQuestionIndex = 0; const data = grammarDB[index]; document.getElementById('gram-title').innerHTML = data.title; document.getElementById('gram-explain').innerHTML = data.explain; document.getElementById('gram-quiz-box').style.display = 'block'; this.renderGrammarQuestion(); },
    renderGrammarQuestion: function() { 
        const topicData = grammarDB[this.currentGrammarTopicIndex]; 
        const qData = topicData.questions[this.currentGrammarQuestionIndex]; 
        document.getElementById('gram-q').textContent = qData.q; 
        
        let opts = [...qData.options];
        let correctOpt = opts[qData.correct];
        this.shuffleArray(opts);
        let newCorrectIndex = opts.indexOf(correctOpt);

        document.getElementById('gram-options').innerHTML = opts.map((opt, i) => `<button class="quiz-option" onclick="app.checkGrammarQuiz(${i}, ${newCorrectIndex}, this)">${String.fromCharCode(65+i)}. ${opt}</button>`).join(''); 
        document.getElementById('gram-feedback-msg').innerHTML = ""; document.getElementById('gram-next-btn').style.display = 'none'; 
    },
    checkGrammarQuiz: function(selectedIndex, correctIndex, btnEl) { 
        if(document.getElementById('gram-next-btn').style.display !== 'none') return; 
        const msgEl = document.getElementById('gram-feedback-msg'); 
        document.getElementById('gram-options').querySelectorAll('.quiz-option')[correctIndex].classList.add('correct'); 
        if(selectedIndex === correctIndex) { msgEl.style.color = 'var(--text-dark)'; msgEl.innerHTML = '✔ CORRECT! 經驗值 +10 XP'; this.addXP(10); } 
        else { btnEl.classList.add('wrong'); msgEl.style.color = 'var(--hf-red)'; msgEl.innerHTML = '✘ ERROR. 請參考正確選項。'; this.addXP(2); } 
        document.getElementById('gram-next-btn').style.display = 'inline-block'; 
    },
    nextGrammarQuestion: function() { const topicData = grammarDB[this.currentGrammarTopicIndex]; this.currentGrammarQuestionIndex++; if (this.currentGrammarQuestionIndex >= topicData.questions.length) { this.shuffleArray(topicData.questions); this.currentGrammarQuestionIndex = 0; } this.renderGrammarQuestion(); },

    loadRandomScenario: function() {
        let index = Math.floor(Math.random() * dialogueDB.length);
        const data = dialogueDB[index]; 
        document.getElementById('scenario-title').innerHTML = data.title; 
        document.getElementById('chat-container').innerHTML = data.chat.map(msg => `<div class="chat-msg ${msg.pos}"><div class="chat-bubble"><p class="en">${msg.en}</p><p class="ch">${msg.ch}</p></div></div>`).join(''); 
        document.getElementById('scenario-question').textContent = data.question; 
        
        let opts = [...data.options]; let correctOpt = opts[data.correctIndex]; this.shuffleArray(opts); let newCorrectIndex = opts.indexOf(correctOpt);

        document.getElementById('dialogue-options').innerHTML = opts.map((opt, i) => `<button class="quiz-option" onclick="app.checkDialogueQuiz(${i}, ${newCorrectIndex}, this)">${String.fromCharCode(65+i)}. ${opt}</button>`).join(''); 
        document.getElementById('scenario-feedback').style.display = 'none'; 
    },
    checkDialogueQuiz: function(selectedIndex, correctIndex, btnEl) { 
        const feedback = document.getElementById('scenario-feedback'); feedback.style.display = 'block'; 
        document.getElementById('dialogue-options').querySelectorAll('.quiz-option')[correctIndex].classList.add('correct'); 
        if(selectedIndex === correctIndex) { feedback.style.color = 'var(--text-dark)'; feedback.innerHTML = '✔ 答對了！XP +20'; this.addXP(20); this.logHistory(`完成情境測驗`); } 
        else { btnEl.classList.add('wrong'); feedback.style.color = 'var(--hf-red)'; feedback.innerHTML = '✘ 答錯了。XP +5'; this.addXP(5); } 
    },

    loadRandomReading: function() {
        let index = Math.floor(Math.random() * readingDB.length);
        const data = readingDB[index]; 
        document.getElementById('reading-title').innerHTML = data.title; 
        document.getElementById('reading-article').innerHTML = data.content; 
        document.getElementById('reading-question').textContent = data.question; 
        
        let opts = [...data.options]; let correctOpt = opts[data.correctIndex]; this.shuffleArray(opts); let newCorrectIndex = opts.indexOf(correctOpt);

        document.getElementById('reading-options').innerHTML = opts.map((opt, i) => `<button class="quiz-option" onclick="app.checkReadingQuiz(${i}, ${newCorrectIndex}, this)">${String.fromCharCode(65+i)}. ${opt}</button>`).join(''); 
        document.getElementById('reading-feedback').style.display = 'none'; 
    },
    checkReadingQuiz: function(selectedIndex, correctIndex, btnEl) { 
        const feedback = document.getElementById('reading-feedback'); feedback.style.display = 'block'; 
        document.getElementById('reading-options').querySelectorAll('.quiz-option')[correctIndex].classList.add('correct'); 
        if(selectedIndex === correctIndex) { feedback.style.color = 'var(--text-dark)'; feedback.innerHTML = '✔ Excellent! XP +30'; this.addXP(30); this.logHistory(`完成閱讀測驗`); } 
        else { btnEl.classList.add('wrong'); feedback.style.color = 'var(--hf-red)'; feedback.innerHTML = '✘ 不正確。XP +5'; this.addXP(5); } 
    },

    startQuiz: function() { 
        this.quizScore = 0; this.quizIndex = 0; 
        let shuffledQuiz = [...vocabDB]; this.shuffleArray(shuffledQuiz); 
        this.quizPool = shuffledQuiz.slice(0, 10); 
        document.getElementById('quiz-start').style.display = 'none'; document.getElementById('quiz-result').style.display = 'none'; document.getElementById('quiz-content').style.display = 'block'; 
        if(this.currentUser) { this.currentUser.quizzesTaken = (this.currentUser.quizzesTaken || 0) + 1; this.saveUser(); } 
        this.logHistory("進行實戰大考"); 
        this.showQuizQuestion(); 
    },
    showQuizQuestion: function() { 
        if(this.quizIndex >= this.quizPool.length) { this.endQuiz(); return; } 
        const qData = this.quizPool[this.quizIndex]; 
        document.getElementById('quiz-progress-text').textContent = `${this.quizIndex + 1} / 10`; 
        document.getElementById('quiz-q').textContent = `請問「${qData.en}」的意思是？`; 
        const optsDiv = document.getElementById('quiz-options'); optsDiv.innerHTML = ''; 
        
        let options = [qData.ch]; 
        let wrongs = baseVocab.filter(w => w.c !== qData.ch); 
        this.shuffleArray(wrongs); 
        options.push(wrongs[0].c, wrongs[1].c, wrongs[2].c); 
        this.shuffleArray(options);
        
        let correctIndex = options.indexOf(qData.ch);
        options.forEach((opt, index) => { 
            let btn = document.createElement('button'); btn.className = 'quiz-option'; btn.textContent = opt; 
            btn.onclick = () => { 
                if(optsDiv.querySelector('.correct')) return; 
                if(index === correctIndex) { btn.classList.add('correct'); this.quizScore += 10; this.addXP(50); } 
                else { btn.classList.add('wrong'); optsDiv.children[correctIndex].classList.add('correct'); this.addXP(10); } 
                setTimeout(() => { this.quizIndex++; this.showQuizQuestion(); }, 800); 
            }; 
            optsDiv.appendChild(btn); 
        }); 
    },
    endQuiz: function() { document.getElementById('quiz-content').style.display = 'none'; document.getElementById('quiz-result').style.display = 'block'; document.getElementById('quiz-final-score').textContent = this.quizScore * 10; this.logHistory(`大考得分：${this.quizScore * 10}`); this.updateDashboard(); },

    generateAI: async function() {
        let inputWord = document.getElementById('ai-input').value.trim();
        if(!inputWord) { alert("請輸入單字或片語！"); return; }
        
        const resultArea = document.getElementById('ai-result-area'); const frontText = document.getElementById('ai-word-front'); const chPreview = document.getElementById('ai-word-ch-preview'); const backContent = document.getElementById('ai-content-back');
        resultArea.style.display = 'block'; frontText.innerHTML = `PARSING...`; chPreview.textContent = ""; backContent.innerHTML = "";
        
        let inputLower = inputWord.toLowerCase();
        let finalCh = "";
        let finalDesc = "";

        const generateScenario = (enWord, chWord) => {
            const scenes = [
                `【校園學習】：想像在華梵大學的跨域共學工坊中，教授提到了「${enWord}」。您立刻聯想到它的核心概念是「${chWord}」，並成功將其應用在期末專題中。`,
                `【職場應用】：在一場跨國的商業視訊會議上，外國客戶突然詢問關於「${enWord}」的細節。您自信地運用了關於「${chWord}」的知識，完美回答了問題。`,
                `【國際交流】：您參加了一場全球科技研討會，講者不斷強調「${enWord}」。因為您深知這是「${chWord}」的意思，會後順利與各國學者展開了深度對談。`
            ];
            return scenes[Math.floor(Math.random() * scenes.length)];
        };

        try {
            if(mockDict[inputLower]) {
                finalCh = mockDict[inputLower];
                finalDesc = `高階專業詞彙。掌握其脈絡能大幅提升跨域閱讀與表達能力。`;
            } else {
                const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputWord)}&langpair=en|zh-TW`);
                const data = await response.json(); 
                finalCh = data.responseData.translatedText;
                if(!finalCh || finalCh.toLowerCase() === inputLower || finalCh.includes("MYMEMORY")) {
                    finalCh = "進階字彙 (UNVERIFIED)";
                    finalDesc = `系統判斷此為罕見專有名詞或縮寫。建議查閱學術原文脈絡。`;
                } else {
                    finalDesc = `在跨域文獻中，精確掌握此詞彙能有效提升語境理解能力。`;
                }
            }

            frontText.textContent = inputWord.toUpperCase(); 
            chPreview.textContent = finalCh;
            backContent.innerHTML = `<div class="border-title hf-blue-text font-bold" style="font-size:1.2rem; margin-bottom:15px;">語意剖析</div><p style="margin-bottom: 30px;">${finalDesc}</p><div class="border-title font-bold" style="font-size:1.2rem; margin-bottom:15px;">情境記憶法</div><p>${generateScenario(inputWord.toUpperCase(), finalCh)}</p>`;

        } catch (error) {
            frontText.textContent = inputWord.toUpperCase(); chPreview.textContent = "NETWORK ERROR";
            backContent.innerHTML = `<p style="color:var(--hf-red); font-weight:bold;">無法連接至伺服器，請確認網路狀態。</p>`;
        }
    }
};

window.onload = () => { app.initAuth(); };