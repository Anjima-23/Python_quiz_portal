const questions=[
    {
        question: "Which operator is used for floor division in Python?",
        options: ["A./", "B.//", "C.%"],
        correctindex: 1
    },
    {
        question: "What is the output of the expression: 2 ** 3?",
        options: ["A.6", "B.8", "C.9"],
        correctindex: 1
    },
    {
        question: "Which of the following has the highest precedence in Python?",
        options: ["A.Parentheses ()", "B.Exponentiation **", "C.Multiplication *"],
        correctindex: 0
    },
    {
        question: "What is the result of: 10 % 3?",
        options: ["A.1", "B.3", "C.0.33"],
        correctindex: 0
    },
    {
        question: "Which operator is used to check if two values are equal?",
        options: ["A.=", "B.==", "C.is"],
        correctindex: 1
    },
    {
        question: "What is the output of: 5 + 4 * 2?",
        options: ["A.18", "B.13", "C.22"],
        correctindex: 1
    },
    {
        question: "What does the 'is' operator check?",
        options: ["A.Equality of values", "B.Identity (same memory location)", "C.Data type compatibility"],
        correctindex: 1
    },
    {
        question: "Which operator is used for bitwise AND?",
        options: ["A.&", "B.&&", "C.and"],
        correctindex: 0
    },
    {
        question: "What is the output of: 'hi' * 3?",
        options: ["A.hihihi", "B.hi3", "C.Error"],
        correctindex: 0
    },
    {
        question: "What is the result of: True or False and False?",
        options: ["A.True", "B.False", "C.None"],
        correctindex: 0
    },
    {
        question: "What is the result of: 10 / 2?",
        options: ["A.5", "B.5.0", "C.2"],
        correctindex: 1
    },
    {
        question: "Which operator is used to find the remainder of a division?",
        options: ["A.//", "B.rem", "C.%"],
        correctindex: 2
    },
    {
        question: "What is the output of: 2 ** 3 ** 2?",
        options: ["A.64", "B.512", "C.81"],
        correctindex: 1
    },
    {
        question: "Which of the following is a logical operator?",
        options: ["A.not", "B.&", "C.|"],
        correctindex: 0
    },
    {
        question: "What is the result of: 3 > 2 > 1?",
        options: ["A.True", "B.False", "C.Error"],
        correctindex: 0
    },
    {
        question: "What does the operator '+=' do?",
        options: ["A.Adds and assigns", "B.Increments by 1", "C.Checks for addition"],
        correctindex: 0
    },
    {
        question: "What is the output of: 16 >> 2?",
        options: ["A.8", "B.4", "C.32"],
        correctindex: 1
    },
    {
        question: "Which operator is used for bitwise XOR?",
        options: ["A.^", "B.~", "C.|"],
        correctindex: 0
    },
    {
        question: "What is the result of: bool('')?",
        options: ["A.True", "B.False", "C.None"],
        correctindex: 1
    },
    {
        question: "What is the output of: 20 // 3?",
        options: ["A.6.66", "B.6", "C.7"],
        correctindex: 1
    },
    {
        question: "Which operator can be used for string concatenation?",
        options: ["A.&", "B.+", "C.*"],
        correctindex: 1
    },
    {
        question: "What is the result of: 1 << 3?",
        options: ["A.3", "B.8", "C.4"],
        correctindex: 1
    },
    {
        question: "What is the output of: not(5 > 10)?",
        options: ["A.True", "B.False", "C.Error"],
        correctindex: 0
    },
    {
        question: "Which operator is used to check if a value exists in a list?",
        options: ["A.exists", "B.in", "C.has"],
        correctindex: 1
    },
    {
        question: "What is the value of: x = 10; x &= 3?",
        options: ["A.2", "B.3", "C.10"],
        correctindex: 0
    },
    {
        question: "What is the output of: 5 == 5.0?",
        options: ["A.True", "B.False", "C.Error"],
        correctindex: 0
    },
    {
        question: "Which of these operators has left-to-right associativity?",
        options: ["A.Addition +", "B.Exponentiation **", "C.Assignment ="],
        correctindex: 0
    },
    {
        question: "What is the output of: -5 // 2?",
        options: ["A.-2", "B.-3", "C.-2.5"],
        correctindex: 1
    },
    {
        question: "What is the result of: (5 + 2) * 3 ** 2?",
        options: ["A.63", "B.441", "C.147"],
        correctindex: 0
    },
    {
        question: "What is the output of: bin(10)?",
        options: ["A.'0b1010'", "B.'1010'", "C.'0x1010'"],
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










