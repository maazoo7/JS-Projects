const inputTemp = document.getElementById("inputTemp");
let outputConvert = document.getElementById("outputConvert");
let convertResult = document.getElementById("convertResult");
let celiusConvert = document.getElementById("celiusConvert");
let farenConvert = document.getElementById("farenConvert");


function convertTemperatue(trigger, temp){
    if(trigger === "celiusConvert"){
        calccel = (temp - 32) * 5/9;
        return calccel
    }
    else if(trigger === "farenConvert"){
        calcFahren = (temp * 9/5) + 32;
        return calcFahren
    }
}

outputConvert.onclick = function(){
    if(celiusConvert.checked && inputTemp.value){
        calOutput = convertTemperatue("celiusConvert", inputTemp.value);
        convertResult.textContent = `${inputTemp.value} °F = ${calOutput} °C`;
    }
    else if(farenConvert.checked && inputTemp.value){
        farenOutput = convertTemperatue("farenConvert", inputTemp.value);
        convertResult.textContent = `${inputTemp.value} °C = ${farenOutput} °F`;
    }
}