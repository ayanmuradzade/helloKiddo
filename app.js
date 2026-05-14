const app =
document.getElementById("app");

// =====================
// DATA
// =====================

const letters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

let currentIndex = 0;

let shuffledLetters = [];


const syllableCards = [
    "ba-na-na",
    "ap-ple",
    "wa-ter",
    "mo-ther",
    "fa-ther",
    "stu-dent",
    "el-e-phant",
    "ti-ger",
    "com-put-er",
    "pen-cil",
    "win-dow",
    "cha-ir",
    "ta-ble",
    "book",
    "pen",
    "dog",
    "cat",
    "sun",
    "rain",
    "car"
];
// =====================
// SPEAK
// =====================

function speak(text){

    const msg =
    new SpeechSynthesisUtterance(text);

    msg.lang = "en-US";

    speechSynthesis.cancel();

    speechSynthesis.speak(msg);
}

// =====================
// SHUFFLE
// =====================

function shuffle(array){

    return [...array].sort(
        ()=>Math.random()-0.5
    );
}

// =====================
// LETTERS
// =====================

function openLetters(){

    app.innerHTML = `
        <div class="card">

            <h2>Letters</h2>
            <button
                class="home-btn"
                onclick="goHome()"
            >
                🏠 Home
            </button>

            <button onclick="startLearnLetters()">
                📖 Learn Letters
            </button>

            <button onclick="startTestLetters()">
                🧠 Test Letters
            </button>

        </div>
    `;
}

let learnIndex = 0;

function startLearnLetters(){

    learnIndex = 0;
    showLearnLetter();
}

function showLearnLetter(){

    const letter = letters[learnIndex];

    speak(letter);

    app.innerHTML = `
        <div class="card">

            <button onclick="openLetters()">⬅ Back</button>

            <h2>Learn Letter 📖</h2>

            <div class="big-letter">${letter}</div>

            <button onclick="speak('${letter}')">
                🔊 Repeat
            </button>

            <button onclick="nextLearnLetter()">
                Next ➡
            </button>

            <p>${learnIndex + 1} / ${letters.length}</p>

        </div>
    `;
}

function nextLearnLetter(){

    learnIndex++;

    if(learnIndex >= letters.length){

        app.innerHTML = `
            <div class="card">
                <h2>🎉 Learning Completed!</h2>
                <button onclick="openLetters()">Back</button>
            </div>
        `;
        return;
    }

    showLearnLetter();
}


let testIndex = 0;
let shuffledTest = [];

function startTestLetters(){

    shuffledTest = shuffle(letters);
    testIndex = 0;

    showTestLetter();
}

function showTestLetter(){

    const letter = shuffledTest[testIndex];

    speak(letter);

    app.innerHTML = `
        <div class="card">

            <button onclick="openLetters()">⬅ Back</button>

            <h2>What did you hear?</h2>

            <button onclick="speak('${letter}')">
                🔊 Repeat
            </button>

            <input id="testInput" placeholder="Type letter...">

            <button onclick="checkTestLetter()">
                Check ✔
            </button>

            <div id="testResult"></div>

            <p>${testIndex + 1} / ${shuffledTest.length}</p>

        </div>
    `;
}

function checkTestLetter(){

    const input = document.getElementById("testInput");
    const result = document.getElementById("testResult");

    const user = input.value.trim().toUpperCase();
    const correct = shuffledTest[testIndex];

    let p = getProgress();

    p.letters.done = (p.letters.done || 0) + 1;

    if(user === correct){
        p.letters.correct++;
        result.innerHTML = "✅ Correct!";
    } else {
        p.letters.wrong++;
        result.innerHTML = "❌ Wrong! Answer: " + correct;
    }

    saveProgress(p);

    setTimeout(()=>{

        testIndex++;

        if(testIndex >= shuffledTest.length){
            app.innerHTML = `
                <div class="card">
                    <h2>🎉 Test Completed!</h2>
                    <button onclick="openLetters()">Back</button>
                </div>
            `;
            return;
        }

        showTestLetter();

    },800);
}

function showLetter(){

    const letter =
    shuffledLetters[currentIndex];

    speak(letter);

    app.innerHTML = `

        <div class="card">

            <button
                class="home-btn"
                onclick="goHome()"
            >
                🏠 Home
            </button>

            <h2>
                What did you hear?
            </h2>

            <button
                onclick="speak('${letter}')"
            >
                🔊 Repeat
            </button>

            <input
                id="answerInput"
                placeholder="Type letter..."
            >

            <button
                onclick="checkLetter()"
            >
                Check ✔
            </button>

            <div
                id="result"
                class="result"
            ></div>

        </div>
    `;
}

