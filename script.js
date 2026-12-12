// ============================================================
// 1. КУРСОР
// ============================================================
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
});
function animateRing() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
}
animateRing();
document.querySelectorAll('a, button, .card, .guide-avatar, .answer-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
        ring.style.width = '60px'; ring.style.height = '60px';
        ring.style.borderColor = 'var(--accent-3)';
    });
    el.addEventListener('mouseleave', () => {
        ring.style.width = '36px'; ring.style.height = '36px';
        ring.style.borderColor = 'var(--accent-2)';
    });
});

// ============================================================
// 2. REVEAL
// ============================================================
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
reveals.forEach((el, i) => {
    el.style.transitionDelay = (i % 6) * 0.1 + 's';
    observer.observe(el);
});

// ============================================================
// 3. ПАРАЛЛАКС ПЛАНЕТ
// ============================================================
const wraps = document.querySelectorAll('.planet-wrap, .saturn-wrap, .sun-wrap');
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    wraps.forEach((w, i) => {
        const depth = (i + 1) * 6;
        w.style.translate = `${x * depth}px ${y * depth}px`;
    });
});

// ============================================================
// 4. НАВИГАЦИЯ
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
        if (guideState.isTouring) return;
        e.preventDefault();
        document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('mainNav').classList.remove('active');
        document.getElementById('burger').classList.remove('active');
    });
});
const burger = document.getElementById('burger');
const nav = document.getElementById('mainNav');
burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

// ============================================================
// 5. ФОН
// ============================================================
const layers = document.querySelectorAll('.sky .layer1, .sky .layer2');
setInterval(() => {
    layers.forEach(l => l.style.opacity = 0.4 + Math.random() * 0.6);
}, 2500);

window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.querySelector('.nebula-1').style.transform = `translateY(${y * 0.15}px)`;
    document.querySelector('.nebula-2').style.transform = `translateY(${y * -0.1}px)`;
    document.querySelector('.nebula-3').style.transform = `translateY(${y * 0.08}px)`;
    document.querySelector('.nebula-4').style.transform = `translateY(${y * -0.12}px)`;
    document.querySelector('.galaxy').style.top = `calc(50% + ${y * 0.05}px)`;
});

// ============================================================
// 6. 3D НАКЛОН
// ============================================================
document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = (y - rect.height / 2) / 10;
        const ry = (rect.width / 2 - x) / 10;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-12px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ============================================================
// 7. СЧЁТЧИКИ
// ============================================================
const counters = document.querySelectorAll('.fact-number[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.dataset.target);
            const decimals = parseInt(el.dataset.decimals || 0);
            let current = 0;
            const step = target / 60;
            const timer = setInterval(() => {
                current += step;
                if (current >= target) { current = target; clearInterval(timer); }
                el.textContent = decimals > 0
                    ? current.toFixed(decimals)
                    : Math.floor(current).toLocaleString('ru-RU');
            }, 20);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ============================================================
// 8. ТЕМА + ЯЗЫК
// ============================================================
const themeBtn = document.getElementById('themeBtn');
const themes = ['dark', 'light', 'neon'];
const themeIcons = { dark: '🌙', light: '☀️', neon: '💜' };
let themeIdx = 0;
themeBtn.addEventListener('click', () => {
    themeIdx = (themeIdx + 1) % themes.length;
    document.body.dataset.theme = themes[themeIdx];
    themeBtn.textContent = themeIcons[themes[themeIdx]];
});
document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('[data-lang]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const lang = btn.dataset.lang;
        document.querySelectorAll('[data-ru]').forEach(el => {
            el.textContent = el.dataset[lang];
        });
        document.documentElement.lang = lang;
    });
});

