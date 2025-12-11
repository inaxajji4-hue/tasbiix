const counter = document.querySelector("#counter")
const btnIncr = document.querySelector("#btnIncr")
const btnDecr = document.querySelector("#btnDecr")
const btnReset = document.querySelector("#btnReset")


let currentValue = 0

btnIncr.addEventListener("click", () => {
    currentValue++;
    counter.innerHTML = "😊"

    if (currentValue === 10) {
        counter.style.color = "red"; 
    } else {
        counter.style.color = "black";
    }
});

btnDecr.addEventListener("click", () => {
    if (currentValue > 0) {
        currentValue--;
        counter.innerHTML = currentValue;

        if (currentValue === 10) {
            counter.style.color = "red";
        } else {
            counter.style.color = "black";
        }
    }
});

btnReset.addEventListener("click", () =>{
    currentValue = 0
    counter.textContent = currentValue
})