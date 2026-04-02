 /**-------------------------------------------------------------------------------------------------------------------
 *  ? DATE KULLANIMI
 --------------------------------------------------------------------------------------------------------------------*/




    let tarih = new Date();
    console.log(window); //Date window içerisinde bak please
    console.log(typeof tarih.toString());
    console.log(tarih.toString());
    console.log(typeof tarih);
    console.log(tarih);


    console.log(tarih);
   // * GET(); Metodları
    console.log(tarih.getTime()); // tarihi milisanıye cinsinde verir
    console.log(tarih.getFullYear());
    console.log(tarih.getDay()); // günler 0 dan başlar. 0 : pazartesi
    console.log(tarih.getHours());
    console.log(tarih.getMilliseconds());
    console.log(tarih.getMinutes());
    console.log(tarih.getMonth() + 1); //Aylar 0'dan başlar. +1 yaparak da 1 den başlatabiliriz. 0 : ocak
    console.log(tarih.toLocaleDateString()); //GG.MM.YYYY
    console.log(tarih.toLocaleTimeString()); //hh:mm:ss
    console.log(tarih.toLocaleString()); // GG.MM.YYYY hh:mm:ss

   // * SET(); Metodları

    console.log(tarih);
    tarih.setHours(2);
    tarih.setDate(24);
    tarih.setMonth(11);
    tarih.setMinutes(50);
    tarih.setHours(tarih.getHours()+ 2); 
    console.log(tarih);


    let date = new Date(2021,2,3,14,50,50) // GG.MM.YYYY hh:mm:ss
    console.log("Manitayı kafeslediğim Tarih: " + date); 





























