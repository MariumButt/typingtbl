const words = [
"apple","banana","orange","grape","mango","peach","pear","plum","cherry","melon",
"kiwi","lemon","lime","apricot","fig","date","guava","papaya","berry","coconut",
"car","train","plane","bicycle","motorcycle","bus","truck","boat","ship","scooter",
"road","bridge","tunnel","highway","street","avenue","lane","path","route","track",
"dog","cat","horse","cow","goat","sheep","lion","tiger","bear","wolf",
"fox","deer","rabbit","monkey","elephant","zebra","giraffe","panda","kangaroo","koala",
"red","blue","green","yellow","purple","orange","black","white","gray","pink",
"circle","square","triangle","rectangle","oval","diamond","star","shape","line","curve",
"book","pen","pencil","paper","notebook","eraser","marker","ruler","folder","desk",
"chair","table","window","door","wall","floor","ceiling","lamp","light","fan",
"computer","laptop","keyboard","mouse","screen","monitor","printer","camera","phone","tablet",
"music","song","dance","art","painting","drawing","sketch","design","photo","video"
];


const textContainer = document.getElementById('text-container');
const timerElement = document.getElementById('timer');
const tryAgainButton = document.getElementById('try-again');
const finalScoreElement = document.getElementById('final-score');

let totalTyped = '';
let currentCharIndex = 0;
let errors = 0;
let longText = generateLongText();
let timeLeft = 60;
let timerInterval;
let typingStarted = false;
textContainer.textContent = longText; 




function shuffleArray(array){
    for(let i = array.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1)); 
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function generateLongText(){
    const shuffledWords = shuffleArray([...words]);
    return shuffledWords.join(' ');
}


function startTimer(){
    if (!typingStarted){
        typingStarted = true;
        timerInterval = setInterval(() => {
          timeLeft--;
          timerElement.textContent = `Time left : ${timeLeft}s`;
          if (timeLeft <= 0){
            clearInterval(timerInterval);
            endTest();
          }
        }, 1000);
    }
}


function endTest(){
timerElement.textContent = `Time's up!`;
finalScoreElement.textContent = `Final WPM: `;
textContainer.style.display = "none";
tryAgainButton.style.display = "block"
}



function calculateWPM(){
    const wordsTyped = totalTyped.trim().split(/\s+/).length;
    const baseWPM = Math.round((wordsTyped / 60) * 60);
    const adjustedWPM = Math.max((baseWPM - errors, 0));
    return adjustedWPM;

}

document.addEventListener('keydown', (e) => {
    startTimer();
    if (e.key === 'Backspace'){
    if (totalTyped.length > 0){
    currentCharIndex = Math.max(currentCharIndex - 1, 0);
        totalTyped = totalTyped.slice(0, -1);
    }
} else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey){
  totalTyped += e.key;
  currentCharIndex ++;
}
    
const textArray = longText.split('');
textContainer.innerHTML = '';
errors = 0;

for (let i = 0; i < textArray.length; i++){
    const span = document.createElement('span');
    if (i < totalTyped.length){
    if (totalTyped[i] === textArray[i]){
        span.classList.add('correct');
    }else{
        span.classList.add('error');
        errors++;
    }
}


span.textContent = textArray[i];
textContainer.appendChild(span);

if (totalTyped.length >= 20){
    const scrollAmount = (totalTyped.length - 20) * 14;
    textContainer.scrollLeft = scrollAmount;
}

}
});

function resetTest(){
    clearInterval(timerInterval);
    timeLeft = 60;
          timerElement.textContent = `Time left : ${timeLeft}s`;
          finalScoreElement.textContent = '';
          textContainer.style.display = 'block';
          tryAgainButton.style.display = 'none';
          totalTyped = '';
          typingStarted = false;
          currentCharIndex = 0;
          errors = 0;
          textContainer.scrollLeft = 0;
          longText = generateLongText();
          init();
}


function init(){
    if (isMobileDevice){
        showMobileMessage();
    }else{
        textContainer.innerText = longText;
        timerElement.textContent = `Time left: ${timeLeft}s`;
    }
}

tryAgainButton.addEventListener('click', resetTest);

function isMobileDevice(){
    return /Mobile|Android/i.test(navigator.userAgent)  || window.innerWidth < 800;
}
function showMobileMessage(){
    textContainer.textContent = 'This typing test is designed for desktop use only';
}