// --- DATA & STATE ---
const AppState = {
    score: parseInt(localStorage.getItem('it_pro_score')) || 0,
    gamesDone: JSON.parse(localStorage.getItem('it_pro_done')) || [],
    getRank: function() {
        if (this.score < 1000) return { name: 'Newbie', color: 'text-slate-400' };
        if (this.score < 2500) return { name: 'Junior', color: 'text-green-400' };
        if (this.score < 5000) return { name: 'Middle', color: 'text-blue-400' };
        if (this.score < 8000) return { name: 'Senior', color: 'text-purple-400' };
        return { name: 'Legend', color: 'text-yellow-400' };
    },
    games: [
        // 1-10 O'yinlar (Mavjudlari va yangilanganlari)
        { id: 1, title: 'Binary Hero', cat: 'CS', type: 'binary', target: 42, icon: 'fa-microchip' },
        { id: 2, title: 'HTML Tags', cat: 'Web', type: 'quiz', q: 'Rasm qo\'shish uchun qaysi teg ishlatiladi?', a: '<img>', o: ['<pic>', '<img>', '<image>', '<src>'], icon: 'fa-code' },
        { id: 3, title: 'JS Logic', cat: 'Dev', type: 'quiz', q: '2 + "2" natijasi nima?', a: '22', o: ['4', '22', 'NaN', 'Error'], icon: 'fa-js' },
        { id: 4, title: 'Kiber Shield', cat: 'Cyber', type: 'quiz', q: 'Eng xavfsiz protokolni tanlang:', a: 'HTTPS', o: ['HTTP', 'FTP', 'HTTPS', 'Telnet'], icon: 'fa-shield-virus' },
        { id: 5, title: 'SQL Master', cat: 'Data', type: 'quiz', q: 'Ma\'lumotlarni o\'chirish buyrug\'i?', a: 'DELETE', o: ['REMOVE', 'DROP', 'DELETE', 'CLEAR'], icon: 'fa-database' },
        { id: 6, title: 'Linux Bash', cat: 'Ops', type: 'quiz', q: 'Hozirgi katalogni ko\'rish buyrug\'i?', a: 'ls', o: ['cd', 'ls', 'pwd', 'dir'], icon: 'fa-terminal' },
        { id: 7, title: 'Python Style', cat: 'Dev', type: 'quiz', q: 'Python-da funksiya qanday boshlanadi?', a: 'def', o: ['func', 'define', 'function', 'def'], icon: 'fa-brands fa-python' },
        { id: 8, title: 'React Core', cat: 'Web', type: 'quiz', q: 'React qaysi kompaniya tomonidan yaratilgan?', a: 'Meta', o: ['Google', 'Meta', 'Amazon', 'Microsoft'], icon: 'fa-atom' },
        { id: 9, title: 'Git Flow', cat: 'Ops', type: 'quiz', q: 'O\'zgarishlarni yuklash buyrug\'i?', a: 'git push', o: ['git push', 'git pull', 'git commit', 'git add'], icon: 'fa-code-branch' },
        { id: 10, title: 'Binary Easy', cat: 'CS', type: 'binary', target: 15, icon: 'fa-microchip' },

        // 11-20 Yangi o'yinlar
        { id: 11, title: 'CSS Flex', cat: 'Web', type: 'quiz', q: 'Elementlarni vertikal markazlash (Flex)?', a: 'align-items', o: ['justify-content', 'align-items', 'text-align', 'float'], icon: 'fa-layer-group' },
        { id: 12, title: 'Binary Medium', cat: 'CS', type: 'binary', target: 27, icon: 'fa-microchip' },
        { id: 13, title: 'Node JS', cat: 'Dev', type: 'quiz', q: 'Node.js paket menejeri nima?', a: 'NPM', o: ['PIP', 'NPM', 'Composer', 'NuGet'], icon: 'fa-node-js' },
        { id: 14, title: 'UX/UI', cat: 'Design', type: 'quiz', q: 'Saytning skeleti nima deyiladi?', a: 'Wireframe', o: ['Layout', 'Prototype', 'Wireframe', 'Mockup'], icon: 'fa-pen-nib' },
        { id: 15, title: 'Security', cat: 'Cyber', type: 'quiz', q: 'DDoS hujumi maqsadi nima?', a: 'Xizmatni to\'xtatish', o: ['Kod o\'g\'irlash', 'Xizmatni to\'xtatish', 'Parol buzish', 'Rasm yuklash'], icon: 'fa-user-secret' },
        { id: 16, title: 'API REST', cat: 'Dev', type: 'quiz', q: 'Ma\'lumot olish metodi qaysi?', a: 'GET', o: ['POST', 'PUT', 'DELETE', 'GET'], icon: 'fa-cloud' },
        { id: 17, title: 'Binary Pro', cat: 'CS', type: 'binary', target: 63, icon: 'fa-microchip' },
        { id: 18, title: 'Algorithms', cat: 'CS', type: 'quiz', q: 'Massivni saralash algoritmi?', a: 'Bubble sort', o: ['Binary search', 'Bubble sort', 'Deep search', 'DFS'], icon: 'fa-gears' },
        { id: 19, title: 'Sass/SCSS', cat: 'Web', type: 'quiz', q: 'SCSS nima?', a: 'CSS preprotsessor', o: ['JS kutubxona', 'CSS preprotsessor', 'Ma\'lumotlar bazasi', 'Brauzer'], icon: 'fa-sass' },
        { id: 20, title: 'Binary Legend', cat: 'CS', type: 'binary', target: 55, icon: 'fa-microchip' }
    ]
};

