
//DARK mód
const toggleBtn = document.getElementById("mode_toggle");
const body = document.getElementById("grad1");

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
});

//JÁTÉK VÁLASZTÓ
const gameData = {
    Color: { title: "Color Game", desc: "asd" },
    Memory: { title: "Memory Game", desc: "asd" },
    Reaction: { title: "Reaction Game", desc: "asd" }
};

const gameButtons = document.querySelectorAll(".game_btn");
const gameDisplay = document.getElementById("game_display");

gameButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const game = gameData[btn.id];
        gameDisplay.innerHTML = `<h3>${game.title}</h3><p>${game.desc}</p>`;
    });
});

// Get the modal
var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


// COLOR GAME

let gameState = 'IDLE';
let memoryTimerId = null;

let targetColor = { h: 0, s: 100, l: 50 };
let guessColor = { h: 180, s: 50, l: 50 };

let totalRounds = 0;
let totalAccuracySum = 0;

let colorCanvas, canvasOverlay, overlayMainText, overlaySubText;
let resultComparison, targetSide, guessSide, targetValueText, guessValueText;
let boxLabel, timerBarContainer, timerBar;
let slidersSection, slider1, slider2, slider3;
let val1, val2, val3, label1, label2, label3;
let actionBtn, scoreBox, accuracyPercent, accuracySubtext;

function cacheDomElements() {
    colorCanvas = document.getElementById('colorCanvas');
    canvasOverlay = document.getElementById('canvasOverlay');
    overlayMainText = document.getElementById('overlayMainText');
    overlaySubText = document.getElementById('overlaySubText');
    resultComparison = document.getElementById('resultComparison');
    targetSide = document.getElementById('targetSide');
    guessSide = document.getElementById('guessSide');
    targetValueText = document.getElementById('targetValueText');
    guessValueText = document.getElementById('guessValueText');
    boxLabel = document.getElementById('boxLabel');
    timerBarContainer = document.getElementById('timerBarContainer');
    timerBar = document.getElementById('timerBar');

    slidersSection = document.getElementById('slidersSection');
    slider1 = document.getElementById('slider1');
    slider2 = document.getElementById('slider2');
    slider3 = document.getElementById('slider3');
    val1 = document.getElementById('val1');
    val2 = document.getElementById('val2');
    val3 = document.getElementById('val3');
    label1 = document.getElementById('label1');
    label2 = document.getElementById('label2');
    label3 = document.getElementById('label3');

    actionBtn = document.getElementById('actionBtn');
    scoreBox = document.getElementById('scoreBox');
    accuracyPercent = document.getElementById('accuracyPercent');
    accuracySubtext = document.getElementById('accuracySubtext');
}