const games = [
    { id: 1, name: "Sonni Top", icon: "fa-hashtag", color: "from-red-500 to-orange-500" },
    { id: 2, name: "Tezkor Clicker", icon: "fa-mouse", color: "from-blue-500 to-cyan-500" },
    { id: 3, name: "Rangni Top", icon: "fa-eye", color: "from-green-500 to-emerald-500" },
    { id: 4, name: "Matematik Genius", icon: "fa-calculator", color: "from-purple-500 to-pink-500" },
    { id: 5, name: "Emoji Xotira", icon: "fa-brain", color: "from-yellow-500 to-amber-500" },
    { id: 6, name: "Tosh-Qaychi-Qog'oz", icon: "fa-hand-back-fist", color: "from-indigo-500 to-violet-500" },
    { id: 7, name: "Reaction Time", icon: "fa-bolt", color: "from-yellow-300 to-orange-400" },
    { id: 8, name: "Omadli Tangacha", icon: "fa-coins", color: "from-gray-400 to-slate-600" },
    { id: 9, name: "Tic-Tac-Toe", icon: "fa-xmarks-lines", color: "from-rose-500 to-red-600" },
    { id: 10, name: "Dice Roller", icon: "fa-dice", color: "from-blue-600 to-blue-800" },
    { id: 11, name: "Rang Tanlash", icon: "fa-palette", color: "from-teal-400 to-green-500" },
    { id: 12, name: "Typing Test", icon: "fa-keyboard", color: "from-sky-500 to-indigo-500" },
    { id: 13, name: "Ballon Pop", icon: "fa-circle-dot", color: "from-pink-400 to-rose-400" },
    { id: 14, name: "Omad G'ildiragi", icon: "fa-spinner", color: "from-amber-600 to-yellow-700" },
    { id: 15, name: "Password Gen", icon: "fa-key", color: "from-slate-700 to-black" },
    { id: 16, name: "BMI Calc", icon: "fa-weight-scale", color: "from-emerald-400 to-cyan-500" },
    { id: 17, name: "Fast Math (T/X)", icon: "fa-check-double", color: "from-red-400 to-green-400" },
    { id: 18, name: "Vaqtni To'xtat", icon: "fa-stopwatch", color: "from-orange-500 to-red-600" },
    { id: 19, name: "Lotto 6/49", icon: "fa-ticket", color: "from-purple-600 to-blue-600" },
    { id: 20, name: "Rangli So'zlar", icon: "fa-font", color: "from-lime-500 to-green-600" }
];

const grid = document.getElementById('gameGrid');
const display = document.getElementById('gameDisplay');
const canvas = document.getElementById('gameCanvas');
const title = document.getElementById('currentGameTitle');

// UI Generatsiya
games.forEach(game => {
    const card = document.createElement('div');
    card.className = "glass p-6 rounded-3xl cursor-pointer transform hover:-translate-y-2 transition-all flex flex-col items-center group relative overflow-hidden shadow-lg";
    card.onclick = () => startGame(game.id);
    card.innerHTML = `
        <div class="bg-gradient-to-br ${game.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl mb-4 shadow-lg group-hover:scale-110 transition">
            <i class="fas ${game.icon}"></i>
        </div>
        <h3 class="text-lg font-bold">${game.name}</h3>
        <p class="text-[10px] mt-2 opacity-50 uppercase tracking-widest">O'ynash</p>
    `;
    grid.appendChild(card);
});

if(document.getElementById('themeToggle')) {
    document.getElementById('themeToggle').onclick = () => document.documentElement.classList.toggle('dark');
}

function closeGame() { 
    display.classList.add('hidden'); 
    canvas.innerHTML = ''; 
    if(window.si) clearInterval(window.si);
}

