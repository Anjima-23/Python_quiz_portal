const questions=[
    {
        question: "Which function is used to display output on the screen in Python?",
        options: ["A.display()", "B.print()", "C.write()"],
        correctindex: 1
    },
    {
        question: "What is the default data type of the value returned by the input() function?",
        options: ["A.int", "B.str", "C.float"],
        correctindex: 1
    },
    {
        question: "How do you open a file named 'data.txt' for reading in Python?",
        options: ["A.open('data.txt', 'r')", "B.open('data.txt', 'w')", "C.open('data.txt', 'a')"],
        correctindex: 0
    },
    {
        question: "Which keyword is used to ensure a file is automatically closed after its suite finishes?",
        options: ["A.try", "B.with", "C.finally"],
        correctindex: 1
    },
    {
        question: "What does the 'a' mode signify when opening a file?",
        options: ["A.Abort", "B.Append", "C.Access"],
        correctindex: 1
    },
    {
        question: "What is the output of: print('A', 'B', sep='-')?",
        options: ["A.AB", "B.A-B", "C.A B"],
        correctindex: 1
    },
    {
        question: "Which method is used to read all lines of a file into a list?",
        options: ["A.read()", "B.readline()", "C.readlines()"],
        correctindex: 2
    },
    {
        question: "Which function is used to convert an input string into an integer?",
        options: ["A.int()", "B.integer()", "C.str.int()"],
        correctindex: 0
    },
    {
        question: "What happens if you open a non-existent file in 'w' mode?",
        options: ["A.Error", "B.A new file is created", "C.None is returned"],
        correctindex: 1
    },
    {
        question: "What does the 'end' parameter in the print() function do?",
        options: ["A.Ends the program", "B.Specifies what to print at the end (default is newline)", "C.Clears the buffer"],
        correctindex: 1
    },
    {
        question: "What is the output of: print('{:.2f}'.format(3.14159))?",
        options: ["A.3.14", "B.3.141", "C.3.1"],
        correctindex: 0
    },
    {
        question: "How do you write a list of strings to a file in one go?",
        options: ["A.write()", "B.writelines()", "C.print()"],
        correctindex: 1
    },
    {
        question: "Which mode allows both reading and writing to a file in binary format?",
        options: ["A.r+", "B.rb+", "C.wb"],
        correctindex: 1
    },
    {
        question: "What is the purpose of the flush parameter in the print() function?",
        options: ["A.To clear the screen", "B.To forcibly write the output to the stream", "C.To delete the variable after printing"],
        correctindex: 1
    },
    {
        question: "Which method returns the current file pointer position?",
        options: ["A.seek()", "B.tell()", "C.point()"],
        correctindex: 1
    },
    {
        question: "What does file.seek(0) do?",
        options: ["A.Deletes the file", "B.Moves the file pointer to the beginning", "C.Closes the file"],
        correctindex: 1
    },
    {
        question: "What is the correct way to use f-strings to print the variable x?",
        options: ["A.print(f'x is {x}')", "B.print('x is {x}')", "C.print(f'x is x')"],
        correctindex: 0
    },
    {
        question: "Which module is used to work with file paths in a cross-platform way?",
        options: ["A.os", "B.sys", "C.pathlib"],
        correctindex: 2
    },
    {
        question: "What will happen if you use input('Enter number: ') and type 'abc' when int() is applied?",
        options: ["A.It returns 0", "B.ValueError", "C.TypeError"],
        correctindex: 1
    },
    {
        question: "How do you read only the first 10 characters of a file?",
        options: ["A.file.read(10)", "B.file.readline(10)", "C.file.get(10)"],
        correctindex: 0
    },
    {
        question: "Which mode opens a file for exclusive creation (failing if it exists)?",
        options: ["A.'w'", "B.'x'", "C.'n'"],
        correctindex: 1
    },
    {
        question: "What is the default encoding used by the open() function in modern Python?",
        options: ["A.ASCII", "B.UTF-8", "C.Latin-1"],
        correctindex: 1
    },
    {
        question: "Which file method is used to change the size of the file?",
        options: ["A.truncate()", "B.resize()", "C.shrink()"],
        correctindex: 0
    },
    {
        question: "What does sys.stdout.write() do differently than print()?",
        options: ["A.It prints in red", "B.It doesn't automatically add a newline", "C.It only works on Linux"],
        correctindex: 1
    },
    {
        question: "In file handling, what is a 'buffer'?",
        options: ["A.A temporary storage area for data being moved", "B.A type of file error", "C.The name of the file pointer"],
        correctindex: 0
    },
    {
        question: "What is the output of: print('Hello', 'World', sep='*', end='!')?",
        options: ["A.Hello*World!", "B.Hello World!", "C.Hello*World"],
        correctindex: 0
    },
    {
        question: "Which method is used to check if a file is connected to a terminal device?",
        options: ["A.isatty()", "B.isterminal()", "C.check_device()"],
        correctindex: 0
    },
    {
        question: "How do you handle a FileNotFoundError when opening a file?",
        options: ["A.using if-else", "B.using try-except block", "C.It is handled automatically"],
        correctindex: 1
    },
    {
        question: "What does the 'b' in mode 'rb' stand for?",
        options: ["A.Back-up", "B.Binary", "C.Buffered"],
        correctindex: 1
    },
    {
        question: "Which of the following closes a file object named f?",
        options: ["A.f.stop()", "B.f.close()", "C.close(f)"],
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










