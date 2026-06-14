var questions = [
    {
        question: 'What does HTML stand for?',
        option1: 'Hyperlinks and Text Markup Language',
        option2: 'Hypertext Markup Language',
        option3: 'Home Tool Markup Language',
        correctOption: "Hypertext Markup Language"
    },
    {
        question: 'Who is making the Web standards?',
        option1: 'Google',
        option2: 'The World Wide Web Consortium',
        option3: 'Microsoft',
        correctOption: "The World Wide Web Consortium"
    },
    {
        question: 'Choose the correct HTML element for the largest heading:',
        option1: '<heading>',
        option2: '<h6>',
        option3: '<h1>',
        correctOption: "<h1>"
    },
    {
        question: 'What is the correct HTML element for inserting a line break?',
        option1: '<linebreak>',
        option2: '<br>',
        option3: '<break>',
        correctOption: "<br>"
    },
    {
        question: 'What is the correct HTML for adding a background color?',
        option1: '<body bg="yellow">',
        option2: '<background>yellow</background>',
        option3: '<body style="background-color:yellow;">',
        correctOption: '<body style="background-color:yellow;">'
    },
    {
        question: 'Choose the correct HTML element to define important text:',
        option1: '<strong>',
        option2: '<b>',
        option3: '<i>',
        correctOption: '<strong>'
    },
    {
        question: 'Choose the correct HTML element to define emphasized text:',
        option1: '<italic>',
        option2: '<i>',
        option3: '<em>',
        correctOption: "<em>"
    },
    {
        question: 'What is the correct HTML for creating a hyperlink?',
        option1: '<a>http://www.w3schools.com</a>',
        option2: '<a href="http://www.w3schools.com">W3Schools</a>',
        option3: '<a url="http://www.w3schools.com">W3Schools.com</a>',
        correctOption: '<a href="http://www.w3schools.com">W3Schools</a>'
    },
    {
        question: 'Which HTML tag is used to create an unordered list?',
        option1: '<ul>',
        option2: '<ol>',
        option3: '<li>',
        correctOption: '<ul>'
    },
    {
    question: 'Which HTML tag is used to create a paragraph?',
    option1: '<text>',
    option2: '<paragraph>',
    option3: '<p>',
    correctOption: '<p>'
    },
    {
    question: 'Which HTML tag is used to insert an image?',
    option1: '<picture>',
    option2: '<img>',
    option3: '<image>',
    correctOption: '<img>'
    },
    {
    question: 'Which HTML tag is used to create a table row?',
    option1: '<tr>',
    option2: '<td>',
    option3: '<table-row>',
    correctOption: '<tr>'
    }

]

var getQues = document.querySelector("#ques")
var opt1 = document.querySelector("#opt1")
var opt2 = document.querySelector("#opt2")
var opt3 = document.querySelector("#opt3")
var index = 0
// var score = 0
var getBtn = document.getElementById('btn')

function nextQues() {

    

    var getOptions = document.getElementsByName('ans')
    for (var i = 0; i < getOptions.length; i++) {
        if (getOptions[i].checked) {
            getOptions[i].checked = false
            getBtn.disabled = true

        }
    }

    if (index > questions.length - 1) {
        alert("question end")
    }
    else {
        getQues.innerText = questions[index].question
        opt1.innerText = questions[index].option1
        opt2.innerText = questions[index].option2
        opt3.innerText = questions[index].option3
        index++
    }



}

function checkQues() {
    getBtn.disabled = false
}




nextQues()



//score  code 

var score = 0;

function nextQues() {

    var getOptions = document.getElementsByName('ans');

    // Answer check karo
    for (var i = 0; i < getOptions.length; i++) {
        if (getOptions[i].checked) {

            var selectedAnswer =
                i == 0 ? questions[index - 1].option1 :
                i == 1 ? questions[index - 1].option2 :
                         questions[index - 1].option3;

            if (selectedAnswer == questions[index - 1].correctOption) {
                score++;
            }

            getOptions[i].checked = false;
        }
    }

    getBtn.disabled = true;

    // Agar questions khatam ho gaye
    if (index >= questions.length) {

        document.body.innerHTML = `
            <center>
                <h1>Quiz Finished 
                <i class="fa-regular fa-clipboard-check"></i>
                </h1>
                <h2>Your Score: ${score}/${questions.length}</h2>
            </center>
        `;
        return;
    }

    getQues.innerText = questions[index].question;
    opt1.innerText = questions[index].option1;
    opt2.innerText = questions[index].option2;
    opt3.innerText = questions[index].option3;

    index++;
}







// times code 

var time = 12  * 60; // 13 minutes = 780 seconds

var timer = setInterval(function () {

    var minutes = Math.floor(time / 60);
    var seconds = time % 60;

    document.getElementById("timer").innerHTML =
        minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

    time--;

    if (time < 0) {
        clearInterval(timer);

        document.body.innerHTML = `
            <center>
            <h2>Time Up!
            <i class="fa-solid fa-alarm-clock"> </i>
            </h2>
                <h2>Your Score: ${score}/${questions.length}</h2>
            </center>
        `;
    }

}, 1000);


// function nextQues() {
//     alert("Button Click Hua!");
// }