// ============================================================
// 9. ФЕЙЕРВЕРК
// ============================================================
function createFirework(x, y) {
    const colors = ['#a78bfa', '#60a5fa', '#f472b6', '#fbbf24', '#34d399', '#00ffaa'];
    for (let i = 0; i < 35; i++) {
        const p = document.createElement('div');
        p.style.cssText = `
            position: fixed; left: ${x}px; top: ${y}px;
            width: 6px; height: 6px; border-radius: 50%;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            pointer-events: none; z-index: 99999;
            box-shadow: 0 0 12px currentColor;
            transition: all 1.2s cubic-bezier(0.23, 1, 0.32, 1);
        `;
        document.body.appendChild(p);
        const angle = (Math.PI * 2 * i) / 35;
        const dist = 100 + Math.random() * 150;
        requestAnimationFrame(() => {
            p.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0)`;
            p.style.opacity = '0';
        });
        setTimeout(() => p.remove(), 1200);
    }
}

// Гиперпрыжок
const hyperspace = document.getElementById('hyperspace');
document.getElementById('startBtn').addEventListener('click', (e) => {
    hyperspace.classList.add('active');
    setTimeout(() => hyperspace.classList.remove('active'), 1500);
    const rect = e.target.getBoundingClientRect();
    createFirework(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setTimeout(() => {
        document.getElementById('planets').scrollIntoView({ behavior: 'smooth' });
    }, 300);
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('a, button, .card, .guide-avatar, .answer-btn, .welcome-content, .guide-bubble')) {
        createFirework(e.clientX, e.clientY);
    }
});

// ============================================================
// 10. ЗВУК
// ============================================================
let audioCtx = null;
let soundOn = false;
const soundBtn = document.getElementById('soundBtn');
function startAmbient() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.06;
    masterGain.connect(audioCtx.destination);
    const freqs = [55, 82.5, 110, 165, 220];
    freqs.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 400 + i * 100;
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        const lfo = audioCtx.createOscillator();
        const lfoGain = audioCtx.createGain();
        lfo.frequency.value = 0.05 + i * 0.02;
        lfoGain.gain.value = 0.02;
        lfo.connect(lfoGain);
        lfoGain.connect(gain.gain);
        lfo.start();
        gain.gain.value = 0.02;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        osc.start();
    });
}
function playSound(freq, duration = 0.15, type = 'sine', volume = 0.1) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}
soundBtn.addEventListener('click', () => {
    if (!soundOn) {
        if (!audioCtx) startAmbient();
        else audioCtx.resume();
        soundOn = true;
        soundBtn.textContent = '🔊';
    } else {
        if (audioCtx) audioCtx.suspend();
        soundOn = false;
        soundBtn.textContent = '🔇';
    }
});

// ============================================================
// 11. ЧАСТИЦЫ
// ============================================================
let lastParticleTime = 0;
document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastParticleTime > 50) {
        lastParticleTime = now;
        const p = document.createElement('div');
        p.style.cssText = `
            position: fixed; left: ${e.clientX}px; top: ${e.clientY}px;
            width: 4px; height: 4px;
            background: ${['#a78bfa', '#60a5fa', '#f472b6', '#00ffaa'][Math.floor(Math.random() * 4)]};
            border-radius: 50%; pointer-events: none; z-index: 9998;
            box-shadow: 0 0 10px currentColor;
            transition: all 0.8s ease-out;
        `;
        document.body.appendChild(p);
        requestAnimationFrame(() => {
            p.style.transform = `translate(${(Math.random() - 0.5) * 40}px, ${(Math.random() - 0.5) * 40 + 20}px) scale(0)`;
            p.style.opacity = '0';
        });
        setTimeout(() => p.remove(), 800);
    }
});

// ============================================================
// 12. ПРОГРЕСС-БАР
// ============================================================
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px;
    background: linear-gradient(90deg, #a78bfa, #60a5fa, #f472b6);
    z-index: 9999; width: 0%; transition: width 0.1s;
    box-shadow: 0 0 10px #a78bfa;
`;
document.body.appendChild(progressBar);
window.addEventListener('scroll', () => {
    const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrollPercent + '%';
});

// ============================================================
// 13. ГИД ЗОРГ — УМНЫЙ ТУР С ОБЪЯСНЕНИЕМ КАЖДОЙ СЕКЦИИ
// ============================================================
const guideText = document.getElementById('guideText');
const guideStatus = document.getElementById('guideStatus');
const guideAvatar = document.getElementById('guideAvatar');
const guide = document.getElementById('guide');
const guidePause = document.getElementById('guidePause');
const guideStop = document.getElementById('guideStop');
const guideNext = document.getElementById('guideNext');
const welcomeModal = document.getElementById('welcomeModal');
const scrollLock = document.getElementById('scrollLock');

const synth = window.speechSynthesis;
let voices = [];
function loadVoices() { voices = synth.getVoices(); }
synth.onvoiceschanged = loadVoices;
loadVoices();
function getRussianVoice() {
    return voices.find(v => v.lang.startsWith('ru')) || voices[0];
}

// Структура тура — по секциям
const tourSections = [
    {
        id: 'home',
        intro: "Смотри, землянин, это главная страница. Здесь ты видишь большую надпись «Космос» и кнопку «Начать путешествие». Я расскажу тебе самые интересные факты о Вселенной!",
        facts: [
            "Свет от Солнца долетает до Земли за 8 минут 20 секунд. А до моего дома — за 1400 лет!",
            "В нашей галактике Млечный Путь около 200 миллиардов звёзд. У каждой может быть своя планетная система!",
            "Если бы ты мог лететь со скоростью света, ты бы обогнул Землю 7,5 раз за одну секунду!",
            "Ты сейчас летишь вместе с Землёй вокруг Солнца со скоростью 30 километров в секунду. Это 108 тысяч километров в час!",
            "Возраст Вселенной — 13,8 миллиарда лет. Она появилась в результате Большого взрыва.",
            "Звёзды не мерцают в космосе — мерцание вызвано атмосферой Земли.",
            "В космосе есть облако спирта — туманность W3OH содержит больше спирта, чем вся вода на Земле!",
            "Самое холодное место во Вселенной — туманность Бумеранг: минус 272 градуса, всего на 1 градус выше абсолютного нуля!"
        ]
    },
    {
        id: 'planets',
        intro: "А вот и раздел планет! Здесь шесть карточек — Меркурий, Венера, Марс, Юпитер, Сатурн и Уран. Каждая карточка — это отдельный мир со своими загадками. Давай я расскажу тебе о них!",
        facts: [
            "На Венере день длиннее года — планета вращается вокруг оси 243 земных дня, а вокруг Солнца — 225!",
            "Юпитер — настоящий защитник Земли: его гравитация притягивает астероиды, спасая нас от столкновений.",
            "На Марсе закаты голубые, а не красные — пыль в атмосфере рассеивает свет иначе, чем у нас.",
            "Сатурн настолько лёгкий, что мог бы плавать в воде — его плотность меньше плотности воды.",
            "На Меркурии год длится 88 земных дней — самый короткий год в Солнечной системе.",
            "У Юпитера 95 официально подтверждённых спутников — целая мини-система!",
            "На Венере дуют ветры со скоростью 360 километров в час — быстрее любого урагана на Земле.",
            "Самый большой вулкан Солнечной системы — Олимп на Марсе. Его высота 21 километр — в 2,5 раза выше Эвереста!",
            "Кольца Сатурна состоят из миллиардов частиц льда и камня — от пылинок до глыб размером с дом.",
            "Юпитер — самая большая планета Солнечной системы. Внутри него поместилось бы 1300 таких планет, как Земля.",
            "Уран вращается «лёжа на боку» — его ось наклонена на 98 градусов. Возможно, из-за древнего столкновения.",
            "На Титане, спутнике Сатурна, идут дожди из жидкого метана, а на поверхности — моря метана!",
            "Марс называют Красной планетой из-за оксида железа в почве — по сути, это ржавчина!",
            "В космосе есть планета, где идёт дождь из раскалённого стекла — HD 189733b.",
            "В космосе есть планеты, где может быть жизнь. Например, Kepler-452b — мой дом! Она очень похожа на Землю.",
            "Плутон меньше Луны, а его орбита наклонена на 17 градусов к плоскости других планет."
        ]
    },
    {
        id: 'solar',
        intro: "Это интерактивная солнечная система! Смотри — в центре Солнце, а вокруг по орбитам летают планеты. Каждая — на своей орбите. Это как модель нашей реальной Солнечной системы. Хочешь факты о ней?",
        facts: [
            "Солнце составляет 99,86 процента всей массы Солнечной системы. Всё остальное — мы, планеты и пыль.",
            "Солнечная корона горячее поверхности Солнца в 300 раз — до 1 миллиона градусов!",
            "Солнце — это звезда. Каждую секунду она превращает 600 миллионов тонн водорода в гелий.",
            "В Солнечной системе 8 планет: Меркурий, Венера, Земля, Марс, Юпитер, Сатурн, Уран и Нептун.",
            "Нептун — самая далёкая планета от Солнца. Там дуют самые сильные ветры в Солнечной системе — до 2100 км/ч.",
            "Гравитация на Луне в 6 раз слабее земной. Ты бы весил там в 6 раз меньше!",
            "Астероиды — это каменные обломки, оставшиеся после формирования планет 4,6 миллиарда лет назад.",
            "Кометы — это ледяные странники. Когда они приближаются к Солнцу, лёд испаряется и появляется хвост."
        ]
    },
    {
        id: 'facts',
        intro: "А это раздел «Вселенная в цифрах»! Здесь четыре больших числа с анимацией. Они показывают масштаб Вселенной — возраст, количество галактик, скорость света и число планет. Давай я расскажу о них!",
        facts: [
            "Скорость света — 299 792 километра в секунду. Быстрее во Вселенной не движется ничего.",
            "Возраст Вселенной — 13,8 миллиарда лет. А диаметр наблюдаемой Вселенной — 93 миллиарда световых лет!",
            "В наблюдаемой Вселенной около 200 миллиардов галактик. В каждой — миллиарды звёзд.",
            "Тёмная материя и тёмная энергия составляют 95 процентов Вселенной. Мы видим лишь 5 процентов!",
            "Нейтронная звезда размером с город весит как Солнце. Чайная ложка её вещества весила бы миллиард тонн.",
            "В космосе нет звука, потому что там нет воздуха — звуковым волнам не в чем распространяться.",
            "В космосе астронавты становятся выше на 5 сантиметров — позвоночник растягивается без гравитации!",
            "Чёрная дыра в центре Млечного Пути называется Стрелец А и весит как 4 миллиона Солнц."
        ]
    },
    {
        id: 'missions',
        intro: "Здесь — история освоения космоса! Это таймлайн: от первого спутника в 1957 году до телескопа Джеймса Уэбба в 2021. Каждая точка — важное событие. Слушай!",
        facts: [
            "Первый человек в космосе — Юрий Гагарин. Его полёт длился 108 минут. Это случилось в 1961 году.",
            "Нил Армстронг первым ступил на Луну в 1969 году. Его слова: «Маленький шаг для человека, огромный прыжок для человечества».",
            "Телескоп Джеймса Уэбба может увидеть свет, которому более 13 миллиардов лет — почти с начала Вселенной!",
            "Первый искусственный спутник Земли — Спутник-1 — был запущен в 1957 году. Он весил всего 83 килограмма.",
            "Космический телескоп Хаббл сделал более 1,5 миллиона снимков за свою жизнь!",
            "МКС летит со скоростью 28 тысяч километров в час — она облетает Землю за 90 минут.",
            "Самый быстрый космический аппарат — Parker Solar Probe. Он разгоняется до 690 тысяч километров в час!",
            "Космический мусор — серьёзная проблема. Вокруг Земли летают миллионы обломков старых спутников."
        ]
    },
    {
        id: 'game',
        intro: "И последний раздел — мини-игра «Космический экзамен»! Здесь ты можешь проверить свои знания. 10 вопросов, 15 секунд на каждый. Попробуй побить мой рекорд!",
        facts: [
            "Игра — это отличный способ проверить, что ты запомнил из моего рассказа. Удачи, землянин!",
            "Не бойся ошибаться — каждая ошибка делает тебя умнее. Главное — попробовать!",
            "Если наберёшь 9 или 10 очков — ты настоящий космический гений!",
            "После игры можешь вернуться и послушать мои факты снова. Я всегда рад помочь!"
        ]
    }
];

const guideState = {
    isTouring: false,
    isPaused: false,
    currentSection: 0,
    currentFact: 0,
    currentUtterance: null,
    typingTimeout: null,
    tourQueue: []
};

function typeText(text) {
    clearTimeout(guideState.typingTimeout);
    guideText.textContent = '';
    let i = 0;
    function type() {
        if (i < text.length) {
            guideText.textContent += text.charAt(i);
            i++;
            guideState.typingTimeout = setTimeout(type, 18);
        }
    }
    type();
}

function speak(text, onEnd, rate = 0.95) {
    if (!synth) {
        if (onEnd) setTimeout(onEnd, text.length * 60);
        return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ru-RU';
    utterance.rate = rate;
    utterance.pitch = 1.3;
    utterance.volume = 1;
    const voice = getRussianVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => { if (onEnd) onEnd(); };
    utterance.onerror = () => { if (onEnd) onEnd(); };
    guideState.currentUtterance = utterance;
    synth.speak(utterance);
}

function scrollToSection(id) {
    const section = document.getElementById(id);
    if (!section) return;
    document.querySelectorAll('section').forEach(s => s.classList.remove('highlighted'));
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
        section.classList.add('highlighted');
    }, 800);
}

function startTour() {
    guideState.isTouring = true;
    guideState.isPaused = false;
    guideState.currentSection = 0;
    guideState.currentFact = 0;
    guideState.tourQueue = [];
    guide.classList.remove('hidden');
    scrollLock.classList.add('active');
    document.body.classList.add('locked');

    // Приветствие
    speak("Привет, землянин! Я Зорг. Сейчас я проведу тебя по всем страницам сайта и расскажу о каждой. Не листай сам — я всё покажу. Поехали!", () => {
        setTimeout(() => playSection(0), 800);
    });
}

function playSection(sectionIdx) {
    if (!guideState.isTouring || sectionIdx >= tourSections.length) {
        endTour();
        return;
    }
    guideState.currentSection = sectionIdx;
    const section = tourSections[sectionIdx];

    // Скроллим к секции
    scrollToSection(section.id);

    // Статус
    guideStatus.textContent = 'ведёт экскурсию...';
    typeText(section.intro);

    // Сначала рассказываем intro
    setTimeout(() => {
        speak(section.intro, () => {
            if (!guideState.isTouring || guideState.isPaused) return;
            // После intro — рассказываем факты
            guideState.currentFact = 0;
            playFact(sectionIdx, 0);
        }, 0.95);
    }, 1200);
}

function playFact(sectionIdx, factIdx) {
    if (!guideState.isTouring || sectionIdx >= tourSections.length) return;
    const section = tourSections[sectionIdx];
    if (factIdx >= section.facts.length) {
        // Закончили факты — переход к следующей секции
        setTimeout(() => {
            if (guideState.isTouring && !guideState.isPaused) {
                playSection(sectionIdx + 1);
            }
        }, 1200);
        return;
    }

    guideState.currentFact = factIdx;
    const factText = section.facts[factIdx];
    guideStatus.textContent = `факт ${factIdx + 1} из ${section.facts.length}`;
    typeText(factText);

    speak(factText, () => {
        if (!guideState.isTouring || guideState.isPaused) return;
        // Пауза между фактами
        setTimeout(() => {
            if (guideState.isTouring && !guideState.isPaused) {
                playFact(sectionIdx, factIdx + 1);
            }
        }, 1500);
    }, 0.95);
}

function endTour() {
    guideState.isTouring = false;
    guideState.isPaused = false;
    scrollLock.classList.remove('active');
    document.body.classList.remove('locked');
    document.querySelectorAll('section').forEach(s => s.classList.remove('highlighted'));
    guideStatus.textContent = 'свободен';
    guideText.textContent = 'Экскурсия окончена! Теперь можешь листать сам. Нажми на меня, если хочешь услышать ещё факт!';
    if (synth) synth.cancel();

    // Космический салют
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFirework(
                window.innerWidth / 2 + (Math.random() - 0.5) * 600,
                window.innerHeight / 2 + (Math.random() - 0.5) * 400
            );
        }, i * 300);
    }
}

