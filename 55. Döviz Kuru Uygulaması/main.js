// // Elementleri seçip, eventları topladığımız gibi gibi yapıyı içericek.
// // kursal, çevirme gibi işlemleri istek atma gibi işleri de currency.js de toplıcaz. Ve bunu da main içerisine kullanıp çağırmış olacağız.

// // 1.Inputu alıcaz. Bir değer giricez ve bunu yakalamak gerekir. id = amount
// // 2. currencyOptionları da yakalamamız gerekir.

// const amountInput = document.querySelector("#amount"); // Bir değer girildiğinde bir şeyler olsun istiyorsak inputların "input" adında bir Event' ı vardır.
// const firstOption = document.querySelector("#firstCurrencyOption");
// const secondOption = document.querySelector("#secondCurrencyOption");
// const resultInput = document.querySelector("#result");

// const currency = new Currency();

// // Bu kısım input' a değer girildiğinde tetiklendiği yerdir.
// runEventListeners();

// function runEventListeners(){
//     amountInput.addEventListener("input", exchange);
// }

// function exchange(){
//    // alert("calisti..");
//    //console.log(typeof amountInput.value); // String tipindedir. Matematiksel işlem yapıcaz.
//    const amount = Number(amountInput.value.trim());
//    const firstOptionValue = firstOption.options[firstOption.selectedIndex].textContent; //o an seçilenin textContet' ini alıyorum :) 

//    const secondOptionValue =  secondOption.options[secondOption.selectedIndex].textContent;


//    currency.exchange(amount, firstOptionValue, secondOptionValue) // buraya promise döner. then ile yakalnır.
//    .then((result) => {
//     resultInput.value = result.toFixed(3);

//    console.log(firstOptionValue, secondOptionValue);
// })

//  }


const amountInput = document.querySelector("#amount");
const firstOption = document.querySelector("#firstCurrencyOption");
const secondOption = document.querySelector("#secondCurrencyOption");
const resultInput = document.querySelector("#result");

const currency = new Currency();

// Event listener çalıştır
runEventListeners();

function runEventListeners() {
    amountInput.addEventListener("input", exchange);
    firstOption.addEventListener("change", exchange);
    secondOption.addEventListener("change", exchange);
}

function exchange() {
    const amount = Number(amountInput.value.trim());
    const firstOptionValue = firstOption.options[firstOption.selectedIndex].textContent;
    const secondOptionValue = secondOption.options[secondOption.selectedIndex].textContent;

    currency.exchange(amount, firstOptionValue, secondOptionValue)
        .then((result) => {
            resultInput.value = result.toFixed(3);
            console.log(`${amount} ${firstOptionValue} = ${result.toFixed(3)} ${secondOptionValue}`);
        });
}

