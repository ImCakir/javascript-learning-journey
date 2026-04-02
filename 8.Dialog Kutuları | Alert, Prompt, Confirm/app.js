
 // ? DİALOG KUTULARI 
 // - Alert
 // - Prompt
 // - Confirm
 /**-------------------------------------------------------------------------------------------------------------------
 * -- Hepsi window objesinden geliyor. Aşağıdaki kodu çalıştırarak gözleyebilirsiniz.
 --------------------------------------------------------------------------------------------------------------------*/

    console.log(window);

    
 /**-------------------------------------------------------------------------------------------------------------------
 *  alert() | Bu üçü window objesi içerisinde olduğundan direkt alert(); olarak kullanılabilir.
 *  window.alert(); şeklinde kullanılmaya gerek yoktur. Diğerleri içinde aynı durum mevcut.
 *  alert() parametre olarak bir mesaj ister.
 * pop-up da kullanıcıya mesaj vermek amacıyla kullanılır...
 --------------------------------------------------------------------------------------------------------------------*/

    alert("<3 <3 <3 Manita seni çok seviyorum <3 <3 <3");

 /**-------------------------------------------------------------------------------------------------------------------
 * promt(); 
 * Kullanıcıdan değer almayı sağlar.
 * Java'daki Scanner.nextLine() gibi bir işlevi vardır.
 * Bir mesaj alır, girilen değer de string olarak geri döner.
 * Bunu yakalamak içinde let isim isminde bir değişkene attık.
 * ! Kullanıcıdan alınan değerlerin tipleri HER ZAMAN STRING dir.
 --------------------------------------------------------------------------------------------------------------------*/    

   // ** let isim = prompt("İsminizi Giriniz: ");
   // **  console.log(isim);
   

 /**-------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
 --------------------------------------------------------------------------------------------------------------------*/

    let isim = prompt("İsminizi Giriniz: ");
    let yas = prompt("Yaşınızı Giriniz: ");
    console.log("İsminiz : " + isim);
    console.log("Yaşınız : " + yas);


 /**-------------------------------------------------------------------------------------------------------------------
 * Gelen değerlerin tiplerinin String olduğuna dikkat ediniz.
 * Ama bize String değilde number lazımsa, Tür Dönüşümü yapılabilir.
 * Bu kısım ileride ele alınacaktır.
 --------------------------------------------------------------------------------------------------------------------*/

    console.log(typeof isim);
    console.log(typeof yas);

 /**-------------------------------------------------------------------------------------------------------------------
 * confirm() : Mesaj alır boolean geri döner.
 --------------------------------------------------------------------------------------------------------------------*/ 
    // ** confirm("Silmek istediğinize emin misiniz ? ");

 /**-------------------------------------------------------------------------------------------------------------------
 * pop-up kutusunda Evet ve İptal butonu var. Evet derserk ; True döner, İptal dersek False döner.
 * Aşağıdaki kodu çalıştırıp inceleyiniz.
 --------------------------------------------------------------------------------------------------------------------*/

    let sonuc = confirm("Silmek istediğinize emin misiniz ? ");
    console.log(sonuc);
