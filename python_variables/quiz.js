const questions=[
    {
        question: "What is the correct syntax to print 'Hello World' in python?",
        options: ["A.print(Hello World)", 'B.print("Hello World")', 'C.printf(/Hello World/)'],
        correctindex: 1
    },
    {
        question: "Which of the following is used to take input from the user in Python?",
        options: ["A.input()", "B.scan()", "C.read()"],
        correctindex: 0
    },
    {
        question: "What is the output of: print(type(1 / 2))?",
        options: ["A.<class 'int'>", "B.<class 'float'>", "C.<class 'double'>"],
        correctindex: 1
    },
    {
        question: "Which variable name is invalid in Python?",
        options: ["A.my_var", "B.2myvar", "C._myvar"],
        correctindex: 1
    },
    {
        question: "What will be the result of: 3 * 'abc'?",
        options: ["A.abcabcabc", "B.abc3", "C.Error"],
        correctindex: 0
    },
    {
        question: "How do you create a variable with the numeric value 5?",
        options: ["A.x = 5", "B.x : 5", "C.int x = 5"],
        correctindex: 0
    },
    {
        question: "What is the data type of the result: 10 // 3?",
        options: ["A.float", "B.int", "C.complex"],
        correctindex: 1
    },
    {
        question: "Which of these is a mutable data type?",
        options: ["A.List", "B.Tuple", "C.String"],
        correctindex: 0
    },
    {
        question: "What is the output of: bool(0)?",
        options: ["A.True", "B.False", "C.None"],
        correctindex: 1
    },
    {
        question: "How do you denote a complex number in Python?",
        options: ["A.3 + 5i", "B.3 + 5j", "C.complex(3, 5i)"],
        correctindex: 1
    },
    {
        question: "What is the result of: 'Python'[2:4]?",
        options: ["A.py", "B.th", "C.yt"],
        correctindex: 1
    },
    {
        question: "What will type({}) return?",
        options: ["A.<class 'set'>", "B.<class 'dict'>", "C.<class 'list'>"],
        correctindex: 1
    },
    {
        question: "Which command assigns multiple values to multiple variables at once?",
        options: ["A.x, y, z = 1, 2, 3", "B.x-y-z = 1-2-3", "C.x & y & z = 1, 2, 3"],
        correctindex: 0
    },
    {
        question: "What is the output of: 2 ** 3 ** 2?",
        options: ["A.64", "B.512", "C.81"],
        correctindex: 1
    },
    {
        question: "Which function converts a string to a floating-point number?",
        options: ["A.str()", "B.float()", "C.int()"],
        correctindex: 1
    },
    {
        question: "What is the value of: x = (1, 2, 3); x[1] = 4?",
        options: ["A.(1, 4, 3)", "B.Error", "C.(4, 2, 3)"],
        correctindex: 1
    },
    {
        question: "What is the output of: print('Hello' + 2)?",
        options: ["A.Hello2", "B.Error", "C.HelloHello"],
        correctindex: 1
    },
    {
        question: "Which data type represents a sequence of characters?",
        options: ["A.str", "B.char", "C.sequence"],
        correctindex: 0
    },
    {
        question: "What is the output of: print(id(x))?",
        options: ["A.Value of x", "B.Memory address of x", "C.Data type of x"],
        correctindex: 1
    },
    {
        question: "What is the value of: 0.1 + 0.2 == 0.3?",
        options: ["A.True", "B.False", "C.Error"],
        correctindex: 1
    },
    {
        question: "Which of the following is an escape character for a newline?",
        options: ["A.\\n", "B.\\t", "C.\\r"],
        correctindex: 0
    },
    {
        question: "What happens if you assign a value to a variable that doesn't exist?",
        options: ["A.It creates the variable", "B.It throws a NameError", "C.It returns None"],
        correctindex: 0
    },
    {
        question: "What is the result of: '10' + '20'?",
        options: ["A.30", "B.1020", "C.Error"],
        correctindex: 1
    },
    {
        question: "Which operator is used for 'exponentiation'?",
        options: ["A.^", "B.**", "C.^^"],
        correctindex: 1
    },
    {
        question: "What will be the value of: x = 5; x += 3?",
        options: ["A.5", "B.8", "C.3"],
        correctindex: 1
    },
    {
        question: "How do you represent a 'None' type in Python?",
        options: ["A.null", "B.None", "C.undefined"],
        correctindex: 1
    },
    {
        question: "What is the output of: len(['a', 'b', 'c'])?",
        options: ["A.3", "B.2", "C.4"],
        correctindex: 0
    },
    {
        question: "Which of the following is NOT a built-in Python data type?",
        options: ["A.Array", "B.Tuple", "C.Set"],
        correctindex: 0
    },
    {
        question: "What is the default data type of numbers with a decimal point?",
        options: ["A.decimal", "B.float", "C.double"],
        correctindex: 1
    },
    {
        question: "In Python, a variable is created the moment you:",
        options: ["A.Declare its type", "B.First assign a value to it", "C.Include it in a header"],
        correctindex: 1
    },
    {
        question: "What is the result of: 5 > 3 and 2 > 4?",
        options: ["A.True", "B.False", "C.Error"],
        correctindex: 1
    },
    {
        question: "Which method can be used to return a string in upper case?",
        options: ["A.upper()", "B.uppercase()", "C.toUpper()"],
        correctindex: 0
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

    //to restore the saved selection
    if (selectedans[index] !== undefined) {
        const savedIndex = selectedans[index];
        const radioToSelect = document.getElementById(`op${savedIndex}`);
        if (radioToSelect) {
            radioToSelect.checked = true;
        }
    }
    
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










