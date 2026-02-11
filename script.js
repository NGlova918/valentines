const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionSection = document.getElementById('question-section');
const responseSection = document.getElementById('response-section');

const messages = [
    "Are you sure?",
    "Are you positive??",
    "No you can't do this",
    "I WONT LET U",
    "Please say yes...",
    "Think about it again!",
    "You're breaking my heart :(",
    "Just click Yes already!"
];

let messageIndex = 0;

noBtn.addEventListener('click', () => {
    // Update the No button text
    noBtn.innerHTML = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    // Make the Yes button bigger every time she says No
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize + 10) + "px";
});

yesBtn.addEventListener('click', () => {
    questionSection.classList.add('hidden');
    responseSection.classList.remove('hidden');
});