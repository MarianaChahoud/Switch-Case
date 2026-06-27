function verificarDia(){
    let dia = Number(document.getElementById("numDia").value);
    let resultado = "";

    switch(dia){
        case 1:
            resultado = "Domingo";
            break;
        case 2 : 
             resultado = "Segunda";
            break;
        case 3:
            resultado = "Terça";
            break;
        case 4: 
             resultado = "Quarta";
             break;
        case 5:
            resultado = "Quinta";
            break;
        case 6:
            resultado = "sexta";
            break;
        case 7:
            resultado = "Sábado";
            break;

        default:
            resultado = "Digite algo válido!"
    }
    document.getElementById("res-dia").innerHTML= resultado; 
}

function verificarSemaforo(){
    let sinal = document.getElementById("corSinal").value;
    let resultado = "";

    switch(sinal){
        case "Verde":
            resultado= "Sinal siga em frente";
            break;
        case "Amarelo":
            resultado= "Atenção, reduza a velocidade!";
            break;
        case "Vermelho":
            resultado= "PARE imediatamente!";
            break;
       default:
            resultado = "Sinal com defeito, piscar amarelo. ⚠️";

    }
    document.getElementById("res-semaforo").innerHTML= resultado; 
}

function pedirBebida(){
    let bebida = document.getElementById("codigoBebida").value;
    let resultado  = "";

    switch(bebida){
        case "A1":
            resultado = "Coca-Cola Gelada - Preço: R$ 5,00";
            break; 
        case "B2":
            resultado = "Suco de Laranja Natural - Preço: R$ 7,00";
            break;
        case "C3":
            resultado = "Café Expresso Quente - Preço: R$ 4,50";
            break;
        default:
            resultado = "Digite um código válido!";
    }
    document.getElementById("res-bebida").innerHTML = resultado; 
}