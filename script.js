// let numbers = [12, 7, 25, 8, 19, 4, 30];

// let largestNumber = numbers[0];
// for(let i = 0; i < numbers.length; i++){
//     if (numbers[i] > largestNumber) {
//         largestNumber = numbers[i];
//     }

// }
// console.log(largestNumber);


// let numbers = [2, 5, 8, 11, 14, 17, 20, 23];
// let evenCount = 0;
// let oddCount = 0;

// for(let i = 0; i < numbers.length; i++){
//     if (numbers[i] %2 === 0) {
//         evenCount++
//     } else {
//         oddCount++
//     }
// }
// console.log(evenCount);
// console.log(oddCount);


// function checkPassword(password){
//     if (password.length >= 8) {
//         return "Strong Password"
//     } else {
//         return "Weak Password"
//     }
// }
// let check = checkPassword("javascript123");
// console.log(check);


// let prices = [120, 250, 80, 150, 300];
// let total = 0;

// for(let i = 0; i <prices.length; i++){
//     total += prices[i];
// }
// console.log(total);


// let numbers = [10, 5, 20, 8, 15];
// let smallestNumber = Infinity;

// for(let i = 0; i < numbers.length; i++){
//     if (numbers[i] < smallestNumber) {
//         smallestNumber = numbers[i]
//     }
// }
// console.log(smallestNumber);


// let numbers = [45, 12, 89, 34, 7, 56];
// console.log(Math.max(...numbers));
// console.log(Math.min(...numbers));


// let number = Math.floor(Math.random()*100+1);
// console.log(number);


let counter = document.getElementById("count");
let increase = document.getElementById("increase");
let decrease = document.getElementById("decrease");
let reset = document.getElementById("reset");
let step = document.getElementById("step")
let status = document.getElementById("status");

let count = 0;


function increment() {

    let stepInput = Number(step.value);

    if (step.value === "") {
        alert("Please Enter a Number")
    } else if (step.value < 0) {
        alert("Number decrease Greater Then 0")
        step.value = "";
    } else if ((count + stepInput) > 10) {
        count = 10;
        counter.textContent = count;
        step.value = "";
    } else {
        count += stepInput;

        counter.textContent = count;
        step.value = "";
    }

    if (count === 0) {
        status.textContent = "Counter is Empty";
    } else if (count === 10) {
        status.textContent = "Maximum Limit Reached";
    } else {
        status.textContent = "Counter is Running";
    }

}

function decrement() {
    let stepInput = Number(step.value);


    if (step.value === "") {
        alert("Please Enter a Number")
    } else if (step.value < 0) {
        alert("Number decrease Greater Then 0")
        step.value = "";
    } else if ((count - stepInput) < 0) {
        alert("Number decrease Greater Then 0");
        count = 0;
        counter.textContent = count;
        step.value = "";
    } else {
        count -= stepInput;
        counter.textContent = count;
        step.value = "";

    }

    if (count === 0) {
        status.textContent = "Counter is Empty";
    } else if (count === 10) {
        status.textContent = "Maximum Limit Reached";
    } else {
        status.textContent = "Counter is Running";
    }

}

function resetAll() {
    count = 0
    counter.textContent = count;
    step.value = "";

    if (count === 0) {
        status.textContent = "Counter is Empty";
    } else if (count === 10) {
        status.textContent = "Maximum Limit Reached";
    } else {
        status.textContent = "Counter is Running";
    }
}

increase.onclick = increment;
decrease.onclick = decrement;
reset.onclick = resetAll;

