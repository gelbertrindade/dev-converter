// Seleciona o botão "Converter" no HTML
const convertButton = document.querySelector(".convert-button")

// Seleciona o campo de seleção da moeda (dólar ou euro)
const currencySelect = document.querySelector(".currency-select")

// Função executada quando o usuário clica no botão
function convertValues() {

    // Obtém o valor digitado pelo usuário no input
    const inputcurrencyvalue = document.querySelector(".input-currency").value

    // Seleciona o elemento que exibirá o valor em Reais
    const currencyvaluetoconvert = document.querySelector(".currency-value-to-convert")

    // Seleciona o elemento que exibirá o valor convertido
    const currencyvaluetoconverted = document.querySelector(".currency-value")

    // Mostra no console qual moeda foi selecionada
    console.log(currencySelect.value)

    // Cotação do dólar
    const dolartoday = 5.2

    // Cotação do euro
    const eurotoday = 6.2
    // Cotação da libra
    const libratoday = 6.9
    // Cotação do iene
    const ienetoday = 0.032

    // Verifica se a moeda escolhida é dólar
    if (currencySelect.value == "dolar") {

        // Converte o valor de Real para Dólar
        currencyvaluetoconverted.innerHTML =
            new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputcurrencyvalue / dolartoday)
    }

    // Verifica se a moeda escolhida é euro
    if (currencySelect.value == "euro") {

        // Converte o valor de Real para Euro
        currencyvaluetoconverted.innerHTML =
            new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "EUR"
            }).format(inputcurrencyvalue / eurotoday)
    }
    
    // Verifica se a moeda escolhida é libra
    if (currencySelect.value == "libra") {
        
        // Converte o valor de Real para Libra
        currencyvaluetoconverted.innerHTML =
        new Intl.NumberFormat("de-GB", {
            style: "currency", 
            currency: "GBP"
        }).format(inputcurrencyvalue / libratoday)
    }

     // Verifica se a moeda escolhida é iene
    if (currencySelect.value == "iene") {
        
        // Converte o valor de Real para Iene
        currencyvaluetoconverted.innerHTML =
        new Intl.NumberFormat("ja-JP", {
            style: "currency", 
            currency: "JPY"
        }).format(inputcurrencyvalue / ienetoday)
    }



    // Exibe o valor digitado formatado em Real Brasileiro
    currencyvaluetoconvert.innerHTML =
        new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputcurrencyvalue)
}

function changeCurrency() {
 const currencyName = document.getElementById("currency-name")
 const currencyImage = document.querySelector(".currency-img")


 if (currencySelect.value == "dolar") {
   currencyName.innerHTML = "Dólar americano"
   currencyImage.src ="./assets/dolar.png"
}

 if (currencySelect.value == "euro") {
   currencyName.innerHTML = "Euro"
   currencyImage.src ="./assets/euro.png"
}


if (currencySelect.value == "libra"){
    currencyName.innerHTML = "Libra"
    currencyImage.src ="./assets/libra.png"
}

if (currencySelect.value == "iene"){
    currencyName.innerHTML = "Iene"
    currencyImage.src ="./assets/iene.png"
}
 
 


convertValues()

}

 //realiza a troca do emblema das moedas
currencySelect.addEventListener("change", changeCurrency )
// Adiciona um evento ao botão.
// Quando o botão for clicado, a função convertValues será executada.
convertButton.addEventListener("click", convertValues)



//DESENVOLVIDO POR GELBER TRINDADE 
//codigo limpo