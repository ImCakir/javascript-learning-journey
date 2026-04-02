 
 // ? KOŞUL YAPILARI
 /**-------------------------------------------------------------------------------------------------------------------
    if(koşul){
        //kodlar
   }
    else{
        //kodlar
        }

    * Koşul true ise else bloğuna girmez.
    * Eğer koşul False ise else bloğuna girer.  
    * İkisi aynı anda çalışmaz.  
    * Else kullanımı zorundu değildir. if bloğu kullanımı zorunludur.  

 --------------------------------------------------------------------------------------------------------------------*/
 
    let not = 65;

    if(not>50){
        console.log("Geçtiniz, notunuz : " + not);
    }else{
        console.log("Kaldınız, notunuz : " + not);
    }

 /**-------------------------------------------------------------------------------------------------------------------
 *  Aşağıdaki kodda else bloğunun olmadığına dikkat ediniz.
 --------------------------------------------------------------------------------------------------------------------*/
      let yas = 35;

    if(yas>50){
        console.log("Geçtiniz, notunuz : " + yas);
    }
 /**-------------------------------------------------------------------------------------------------------------------
 * Aşağıdaki kodu inceleyiniz. Stringleri karılaştırma yapamayacağımız için Number'a dönüşüm yapılmıştır.
 * Daha sonra detaylandırılacaktır...
 --------------------------------------------------------------------------------------------------------------------*/

    let age = Number(prompt("Yaşınız : ")); //String Number'a çevrildi
    console.log(typeof age);
    let para = Number(prompt("Bütçeniz : "));

    if(age >= 18 && para >= 3000){
        alert("Ehliyet Sınavına KAtılabilirsiniz..");

    }else{
        alert("Ehliyet Sınavına KAtılamazsınız...");
    }

 /**-------------------------------------------------------------------------------------------------------------------
 * Ortalama bulma uygulaması
 * vize1 : %30, vize2: %30, final : %40
 --------------------------------------------------------------------------------------------------------------------*/

    let vize1 =  Number(prompt("Vize1 notunuzu giriniz: "));
    let vize2= Number(prompt("Vize2 notunuzu giriniz: "));

    let final = Number(prompt("Final notunuzu giriniz: "));

    let average = vize1 * 0.3 + vize2 * 0.3 + final * 0.4;

    if(average >= 60){
        alert("Dersten geçtiniz tebrikler :) --> " + average);
        console.log("Dersten geçtiniz tebrikler :)  --> " + average);
    }else{
        alert("Kaldınız, geçmiş olsun :(  --> " + average );
        console.log("Kaldınız, geçmiş olsun :(  --> " + average );
    }



 /**-------------------------------------------------------------------------------------------------------------------
 * if (condition1) {
  //...
 } else if (condition2) {
  //...
 }} else if (condition3) {
  //...
 }else {
  //...
 }

 * Birden fazla ihtimalin olduğu yerlerde kullanılır.
 * Sadece biri çalışır. Hangi koşul TRUE ise o blok çalışır.
 ---------------------------------------------------------------------------------------------------------------------*/

    let secilenYol = prompt("Lütfen gitmek istediğiniz yolu seçiniz : ");

    if(secilenYol == 1){
        alert("Seçilen yol " + secilenYol +". yoldur.");
    }
    else if(secilenYol == 2){
        alert("Seçilen yol "+ secilenYol +". yoldur.");
    }
    else{
        alert("Lütfen doğru yolu seçin..");
    }

 /**-------------------------------------------------------------------------------------------------------------------
 * Birden Fazla if kullanımı
    if(koşul) {
    }
    if(koşul) {
    }
    if(koşul) {
    }
   * Herbiri ayrı bir koşuldur. Koşul sağlayanları çalıştırır, sağlamayanları çalıştırmaz..

 --------------------------------------------------------------------------------------------------------------------*/
    
 let ad = prompt("Lütfen adınızı giriniz: ");
 let tckn = prompt("Lütfen tc nizi giriniz: ");

 //kontrolEt(ad, tckn);
 kontrolEt2(ad, tckn);
 
 function kontrolEt(ad, tckn){
        if(ad != ""){
            if(tckn.length == 11){
                console.log("ad ve tckn dogru girildi..");
            }else{
                console.log("Lütfen tckn'nizi 11 karakter olarak giriniz..");
            }
        }else{
            console.log("Lütfen isim alanını boş bırakmayınız..");
        }
    }

  function kontrolEt2(ad, tckn){
    if(ad == ""){
        console.log("Lütfen isim alanını boş bırakmayınız...");
        return; //koşul doğruysa metodu burada sonlandır maansındadır.
    }
    if(tckn.lnegt != 11){
        console.log("Lütfen tcnizi 11 karakter olarak giriniz...");
        return;
    }
    console.log("İsim ve tc nizi doğru girdiniz..");
  }  

 /**-------------------------------------------------------------------------------------------------------------------
 * let isim = prompt("İsminizi giriniz: ");  Buraya isim girilmezse
 * console.log(isim);   Çıktısı boştur. *** aynı manadadır.
 * 
 * let isim2 =""; ***
 * console.log(isim2);
 * 
 * 
 * Beden kitle endeksi uygulaması : kilo / boy ** 2
 --------------------------------------------------------------------------------------------------------------------*/
    
    let kilo = Number(prompt("Kilonuzu giriniz: "));
    let boy = Number(prompt("Metre cinsinden boyunuzu giriniz:"));

    let sonuc = kilo / (boy ** 2);


    if(sonuc < 18.5){
        console.log("İdeal kilonuzun altında " + sonuc);

    }else if(sonuc >= 18.5 && sonuc <= 24.9){
        console.log("İdeal kilonuzun altında " + sonuc);

    }else if(sonuc >= 25 && sonuc <= 29.9){
        console.log("İdeal kiloda " + sonuc);
        
    }else if(sonuc >= 30 && sonuc <= 39.9){
        console.log("İdeal kilonuzun çok üstünde (obez) " + sonuc);
        
    }else if(sonuc >= 40){
        console.log("İdeal kilonuzun çok üstünde (morbid obez) " + sonuc);
        
    }

 /**-------------------------------------------------------------------------------------------------------------------
 * Benzin İstasyonu
 *  1- Dizel    :24.53
 *  2- Benzin   :22.25
 *  3- LPG      :11.1
 * 
 * Gelen müşteriden alınacak bilgiler;
 *  1- Yakıt Tipi
 *  2- Yüklenecek Yakıt Litresi
 * 
 * 
 * ! NOT: To add line breaks to JavaScript alert, use "\r\n" --> Alt satıra gecmeye yarar
 * bunu bir değişkene atarak kullanılır genelde
 * var newLine = "\r\n"
 * değeri sonradan degişmeyeceği için const ile kullanılabilir
 *
 --------------------------------------------------------------------------------------------------------------------*/


    let dizel = 24.53, benzin = 22.25, lpg = 11.1;
    const newLine = "\r\n";

    const yakitMetni = "1-Dizel" + newLine + "2- Benzin" + newLine + "3- LPG" + newLine + "Yakıt türünü seçiniz";

    let yakitTipi = prompt(yakitMetni);
    let yakitLitresi = Number(prompt("Yakıt Litresini Giriniz")); // matsel işlem yapılacak Number a dönüşüm oldu
    let bakiye = Number(prompt("Bakiyenizi Giriniz"));

    if(yakitTipi == "1"){

        let odenecekTutar = dizel * yakitLitresi;

        if(odenecekTutar < bakiye){
            bakiye = bakiye - odenecekTutar;
            alert("Yakıt alma işlemi başarılıdır" + newLine
                + "Kalan bakiye : " + bakiye);

        }else{

            alert("Bakiyeniz yeterli değildir " + newLine 
                + "Ödenecek tutar : " + odenecekTutar + newLine 
                + "Bakiye : " + bakiye + newLine
                + "Ekaik Tutar :" + ( odenecekTutar - bakiye))  
        }

    }else if(yakitTipi == "2"){
        let odenecekTutar = benzin * yakitLitresi;

        if(odenecekTutar < bakiye){
            bakiye = bakiye - odenecekTutar;
            alert("Yakıt alma işlemi başarılıdır" + newLine
                + "Kalan bakiye : " + bakiye);

        }else{

            alert("Bakiyeniz yeterli değildir " + newLine 
                + "Ödenecek tutar : " + odenecekTutar + newLine 
                + "Bakiye : " + bakiye + newLine
                + "Ekaik Tutar :" + ( odenecekTutar - bakiye));
        }

    }else if(yakitTipi == "3"){
            let odenecekTutar = lpg * yakitLitresi;

        if(odenecekTutar < bakiye){
            bakiye = bakiye - odenecekTutar;
            alert("Yakıt alma işlemi başarılıdır" + newLine
                + "Kalan bakiye : " + bakiye);

        }else{

            alert("Bakiyeniz yeterli değildir " + newLine 
                + "Ödenecek tutar : " + odenecekTutar + newLine 
                + "Bakiye : " + bakiye + newLine
                + "Ekaik Tutar :" + ( odenecekTutar - bakiye))  
        }

    }else{
        alert("Lütfen geçerli bir yakıt türü seçiniz!");
    }
 /**-------------------------------------------------------------------------------------------------------------------
 * switch - case
 * 
     switch(expression) {
    case x:
        // code block
        break;
    case y:
        // code block
        break;
    default:
        // code block
    }
    * The switch expression is evaluated once.
    * The value of the expression is compared with the values of each case.
    * If there is a match, the associated block of code is executed.
    * If there is no match, no code is executed.
 --------------------------------------------------------------------------------------------------------------------*/

    let sayi = prompt("Lütfen 1 ile 5 arasında bir sayı giriniz"); // String tipinde

    switch(sayi) // burası da string olmalı
    {
        case "1" :
            console.log("Girilen sayı 1'dir");
        break; 

         case "2" :
            console.log("Girilen sayı 2'dir");
        break;  

        case "3" :
            console.log("Girilen sayı 3'tür");
        break;  
        
        case "4" :
            console.log("Girilen sayı 4'tür");
        break

        case "5" :
            console.log("Girilen sayı 5'dir");
        break

        default:
            console.log("Girilen sayı 1 ila 5 arasında olmalıdır...");
            break;
    }

 /**-------------------------------------------------------------------------------------------------------------------
 * ATM Uugulaması
 
    1- Bakiye Görüntüleme
    2- Para Çekme
    3- Para Yatırma
    4- Çıkış
 --------------------------------------------------------------------------------------------------------------------*/

    let balance = 1000;

    let text = "1-Bakiye Görüntüleme"+ newLine
    + "2- PAra Çekme" + newLine
    + "3- Para Yatırma" + newLine
    + "4- Çıkış" + newLine
    + "Lütfen bir değer seçiniz..";

    let choose = promt(text);
    switch(choose)
    {
        case "1" :
            alert("Bakiyeniz : " + balance );
            break;

        case "2" :
            let  cekilecekTutar = Number(prompt("Çekmek istediğiniz tutarı giriniz: "));  
            if(cekilecekTutar < balance){
                balance = balance - cekilecekTutar;
                alert( "Kalan bakiye : " + balance);

            }else{
                alert("Bakiyenizden fazla para çekemezsiniz!" + newLine
                    + "Bakiyeniz: " + balance + " " + "Çekilecek Tutar: " + cekilecekTutar);

            }
            break;

            case "3" :
                let yatirilacakTutar = Number(prompt("Yatırılacak tutarı giriniz: "));
                balance = balance + yatirilacakTutar;
                alert("Güncel bakiyeniz:" + balance);
                break;

            case "4" :
                alert("Sistemden çıkış yapılmıştır...");

            default :   
            alert("Lütfen 1 ile 4 arasında değer giriniz..");
            break;
    }



