let computer_choice = Math.floor(Math.random() * 3);
let user_choice;
let computer_points = 0;
let user_points = 0;
function rock() {
    computer_choice = Math.floor(Math.random() * 3);
    user_choice = 0;
    const message = document.getElementById("message");
    const status = document.getElementById("status");
    const ai_points = document.getElementById("ai-points");
    const player_points = document.getElementById("player-points");
    if(user_choice == 0 && computer_choice == 0) {
        message.style.color = "orange";
        message.textContent = "Draw";
        status.textContent = "Computer chose rock";
    }
    if(user_choice == 0 && computer_choice == 1) {
        message.style.color = "red";
        message.textContent = "You Lose";
        status.textContent = "Computer chose paper";
        computer_points += 1;
        ai_points.textContent = computer_points;
        player_points.textContent = user_points;
    }
    if(user_choice == 0 && computer_choice == 2) {
        message.style.color = "lime";
        message.textContent = "You Win";
        status.textContent = "Computer chose scissors";
        user_points += 1;
        ai_points.textContent = computer_points;
        player_points.textContent = user_points;
    }
    if(user_points >= 5) {
        message.style.color = "lime";
        message.textContent = "You win you got 5 points";
    }
    if(computer_points >= 5) {
        message.style.color = "red";
        message.textContent = "You lose computer got 5 points";
    }
}
function paper() {
    computer_choice = Math.floor(Math.random() * 3);
    user_choice = 1;
    const ai_points = document.getElementById("ai-points");
    const player_points = document.getElementById("player-points");
    const message = document.getElementById("message");
    const status = document.getElementById("status");
    ai_points.textContent = computer_points;
    player_points.textContent = user_points;
    if(user_choice == 1 && computer_choice == 0) {
        message.style.color = "lime";
        message.textContent = "You Win";
        status.textContent = "Computer chose rock";
        user_points += 1;
        ai_points.textContent = computer_points;
        player_points.textContent = user_points;
    }
    if(user_choice == 1 && computer_choice == 1) {
        message.style.color = "orange";
        message.textContent = "Draw";
        status.textContent = "Computer chose paper";
    }
    if(user_choice == 1 && computer_choice == 2) {
        message.style.color = "red";
        message.textContent = "You Lose";
        status.textContent = "Computer chose scissors";
        computer_points += 1;
        ai_points.textContent = computer_points;
        player_points.textContent = user_points;
    }
    if(user_points == 5) {
        message.style.color = "lime";
        message.textContent = "You win you got 5 points";
    }
    if(computer_points == 5) {
        message.style.color = "red";
        message.textContent = "You lose computer got 5 points";
    }
}
function scissors() {
    computer_choice = Math.floor(Math.random() * 3);
    user_choice = 2;
    const ai_points = document.getElementById("ai-points");
    const player_points = document.getElementById("player-points");
    const message = document.getElementById("message");
    const status = document.getElementById("status");
    ai_points.textContent = computer_points;
    player_points.textContent = user_points;
    if(user_choice == 2 && computer_choice == 0) {
        message.style.color = "red";
        message.textContent = "You Lose";
        status.textContent = "Computer chose rock";
        computer_points += 1;
        ai_points.textContent = computer_points;
        player_points.textContent = user_points;
    }
    if(user_choice == 2 && computer_choice == 1) {
        message.style.color = "lime";
        message.textContent = "You Win";
        status.textContent = "Computer chose paper";
        user_points += 1;
        ai_points.textContent = computer_points;
        player_points.textContent = user_points;
    }
    if(user_choice == 2 && computer_choice == 2) {
        message.style.color = "orange";
        message.textContent = "Draw";
        status.textContent = "Computer chose scissors";
    }
    if(user_points == 5) {
        message.style.color = "lime";
        message.textContent = "You win you got 5 points";
    }
    if(computer_points == 5) {
        message.style.color = "red";
        message.textContent = "You lose computer got 5 points";
    }
}
function start() {
    computer_choice = Math.floor(Math.random() * 3);
    const container = document.getElementById("cont");
    const start_button = document.getElementById("s-btn");
    container.style.display = "block";
    start_button.style.display = "none";
    const start_btn = document.getElementById("start-btn");
    start_btn.style.height = "0vh";
    const ai_points = document.getElementById("ai-points");
    const player_points = document.getElementById("player-points");
    ai_points.textContent = computer_points;
    player_points.textContent = user_points;
}
function reset() {
    location.reload();
}