function checkLetter(){

    const input =
    document.getElementById("answerInput");

    const result =
    document.getElementById("result");

    const user =
    input.value.trim().toUpperCase();

    const correct =
    shuffledLetters[currentIndex];

    let p = getProgress();

    if(user === correct){
        p.letters.correct++;
        result.innerHTML = "✅ Correct!";
    }else{
        p.letters.wrong++;
        result.innerHTML = "❌ Wrong! Answer: " + correct;
    }

    saveProgress(p); // 🔥 VİTAL

    setTimeout(()=>{

        currentIndex++;

        if(currentIndex >= shuffledLetters.length){
            app.innerHTML = `<div class="card"><h2>🎉 Completed!</h2></div>`;
            return;
        }

        showLetter();

    },1000);
}

function openSyllableCards(){
    app.innerHTML = "Syllable Cards";
}
window.openSyllableCards = openSyllableCards;

function openSyllableCards(){

    app.innerHTML = `
        <div class="card">

            <button class="home-btn" onclick="goHome()">🏠 Home</button>

            <h2>Syllable Cards</h2>

            <p>Tap a card to zoom</p>

            <div class="grid">

                ${syllableCards.map(word => `
                    <button
                        onclick="showCard('${word}')"
                        class="card-btn"
                    >
                        ${word}
                    </button>
                `).join("")}

            </div>

        </div>
    `;
}

function showCard(word){

    app.innerHTML = `
        <div class="card">

            <button onclick="openSyllableCards()">
                ⬅ Back
            </button>

            <h2>Syllable Word</h2>

            <div class="big-card">
                ${word}
            </div>

            <button onclick="speak('${word}')">
                🔊 Listen
            </button>

        </div>
    `;
}


// =====================
// HOME
// =====================

function goHome(){

    app.innerHTML = "";
}

// =====================
// TEMP PLACEHOLDERS
// =====================

function openMissingLetters(){

    app.innerHTML = `
        <div class="card">
            Missing Letters Coming Soon
        </div>
    `;
}

function openSyllableBuilder(){

    app.innerHTML = `
        <div class="card">
            Syllable Builder Coming Soon
        </div>
    `;
}

function openVisualLetters(){

    app.innerHTML = `
        <div class="card">
            Visual Letters Coming Soon
        </div>
    `;
}

function openParentDashboard(){

    app.innerHTML = `
        <div class="card">
            Parent Dashboard Coming Soon
        </div>
    `;
}

// =====================
// GLOBAL
// =====================

window.openLetters =
openLetters;

window.checkLetter =
checkLetter;

window.goHome =
goHome;

window.speak =
speak;

window.openMissingLetters =
openMissingLetters;

window.openSyllableBuilder =
openSyllableBuilder;

window.openVisualLetters =
openVisualLetters;

window.openParentDashboard =
openParentDashboard;


// =====================
// MISSING LETTERS
// =====================

const missingTasks = [

    {
        word: "APPLE",
        missing: 1
    },

    {
        word: "BANANA",
        missing: 2
    },

    {
        word: "ORANGE",
        missing: 3
    },

    {
        word: "WATER",
        missing: 0
    },

    {
        word: "PENCIL",
        missing: 2
    },

    {
        word: "WINDOW",
        missing: 1
    }
];

let missingIndex = 0;

function openMissingLetters(){

    missingIndex = 0;

    showMissingTask();
}

function showMissingTask(){

    const task =
    missingTasks[missingIndex];

    let display = "";

    for(
        let i = 0;
        i < task.word.length;
        i++
    ){

        if(i === task.missing){

            display += "_ ";

        }else{

            display +=
            task.word[i] + " ";
        }
    }

    app.innerHTML = `

        <div class="card">

            <button
                class="home-btn"
                onclick="goHome()"
            >
                🏠 Home
            </button>

            <h2>
                Missing Letter
            </h2>

            <div class="big-letter">
                ${display}
            </div>

            <input
                id="missingInput"
                placeholder="Type missing letter..."
            >

            <button
                onclick="checkMissingLetter()"
            >
                Check ✔
            </button>

            <div
                id="missingResult"
                class="result"
            ></div>

        </div>
    `;
}