guidePause.addEventListener('click', () => {
    if (!guideState.isTouring) return;
    if (guideState.isPaused) {
        guideState.isPaused = false;
        guideStatus.textContent = 'продолжает...';
        guidePause.textContent = '⏸️';
        // Продолжаем с текущего места
        const section = tourSections[guideState.currentSection];
        if (section) {
            const fact = section.facts[guideState.currentFact] || section.intro;
            speak(fact, () => {
                if (guideState.isTouring && !guideState.isPaused) {
                    playFact(guideState.currentSection, guideState.currentFact + 1);
                }
            });
        }
    } else {
        guideState.isPaused = true;
        guideStatus.textContent = 'пауза';
        guidePause.textContent = '▶️';
        if (synth) synth.cancel();
    }
});

guideStop.addEventListener('click', () => {
    if (synth) synth.cancel();
    endTour();
});

guideNext.addEventListener('click', () => {
    if (synth) synth.cancel();
    guideState.isPaused = false;
    if (guideState.isTouring) {
        playSection(guideState.currentSection + 1);
    }
});

guideAvatar.addEventListener('click', () => {
    if (guideState.isTouring) {
        guidePause.click();
    } else {
        const allFacts = tourSections.flatMap(s => s.facts);
        const idx = Math.floor(Math.random() * allFacts.length);
        typeText(allFacts[idx]);
        speak(allFacts[idx]);
    }
});

