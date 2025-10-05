// 单词大师 

// 全局变量
let currentUser = null;
let currentWordIndex = 0;
let todayLearnedWords = [];
let notebookWords = [];
let userStats = {};
let isDarkMode = true;

// 单词数据库
const wordDatabase = {
    level4: [
        { word: 'abandon', phonetic: '/əˈbændən/', meaning: '放弃；抛弃', level: 'level4' },
        { word: 'ability', phonetic: '/əˈbɪləti/', meaning: '能力；才能', level: 'level4' },
        { word: 'absolute', phonetic: '/ˈæbsəluːt/', meaning: '绝对的；完全的', level: 'level4' },
        { word: 'academic', phonetic: '/ˌækəˈdemɪk/', meaning: '学术的；理论的', level: 'level4' },
        { word: 'accept', phonetic: '/əkˈsept/', meaning: '接受；同意', level: 'level4' },
        { word: 'access', phonetic: '/ˈækses/', meaning: '进入；使用权', level: 'level4' },
        { word: 'accident', phonetic: '/ˈæksɪdənt/', meaning: '事故；意外', level: 'level4' },
        { word: 'accompany', phonetic: '/əˈkʌmpəni/', meaning: '陪伴；伴随', level: 'level4' },
        { word: 'accomplish', phonetic: '/əˈkʌmplɪʃ/', meaning: '完成；实现', level: 'level4' },
        { word: 'according', phonetic: '/əˈkɔːrdɪŋ/', meaning: '根据；按照', level: 'level4' },
        { word: 'account', phonetic: '/əˈkaʊnt/', meaning: '账户；解释', level: 'level4' },
        { word: 'accurate', phonetic: '/ˈækjərət/', meaning: '准确的；精确的', level: 'level4' },
        { word: 'achieve', phonetic: '/əˈtʃiːv/', meaning: '达到；实现', level: 'level4' },
        { word: 'acquire', phonetic: '/əˈkwaɪər/', meaning: '获得；取得', level: 'level4' },
        { word: 'activity', phonetic: '/ækˈtɪvəti/', meaning: '活动；行动', level: 'level4' },
        { word: 'actually', phonetic: '/ˈæktʃuəli/', meaning: '实际上；事实上', level: 'level4' },
        { word: 'address', phonetic: '/əˈdres/', meaning: '地址；演说', level: 'level4' },
        { word: 'adequate', phonetic: '/ˈædɪkwət/', meaning: '足够的；适当的', level: 'level4' },
        { word: 'administration', phonetic: '/ədˌmɪnɪˈstreɪʃn/', meaning: '管理；行政', level: 'level4' },
        { word: 'advantage', phonetic: '/ədˈvæntɪdʒ/', meaning: '优势；利益', level: 'level4' }
    ],
    level6: [
        { word: 'abbreviate', phonetic: '/əˈbriːvieɪt/', meaning: '缩写；缩短', level: 'level6' },
        { word: 'abnormal', phonetic: '/æbˈnɔːrml/', meaning: '异常的；不正常的', level: 'level6' },
        { word: 'abolish', phonetic: '/əˈbɑːlɪʃ/', meaning: '废除；废止', level: 'level6' },
        { word: 'abrupt', phonetic: '/əˈbrʌpt/', meaning: '突然的；唐突的', level: 'level6' },
        { word: 'absurd', phonetic: '/əbˈsɜːrd/', meaning: '荒谬的；可笑的', level: 'level6' },
        { word: 'abundant', phonetic: '/əˈbʌndənt/', meaning: '丰富的；充裕的', level: 'level6' },
        { word: 'accelerate', phonetic: '/əkˈseləreɪt/', meaning: '加速；促进', level: 'level6' },
        { word: 'accessible', phonetic: '/əkˈsesəbl/', meaning: '可接近的；可理解的', level: 'level6' },
        { word: 'accommodate', phonetic: '/əˈkɑːmədeɪt/', meaning: '容纳；适应', level: 'level6' },
        { word: 'accumulate', phonetic: '/əˈkjuːmjəleɪt/', meaning: '积累；积聚', level: 'level6' },
        { word: 'accurately', phonetic: '/ˈækjərətli/', meaning: '准确地；精确地', level: 'level6' },
        { word: 'accustomed', phonetic: '/əˈkʌstəmd/', meaning: '习惯的；通常的', level: 'level6' },
        { word: 'acknowledge', phonetic: '/əkˈnɑːlɪdʒ/', meaning: '承认；致谢', level: 'level6' },
        { word: 'acquaintance', phonetic: '/əˈkweɪntəns/', meaning: '熟人；了解', level: 'level6' },
        { word: 'adaptation', phonetic: '/ˌædæpˈteɪʃn/', meaning: '适应；改编', level: 'level6' },
        { word: 'additionally', phonetic: '/əˈdɪʃənəli/', meaning: '另外；此外', level: 'level6' },
        { word: 'adequately', phonetic: '/ˈædɪkwətli/', meaning: '充分地；适当地', level: 'level6' },
        { word: 'adjacent', phonetic: '/əˈdʒeɪsnt/', meaning: '邻近的；毗连的', level: 'level6' },
        { word: 'administrative', phonetic: '/ədˈmɪnɪstreɪtɪv/', meaning: '管理的；行政的', level: 'level6' },
        { word: 'advantageous', phonetic: '/ˌædvənˈteɪdʒəs/', meaning: '有利的；有益的', level: 'level6' }
    ],
    kaoyan: [
        { word: 'aberration', phonetic: '/ˌæbəˈreɪʃn/', meaning: '偏离；畸变', level: 'kaoyan' },
        { word: 'abnegation', phonetic: '/ˌæbnɪˈɡeɪʃn/', meaning: '否认；放弃', level: 'kaoyan' },
        { word: 'abominate', phonetic: '/əˈbɑːmɪneɪt/', meaning: '憎恶；痛恨', level: 'kaoyan' },
        { word: 'abracadabra', phonetic: '/ˌæbrəkəˈdæbrə/', meaning: '咒语；胡言乱语', level: 'kaoyan' },
        { word: 'abrogate', phonetic: '/ˈæbrəɡeɪt/', meaning: '废除；取消', level: 'kaoyan' },
        { word: 'abscond', phonetic: '/əbˈskɑːnd/', meaning: '潜逃；躲藏', level: 'kaoyan' },
        { word: 'abstemious', phonetic: '/əbˈstiːmiəs/', meaning: '有节制的；节俭的', level: 'kaoyan' },
        { word: 'abstruse', phonetic: '/əbˈstruːs/', meaning: '深奥的；难懂的', level: 'kaoyan' },
        { word: 'accentuate', phonetic: '/əkˈsentʃueɪt/', meaning: '强调；重读', level: 'kaoyan' },
        { word: 'acquiesce', phonetic: '/ˌækwiˈes/', meaning: '默许；顺从', level: 'kaoyan' },
        { word: 'acrimonious', phonetic: '/ˌækrɪˈmoʊniəs/', meaning: '尖刻的；严厉的', level: 'kaoyan' },
        { word: 'adumbrate', phonetic: '/ˈædəmbreɪt/', meaning: '预示；勾画', level: 'kaoyan' },
        { word: 'adventitious', phonetic: '/ˌædvenˈtɪʃəs/', meaning: '偶然的；外来的', level: 'kaoyan' },
        { word: 'aesthete', phonetic: '/ˈesθiːt/', meaning: '审美家；唯美主义者', level: 'kaoyan' },
        { word: 'affectation', phonetic: '/ˌæfekˈteɪʃn/', meaning: '做作；假装', level: 'kaoyan' },
        { word: 'aggrandize', phonetic: '/əˈɡrændaɪz/', meaning: '增加；夸大', level: 'kaoyan' },
        { word: 'alacrity', phonetic: '/əˈlækrəti/', meaning: '敏捷；乐意', level: 'kaoyan' },
        { word: 'ameliorate', phonetic: '/əˈmiːliəreɪt/', meaning: '改善；改良', level: 'kaoyan' },
        { word: 'anachronistic', phonetic: '/əˌnækrəˈnɪstɪk/', meaning: '时代错误的', level: 'kaoyan' },
        { word: 'antipathy', phonetic: '/ænˈtɪpəθi/', meaning: '反感；厌恶', level: 'kaoyan' }
    ]
};

