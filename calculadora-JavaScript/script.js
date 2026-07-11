function calcular(){

    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const operacao = document.getElementById("operacao").value;

    let resultado;

    switch(operacao){

        case "+":
            resultado = num1 + num2;
            break;

        case "-":
            resultado = num1 - num2;
            break;

        case "*":
            resultado = num1 * num2;
            break;

        case "/":
            if(num2 === 0){
                resultado = "Não é possível dividir por zero";
            }else{
                resultado = num1 / num2;
            }
            break;
    }

    document.getElementById("resultado").innerHTML =
    "Resultado: " + resultado;

}