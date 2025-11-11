var display = document.getElementById("display");

var startBtn = document.getElementById("start");
var resetBtn = document.getElementById("reset");
var stopBtn = document.getElementById("stop");


var hours = 0;
var minutes =0;
var seconds = 0;

var time = null;

function showTime(){

    var h = hours;
    var m = minutes;
    var s = seconds;
    if(h<10){

        h = "0" + h;
    }

    if(m < 10 ){

        m = "0" + m;
    }
    if(s < 10){

        s = "0" + s;
    }

    display.textContent = h + ":" + m + ":" + s ; 
}

function startTimer(){

    if (time !== null){
        return;
    }


    time = setInterval(function(){
        seconds++;

        if(seconds === 60){
            seconds = 0;
            minutes++
        }
        if(minutes === 60){
            minutes = 0;
            hours++
        }

        showTime();
    } , 1000)
}

function stopTime(){

    clearInterval(time);

    time = null;
}

function resetTime(){

    clearInterval(time);

    time = null;

    hours = 0;

    minutes = 0;
     
    seconds = 0;

    display.textContent = "";

    showTime()
}