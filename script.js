document.addEventListener('DOMContentLoaded',function(){
    let input = document.getElementById('input_box');
    let buttons = document.querySelectorAll('button');

    let string = "";

    
    buttons.forEach(button => {
        button.addEventListener('click',(e) =>{
            if(e.target.innerHTML === '='){
                //Evaluate mathematical expression and update input
                string = eval(string);
                input.value = string;
            }
            else if(e.target.innerHTML === 'AC'){
                // Clears input when 'AC' is pressed
                string ="";
                input.value = string;
            }
            else if (e.target.innerHTML === 'DE'){
                // Removes last character using functions
                string = string.substring(0, string.length - 1);
                input.value = string;
            }
            else{
                 // Appends clicked button value to input
                string += e.target.innerHTML;
                input.value =string;
            }
        })
    })
})