// 初始化函数
function initApp() {
    loadUserData();
    setupEventListeners();
    updateUI();
}

// 加载用户数据
function loadUserData() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        loadUserProgress();
    }
}

// 加载用户进度
function loadUserProgress() {
    const savedProgress = localStorage.getItem(`progress_${currentUser.username}`);
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        todayLearnedWords = progress.todayLearnedWords || [];
        notebookWords = progress.notebookWords || [];
        userStats = progress.userStats || {
            totalLearned: 0,
            streakDays: 0,
            learningCount: 0,
            reviewCount: 0,
            spellingCount: 0,
            level4Count: 0,
            level6Count: 0,
            kaoyanCount: 0
        };
    }
}

// 保存用户进度
function saveUserProgress() {
    if (currentUser) {
        const progress = {
            todayLearnedWords,
            notebookWords,
            userStats,
            lastStudyDate: new Date().toDateString()
        };
        localStorage.setItem(`progress_${currentUser.username}`, JSON.stringify(progress));
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 主题切换
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // 登录表单
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // 退出登录
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

// 处理登录
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username && password) {
        currentUser = { username, password };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        loadUserProgress();
        showModeSelection();
        updateTodayProgress();
    }
}

// 处理退出登录
function handleLogout() {
    currentUser = null;
    todayLearnedWords = [];
    localStorage.removeItem('currentUser');
    showLoginSection();
}

