let myInput = document.querySelector("#my-input");
let resultdiv = document.querySelector('#result');

function printTable(event){
    event.preventDefault()
    resultdiv.innerHTML ='';
    let tableOf = Number(myInput.value);
    for (let i = 1; i <= 12; i++){ resultdiv.innerHTML += tableOf
 + 'x' + i +'=' + (tableOf * i) + '<br>;'
    }
    
}