function startGame(id) {
    display.classList.remove('hidden');
    const game = games.find(g => g.id === id);
    title.innerText = game.name;
    canvas.innerHTML = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    switch(id) {
        case 1: // Sonni top
            let rNum = Math.floor(Math.random() * 50) + 1;
            canvas.innerHTML = `
                <input type="number" id="i1" class="p-3 glass rounded-xl w-24 text-center text-2xl border-none outline-none bg-white/10 text-white">
                <button onclick="l1(${rNum})" class="bg-cyan-600 px-6 py-3 ml-2 rounded-xl font-bold">Tekshirish</button>
                <p id="r1" class="mt-4 text-xl"></p>
            `;
            break;
        case 2: // Clicker
            let c2 = 0;
            canvas.innerHTML = `<h1 class="text-6xl font-bold mb-4" id="r2">0</h1><button onclick="document.getElementById('r2').innerText=++c2" class="w-32 h-32 rounded-full bg-blue-600 shadow-xl active:scale-95 text-xl font-bold transition">BOS!</button>`;
            break;
        case 3: // Rangni top
            let colors = ['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#FAFF33'];
            let target = colors[Math.floor(Math.random()*colors.length)];
            canvas.innerHTML = `<p class="mb-4">Rangni toping: <span style="color:${target}; font-weight:bold;">${target}</span></p><div class="flex gap-4" id="b3"></div>`;
            colors.forEach(c => {
                const b = document.createElement('div');
                b.className = "w-16 h-16 rounded-xl cursor-pointer shadow-lg hover:scale-105 transition"; 
                b.style.backgroundColor = c;
                b.onclick = () => { alert(c===target ? "To'g'ri!" : "Xato!"); startGame(3); };
                document.getElementById('b3').appendChild(b);
            });
            break;
        case 4: // Math
            let a4 = Math.floor(Math.random()*20), b4 = Math.floor(Math.random()*20);
            canvas.innerHTML = `<p class="text-4xl mb-4">${a4} + ${b4} = ?</p><input type="number" id="i4" class="p-2 glass w-24 text-center text-xl bg-white/10 border-none rounded-lg"><button onclick="l4(${a4+b4})" class="bg-purple-600 px-6 py-2 ml-2 rounded-lg font-bold">OK</button>`;
            break;
        case 5: // Emoji Memory
            let emojis = ['🍎','🍌','🍇','🍎','🍌','🍇'];
            emojis.sort(() => Math.random() - 0.5);
            canvas.innerHTML = `<div class="grid grid-cols-3 gap-2" id="b5"></div>`;
            emojis.forEach(e => {
                const b = document.createElement('button');
                b.className = "w-16 h-16 glass text-2xl rounded-xl bg-white/5"; b.innerText = "?";
                b.onclick = () => { b.innerText = e; setTimeout(() => b.innerText="?", 1000); };
                document.getElementById('b5').appendChild(b);
            });
            break;
        case 6: // RPS
            canvas.innerHTML = `<div class="flex gap-4"><button onclick="l6('🪨')" class="text-4xl p-4 glass rounded-2xl bg-white/5 hover:bg-white/10">🪨</button><button onclick="l6('✂️')" class="text-4xl p-4 glass rounded-2xl bg-white/5 hover:bg-white/10">✂️</button><button onclick="l6('📄')" class="text-4xl p-4 glass rounded-2xl bg-white/5 hover:bg-white/10">📄</button></div><p id="r6" class="mt-6 text-xl font-bold"></p>`;
            break;
        case 7: // Reaction
            canvas.innerHTML = `<div id="b7" onclick="l7()" class="w-64 h-64 bg-red-500 rounded-3xl flex items-center justify-center cursor-pointer text-white font-bold text-2xl transition-colors">KUTING...</div>`;
            window.reactionTriggered = false;
            setTimeout(() => { 
                const box = document.getElementById('b7');
                if(box) {
                    box.classList.replace('bg-red-500', 'bg-green-500'); 
                    box.innerText = "BOSING!"; 
                    window.startTime = Date.now();
                    window.reactionTriggered = true;
                }
            }, Math.random()*3000 + 2000);
            break;
        case 8: // Coin
            canvas.innerHTML = `<div id="r8" class="text-7xl mb-6 transition-transform">🪙</div><button onclick="l8()" class="bg-slate-600 px-8 py-3 rounded-xl font-bold uppercase tracking-widest">Otish</button>`;
            break;
        case 9: // TicTacToe
            canvas.innerHTML = `<div class="grid grid-cols-3 gap-2" id="b9"></div>`;
            for(let i=0; i<9; i++) {
                let b = document.createElement('button'); 
                b.className = "w-20 h-20 glass text-3xl font-bold rounded-xl bg-white/5";
                b.onclick = () => { if(!b.innerText) b.innerText = "X"; };
                document.getElementById('b9').appendChild(b);
            }
            break;
        case 10: // Dice
            canvas.innerHTML = `<div id="r10" class="text-8xl mb-4">🎲</div><button onclick="l10()" class="bg-blue-700 px-8 py-2 rounded-xl font-bold">Roll</button>`;
            break;
        case 11: // Color Match
            let c11 = ['red','blue','green','yellow'];
            let t11 = c11[Math.floor(Math.random()*4)];
            canvas.innerHTML = `<p class="text-xl mb-4" style="color:${t11}; font-weight:bold;">Qaysi rang yozilgan?</p><div class="flex gap-2">${c11.map(c => `<button onclick="alert('${c}'==='${t11}'?'To\'g\'ri':'Xato')" class="p-2 glass rounded bg-white/5 px-4">${c}</button>`).join('')}</div>`;
            break;
        case 12: // Typing
            let targetWord = "JAVASCRIPT";
            canvas.innerHTML = `<p class="text-2xl mb-4 tracking-[0.5em] font-black">${targetWord}</p><input id="i12" oninput="if(this.value.toUpperCase()==='${targetWord}') { alert('YUTDINGIZ!'); startGame(12); }" class="p-2 glass text-center border-none rounded-lg bg-white/10 outline-none" placeholder="Yozing...">`;
            break;
        case 13: // Ballon
            canvas.innerHTML = `<div id="r13" class="w-24 h-24 bg-pink-500 rounded-full cursor-pointer animate-bounce shadow-xl" onclick="this.style.display='none'; alert('BOOM!')"></div>`;
            break;
        case 14: // Wheel
            canvas.innerHTML = `<div id="r14" class="w-32 h-32 border-8 border-dashed border-amber-500 rounded-full flex items-center justify-center text-2xl font-bold animate-spin-slow">?</div><button onclick="l14()" class="mt-4 bg-amber-600 px-6 py-2 rounded-xl font-bold">Aylantirish</button>`;
            break;
        case 15: // Password
            canvas.innerHTML = `<p id="r15" class="text-xl font-mono glass p-4 mb-4 rounded-xl bg-white/5">********</p><button onclick="document.getElementById('r15').innerText = Math.random().toString(36).slice(-8)" class="bg-black text-white px-6 py-2 rounded-lg font-bold">Generate</button>`;
            break;
        case 16: // BMI
            canvas.innerHTML = `<input id="h16" placeholder="Bo'y(cm)" type="number" class="p-2 glass mb-2 w-48 rounded bg-white/5 border-none outline-none"><br><input id="w16" placeholder="Vazn(kg)" type="number" class="p-2 glass mb-2 w-48 rounded bg-white/5 border-none outline-none"><br><button onclick="l16()" class="bg-emerald-500 px-6 py-2 rounded font-bold mt-2">Hisobla</button><p id="r16" class="mt-2 text-xl font-bold"></p>`;
            break;
        case 17: // Fast Math T/X
            let valA = Math.floor(Math.random()*10), valB = Math.floor(Math.random()*10);
            let isCorrect = Math.random() > 0.5;
            let displayResult = isCorrect ? valA + valB : valA + valB + 1;
            canvas.innerHTML = `<p class="text-3xl mb-6">${valA} + ${valB} = ${displayResult}</p><button onclick="alert(${isCorrect} ? 'To\'g\'ri' : 'Xato'); startGame(17)" class="bg-green-500 px-8 py-2 mr-2 rounded-xl font-bold">Tog'ri</button><button onclick="alert(${!isCorrect} ? 'To\'g\'ri' : 'Xato'); startGame(17)" class="bg-red-500 px-8 py-2 rounded-xl font-bold">Xato</button>`;
            break;
        case 18: // Stopwatch
            canvas.innerHTML = `<h1 id="r18" class="text-6xl font-mono mb-6">0.00</h1><button onclick="l18(this)" class="bg-orange-500 px-10 py-3 rounded-2xl font-black tracking-widest">START</button>`;
            break;
        case 19: // Lotto
            canvas.innerHTML = `<div id="r19" class="flex gap-2 mb-6"></div><button onclick="l19()" class="bg-purple-600 px-8 py-3 rounded-xl font-bold">Raqamlarni olish</button>`;
            break;
        case 20: // Color Words
            canvas.innerHTML = `<p class="text-4xl font-black mb-4" style="color:red">KO'K</p><p class="mt-4 opacity-50">Yozuv rangini tanlang:</p><div class="flex gap-4 mt-2"><button onclick="alert('To-g-ri')" class="w-12 h-12 bg-red-500 rounded-full shadow-lg hover:scale-110 transition"></button><button onclick="alert('Xato')" class="w-12 h-12 bg-blue-500 rounded-full shadow-lg hover:scale-110 transition"></button></div>`;
            break;
    }
}