// 显示模式选择
function showModeSelection() {
    const loginSection = document.getElementById('loginSection');
    const modeSelection = document.getElementById('modeSelection');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (loginSection) loginSection.classList.add('hidden');
    if (modeSelection) modeSelection.classList.remove('hidden');
    if (logoutBtn) logoutBtn.classList.remove('hidden');
}

// 显示登录区域
function showLoginSection() {
    const loginSection = document.getElementById('loginSection');
    const modeSelection = document.getElementById('modeSelection');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (loginSection) loginSection.classList.remove('hidden');
    if (modeSelection) modeSelection.classList.add('hidden');
    if (logoutBtn) logoutBtn.classList.add('hidden');
}

// 切换主题
function toggleTheme() {
    isDarkMode = !isDarkMode;
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');
    
    if (isDarkMode) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        if (themeIcon) themeIcon.textContent = '🌙';
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        if (themeIcon) themeIcon.textContent = '☀️';
    }
}

// 更新UI
function updateUI() {
    if (currentUser) {
        showModeSelection();
        updateTodayProgress();
    } else {
        showLoginSection();
    }
}

// 更新今日进度
function updateTodayProgress() {
    const todayProgressElement = document.getElementById('todayProgress');
    if (todayProgressElement) {
        todayProgressElement.textContent = todayLearnedWords.length;
    }
}

// 开始学习模式
function startLearning() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    window.location.href = 'learning.html';
}

// 开始复习模式
function startReview() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    if (todayLearnedWords.length === 0) {
        alert('您今天还没有学习新单词，请先学习后再复习！');
        return;
    }
    window.location.href = 'review.html';
}

// 开始拼写测试
function startSpelling() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    if (todayLearnedWords.length === 0) {
        alert('您今天还没有学习新单词，请先学习后再进行拼写测试！');
        return;
    }
    window.location.href = 'spelling.html';
}

// 打开单词本
function openNotebook() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    window.location.href = 'notebook.html';
}

// 打开统计页面
function openStats() {
    if (!currentUser) {
        alert('请先登录！');
        return;
    }
    window.location.href = 'stats.html';
}

// 返回主页
function goHome() {
    window.location.href = 'index.html';
}

// 初始化学习模式
function initLearningMode() {
    if (!currentUser) {
        alert('请先登录！');
        window.location.href = 'index.html';
        return;
    }

    loadCurrentWord();
    setupLearningEventListeners();
    updateLearningProgress();
}

// 加载当前单词
function loadCurrentWord() {
    const allWords = [...wordDatabase.level4, ...wordDatabase.level6, ...wordDatabase.kaoyan];
    const availableWords = allWords.filter(word => 
        !todayLearnedWords.some(learned => learned.word === word.word)
    );

    if (availableWords.length === 0 || todayLearnedWords.length >= 10) {
        showCompletionModal();
        return;
    }

    const currentWord = availableWords[Math.floor(Math.random() * availableWords.length)];
    displayWord(currentWord);
}

// 显示单词
function displayWord(wordData) {
    const currentWordElement = document.getElementById('currentWord');
    const phoneticElement = document.getElementById('phonetic');
    const meaningElement = document.getElementById('meaning');
    const wordLevelElement = document.getElementById('wordLevel');

    if (currentWordElement) currentWordElement.textContent = wordData.word;
    if (phoneticElement) phoneticElement.textContent = wordData.phonetic;
    if (meaningElement) meaningElement.textContent = wordData.meaning;
    if (wordLevelElement) {
        const levelNames = { level4: '四级词汇', level6: '六级词汇', kaoyan: '考研词汇' };
        wordLevelElement.textContent = levelNames[wordData.level];
    }

    // 存储当前单词
    window.currentWordData = wordData;
}

// 设置学习模式事件监听器
function setupLearningEventListeners() {
    const knowBtn = document.getElementById('knowBtn');
    const dontKnowBtn = document.getElementById('dontKnowBtn');
    const pronunciationBtn = document.getElementById('pronunciationBtn');

    if (knowBtn) knowBtn.addEventListener('click', () => handleWordResponse(true));
    if (dontKnowBtn) dontKnowBtn.addEventListener('click', () => handleWordResponse(false));
    if (pronunciationBtn) pronunciationBtn.addEventListener('click', playPronunciation);
}

