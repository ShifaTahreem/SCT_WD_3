// =====================
// QUESTIONS
// =====================

const quizData = [

    {
        type: "single",
        question: "Which language is primarily used for web page structure?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: "HTML"
    },

    {
        type: "single",
        question: "Which CSS property changes text color?",
        options: ["font-size", "background", "color", "margin"],
        answer: "color"
    },

    {
        type: "multi",
        question: "Which of the following are programming languages?",
        options: ["JavaScript", "Python", "HTML", "Java"],
        answer: ["JavaScript", "Python", "Java"]
    },

    {
        type: "fill",
        question: "CSS stands for ______ Style Sheets.",
        answer: "Cascading"
    },

    {
        type: "single",
        question: "Which symbol is used for IDs in CSS?",
        options: [".", "#", "*", "&"],
        answer: "#"
    },

    {
        type: "single",
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        answer: "Netscape"
    },

    {
        type: "multi",
        question: "Which are frontend technologies?",
        options: ["HTML", "CSS", "JavaScript", "MySQL"],
        answer: ["HTML", "CSS", "JavaScript"]
    },

    {
        type: "fill",
        question: "The tag used to create hyperlinks is ______.",
        answer: "a"
    },

    {
        type: "single",
        question: "Which property adds space inside an element?",
        options: ["margin", "padding", "border", "gap"],
        answer: "padding"
    },

    {
        type: "single",
        question: "Which HTML tag is used for images?",
        options: ["img", "picture", "image", "src"],
        answer: "img"
    }

];


// =====================
// ELEMENTS
// =====================


const startScreen =
document.getElementById("startScreen");


const quizScreen =
document.getElementById("quizScreen");


const resultScreen =
document.getElementById("resultScreen");


const startBtn =
document.getElementById("startBtn");


const nextBtn =
document.getElementById("nextBtn");


const restartBtn =
document.getElementById("restartBtn");


const question =
document.getElementById("question");


const answerArea =
document.getElementById("answerArea");


const questionCounter =
document.getElementById("questionCounter");


const progressBar =
document.getElementById("progressBar");


const timerElement =
document.getElementById("timer");


const feedback =
document.getElementById("feedback");


const scoreText =
document.getElementById("score");


const correctText =
document.getElementById("correct");


const wrongText =
document.getElementById("wrong");


const accuracyText =
document.getElementById("accuracy");


const highScoreText =
document.getElementById("highScore");



// =====================
// VARIABLES
// =====================


let currentQuestion = 0;

let score = 0;

let correct = 0;

let wrong = 0;


let timeLeft = 15;

let timer;


let answered = false;




// =====================
// START QUIZ
// =====================


startBtn.addEventListener("click",()=>{


    startScreen.classList.add("hidden");


    quizScreen.classList.remove("hidden");


    loadQuestion();


});




// =====================
// LOAD QUESTION
// =====================


function loadQuestion(){


    clearInterval(timer);


    answered = false;


    timeLeft = 15;


    startTimer();



    feedback.innerHTML = "";



    const q = quizData[currentQuestion];



    question.innerText =
    q.question;



    questionCounter.innerText =

    `Question ${currentQuestion + 1} / ${quizData.length}`;



    progressBar.style.width =

    ((currentQuestion) / quizData.length) * 100 + "%";



    answerArea.innerHTML = "";





    if(q.type === "single"){



        q.options.forEach(option=>{


            answerArea.innerHTML += `

            <label class="option">

            <input 
            type="radio"
            name="answer"
            value="${option}">

            ${option}

            </label>

            `;


        });



    }




    else if(q.type === "multi"){



        q.options.forEach(option=>{


            answerArea.innerHTML += `


            <label class="option">


            <input
            type="checkbox"
            value="${option}">


            ${option}


            </label>


            `;


        });



    }





    else{



        answerArea.innerHTML = `


        <input

        type="text"

        class="fill-input"

        id="fillAnswer"

        placeholder="Type your answer">


        `;



    }


}







// =====================
// TIMER
// =====================


function startTimer(){



    timerElement.innerText =
    timeLeft + "s";



    timer = setInterval(()=>{



        timeLeft--;



        timerElement.innerText =
        timeLeft + "s";



        if(timeLeft <= 0){



            clearInterval(timer);



            checkAnswer();



            nextQuestion();



        }



    },1000);


}







// =====================
// CHECK ANSWER
// =====================


function checkAnswer(){



    if(answered) return;



    answered = true;



    const q = quizData[currentQuestion];



    let isCorrect = false;




    if(q.type === "single"){



        const selected =

        document.querySelector(

        'input[name="answer"]:checked'

        );



        isCorrect =

        selected &&

        selected.value === q.answer;



    }






    else if(q.type === "multi"){



        const selected =


        [...document.querySelectorAll(

        'input[type="checkbox"]:checked'

        )]

        .map(item=>item.value)

        .sort();




        isCorrect =


        JSON.stringify(selected)

        ===

        JSON.stringify([...q.answer].sort());



    }





    else{



        const input =

        document.getElementById("fillAnswer");



        isCorrect =


        input.value.trim().toLowerCase()

        ===

        q.answer.toLowerCase();



    }






    if(isCorrect){



        score += 10;


        correct++;



        feedback.innerHTML =

        "✅ Correct";



        feedback.style.color =

        "#22c55e";



    }



    else{



        wrong++;



        feedback.innerHTML =

        "❌ Incorrect";



        feedback.style.color =

        "#ef4444";



    }



}







// =====================
// NEXT QUESTION
// =====================


nextBtn.addEventListener("click",()=>{



    clearInterval(timer);



    checkAnswer();



    setTimeout(()=>{


        nextQuestion();



    },300);



});






function nextQuestion(){



    currentQuestion++;



    if(currentQuestion < quizData.length){



        loadQuestion();



    }


    else{


        showResult();



    }



}








// =====================
// RESULT
// =====================


function showResult(){



    quizScreen.classList.add("hidden");


    resultScreen.classList.remove("hidden");



    scoreText.innerText =
    score;



    correctText.innerText =
    correct;



    wrongText.innerText =
    wrong;



    const accuracy =

    Math.round(

    (correct / quizData.length) * 100

    );



    accuracyText.innerText =

    accuracy + "%";




    let highScore =

    localStorage.getItem("quizHighScore") || 0;




    if(score > highScore){



        highScore = score;



        localStorage.setItem(

        "quizHighScore",

        score

        );


    }




    highScoreText.innerText =

    highScore;


}







// =====================
// RESTART
// =====================


restartBtn.addEventListener("click",()=>{



    currentQuestion = 0;


    score = 0;


    correct = 0;


    wrong = 0;



    resultScreen.classList.add("hidden");



    quizScreen.classList.remove("hidden");



    loadQuestion();



});







// =====================
// DARK / LIGHT MODE
// =====================


const themeBtn =

document.getElementById("themeBtn");




themeBtn.addEventListener("click",()=>{



    document.body.classList.toggle("light");




    if(document.body.classList.contains("light")){


        themeBtn.innerText = "☀";


    }



    else{


        themeBtn.innerText = "☾";


    }



});