// ============================================================
// 14. ПРИВЕТСТВЕННОЕ ОКНО
// ============================================================
document.getElementById('guideYes').addEventListener('click', () => {
    welcomeModal.classList.add('hidden');
    setTimeout(() => startTour(), 500);
});

document.getElementById('guideNo').addEventListener('click', () => {
    welcomeModal.classList.add('hidden');
    guide.classList.remove('hidden');
    guideStatus.textContent = 'ждёт';
    typeText("Хорошо, землянин! Я буду тут, если понадоблюсь. Нажми на меня, если захочешь услышать интересный факт!");
});

// Блокировка скролла
window.addEventListener('wheel', (e) => {
    if (guideState.isTouring && !guideState.isPaused) e.preventDefault();
}, { passive: false });
window.addEventListener('touchmove', (e) => {
    if (guideState.isTouring && !guideState.isPaused) e.preventDefault();
}, { passive: false });
window.addEventListener('keydown', (e) => {
    if (guideState.isTouring && !guideState.isPaused) {
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
            e.preventDefault();
        }
    }
});

// ============================================================
// 15. МИНИ-ИГРА
// ============================================================
const gameQuestions = [
    { q: "Какая планета ближе всего к Солнцу?", answers: ["Венера", "Меркурий", "Земля", "Марс"], correct: 1 },
    { q: "Какая планета известна своими кольцами?", answers: ["Юпитер", "Уран", "Сатурн", "Нептун"], correct: 2 },
    { q: "Сколько планет в Солнечной системе?", answers: ["7", "8", "9", "10"], correct: 1 },
    { q: "Как называется наша галактика?", answers: ["Андромеда", "Млечный Путь", "Треугольник", "Сомбреро"], correct: 1 },
    { q: "Кто первым полетел в космос?", answers: ["Нил Армстронг", "Юрий Гагарин", "Джон Гленн", "Валентина Терешкова"], correct: 1 },
    { q: "Как называется красная планета?", answers: ["Венера", "Юпитер", "Марс", "Меркурий"], correct: 2 },
    { q: "Что такое Солнце?", answers: ["Планета", "Звезда", "Комета", "Астероид"], correct: 1 },
    { q: "Какая планета самая большая в Солнечной системе?", answers: ["Сатурн", "Земля", "Юпитер", "Нептун"], correct: 2 },
    { q: "Что находится в центре Млечного Пути?", answers: ["Солнце", "Чёрная дыра", "Звезда Сириус", "Планета Земля"], correct: 1 },
    { q: "Как называется спутник Земли?", answers: ["Титан", "Европа", "Луна", "Фобос"], correct: 2 },
    { q: "Сколько лет Вселенной?", answers: ["4,5 млрд лет", "13,8 млрд лет", "100 млрд лет", "1 млн лет"], correct: 1 },
    { q: "Какая планета самая горячая?", answers: ["Меркурий", "Венера", "Марс", "Юпитер"], correct: 1 },
    { q: "Что такое комета?", answers: ["Звезда", "Планета", "Ледяное тело с хвостом", "Спутник"], correct: 2 }
];