// 处理单词响应
function handleWordResponse(isKnown) {
    const wordData = window.currentWordData;
    
    // 添加到今日学习列表
    todayLearnedWords.push({
        ...wordData,
        isKnown: isKnown,
        learnedAt: new Date().toISOString()
    });

    // 如果不认识，添加到单词本
    if (!isKnown) {
        if (!notebookWords.some(word => word.word === wordData.word)) {
            notebookWords.push(wordData);
        }
    }

    // 更新统计
    userStats.totalLearned++;
    userStats.learningCount++;
    if (wordData.level === 'level4') userStats.level4Count++;
    else if (wordData.level === 'level6') userStats.level6Count++;
    else if (wordData.level === 'kaoyan') userStats.kaoyanCount++;

    saveUserProgress();
    updateLearningProgress();

    // 动画效果
    animateCardTransition();

    // 加载下一个单词
    setTimeout(() => {
        loadCurrentWord();
    }, 800);
}

// 卡片过渡动画
function animateCardTransition() {
    const wordCard = document.getElementById('wordCard');
    if (wordCard) {
        anime({
            targets: wordCard,
            scale: [1, 0.95, 1],
            opacity: [1, 0.7, 1],
            duration: 600,
            easing: 'easeInOutQuad'
        });
    }
}

// 播放发音
function playPronunciation() {
    const wordData = window.currentWordData;
    if (wordData && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(wordData.word);
        utterance.lang = 'en-US';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    }
}

// 更新学习进度
function updateLearningProgress() {
    const todayProgressElement = document.getElementById('todayProgress');
    const remainingWordsElement = document.getElementById('remainingWords');
    const progressBarElement = document.getElementById('progressBar');

    if (todayProgressElement) todayProgressElement.textContent = todayLearnedWords.length;
    if (remainingWordsElement) remainingWordsElement.textContent = Math.max(0, 10 - todayLearnedWords.length);
    
    if (progressBarElement) {
        const progress = (todayLearnedWords.length / 10) * 100;
        progressBarElement.style.width = `${Math.min(progress, 100)}%`;
    }
}

// 显示完成模态框
function showCompletionModal() {
    const modal = document.getElementById('completionModal');
    const completedCountElement = document.getElementById('completedCount');
    
    if (completedCountElement) completedCountElement.textContent = todayLearnedWords.length;
    if (modal) modal.classList.remove('hidden');
}

// 继续学习
function continueLearning() {
    const modal = document.getElementById('completionModal');
    if (modal) modal.classList.add('hidden');
    loadCurrentWord();
}

// 初始化复习模式
function initReviewMode() {
    if (!currentUser || todayLearnedWords.length === 0) {
        const noWordsModal = document.getElementById('noWordsModal');
        if (noWordsModal) noWordsModal.classList.remove('hidden');
        return;
    }

    currentWordIndex = 0;
    setupReviewEventListeners();
    loadReviewQuestion();
    updateReviewProgress();
}

// 设置复习模式事件监听器
function setupReviewEventListeners() {
    const options = ['option1', 'option2', 'option3', 'option4'];
    options.forEach(optionId => {
        const element = document.getElementById(optionId);
        if (element) {
            element.addEventListener('click', () => handleReviewAnswer(optionId));
        }
    });

    const nextBtn = document.getElementById('nextBtn');
    const pronunciationBtn = document.getElementById('pronunciationBtn');

    if (nextBtn) nextBtn.addEventListener('click', nextReviewQuestion);
    if (pronunciationBtn) pronunciationBtn.addEventListener('click', playPronunciation);
}

// 加载复习问题
function loadReviewQuestion() {
    if (currentWordIndex >= todayLearnedWords.length) {
        showReviewCompletion();
        return;
    }

    const currentWord = todayLearnedWords[currentWordIndex];
    displayReviewQuestion(currentWord);
}

// 显示复习问题
function displayReviewQuestion(wordData) {
    const questionWordElement = document.getElementById('questionWord');
    if (questionWordElement) questionWordElement.textContent = wordData.word;

    // 生成选项
    const options = generateReviewOptions(wordData);
    options.forEach((option, index) => {
        const optionElement = document.getElementById(`option${index + 1}`);
        if (optionElement) {
            optionElement.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
            optionElement.classList.remove('correct', 'incorrect', 'disabled');
        }
    });

    // 隐藏反馈区域
    const feedbackArea = document.getElementById('feedbackArea');
    if (feedbackArea) feedbackArea.classList.add('hidden');

    // 存储正确答案
    window.correctAnswerIndex = options.findIndex(option => option === wordData.meaning) + 1;
    window.currentReviewWord = wordData;
}

// 生成复习选项
function generateReviewOptions(correctWord) {
    const allWords = [...wordDatabase.level4, ...wordDatabase.level6, ...wordDatabase.kaoyan];
    const options = [correctWord.meaning];
    
    while (options.length < 4) {
        const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
        if (!options.includes(randomWord.meaning)) {
            options.push(randomWord.meaning);
        }
    }

    // 打乱选项顺序
    return shuffleArray(options);
}

