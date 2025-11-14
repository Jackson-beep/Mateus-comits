
function displayRadioValue(){
    var elemento = document.getElementsByName('gender');

    for(i = 0; i < elemento.length; i++) {
        if(elemento[i].checked)
            document.getElementById("result").innerHTML = "genero: "+elemento[i].value;
}
}

function getOption(){
    selectElement = document.querySelector("#select1");
    output = selectElement.value;
    document.querySelector('.output').textContent = output;
}
function getCheckedBox(){
    let chekBoxes = document.querySelectorAll('input[type="checkbox"]:checked');
    let text = "";
    for(i = 0; i < chekBoxes.length; i++) {
        if(i == 0)
            text = chekBoxes[i].value;
        else
        text = `${text}, ${chekBoxes[i].value}`;
    }
    document.getElementById('pri').innerHTML = text;
}