const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let justCalculated = false;
// bengeb kol el buttons w n loop through all the buttons and 
// add a click event listener to each one w ne call the handleClick function with the text content of the button as an argument when it's clicked
buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleClick(button.textContent);
    });
})

// logic function to handle the click event of the buttons
function handleClick(value) {
    if (value === "C"){
        display.value = "";
                justCalculated = false;

    }
    else if (value === "="){
        display.value = eval(display.value); //It evaluates a string as JavaScript math. ex: eval("5+3") → 8
    
        justCalculated = true;}
    else {
       
        // If we just calculated
        if (justCalculated) {

            // If user presses a number → start new calculation
            if (!isNaN(value)) {
                display.value = "";
            }

            // If operator → continue using result (do nothing)
            
            justCalculated = false;
        }

        display.value += value;
    }
}