// 打乱数组
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// 处理复习答案
function handleReviewAnswer(optionId) {
    const selectedIndex = parseInt(optionId.replace('option', ''));
    const isCorrect = selectedIndex === window.correctAnswerIndex;

    // 显示反馈
    const options = ['option1', 'option2', 'option3', 'option4'];
    options.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element) {
            element.classList.add('disabled');
            if (index + 1 === window.correctAnswerIndex) {
                element.classList.add('correct');
            } else if (index + 1 === selectedIndex && !isCorrect) {
                element.classList.add('incorrect');
            }
        }
    });

    // 显示反馈信息
    const feedbackArea = document.getElementById('feedbackArea');
    const feedback = document.getElementById('feedback');
    const correctMeaning = document.getElementById('correctMeaning');

    if (feedback) {
        feedback.textContent = isCorrect ? '✅ 回答正确！' : '❌ 回答错误';
        feedback.className = isCorrect ? 'text-emerald-400' : 'text-red-400';
    }

    if (correctMeaning && !isCorrect) {
        correctMeaning.textContent = window.currentReviewWord.meaning;
        correctMeaning.parentElement.classList.remove('hidden');
    }

    if (feedbackArea) feedbackArea.classList.remove('hidden');

    // 更新统计
    userStats.reviewCount++;
    saveUserProgress();
}

// 下一个复习问题
function nextReviewQuestion() {
    currentWordIndex++;
    updateReviewProgress();
    loadReviewQuestion();
}

// 更新复习进度
function updateReviewProgress() {
    const reviewProgressElement = document.getElementById('reviewProgress');
    const totalReviewWordsElement = document.getElementById('totalReviewWords');
    const progressCircle = document.getElementById('progressCircle');
    const progressPercent = document.getElementById('progressPercent');

    if (reviewProgressElement) reviewProgressElement.textContent = currentWordIndex;
    if (totalReviewWordsElement) totalReviewWordsElement.textContent = todayLearnedWords.length;

    if (progressCircle && progressPercent) {
        const progress = (currentWordIndex / todayLearnedWords.length) * 100;
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (progress / 100) * circumference;
        progressCircle.style.strokeDashoffset = offset;
        progressPercent.textContent = `${Math.round(progress)}%`;
    }
}

// 显示复习完成
function showReviewCompletion() {
    const modal = document.getElementById('completionModal');
    if (modal) modal.classList.remove('hidden');
}

// 初始化拼写模式
function initSpellingMode() {
    if (!currentUser || todayLearnedWords.length === 0) {
        const noWordsModal = document.getElementById('noWordsModal');
        if (noWordsModal) noWordsModal.classList.remove('hidden');
        return;
    }

    currentWordIndex = 0;
    setupSpellingEventListeners();
    loadSpellingQuestion();
    updateSpellingProgress();
}

// 设置拼写模式事件监听器
function setupSpellingEventListeners() {
    const submitBtn = document.getElementById('submitBtn');
    const skipBtn = document.getElementById('skipBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pronunciationBtn = document.getElementById('pronunciationBtn');
    const spellingInput = document.getElementById('spellingInput');

    if (submitBtn) submitBtn.addEventListener('click', checkSpelling);
    if (skipBtn) skipBtn.addEventListener('click', skipSpelling);
    if (nextBtn) nextBtn.addEventListener('click', nextSpellingQuestion);
    if (pronunciationBtn) pronunciationBtn.addEventListener('click', playPronunciation);
    if (spellingInput) {
        spellingInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') checkSpelling();
        });
        spellingInput.addEventListener('input', updateLetterSlots);
    }
}

// 加载拼写问题
function loadSpellingQuestion() {
    if (currentWordIndex >= todayLearnedWords.length) {
        showSpellingCompletion();
        return;
    }

    const currentWord = todayLearnedWords[currentWordIndex];
    displaySpellingQuestion(currentWord);
}

// 显示拼写问题
function displaySpellingQuestion(wordData) {
    const wordMeaningElement = document.getElementById('wordMeaning');
    const spellingInput = document.getElementById('spellingInput');
    const feedbackArea = document.getElementById('feedbackArea');

    if (wordMeaningElement) wordMeaningElement.textContent = wordData.meaning;
    if (spellingInput) {
        spellingInput.value = '';
        spellingInput.classList.remove('correct', 'incorrect');
        spellingInput.disabled = false;
    }
    if (feedbackArea) feedbackArea.classList.add('hidden');

    // 创建字母槽位
    createLetterSlots(wordData.word.length);

    window.currentSpellingWord = wordData;
}

// 创建字母槽位
function createLetterSlots(length) {
    const letterSlots = document.getElementById('letterSlots');
    if (!letterSlots) return;

    letterSlots.innerHTML = '';
    for (let i = 0; i < length; i++) {
        const slot = document.createElement('div');
        slot.className = 'letter-slot';
        slot.id = `slot${i}`;
        letterSlots.appendChild(slot);
    }
    letterSlots.classList.remove('hidden');
}

