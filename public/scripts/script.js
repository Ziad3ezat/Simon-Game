var buttonColours = ["red", "blue", "green", "yellow"];
var randomChosenColour;
var gamePattern = [];
var userClickPattern = [];
var notyet = true;
var level = 0;
var i = 0;
var seq;

function nextSquence() {
    var randomNumber = Math.floor(Math.random() * 4);
    randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    $(`#${randomChosenColour}`).fadeOut(100).fadeIn(100);
    // var inter =setInterval(function(){
    //     $(`#${gamePattern[i]}`).fadeOut(100).fadeIn(100)
    //     i++;
    //     if(i>=gamePattern.length){
    //         i=0;
    //         clearInterval(inter)
    //     }
    // },500)

    level++;
    seq = 0;
    $("#level-title").text(`Level ${level}`);
}

$(".btn").click(function () {
    var userChosenColour = this.id;
    var colorSound = new Audio(`sounds/${userChosenColour}.mp3`);
    userClickPattern.push(userChosenColour);
    colorSound.play();
    animatePress(this.id);
    checkAnswer(this.id);
});

function animatePress(currentColour) {
    $(`.${currentColour}`).addClass("pressed");
    setTimeout(function () {
        $(`.${currentColour}`).removeClass("pressed");
    }, 100);
}

$(document).keypress(function (eve) {
    if (notyet) {
        nextSquence();
        notyet = false;
    }
});

function checkAnswer(clicked) {
    if (clicked != gamePattern[seq]) {
        gameover();

        //location.reload();
    } else {
        seq++;
        if (seq >= level) {
            setTimeout(function () {
                nextSquence();
            }, 500);
        }
    }
}

function gameover() {
    $("body").toggleClass("game-over");
    setTimeout(function () {
        $("body").toggleClass("game-over");
    }, 100);
    updateHighestLevel();
    notyet = true;
    gamePattern = [];
    userClickPattern = [];
    level = 0;
    seq = 0;
    i = 0;
    $("#level-title").text(`Press Any Key to Start`);
}

async function updateHighestLevel() {
    const token = localStorage.getItem("token");

    if (!token) {
        return;
    }

    const response = await fetch("/api/score", {
        method: "PUT",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
            level: level,
        }),
    });

    const data = await response.json();
    $("#user-highest-level").text(`Highest Level: ${data.highestLevel}`);

    console.log(data);
}