// --- NAVIGATION ---
function showSection(section) {
    const main = document.getElementById('app');
    main.style.opacity = '0';
    
    setTimeout(() => {
        if (section === 'home') renderHome(main);
        if (section === 'games') renderGames(main);
        if (section === 'profile') renderProfile(main);
        main.style.opacity = '1';
        updateUI();
    }, 300);
}

function renderHome(container) {
    container.innerHTML = `
        <div class="text-center space-y-8 mb-20 animate-up">
            <div class="inline-block level-badge bg-blue-600/20 text-blue-500 px-6 py-2 rounded-full font-black italic text-xs uppercase tracking-widest border border-blue-500/30">
                IT-QUEST PLATFORMASIGA XUSH KELIBSIZ
            </div>
            <h1 class="text-7xl md:text-8xl font-black tracking-tighter italic leading-none">
                DASTURCHI <br> <span class="text-blue-500">LEVELINI</span> OSHIRING
            </h1>
            <p class="text-slate-400 text-xl max-w-2xl mx-auto font-medium">
                Professional mini-o'yinlar, real testlar va kiberxavfsizlik topshiriqlari orqali tajribangizni oshiring.
            </p>
            <div class="flex justify-center gap-6">
                <button onclick="showSection('games')" class="bg-blue-600 hover:bg-blue-500 px-12 py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-blue-600/40 transition-all active:scale-95">O'YINLARNI BOSHLASH</button>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="glass p-10 rounded-[3rem] text-center border-t-4 border-blue-500">
                <i class="fas fa-brain text-4xl text-blue-500 mb-6"></i>
                <h3 class="text-2xl font-bold mb-2">Mantiq</h3>
                <p class="text-slate-500">Algoritmlar va ikkilik tizim orqali miyani charxlab oling.</p>
            </div>
            <div class="glass p-10 rounded-[3rem] text-center border-t-4 border-purple-500">
                <i class="fas fa-shield-alt text-4xl text-purple-500 mb-6"></i>
                <h3 class="text-2xl font-bold mb-2">Xavfsizlik</h3>
                <p class="text-slate-500">Kiberxavfsizlik asoslari va tarmoq himoyasini o'rganing.</p>
            </div>
            <div class="glass p-10 rounded-[3rem] text-center border-t-4 border-emerald-500">
                <i class="fas fa-code text-4xl text-emerald-500 mb-6"></i>
                <h3 class="text-2xl font-bold mb-2">Dasturlash</h3>
                <p class="text-slate-500">Eng mashhur tillar va texnologiyalar bo'yicha testlar.</p>
            </div>
        </div>
    `;
}

