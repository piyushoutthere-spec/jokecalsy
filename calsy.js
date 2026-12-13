const btnvalue = [
    "AC","+/-","%","÷",
    "7","8","9","x",
    "4","5","6","-",
    "1","2","3","+",
    "0",".","="
];

const rightsym = ["÷","x","-","+","="];
const topsym = ["AC","+/-","%"];

const display = document.getElementById("display");

const buttons = document.getElementById("buttons");

let A = 0;
let opter = null;
let B =null;

function clearall() {
    A = null;
    opter =null;
    B=null;
}

//joke engine 
async function getjoke(){
    display.value = "Thinking...";

    try {
        const respn = await fetch(
            "https://v2.jokeapi.dev/joke/Programming,Pun?safe-mode"
        );

        if (!respn.ok) {
            throw new Error("API request failed");
        }

        const data = await respn.json();

        if (data.type == "single"){
            display.value = data.joke;
        }
        else if (data.type == "twopart") {
            display.value = data.setup;
        }
    } catch(error) {
        display.value = "Even the API has no answer!";
    }
}

for (let j=0; j < btnvalue.length; j++) {
    let value = btnvalue[j];
    let button = document.createElement("button");

    button.innerText = value;

    if(value == "0") {
        button.style.gridColumn = "span 2";
    }
    else if (rightsym.includes(value)) {
        button.style.backgroundColor = "beige";
    }

    else if (topsym.includes(value)) {
        button.style.backgroundColor= "#d4d4d2";
        button.style.color = "#1c1c1c";
    }

    button.addEventListener("click", function() {

        if(rightsym.includes(value)) {

            if(value== "=") {
                getjoke();
                clearall();
            }
            else {
                opter = value;
                A = display.value;
                display.value= "";
            }    
        }

        else if (topsym.includes(value)) {

            if(value=="AC"){
                clearall();
                display.value = "";
            }

            else if(value == "+/-") {
                if (display.value !="" && display.value !="0") {
                    if(display.value[0]== "-") {
                        display.value = display.value.slice(1);
                    }
                    else {
                        display.value = "-" + display.value;
                    }
                }
            }
            else if(value == "%") {
                display.value = Number(display.value)/100;
            }
        }

        else {

            if(value== ".") {
                if(display.value !="" && !display.value.includes(value)) {
                    display.value += value;
                }
            }

            else if(display.value == "0") {
                display.value = value;
            }

            else {
                display.value += value;
            }
        }
    });
    buttons.appendChild(button);
}