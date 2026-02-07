const questions=[
    {
        question: "Which keyword is used to check an additional condition if the 'if' condition is false?",
        options: ["A.elseif", "B.elif", "C.else if"],
        correctindex: 1
    },
    {
        question: "What is the output of: for i in range(3): print(i, end=' ')?",
        options: ["A.0 1 2", "B.1 2 3", "C.0 1 2 3"],
        correctindex: 0
    },
    {
        question: "Which statement is used to stop a loop immediately?",
        options: ["A.stop", "B.exit", "C.break"],
        correctindex: 2
    },
    {
        question: "What is the output of: print(bool(0))?",
        options: ["A.True", "B.False", "C.None"],
        correctindex: 1
    },
    {
        question: "Which of the following is an infinite loop?",
        options: ["A.while True:", "B.while False:", "C.for i in range(100):"],
        correctindex: 0
    },
    {
        question: "What does the 'continue' statement do?",
        options: ["A.Stops the loop", "B.Skips the rest of the current iteration", "C.Restarts the program"],
        correctindex: 1
    },
    {
        question: "What is the output of: for i in 'abc': print(i.upper(), end='')?",
        options: ["A.abc", "B.ABC", "C.A B C"],
        correctindex: 1
    },
    {
        question: "In a 'while' loop, what happens if the condition is initially False?",
        options: ["A.The loop runs once", "B.The loop never runs", "C.An error occurs"],
        correctindex: 1
    },
    {
        question: "What is the result of: 10 if 5 > 3 else 20?",
        options: ["A.10", "B.20", "C.5"],
        correctindex: 0
    },
    {
        question: "Which function generates a sequence of numbers for a loop?",
        options: ["A.sequence()", "B.list()", "C.range()"],
        correctindex: 2
    },
    {
        question: "What is the output of: for i in range(1, 10, 2): print(i, end=' ')?",
        options: ["A.1 3 5 7 9", "B.1 2 3 4 5", "C.2 4 6 8"],
        correctindex: 0
    },
    {
        question: "Can an 'else' block be used with a 'for' loop?",
        options: ["A.Yes, it runs if the loop finishes normally", "B.No, else only works with if", "C.Yes, it runs every iteration"],
        correctindex: 0
    },
    {
        question: "What is the output of: x = 5; print('Yes' if x > 2 else 'No')?",
        options: ["A.Yes", "B.No", "C.5"],
        correctindex: 0
    },
    {
        question: "What is the value of 'i' after this loop: for i in range(5): pass?",
        options: ["A.4", "B.5", "C.None"],
        correctindex: 0
    },
    {
        question: "Which operator is used to check if two conditions are both True?",
        options: ["A.or", "B.and", "C.both"],
        correctindex: 1
    },
    {
        question: "What is the output of: i = 1; while i < 4: print(i); i += 1?",
        options: ["A.1 2 3", "B.1 2 3 4", "C.0 1 2 3"],
        correctindex: 0
    },
    {
        question: "Which of these is used as a placeholder for an empty loop body?",
        options: ["A.skip", "B.pass", "C.void"],
        correctindex: 1
    },
    {
        question: "What is the output of: for i in range(3, 0, -1): print(i, end=' ')?",
        options: ["A.3 2 1", "B.0 1 2 3", "C.3 2 1 0"],
        correctindex: 0
    },
    {
        question: "How do you check if 'a' is not equal to 'b'?",
        options: ["A.a != b", "B.a <> b", "C.a not b"],
        correctindex: 0
    },
    {
        question: "What is the output of: for i in range(1): print(i)?",
        options: ["A.0", "B.1", "C.Nothing"],
        correctindex: 0
    },
    {
        question: "What is the result of: if [0]: print('True') else: print('False')?",
        options: ["A.True", "B.False", "C.Error"],
        correctindex: 0
    },
    {
        question: "What happens when 'break' is used in a nested loop?",
        options: ["A.Exits all loops", "B.Exits only the innermost loop", "C.Exits the script"],
        correctindex: 1
    },
    {
        question: "What is the output: i = 0; while i < 3: i += 1; if i == 2: continue; print(i, end=' ')?",
        options: ["A.1 3", "B.1 2 3", "C.2"],
        correctindex: 0
    },
    {
        question: "What is the output: for i in range(2): for j in range(2): print(i, j)?",
        options: ["A.0 0, 0 1, 1 0, 1 1", "B.0 1, 0 1", "C.0 0, 1 1"],
        correctindex: 0
    },
    {
        question: "Which of these is 'falsy' in an 'if' statement?",
        options: ["A.[] (empty list)", "B.[0]", "C.'False'"],
        correctindex: 0
    },
    {
        question: "What is the output: x = 0; while x < 5: x += 2; print(x, end=' ')?",
        options: ["A.2 4 6", "B.0 2 4", "C.2 4"],
        correctindex: 0
    },
    {
        question: "What is the output: if not True: print('A') elif not False: print('B')?",
        options: ["A.A", "B.B", "C.Nothing"],
        correctindex: 1
    },
    {
        question: "How many times will 'Hello' print: for i in range(10, 5, -1): print('Hello')?",
        options: ["A.5", "B.6", "C.4"],
        correctindex: 0
    },
    {
        question: "What is the output: print(all([True, True, False]))?",
        options: ["A.True", "B.False", "C.Error"],
        correctindex: 1
    },
    {
        question: "What is the output: for i in range(2): print(i) else: print('End')?",
        options: ["A.0 1 End", "B.0 1", "C.End"],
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