// 更新字母槽位
function updateLetterSlots() {
    const input = document.getElementById('spellingInput');
    const inputValue = input.value.toUpperCase();
    const word = window.currentSpellingWord.word.toUpperCase();

    for (let i = 0; i < word.length; i++) {
        const slot = document.getElementById(`slot${i}`);
        if (slot) {
            if (i < inputValue.length) {
                slot.textContent = inputValue[i];
                slot.classList.add('filled');
                if (inputValue[i] === word[i]) {
                    slot.classList.add('correct');
                    slot.classList.remove('incorrect');
                } else {
                    slot.classList.add('incorrect');
                    slot.classList.remove('correct');
                }
            } else {
                slot.textContent = '';
                slot.classList.remove('filled', 'correct', 'incorrect');
            }
        }
    }
}

// 检查拼写
function checkSpelling() {
    const input = document.getElementById('spellingInput');
    const inputValue = input.value.trim().toLowerCase();
    const correctWord = window.currentSpellingWord.word.toLowerCase();

    if (!inputValue) {
        alert('请输入单词！');
        return;
    }

    const isCorrect = inputValue === correctWord;
    
    // 显示反馈
    const feedbackArea = document.getElementById('feedbackArea');
    const feedbackMessage = document.getElementById('feedbackMessage');
    const correctSpelling = document.getElementById('correctSpelling');

    if (isCorrect) {
        input.classList.add('correct');
        if (feedbackMessage) {
            feedbackMessage.textContent = '✅ 拼写正确！';
            feedbackMessage.className = 'text-emerald-400';
        }
        if (correctSpelling) correctSpelling.classList.add('hidden');
        
        // 显示下一题按钮
        setTimeout(() => {
            showNextButton();
        }, 1000);
    } else {
        input.classList.add('incorrect');
        if (feedbackMessage) {
            feedbackMessage.textContent = '❌ 拼写错误';
            feedbackMessage.className = 'text-red-400';
        }
        if (correctSpelling) {
            correctSpelling.querySelector('span').textContent = window.currentSpellingWord.word;
            correctSpelling.classList.remove('hidden');
        }
        
        // 清空输入框让用户重新输入
        setTimeout(() => {
            input.value = '';
            input.classList.remove('incorrect');
            updateLetterSlots();
        }, 2000);
    }

    if (feedbackArea) feedbackArea.classList.remove('hidden');

    // 更新统计
    userStats.spellingCount++;
    saveUserProgress();
}

// 显示下一题按钮
function showNextButton() {
    const submitBtn = document.getElementById('submitBtn');
    const skipBtn = document.getElementById('skipBtn');
    const nextBtn = document.getElementById('nextBtn');
    const spellingInput = document.getElementById('spellingInput');

    if (submitBtn) submitBtn.classList.add('hidden');
    if (skipBtn) skipBtn.classList.add('hidden');
    if (nextBtn) nextBtn.classList.remove('hidden');
    if (spellingInput) spellingInput.disabled = true;
}

// 跳过拼写
function skipSpelling() {
    // 显示正确答案
    const feedbackArea = document.getElementById('feedbackArea');
    const feedbackMessage = document.getElementById('feedbackMessage');
    const correctSpelling = document.getElementById('correctSpelling');

    if (feedbackMessage) {
        feedbackMessage.textContent = '⏭️ 已跳过';
        feedbackMessage.className = 'text-slate-400';
    }
    if (correctSpelling) {
        correctSpelling.querySelector('span').textContent = window.currentSpellingWord.word;
        correctSpelling.classList.remove('hidden');
    }
    if (feedbackArea) feedbackArea.classList.remove('hidden');

    showNextButton();
}

