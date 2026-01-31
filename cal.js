const Display = document.getElementById("display");

function appendToDisplay(input){
    Display.value += input;
}


function clearall(){
    Display.value="";
}

function calculate(){
    try{
        Display.value = eval(Display.value);
        }
    catch(error){
        Display.value = "Error";
        }
}