function renderGames(container) {
    container.innerHTML = `
        <div class="flex justify-between items-end mb-12">
            <h2 class="text-4xl font-black italic uppercase">Barcha O'yinlar</h2>
            <p class="text-slate-500 font-bold uppercase tracking-widest text-xs">${AppState.games.length} ta vazifa mavjud</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            ${AppState.games.map(g => `
                <div onclick="launchGame(${g.id})" class="glass p-8 rounded-[2.5rem] game-card cursor-pointer group relative overflow-hidden">
                    <div class="absolute -right-4 -top-4 w-24 h-24 bg-blue-600/5 rounded-full blur-2xl group-hover:bg-blue-600/20 transition-all"></div>
                    <div class="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-3xl text-blue-500 mb-8 group-hover:rotate-12 transition-all">
                        <i class="fas ${g.icon}"></i>
                    </div>
                    <h3 class="text-2xl font-black mb-2 italic">${g.title}</h3>
                    <div class="flex justify-between items-center mt-6">
                        <span class="text-[10px] font-black px-4 py-1 bg-white/5 rounded-full text-slate-400 uppercase tracking-widest">${g.cat}</span>
                        ${AppState.gamesDone.includes(g.id) ? '<i class="fas fa-check-circle text-emerald-500 text-xl"></i>' : '<i class="fas fa-arrow-right text-slate-700"></i>'}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderProfile(container) {
    const rank = AppState.getRank();
    container.innerHTML = `
        <div class="max-w-5xl mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="glass p-10 rounded-[3rem] text-center flex flex-col items-center">
                    <div class="w-40 h-40 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 p-1 mb-8">
                        <div class="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-6xl">
                            <i class="fas fa-user-ninja"></i>
                        </div>
                    </div>
                    <h2 class="text-3xl font-black italic mb-2">USER_PRO</h2>
                    <span class="px-6 py-2 bg-blue-600/20 ${rank.color} rounded-full font-black text-xs uppercase tracking-widest mb-10">${rank.name}</span>
                    <div class="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-2">
                        <div class="bg-blue-600 h-full" style="width: ${(AppState.score % 1000) / 10}%"></div>
                    </div>
                    <p class="text-[10px] text-slate-500 font-bold uppercase">Keyingi darajagacha: ${1000 - (AppState.score % 1000)} XP</p>
                </div>
                
                <div class="md:col-span-2 space-y-8">
                    <div class="glass p-10 rounded-[3rem]">
                        <h3 class="text-xl font-black italic mb-8 uppercase tracking-widest text-blue-500">Statistika</h3>
                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-6">
                            <div class="bg-white/5 p-6 rounded-[2rem] text-center">
                                <p class="text-3xl font-black">${AppState.score}</p>
                                <p class="text-[10px] text-slate-500 font-bold uppercase">Umumiy Ball</p>
                            </div>
                            <div class="bg-white/5 p-6 rounded-[2rem] text-center">
                                <p class="text-3xl font-black">${AppState.gamesDone.length}</p>
                                <p class="text-[10px] text-slate-500 font-bold uppercase">O'yinlar</p>
                            </div>
                            <div class="bg-white/5 p-6 rounded-[2rem] text-center">
                                <p class="text-3xl font-black">${Math.floor(AppState.score/1000) + 1}</p>
                                <p class="text-[10px] text-slate-500 font-bold uppercase">Level</p>
                            </div>
                        </div>
                    </div>

                    <div class="glass p-10 rounded-[3rem]">
                        <h3 class="text-xl font-black italic mb-6 uppercase tracking-widest text-purple-500">Mening Yutuqlarim</h3>
                        <div class="flex flex-wrap gap-4">
                            ${AppState.score > 0 ? '<div class="w-12 h-12 bg-yellow-500/20 text-yellow-500 rounded-xl flex items-center justify-center" title="Boshlovchi"><i class="fas fa-star"></i></div>' : ''}
                            ${AppState.score > 1000 ? '<div class="w-12 h-12 bg-blue-500/20 text-blue-500 rounded-xl flex items-center justify-center" title="Aktiv"><i class="fas fa-fire"></i></div>' : ''}
                            ${AppState.score > 3000 ? '<div class="w-12 h-12 bg-purple-500/20 text-purple-500 rounded-xl flex items-center justify-center" title="Master"><i class="fas fa-crown"></i></div>' : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// --- GAME ENGINE ---
function launchGame(id) {
    const g = AppState.games.find(x => x.id === id);
    document.getElementById('gTitle').innerText = g.title;
    document.getElementById('gIcon').innerHTML = `<i class="fas ${g.icon}"></i>`;
    document.getElementById('gameModal').classList.remove('hidden');
    
    const viewport = document.getElementById('gViewport');
    if (g.type === 'binary') startBinary(viewport, g);
    else startQuiz(viewport, g);
}

function startBinary(ctx, g) {
    window.currentBinary = [0,0,0,0,0,0];
    const vals = [32, 16, 8, 4, 2, 1];
    ctx.innerHTML = `
        <div class="text-center">
            <p class="text-slate-500 font-bold uppercase tracking-widest mb-6">Sonni 6-bitda ko'rsating:</p>
            <h1 class="text-8xl font-black italic mb-12 text-blue-500">${g.target}</h1>
            <div class="flex gap-4 mb-12" id="bitRow">
                ${vals.map((v, i) => `<button onclick="toggleBit(this, ${v}, ${i}, ${g.target}, ${g.id})" class="w-16 h-24 bg-slate-900 border-2 border-white/5 rounded-2xl text-2xl font-bold transition-all hover:border-blue-500">0</button>`).join('')}
            </div>
            <div id="binCurrent" class="text-2xl font-black italic opacity-50">0</div>
        </div>
    `;
}

window.toggleBit = (btn, val, idx, target, gId) => {
    const active = btn.classList.toggle('bg-blue-600');
    btn.classList.toggle('border-blue-400');
    btn.innerText = active ? '1' : '0';
    window.currentBinary[idx] = active ? val : 0;
    
    const sum = window.currentBinary.reduce((a, b) => a + b, 0);
    document.getElementById('binCurrent').innerText = sum;
    if (sum === target) victory(gId, 200);
};

function startQuiz(ctx, g) {
    ctx.innerHTML = `
        <div class="w-full max-w-2xl">
            <h2 class="text-3xl font-black italic text-center mb-12 leading-tight">"${g.q}"</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                ${g.o.map(opt => `<button onclick="checkQuiz('${opt}', '${g.a}', ${g.id})" class="p-6 bg-slate-900 hover:bg-blue-600 border border-white/5 rounded-[1.5rem] font-bold text-lg transition-all active:scale-95 shadow-xl">${opt}</button>`).join('')}
            </div>
        </div>
    `;
}

window.checkQuiz = (val, correct, gId) => {
    if (val === correct) victory(gId, 100);
    else {
        event.target.classList.add('bg-red-500/20', 'border-red-500');
        setTimeout(() => event.target.classList.remove('bg-red-500/20', 'border-red-500'), 500);
    }
};

function victory(gId, xp) {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#3b82f6', '#8b5cf6', '#ffffff'] });
    AppState.score += xp;
    if (!AppState.gamesDone.includes(gId)) AppState.gamesDone.push(gId);
    
    localStorage.setItem('it_pro_score', AppState.score);
    localStorage.setItem('it_pro_done', JSON.stringify(AppState.gamesDone));
    
    document.getElementById('gViewport').innerHTML = `
        <div class="text-center animate-up">
            <div class="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white text-4xl mx-auto mb-6 shadow-2xl shadow-emerald-500/40">
                <i class="fas fa-check"></i>
            </div>
            <h2 class="text-5xl font-black italic mb-2">DAHSHAT!</h2>
            <p class="text-yellow-500 font-bold tracking-widest text-xl">+${xp} XP BALL</p>
        </div>
    `;
    setTimeout(closeGame, 2000);
}

function updateUI() {
    document.getElementById('totalScoreUI').innerText = AppState.score + ' XP';
    const rank = AppState.getRank();
    const rankEl = document.getElementById('rankName');
    if (rankEl) {
        rankEl.innerText = rank.name;
        rankEl.className = `text-[10px] font-black uppercase italic ${rank.color}`;
    }
}

function closeGame() {
    document.getElementById('gameModal').classList.add('hidden');
    showSection(AppState.score > 0 ? 'games' : 'home');
}

// Initial Run
window.onload = () => {
    showSection('home');
};