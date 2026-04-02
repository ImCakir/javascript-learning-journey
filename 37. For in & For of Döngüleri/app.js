 /*------------------------------------------------------------------------------------------------------------------
 // ? FOR IN & FOR OF DÖNGÜLERİ



 * ForEach ile bu şekilde geziniyorduk
 * names deki herbir eleman forEach ile name' e geçecek.
 -------------------------------------------------------------------------------------------------------------------*/ 
    let names = ["Enes", "Ali", "Yusuf", "Betül", "Ceyda"];

    names.forEach(function(name){
        console.log(name);
    });
 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz. Arrow function ile yapılışı
 -------------------------------------------------------------------------------------------------------------------*/ 
    names.forEach(name => console.log(name)) // herbir değer name isimdeki parametreye geçecek ve console a yazdırıyoruz.
 /*--------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz. For-in Döngüsü

 *  for(let deşisken tanımlama in diziİsmi)
 *  Array üzerinde dolaşırken geriye index' i döner. "in" den akılda kalabilir.
 *  Herbir değeri al name e ata.
 *  İndex ten değere de ulaşılabir
 -------------------------------------------------------------------------------------------------------------------*/ 

    for(let name in names) {
        console.log(name, names[name])
    }
 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz. For-of Döngüsü
 * Dizinin herbir elemanını verir.Direkt değeri verir.
 * Bununda index i alınabilir.
 -------------------------------------------------------------------------------------------------------------------*/ 
 for(let isim of names){
    console.log(isim, names.indexOf(isim))
 }

