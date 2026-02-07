const questions=[
    {
        question: "Which keyword is used to create a function in Python?",
        options: ["A.function", "B.def", "C.fun"],
        correctindex: 1
    },
    {
        question: "What is the output of: def func(): pass; print(func())?",
        options: ["A.None", "B.Error", "C.0"],
        correctindex: 0
    },
    {
        question: "How do you call a function named 'my_func'?",
        options: ["A.call my_func()", "B.my_func()", "C.my_func"],
        correctindex: 1
    },
    {
        question: "Which of the following is used to return a value from a function?",
        options: ["A.back", "B.return", "C.yield"],
        correctindex: 1
    },
    {
        question: "What is a parameter called when it is passed to a function during a call?",
        options: ["A.Argument", "B.Variable", "C.Attribute"],
        correctindex: 0
    },
    {
        question: "What is the output of: def add(a, b=5): return a+b; print(add(3))?",
        options: ["A.8", "B.3", "C.Error"],
        correctindex: 0
    },
    {
        question: "Which of the following creates an anonymous function?",
        options: ["A.def", "B.lambda", "C.inline"],
        correctindex: 1
    },
    {
        question: "What is the result of: (lambda x: x * 2)(5)?",
        options: ["A.5", "B.10", "C.25"],
        correctindex: 1
    },
    {
        question: "Which statement is true about 'global' variables inside a function?",
        options: ["A.They can be read but not modified without 'global' keyword", "B.They cannot be accessed at all", "C.They are deleted after function call"],
        correctindex: 0
    },
    {
        question: "How many values can a Python function return?",
        options: ["A.Only one", "B.Multiple (as a tuple)", "C.Zero"],
        correctindex: 1
    },
    {
        question: "What does *args signify in a function definition?",
        options: ["A.Variable number of keyword arguments", "B.Variable number of positional arguments", "C.A list of integers only"],
        correctindex: 1
    },
    {
        question: "What does **kwargs signify in a function definition?",
        options: ["A.A list of arguments", "B.A dictionary of keyword arguments", "C.A pointer to a function"],
        correctindex: 1
    },
    {
        question: "What is the output of: def f(x): x = 10; a=5; f(a); print(a)?",
        options: ["A.5", "B.10", "C.None"],
        correctindex: 0
    },
    {
        question: "What is a recursive function?",
        options: ["A.A function that calls another function", "B.A function that calls itself", "C.A function with no return statement"],
        correctindex: 1
    },
    {
        question: "Where should the 'return' statement be placed in a function?",
        options: ["A.At the beginning", "B.Anywhere inside the function body", "C.Only at the very last line"],
        correctindex: 1
    },
    {
        question: "What is the output: def test(a=[]): a.append(1); return a; print(test()); print(test())?",
        options: ["A.[1] [1]", "B.[1] [1, 1]", "C.Error"],
        correctindex: 1
    },
    {
        question: "Which function is used to get the documentation string of a function?",
        options: ["A.func.help()", "B.func.__doc__", "C.func.info()"],
        correctindex: 1
    },
    {
        question: "What is a 'docstring' in Python?",
        options: ["A.A string used to document a function", "B.The name of the function", "C.The return value type"],
        correctindex: 0
    },
    {
        question: "What is the result of: def f(a, b): pass; f(b=1, a=2)?",
        options: ["A.Error", "B.Success", "C.None"],
        correctindex: 1
    },
    {
        question: "In Python, functions are treated as:",
        options: ["A.First-class objects", "B.Secondary entities", "C.Static blocks"],
        correctindex: 0
    },
    {
        question: "Which keyword allows you to modify a variable outside the current scope?",
        options: ["A.global", "B.outer", "C.nonlocal"],
        correctindex: 0
    },
    {
        question: "What is the output: def f(): global x; x=2; f(); print(x)? (assume x not defined before)",
        options: ["A.Error", "B.2", "C.None"],
        correctindex: 1
    },
    {
        question: "Which of these is NOT a built-in function in Python?",
        options: ["A.print()", "B.eval()", "C.def()"],
        correctindex: 2
    },
    {
        question: "What is the maximum recursion depth by default in Python?",
        options: ["A.100", "B.1000", "C.Unlimited"],
        correctindex: 1
    },
    {
        question: "What is a closure in Python?",
        options: ["A.A function that ends with 'break'", "B.An inner function that remembers variables from its outer scope", "C.A private function"],
        correctindex: 1
    },
    {
        question: "Can we pass a function as an argument to another function?",
        options: ["A.Yes", "B.No", "C.Only if it's a lambda"],
        correctindex: 0
    },
    {
        question: "What happens if a function has no return statement?",
        options: ["A.It returns 0", "B.It returns None", "C.It causes a crash"],
        correctindex: 1
    },
    {
        question: "What is the result of: def f(a, *b): print(type(b)); f(1, 2, 3)?",
        options: ["A.<class 'list'>", "B.<class 'tuple'>", "C.<class 'dict'>"],
        correctindex: 1
    },
    {
        question: "Which function is used to filter elements from an iterable based on a function?",
        options: ["A.map()", "B.filter()", "C.reduce()"],
        correctindex: 1
    },
    {
        question: "What is the output of: print((lambda x, y: x if x > y else y)(10, 20))?",
        options: ["A.10", "B.20", "C.True"],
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