function checkMissingLetter(){

    const input =
    document.getElementById("missingInput");

    const result =
    document.getElementById("missingResult");

    const user =
    input.value.trim().toUpperCase();

    const task = missingTasks[missingIndex];

    const correct = task.word[task.missing];

    let p = getProgress();

    p.missing.done++;

    if(user === correct){
        p.missing.correct++;
        result.innerHTML = "✅ Correct!";
    }else{
        p.missing.wrong++;
        result.innerHTML = "❌ Wrong! Answer: " + correct;
    }

    saveProgress(p); // 🔥

    setTimeout(()=>{

        missingIndex++;

        if(missingIndex >= missingTasks.length){
            app.innerHTML = `<div class="card"><h2>🎉 Completed!</h2></div>`;
            return;
        }

        showMissingTask();

    },1000);
}

// =====================
// GLOBAL
// =====================

window.openMissingLetters =
openMissingLetters;

window.checkMissingLetter =
checkMissingLetter;


// =====================
// SYLLABLE BUILDER
// =====================

const syllableTasks = [

    {
        answer: "APPLE",
        parts: ["AP", "PLE"]
    },

    {
        answer: "BANANA",
        parts: ["BA", "NA", "NA"]
    },

    {
        answer: "WATER",
        parts: ["WA", "TER"]
    },

    {
        answer: "WINDOW",
        parts: ["WIN", "DOW"]
    },

    {
        answer: "PENCIL",
        parts: ["PEN", "CIL"]
    },
    {
        answer: "FATHER",
        parts: ["FAT", "HER"]
    },
    {
        answer: "FOREDOM",
        parts: ["FO", "RE", "DOM"]
    },
    {
        answer: "COMPUTER",
        parts: ["COM", "PU", "TER"]
    },
    {
        answer: "WRITING",
        parts: ["WRI", "TING"]
    },
    {
        answer: "DIFFERENT",
        parts: ["DIF", "FE", "RENT"]
    }
];

let syllableIndex = 0;

let selectedParts = [];

function openSyllableBuilder(){

    syllableIndex = 0;

    selectedParts = [];

    showSyllableTask();
}

function showSyllableTask(){

    selectedParts = [];

    const task =
    syllableTasks[syllableIndex];

    const shuffled =
    shuffle(task.parts);

    app.innerHTML = `

        <div class="card">

            <button
                class="home-btn"
                onclick="goHome()"
            >
                🏠 Home
            </button>

            <h2>
                Syllable Builder
            </h2>

            <p>
                Build the word
            </p>

            <div
                id="answerBox"
                class="big-letter"
            ></div>

            <div class="syllables">

                ${shuffled.map(part => `

                    <button class="chosen"
                        onclick="selectPart('${part}')"
                    >
                        ${part}
                    </button>

                `).join("")}

            </div>

            <button
                onclick="checkSyllable()"
            >
                Check ✔
            </button>

            <div
                id="syllableResult"
                class="result"
            ></div>

        </div>
    `;
}

function selectPart(part){

    selectedParts.push(part);

    updateAnswerBox();
}

function removePart(index){

    selectedParts.splice(index,1);

    updateAnswerBox();
}

function updateAnswerBox(){

    const answerBox =
    document.getElementById("answerBox");

    answerBox.innerHTML =
    selectedParts.map((part,index)=>`

        <button class="chosen"
            onclick="removePart(${index})"
        >
            ${part} 
        </button>

    `).join("");
}

window.removePart = removePart;

window.removePart = removePart;
function checkSyllable(){

    const result =
    document.getElementById("syllableResult");

    const task = syllableTasks[syllableIndex];

    const user =
    selectedParts.join("").toUpperCase();

    const correct = task.answer;

    let p = getProgress();

    p.syllables.done++;

    if(user === correct){
        p.syllables.correct++;
        result.innerHTML = "✅ Correct!";
    }else{
        p.syllables.wrong++;
        result.innerHTML = "❌ Wrong! Answer: " + correct;
    }

    saveProgress(p); // 🔥

    setTimeout(()=>{

        syllableIndex++;

        if(syllableIndex >= syllableTasks.length){
            app.innerHTML = `<div class="card"><h2>🎉 Completed!</h2></div>`;
            return;
        }

        showSyllableTask();

    },1000);
}
// =====================
// GLOBAL
// =====================

window.openSyllableBuilder =
openSyllableBuilder;

window.selectPart =
selectPart;

window.checkSyllable =
checkSyllable;


// =====================
// VISUAL LETTERS
// =====================

const visualTasks = [

    {
        sound: "b",
        options: ["b", "d", "p"]
    },

    {
        sound: "d",
        options: ["b", "d", "q"]
    },

    {
        sound: "p",
        options: ["p", "q", "b"]
    },

    {
        sound: "m",
        options: ["m", "n", "w"]
    },

    {
        sound: "n",
        options: ["n", "m", "h"]
    }
];

