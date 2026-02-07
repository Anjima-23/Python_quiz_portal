const questions=[
    {
        question: "Who developed the Python programming language?",
        options: ["A.Wick van Rossum", "B.Guido van Rossum", "C.Niene Stom"],
        correctindex: 1
    },
    {
        question: "Which of the following is the correct extension of the Python file?",
        options: ["A..python", "B..pl", "C..py"],
        correctindex: 2
    },
    {
        question: "Is Python case sensitive when dealing with identifiers?",
        options: ["A.Yes", "B.No", "C.Depends on the OS"],
        correctindex: 0
    },
    {
        question: "Which keyword is used to start a comment in Python?",
        options: ["A.//", "B.#", "C./*"],
        correctindex: 1
    },
    {
        question: "What is the correct way to create a variable with a value of 5?",
        options: ["A.x = 5", "B.int x = 5", "C.x := 5"],
        correctindex: 0
    },
    {
        question: "In Python, what is used to define a block of code?",
        options: ["A.Curly braces", "B.Parentheses", "C.Indentation"],
        correctindex: 2
    },
    {
        question: "Which of the following is an interpreted language?",
        options: ["A.C++", "B.Python", "C.Java"],
        correctindex: 1
    },
    {
        question: "What is the output of print(2 + 3 * 4)?",
        options: ["A.20", "B.14", "C.24"],
        correctindex: 1
    },
    {
        question: "Which character is used to continue a statement onto the next line?",
        options: ["A.\\", "B./", "C.;"],
        correctindex: 0
    },
    {
        question: "What is the maximum possible length of an identifier in Python?",
        options: ["A.31 characters", "B.63 characters", "C.None of the above"],
        correctindex: 2
    },
    {
        question: "What does the 'Zen of Python' refer to?",
        options: ["A.A library for AI", "B.A collection of guiding principles for Python's design", "C.A famous Python debugger"],
        correctindex: 1
    },
    {
        question: "Which of the following is NOT a core data type in Python?",
        options: ["A.Lists", "B.Class", "C.Dictionaries"],
        correctindex: 1
    },
    {
        question: "What is the result of print(type(1_000))?",
        options: ["A.<class 'int'>", "B.<class 'float'>", "C.Error"],
        correctindex: 0
    },
    {
        question: "How do you start a multi-line string in Python?",
        options: ["A.///", "B.\"\"\"", "C.###"],
        correctindex: 1
    },
    {
        question: "What is the correct way to check the version of Python you are using?",
        options: ["A.python --version", "B.python --v", "C.python -ver"],
        correctindex: 0
    },
    {
        question: "Which of these is used for floor division?",
        options: ["A.//", "B./", "C.%"],
        correctindex: 0
    },
    {
        question: "What is the output of: print(id(5))?",
        options: ["A.5", "B.The memory address of the object 5", "C.The type of 5"],
        correctindex: 1
    },
    {
        question: "Which symbol is used for the power (exponentiation) operator?",
        options: ["A.^", "B.**", "C.^^"],
        correctindex: 1
    },
    {
        question: "In Python, what is the 'REPL'?",
        options: ["A.A type of loop", "B.Read-Eval-Print Loop (Interactive Shell)", "C.A library for web scraping"],
        correctindex: 1
    },
    {
        question: "Which of the following is a reserved keyword in Python?",
        options: ["A.goto", "B.switch", "C.yield"],
        correctindex: 2
    },
    {
        question: "What is the value of the expression: 4 + 3 % 5?",
        options: ["A.7", "B.2", "C.1"],
        correctindex: 0
    },
    {
        question: "What happens when you use a keyword as a variable name?",
        options: ["A.It works normally", "B.It results in a SyntaxError", "C.It works but triggers a warning"],
        correctindex: 1
    },
    {
        question: "What is the output of: print(round(4.5)) and print(round(3.5)) in Python 3?",
        options: ["A.5, 4", "B.4, 4", "C.5, 3"],
        correctindex: 1
    },
    {
        question: "Which of the following is used to remove a variable from memory?",
        options: ["A.remove", "B.del", "C.clear"],
        correctindex: 1
    },
    {
        question: "What does 'pip' stand for in Python?",
        options: ["A.Preferred Installer Program", "B.Python Install Package", "C.Package Interface Program"],
        correctindex: 0
    },
    {
        question: "What is the output of: 0.1 + 0.2 == 0.3?",
        options: ["A.True", "B.False", "C.Error"],
        correctindex: 1
    },
    {
        question: "Which built-in function can be used to see all the attributes of an object?",
        options: ["A.help()", "B.dir()", "C.list()"],
        correctindex: 1
    },
    {
        question: "What is a 'literal' in Python?",
        options: ["A.A variable name", "B.A fixed value used in source code", "C.A type of function"],
        correctindex: 1
    },
    {
        question: "Which of the following is NOT a valid identifier?",
        options: ["A._my_var", "B.my_var1", "C.1my_var"],
        correctindex: 2
    },
    {
        question: "What is the primary difference between Python 2 and Python 3 print?",
        options: ["A.Python 2 uses print(), Python 3 uses print", "B.Python 2 uses print, Python 3 uses print()", "C.There is no difference"],
        correctindex: 1
    }
];
//timer
let t=30*60;
function updateTime(){
    document.getElementById("timer").innerHTML=t;
    
    let m=Math.floor(t/60);
    let s=String(t%60).padStart(2, '0');
    document.getElementById("timer").innerHTML=`00:${String(m).padStart(2, '0')}:${s}`;
    if(t<=0){
        clearInterval(interval);
        document.getElementById("timer").innerHTML=`<b style="color:red;font-size:large;">TIME UP!</b>`;
    }
    t--;
};
const interval=setInterval(updateTime,1000);