// Logic Helperlar
function l1(t){ 
    let v=document.getElementById('i1').value; 
    if(!v) return;
    document.getElementById('r1').innerText = v == t ? "TOPDINGIZ! 🎉" : v < t ? "Kattaroq son ayting ⬆️" : "Kichikroq son ayting ⬇️"; 
}
function l4(a){ 
    let v=document.getElementById('i4').value; 
    alert(v == a ? "To'g'ri! ✅" : "Xato! ❌"); 
    startGame(4); 
}
function l6(u){ 
    let i=['🪨','✂️','📄'], b=i[Math.floor(Math.random()*3)];
    let r = u === b ? "Durang! 🤝" : 
           ((u==='🪨'&&b==='✂️') || (u==='📄'&&b==='🪨') || (u==='✂️'&&b==='📄')) ? "Yutdingiz! 🏆" : "Bot yutdi! 🤖"; 
    document.getElementById('r6').innerText = `Siz: ${u} | Bot: ${b} -> ${r}`; 
}
function l7(){ 
    if(!window.reactionTriggered) {
        alert("Juda tez! 🛑 Rang yashil bo'lganda bosing.");
        startGame(7);
        return;
    }
    let d = Date.now() - window.startTime; 
    alert("Reaksiya vaqti: " + d + "ms ⚡"); 
    startGame(7); 
}
function l8(){ 
    let r=Math.random()>0.5?"Burgut":"Anqo"; 
    document.getElementById('r8').innerText = r==='Burgut'?"🦅":"🪙"; 
    setTimeout(() => alert("Natija: " + r), 100);
}
function l10(){ 
    let d=Math.floor(Math.random()*6)+1; 
    document.getElementById('r10').innerText=['','⚀','⚁','⚂','⚃','⚄','⚅'][d]; 
}
function l14(){ 
    let r=Math.floor(Math.random()*1000); 
    document.getElementById('r14').innerText = r; 
    alert("Sizga "+r+" ochko tushdi! 🎡"); 
}
function l16(){ 
    let h=document.getElementById('h16').value/100, w=document.getElementById('w16').value; 
    if(!h || !w) return;
    document.getElementById('r16').innerText="BMI: "+(w/(h*h)).toFixed(1); 
}
function l18(b){ 
    if(b.innerText==="START"){ 
        b.innerText="STOP"; 
        b.classList.replace('bg-orange-500', 'bg-red-600');
        window.st=Date.now(); 
        window.si=setInterval(()=>document.getElementById('r18').innerText=((Date.now()-window.st)/1000).toFixed(2),10); 
    } else { 
        clearInterval(window.si); 
        b.innerText="START"; 
        b.classList.replace('bg-red-600', 'bg-orange-500');
    } 
}
function l19(){ 
    let n=[]; 
    while(n.length<6){ 
        let r=Math.floor(Math.random()*49)+1; 
        if(!n.includes(r)) n.push(r); 
    } 
    document.getElementById('r19').innerHTML=n.map(x=>`<span class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center font-bold text-white shadow-md">${x}</span>`).join(''); 
}