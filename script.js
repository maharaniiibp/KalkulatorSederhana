const display = document.getElementById("display");
const message = document.getElementById("message");

function appendValue(value){
    display.value += value;
    message.textContent = "";
}

function clearDisplay(){
    display.value = "";
    message.textContent = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        if(display.value.includes("/0")){
            message.textContent = "Tidak bisa dibagi dengan nol!";
            return;
        }

        let result = eval(display.value);

        if(!isFinite(result)){
            message.textContent = "Perhitungan tidak valid!";
            return;
        }

        display.value = result;

    }catch{
        message.textContent = "Input tidak valid!";
    }
}

/* SUPPORT KEYBOARD */

document.addEventListener("keydown", function(event){

    const key = event.key;

    if(
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ){
        appendValue(key);
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        deleteLast();
    }

    if(key === "Escape"){
        clearDisplay();
    }
});