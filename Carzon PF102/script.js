let time = 60;
let timer;
let isRunning = false;

let timerDisplay = document.getElementById("timer");
let startBtn = document.getElementById("startBtn");
let pauseBtn = document.getElementById("pauseBtn");
let stopBtn = document.getElementById("stopBtn");

timerDisplay.textContent = time;

startBtn.addEventListener("click", function(){

    if(isRunning === false){

        isRunning = true;

        timer = setInterval(function(){

            if(time > 0){
                time--;
                timerDisplay.textContent = time;
            }else{
                clearInterval(timer);
                isRunning = false;
            }

        },1000);

    }

});

pauseBtn.addEventListener("click", function(){

    clearInterval(timer);
    isRunning = false;

});

stopBtn.addEventListener("click", function(){

    clearInterval(timer);
    isRunning = false;

    time = 60;
    timerDisplay.textContent = time;

});