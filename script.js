let firstNumber = '';
let operator = '';
let secondNumber = '';
let isSecondNumber = false;

const display  = document.querySelector(".display");
const numberBtns = document.querySelectorAll(".numbers");
const ops = document.querySelectorAll(".operators");

function btnClick(event){
    const target = event.target;
    let val = target.textContent;
    if(isSecondNumber){
        secondNumber += val;
        display.textContent = firstNumber + " " + operator + " " + secondNumber;
    }
    else{
        firstNumber += val ; 
        display.textContent = firstNumber;
    }
}

function opClick(event){
    const val = event.target.textContent;
    if(firstNumber === '') return;
    if(operator !== '' && secondNumber !== ''){
    calculate();
}
    isSecondNumber = true;
    operator = val;
    display.textContent = firstNumber + " " + operator;
}

numberBtns.forEach(btn => 
{
    btn.addEventListener('click',btnClick);
}
)

ops.forEach(btn => {
    btn.addEventListener('click',opClick);
})


function calculate(){
    let ans = operate(operator,firstNumber,secondNumber);
    display.textContent = ans;
    firstNumber = ans;
    secondNumber ='';
    operator = '';
    isSecondNumber = false;
}

function operate(operator,firstNumber,secondNumber){
    switch(operator){
        case '+': return Number(firstNumber) + Number(secondNumber);
        case '-': return Number(firstNumber) - Number(secondNumber);
        case 'x': return Number(firstNumber) * Number(secondNumber);
        case '/': return Number(firstNumber) / Number(secondNumber);
    }
}

function ac(){
    display.textContent = 0;
    firstNumber = '';
    secondNumber ='';
    operator = '';
    isSecondNumber = false;
}

function clearLast(){
    if(isSecondNumber===true){
        secondNumber = secondNumber.slice(0,-1);
        display.textContent = firstNumber + " " + operator + " " + secondNumber;
    }
    else if(operator!==''){
        operator = '';
        display.textContent = firstNumber;
    }
    else if(firstNumber!==''){
        firstNumber = firstNumber.slice(0,-1);
        display.textContent = firstNumber;
    }
    else ac();
}

const equals = document.querySelector('.equals');
equals.addEventListener('click',calculate);

const acBtn = document.querySelector('.ac');
acBtn.addEventListener('click',ac);

const clearBtn = document.querySelector('.clear');
clearBtn.addEventListener('click',clearLast);