let visualIndex = 0;

function openVisualLetters(){

    visualIndex = 0;

    showVisualTask();
}

function showVisualTask(){

    const task =
    visualTasks[visualIndex];

    speak(task.sound);

    const shuffled =
    shuffle(task.options);

    app.innerHTML = `

        <div class="card">

            <button
                class="home-btn"
                onclick="goHome()"
            >
                🏠 Home
            </button>

            <h2>
                Which letter did you hear?
            </h2>

            <button
                onclick="speak('${task.sound}')"
            >
                🔊 Repeat
            </button>

            <div class="variants">

                ${shuffled.map(letter => `

                    <button class="variant"
                        onclick="selectVisual('${letter}')"
                    >
                        ${letter}
                    </button>

                `).join("")}

            </div>

            <div
                id="visualResult"
                class="result"
            ></div>

        </div>
    `;
}

function selectVisual(letter){

    const task = visualTasks[visualIndex];

    const result = document.getElementById("visualResult");

    let p = getProgress();

    p.visual.done++;

    if(letter === task.sound){
        p.visual.correct++;
        result.innerHTML = "✅ Correct!";
    }else{
        p.visual.wrong++;
        result.innerHTML = "❌ Wrong!";
    }

    saveProgress(p); // 🔥

    setTimeout(()=>{

        visualIndex++;

        if(visualIndex >= visualTasks.length){
            app.innerHTML = `<div class="card"><h2>🎉 Completed!</h2></div>`;
            return;
        }

        showVisualTask();

    },1000);
}

// =====================
// GLOBAL
// =====================

window.openVisualLetters =
openVisualLetters;

window.selectVisual =
selectVisual;




function openParentDashboard(){

    const app = document.getElementById("app");

    const p = JSON.parse(
        localStorage.getItem("hk_progress")
    ) || {};

    const letters = p.letters || {correct:0,wrong:0};
    const missing = p.missing || {correct:0,wrong:0,done:0};
    const syllables = p.syllables || {correct:0,wrong:0,done:0};
    const visual = p.visual || {correct:0,wrong:0,done:0};

    const correct =
        (letters.correct || 0) +
        (missing.correct || 0) +
        (syllables.correct || 0) +
        (visual.correct || 0);

    const wrong =
        (letters.wrong || 0) +
        (missing.wrong || 0) +
        (syllables.wrong || 0) +
        (visual.wrong || 0);

    const total = correct + wrong;

    const accuracy = total === 0
        ? 0
        : Math.round((correct / total) * 100);

    app.innerHTML = `
        <div class="card">
            <button class="home-btn" onclick="goHome()">🏠 Home</button>
            <div class="parent">
                <h2>Parent Dashboard 📊</h2>
                <p>Total Correct: ${correct}</p>
                <p>Total Wrong: ${wrong}</p>
                <p>Accuracy: ${accuracy}%</p>
            </div>

            <hr>

            <div class="results">
                <div class="child">
                    <div class="inner">
                        <h3>Letters</h3>
                        <p>Correct: ${letters.correct || 0} / Wrong: ${letters.wrong || 0}</p>
                    </div>

                    <div class="inner">
                        <h3>Missing</h3>
                        <p>Correct: ${missing.correct || 0} / Wrong: ${missing.wrong || 0}</p>
                    </div>
                </div>

                <div class="child">
                    <div class="inner">
                        <h3>Syllables</h3>
                        <p>Correct: ${syllables.correct || 0} / Wrong: ${syllables.wrong || 0}</p>
                    </div>

                    <div class="inner">
                        <h3>Visual</h3>
                        <p>Correct: ${visual.correct || 0} / Wrong: ${visual.wrong || 0}</p>
                    </div>
                </div>
            </div>

            <button onclick="resetProgress()">
                Reset
            </button>

        </div>
    `;
}

function resetProgress(){
    localStorage.removeItem("hk_progress");
    openParentDashboard();
}

window.openParentDashboard = openParentDashboard;
window.resetProgress = resetProgress;


function getProgress(){
    return JSON.parse(localStorage.getItem("hk_progress")) || {
        letters:{correct:0,wrong:0},
        missing:{correct:0,wrong:0,done:0},
        syllables:{correct:0,wrong:0,done:0},
        visual:{correct:0,wrong:0,done:0}
    };
}

function saveProgress(p){
    localStorage.setItem("hk_progress", JSON.stringify(p));
}