// 下一个拼写问题
function nextSpellingQuestion() {
    currentWordIndex++;
    
    // 重置按钮状态
    const submitBtn = document.getElementById('submitBtn');
    const skipBtn = document.getElementById('skipBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (submitBtn) submitBtn.classList.remove('hidden');
    if (skipBtn) skipBtn.classList.remove('hidden');
    if (nextBtn) nextBtn.classList.add('hidden');

    updateSpellingProgress();
    loadSpellingQuestion();
}

// 更新拼写进度
function updateSpellingProgress() {
    const spellingProgressElement = document.getElementById('spellingProgress');
    const totalSpellingWordsElement = document.getElementById('totalSpellingWords');
    const progressBarElement = document.getElementById('progressBar');

    if (spellingProgressElement) spellingProgressElement.textContent = currentWordIndex;
    if (totalSpellingWordsElement) totalSpellingWordsElement.textContent = todayLearnedWords.length;

    if (progressBarElement) {
        const progress = (currentWordIndex / todayLearnedWords.length) * 100;
        progressBarElement.style.width = `${Math.min(progress, 100)}%`;
    }
}

// 显示拼写完成
function showSpellingCompletion() {
    const modal = document.getElementById('completionModal');
    if (modal) modal.classList.remove('hidden');
}

// 初始化单词本模式
function initNotebookMode() {
    if (!currentUser) {
        alert('请先登录！');
        window.location.href = 'index.html';
        return;
    }

    setupNotebookEventListeners();
    loadNotebookWords();
}

// 设置单词本事件监听器
function setupNotebookEventListeners() {
    const filterButtons = ['filterAll', 'filterLevel4', 'filterLevel6', 'filterKaoyan'];
    filterButtons.forEach(filterId => {
        const element = document.getElementById(filterId);
        if (element) {
            element.addEventListener('click', () => filterNotebookWords(filterId));
        }
    });

    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');

    if (cancelDelete) cancelDelete.addEventListener('click', hideDeleteModal);
    if (confirmDelete) confirmDelete.addEventListener('click', confirmDeleteWord);
}

// 加载单词本单词
function loadNotebookWords() {
    const wordsContainer = document.getElementById('wordsContainer');
    const totalWordsElement = document.getElementById('totalWords');
    const emptyState = document.getElementById('emptyState');

    if (totalWordsElement) totalWordsElement.textContent = notebookWords.length;

    if (notebookWords.length === 0) {
        if (emptyState) emptyState.classList.remove('hidden');
        if (wordsContainer) wordsContainer.innerHTML = '';
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    displayNotebookWords(notebookWords);
}

// 显示单词本单词
function displayNotebookWords(words) {
    const wordsContainer = document.getElementById('wordsContainer');
    if (!wordsContainer) return;

    wordsContainer.innerHTML = '';
    
    words.forEach((word, index) => {
        const wordCard = createWordCard(word, index);
        wordsContainer.appendChild(wordCard);
    });
}

// 创建单词卡片
function createWordCard(wordData, index) {
    const card = document.createElement('div');
    card.className = 'word-card rounded-2xl p-6';
    
    const levelNames = { level4: '四级', level6: '六级', kaoyan: '考研' };
    const levelClasses = { level4: 'level-4', level6: 'level-6', kaoyan: 'level-kaoyan' };

    card.innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <div class="word-text text-2xl font-bold">${wordData.word}</div>
            <span class="level-badge ${levelClasses[wordData.level]}">${levelNames[wordData.level]}</span>
        </div>
        <div class="text-slate-300 mb-2">${wordData.phonetic}</div>
        <div class="text-slate-200 mb-4">${wordData.meaning}</div>
        <div class="flex space-x-2">
            <button onclick="playWordPronunciation('${wordData.word}')" class="pronunciation-btn text-white px-4 py-2 rounded-lg text-sm font-medium flex-1">
                🔊 发音
            </button>
            <button onclick="showDeleteModal(${index})" class="remove-btn text-white px-4 py-2 rounded-lg text-sm font-medium">
                删除
            </button>
        </div>
    `;

    return card;
}

// 播放单词发音
function playWordPronunciation(word) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    }
}

// 显示删除确认模态框
function showDeleteModal(index) {
    window.wordToDelete = index;
    const modal = document.getElementById('deleteModal');
    if (modal) modal.classList.remove('hidden');
}

// 隐藏删除确认模态框
function hideDeleteModal() {
    const modal = document.getElementById('deleteModal');
    if (modal) modal.classList.add('hidden');
    window.wordToDelete = null;
}

// 确认删除单词
function confirmDeleteWord() {
    if (window.wordToDelete !== null) {
        notebookWords.splice(window.wordToDelete, 1);
        saveUserProgress();
        loadNotebookWords();
        hideDeleteModal();
    }
}

// 筛选单词本单词
function filterNotebookWords(filterId) {
    // 更新按钮状态
    const filterButtons = ['filterAll', 'filterLevel4', 'filterLevel6', 'filterKaoyan'];
    filterButtons.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.classList.remove('active');
    });
    document.getElementById(filterId).classList.add('active');

    // 筛选单词
    let filteredWords = notebookWords;
    if (filterId !== 'filterAll') {
        const level = filterId.replace('filter', '').toLowerCase();
        filteredWords = notebookWords.filter(word => word.level === level);
    }

    // 显示筛选结果
    const filterEmptyState = document.getElementById('filterEmptyState');
    if (filteredWords.length === 0) {
        if (filterEmptyState) filterEmptyState.classList.remove('hidden');
        document.getElementById('wordsContainer').innerHTML = '';
    } else {
        if (filterEmptyState) filterEmptyState.classList.add('hidden');
        displayNotebookWords(filteredWords);
    }
}

// 初始化统计模式
function initStatsMode() {
    if (!currentUser) {
        alert('请先登录！');
        window.location.href = 'index.html';
        return;
    }

    updateStatsDisplay();
    initLearningChart();
}

// 更新统计显示
function updateStatsDisplay() {
    // 更新数字统计
    const todayLearnedElement = document.getElementById('todayLearned');
    const totalLearnedElement = document.getElementById('totalLearned');
    const notebookCountElement = document.getElementById('notebookCount');
    const streakDaysElement = document.getElementById('streakDays');

    if (todayLearnedElement) todayLearnedElement.textContent = todayLearnedWords.length;
    if (totalLearnedElement) totalLearnedElement.textContent = userStats.totalLearned || 0;
    if (notebookCountElement) notebookCountElement.textContent = notebookWords.length;
    if (streakDaysElement) streakDaysElement.textContent = userStats.streakDays || 0;

    // 更新进度环
    const progressRing = document.getElementById('progressRing');
    const progressPercent = document.getElementById('progressPercent');
    const currentProgress = document.getElementById('currentProgress');

    if (progressRing && progressPercent && currentProgress) {
        const progress = Math.min((todayLearnedWords.length / 10) * 100, 100);
        const circumference = 2 * Math.PI * 40;
        const offset = circumference - (progress / 100) * circumference;
        progressRing.style.strokeDashoffset = offset;
        progressPercent.textContent = `${Math.round(progress)}%`;
        currentProgress.textContent = todayLearnedWords.length;
    }

    // 更新词汇分布
    const level4CountElement = document.getElementById('level4Count');
    const level6CountElement = document.getElementById('level6Count');
    const kaoyanCountElement = document.getElementById('kaoyanCount');

    if (level4CountElement) level4CountElement.textContent = userStats.level4Count || 0;
    if (level6CountElement) level6CountElement.textContent = userStats.level6Count || 0;
    if (kaoyanCountElement) kaoyanCountElement.textContent = userStats.kaoyanCount || 0;

    // 更新学习模式统计
    const learningCountElement = document.getElementById('learningCount');
    const reviewCountElement = document.getElementById('reviewCount');
    const spellingCountElement = document.getElementById('spellingCount');

    if (learningCountElement) learningCountElement.textContent = userStats.learningCount || 0;
    if (reviewCountElement) reviewCountElement.textContent = userStats.reviewCount || 0;
    if (spellingCountElement) spellingCountElement.textContent = userStats.spellingCount || 0;

    // 更新成就状态
    updateAchievementStatus();
}

// 更新成就状态
function updateAchievementStatus() {
    const dailyGoalStatus = document.getElementById('dailyGoalStatus');
    const vocabularyMasterStatus = document.getElementById('vocabularyMasterStatus');
    const consistentLearnerStatus = document.getElementById('consistentLearnerStatus');

    if (dailyGoalStatus) {
        dailyGoalStatus.textContent = todayLearnedWords.length >= 10 ? '已完成' : '未完成';
        dailyGoalStatus.className = todayLearnedWords.length >= 10 ? 'ml-auto text-emerald-400 font-bold' : 'ml-auto text-slate-400';
    }

    if (vocabularyMasterStatus) {
        vocabularyMasterStatus.textContent = `${userStats.totalLearned || 0}/100`;
    }

    if (consistentLearnerStatus) {
        consistentLearnerStatus.textContent = `${userStats.streakDays || 0}/7`;
    }
}

// 初始化学习趋势图表
function initLearningChart() {
    const chartElement = document.getElementById('learningChart');
    if (!chartElement || typeof echarts === 'undefined') return;

    const chart = echarts.init(chartElement);
    
    // 生成模拟数据
    const dates = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        dates.push(date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }));
        data.push(Math.floor(Math.random() * 15) + 5);
    }

    const option = {
        backgroundColor: 'transparent',
        textStyle: {
            color: '#94a3b8'
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: '#334155',
            borderColor: '#475569',
            textStyle: {
                color: '#f8fafc'
            }
        },
        xAxis: {
            type: 'category',
            data: dates,
            axisLine: {
                lineStyle: {
                    color: '#475569'
                }
            },
            axisLabel: {
                color: '#94a3b8'
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#475569'
                }
            },
            axisLabel: {
                color: '#94a3b8'
            },
            splitLine: {
                lineStyle: {
                    color: '#475569'
                }
            }
        },
        series: [{
            data: data,
            type: 'line',
            smooth: true,
            lineStyle: {
                color: '#3b82f6',
                width: 3
            },
            itemStyle: {
                color: '#3b82f6'
            },
            areaStyle: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [{
                        offset: 0, color: 'rgba(59, 130, 246, 0.3)'
                    }, {
                        offset: 1, color: 'rgba(59, 130, 246, 0.05)'
                    }]
                }
            }
        }]
    };

    chart.setOption(option);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});