const gameState = {
    questions: [], currentQ: 0, score: 0,
    timer: null, timeLeft: 15, answered: false
};

const gameIntro = document.getElementById('gameIntro');
const gamePlay = document.getElementById('gamePlay');
const gameResult = document.getElementById('gameResult');
const gameQuestion = document.getElementById('gameQuestion');
const gameAnswers = document.getElementById('gameAnswers');
const gameQuestionNum = document.getElementById('gameQuestionNum');
const gameScore = document.getElementById('gameScore');
const gameTimer = document.getElementById('gameTimer');
const gameProgressBar = document.getElementById('gameProgressBar');
const gameFeedback = document.getElementById('gameFeedback');
const feedbackText = document.getElementById('feedbackText');

function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function startGame() {
    gameState.questions = shuffleArray(gameQuestions).slice(0, 10);
    gameState.currentQ = 0;
    gameState.score = 0;
    gameIntro.classList.add('hidden');
    gameResult.classList.add('hidden');
    gamePlay.classList.remove('hidden');
    gameScore.textContent = '0';
    showQuestion();
}

function showQuestion() {
    gameState.answered = false;
    gameFeedback.classList.add('hidden');
    const q = gameState.questions[gameState.currentQ];
    gameQuestionNum.textContent = gameState.currentQ + 1;
    gameQuestion.textContent = q.q;
    gameProgressBar.style.width = ((gameState.currentQ) / gameState.questions.length * 100) + '%';

    gameAnswers.innerHTML = '';
    q.answers.forEach((answer, i) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.addEventListener('click', () => selectAnswer(i));
        gameAnswers.appendChild(btn);
    });

    gameState.timeLeft = 15;
    gameTimer.textContent = '15';
    gameTimer.classList.remove('warning');
    clearInterval(gameState.timer);
    gameState.timer = setInterval(() => {
        gameState.timeLeft--;
        gameTimer.textContent = gameState.timeLeft;
        if (gameState.timeLeft <= 5) gameTimer.classList.add('warning');
        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timer);
            if (!gameState.answered) selectAnswer(-1);
        }
    }, 1000);
}

