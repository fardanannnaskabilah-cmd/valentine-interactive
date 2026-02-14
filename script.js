// script.js

// Countdown Timer
function countdown(targetDate) {
    const target = new Date(targetDate);
    const interval = setInterval(() => {
        const now = new Date();
        const distance = target - now;

        if (distance < 0) {
            clearInterval(interval);
            console.log("Countdown finished!");
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        console.log(`Countdown: ${days}d ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);
}

// Love Calculator
function loveCalculator(name1, name2) {
    const loveScore = Math.floor(Math.random() * 100);
    return `Love Score between ${name1} and ${name2} is ${loveScore}%`;
}

// Message Management
const messages = [];
function addMessage(message) {
    messages.push(message);
}
function displayMessages() {
    messages.forEach((msg, index) => {
        console.log(`Message ${index + 1}: ${msg}`);
    });
}

// Interactive Animations (Dummy Example)
function animateElement(elementId) {
    const element = document.getElementById(elementId);
    element.style.transition = 'transform 0.5s';
    element.style.transform = 'scale(1.1)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 500);
}

// Usage
countdown('2026-02-14T00:00:00');
console.log(loveCalculator('Alice', 'Bob'));  
addMessage('Happy Valentine’s Day!');
displayMessages();
animateElement('heart');