let curqu=0;
let score=0;
const selectedans={};
// loading question &option
function loadqs(index){
    const q=questions[index];
    document.getElementById("qbox").innerHTML=`<b style="font-size:large;color:#0097b2;">Question ${index+1}</b><p>${q.question}</p>`;
    //updating option
    const o=q.options.map((opt,i)=>
        document.getElementById("obox").innerHTML=
        `<div class="opts">
        <input type='radio' name="q${index}" id="op${i}" value="${i}">
        <label for="op${i}">${opt}</label>
        </div>`
    ).join(" ");

    document.getElementById("obox").innerHTML=o;

    //to restore the saved selection
    if (selectedans[index] !== undefined) {
        const savedIndex = selectedans[index];
        const radioToSelect = document.getElementById(`op${savedIndex}`);
        if (radioToSelect) {
            radioToSelect.checked = true;
        }
    }


    //updating active question
    document.querySelectorAll('.qs').forEach((el, i) => {
        el.classList.remove('active');
        if (i === index) {
            el.classList.add('active');
            if (selectedans[index] !== undefined) {
                el.classList.remove('review');
                el.classList.add('answered');
            }
        }
    });
    //updating selectedans for option clicked
    document.querySelectorAll(`input[name=q${index}]`).forEach((input)=>{
        input.addEventListener("change",(e)=>{
            const selected=parseInt(e.target.value);//get the value of e as integer
            selectedans[index]=selected;//and that e value is assign to selectedans[index],ie to the curent questions selected answer

            //to check if selected is working
            // let score=0;
            // for(let i in selectedans){
            //     if(questions[i].correctindex===selectedans[i]){
            //         score++;
            //     }
            // }
            // console.log(score);

            const n = document.querySelectorAll('.qs')[curqu];
            n.classList.remove('review');
            n.classList.add('answered');
        });
    });
}
loadqs(0);

//quesnav
document.querySelectorAll('.qs').forEach((el, i) => {
    el.addEventListener('click', () => {
        curqu = i;
        loadqs(i);
    });
});

// previousbutton
document.getElementById("pq").addEventListener("click",()=>{
    if(curqu>0){
        curqu--;
        loadqs(curqu);
    }
}
);

// nextbutton
document.getElementById("nq").addEventListener("click",()=>{
    if(curqu<questions.length-1){
        curqu++;
        loadqs(curqu);
    }
}
);
//mark review
document.getElementById("mr").addEventListener("click", () => {
    const n = document.querySelectorAll('.qs')[curqu];
    n.classList.remove('answered');
    n.classList.add('review');
});

//finding score an sending it to result
document.getElementById("end_test").addEventListener("click",()=>{
    let finalscore=0;
    for(let i in selectedans){
        if(questions[i].correctindex===selectedans[i]){
            finalscore++;
        }
    }
    window.location.href=`result.html?score=${finalscore}&total=${questions.length}`;
})