function selectAnswer(idx) {
    if (gameState.answered) return;
    gameState.answered = true;
    clearInterval(gameState.timer);

    const q = gameState.questions[gameState.currentQ];
    const buttons = gameAnswers.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) btn.classList.add('correct');
        if (i === idx && i !== q.correct) btn.classList.add('wrong');
    });

    if (idx === q.correct) {
        gameState.score++;
        gameScore.textContent = gameState.score;
        feedbackText.innerHTML = `✅ <strong>Правильно!</strong> +1 очко`;
        feedbackText.style.color = '#22c55e';
        playSound(880, 0.15, 'sine', 0.1);
        setTimeout(() => playSound(1320, 0.2, 'sine', 0.1), 100);
    } else {
        feedbackText.innerHTML = `❌ <strong>Неверно.</strong> Правильный ответ: ${q.answers[q.correct]}`;
        feedbackText.style.color = '#ef4444';
        playSound(220, 0.3, 'sawtooth', 0.08);
    }

    gameFeedback.classList.remove('hidden');
    document.getElementById('gameNextBtn').onclick = () => {
        gameState.currentQ++;
        if (gameState.currentQ >= gameState.questions.length) endGame();
        else showQuestion();
    };
}

function endGame() {
    clearInterval(gameState.timer);
    gamePlay.classList.add('hidden');
    gameResult.classList.remove('hidden');

    const score = gameState.score;
    document.getElementById('resultScore').textContent = score;

    let stars, title, message;
    if (score >= 9) {
        stars = '⭐⭐⭐⭐⭐'; title = 'Космический гений!';
        message = 'Ты знаешь о космосе больше, чем некоторые астронавты! Зорг гордится тобой.';
    } else if (score >= 7) {
        stars = '⭐⭐⭐⭐'; title = 'Отличный результат!';
        message = 'Ты хорошо разбираешься в космосе. Ещё немного практики — и станешь экспертом!';
    } else if (score >= 5) {
        stars = '⭐⭐⭐'; title = 'Хорошо!';
        message = 'Неплохой результат! Изучи космос ещё немного — и будет отлично.';
    } else if (score >= 3) {
        stars = '⭐⭐'; title = 'Есть куда расти';
        message = 'Ты только в начале пути. Почитай факты на сайте и попробуй снова!';
    } else {
        stars = '⭐'; title = 'Только начало!';
        message = 'Не расстраивайся! Зорг поможет тебе изучить космос. Попробуй ещё раз!';
    }

    document.getElementById('resultStars').textContent = stars;
    document.getElementById('resultTitle').textContent = title;
    document.getElementById('resultMessage').textContent = message;

    if (score >= 7) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => createFirework(
                window.innerWidth / 2 + (Math.random() - 0.5) * 400,
                window.innerHeight / 2 + (Math.random() - 0.5) * 200
            ), i * 400);
        }
    }
}

document.getElementById('gameStartBtn').addEventListener('click', startGame);
document.getElementById('gameRestartBtn').addEventListener('click', startGame);
document.getElementById('gameBtn').addEventListener('click', () => {
    document.getElementById('game').scrollIntoView({ behavior: 'smooth' });
});

// ============================================================
// 16. ПАСХАЛКА
// ============================================================
const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIdx = 0;
document.addEventListener('keydown', (e) => {
    if (e.key === konami[konamiIdx]) {
        konamiIdx++;
        if (konamiIdx === konami.length) {
            document.body.style.filter = 'hue-rotate(360deg)';
            document.body.style.transition = 'filter 3s';
            setTimeout(() => { document.body.style.filter = ''; }, 3000);
            konamiIdx = 0;
            alert('🚀 ГИПЕРПРОСТРАНСТВО АКТИВИРОВАНО!');
        }
    } else {
        konamiIdx = 0;
    }
});
