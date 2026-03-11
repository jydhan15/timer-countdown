let time = 60;
let timer = null;

const display = document.getElementById("timer");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const stopBtn = document.getElementById("stop");

function updateDisplay(){
    display.textContent = time;
}

function startTimer(){

    if(timer !== null) return;

    pauseBtn.textContent = "Pause";

    timer = setInterval(()=>{

        if(time > 0){
            time--;
            updateDisplay();
        }else{
            clearInterval(timer);
            timer = null;
            alert("Time's up!");
        }

    },1000);
}

function pauseTimer(){

    if(timer !== null){
        clearInterval(timer);
        timer = null;

        pauseBtn.textContent = "Paused";
    }
}

function stopTimer(){

    clearInterval(timer);
    timer = null;

    time = 60;
    updateDisplay();

    pauseBtn.textContent = "Pause";
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
stopBtn.addEventListener("click", stopTimer);