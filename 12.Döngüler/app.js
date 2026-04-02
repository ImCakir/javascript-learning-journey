 /*
   ? DÖNGÜLLER
    1- FOR ---> Kullanılır
    2- WHILE ---> Kullanılır.
    3- DO-WHILE ---> Çok kullanılmaz
    4- FOREACH ---> Dizilerde kullanılır.Daha sonra detaylandırılacak.
 */

 /**-------------------------------------------------------------------------------------------------------------------
 * ! For Döngüsü
 *  for(degişken; koşul; arttırma-azaltma){
        //kodlar
  * }
  --------------------------------------------------------------------------------------------------------------------*/
    for(let i = 1; i <= 10; i++){
        console.log(i);
    }

 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: 1' den 10' a kadar olan çiftleri yazdıralım.
 --------------------------------------------------------------------------------------------------------------------*/
 
 for(let i = 0; i <= 10; i = i + 2){
    console.log(i);
 }
 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: 1' den 10' a kadar olan tekleri yazdıralım.
 --------------------------------------------------------------------------------------------------------------------*/
  for(let i = 1; i <= 10; i = i + 2){
    console.log(i);
 }
 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: Teklerde Onur Çiftlerde Çağla yazdıran kodu yazınız.
 --------------------------------------------------------------------------------------------------------------------*/

    for(let i = 1; i <= 10; i++){
        if(i%2==1){
            console.log("Onur");
        }else{
            console.log("Çağla");
        }
    }
 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: 50' den 1 e kadar gidelim ve toplamlarını yazdıran programı yazınız.
 --------------------------------------------------------------------------------------------------------------------*/
  let toplam = 0; 
 for(let i = 50; i >= 1; i--){
        toplam += i;
        console.log(i);

    }
    console.log("Toplam: " , toplam);
 /**-------------------------------------------------------------------------------------------------------------------
 *  ! While Döngüsü
 *  while(koşul){
    //kodlar


    //sayacın değerini artır
 }

 Aşağıdakı kod sonsuz dongudur.
    let sayac = 1;

     while(sayac<=10){
       console.log(sayac);
     }
      * bir sayaç eklenerek sonsuz dongu oluşmasının onune geçilebilir. 
 --------------------------------------------------------------------------------------------------------------------*/
    let sayac = 1;

    while(sayac<=10){
        console.log(sayac);
        sayac++;
    }

 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: Teklerde Onur Çiftleri/tekleri yazdıran programı yazınız.
 --------------------------------------------------------------------------------------------------------------------*/
    let count = 0;
    while(count<=10){
        if(count%2==1){
            console.log(count);
        }
        sayac++;
    }


 /**-------------------------------------------------------------------------------------------------------------------
 * while(true) dongulerı break ıle kullanılır.
 * TODO: 1' den 10 a kadar yazdırcam ama 7 den sonrasını yazdırsın ıstemıyorum.
 --------------------------------------------------------------------------------------------------------------------*/

 let sayac1 = 1;
 while(true){
    console.log(sayac1);
    if(sayac1 == 7){
        break;
    }
    sayac++;
 }

 /**-------------------------------------------------------------------------------------------------------------------
 * ! do-while Döngüsü
   do{
    //Kodlar

   }while(koşul);
   ** Derleyici yukarıdan aşağı doğru çalıştığı için bu döngü koşul ne olursa olsun bir kere çalışır. koşulu gördüğünde 
   **koşul true ise tekrar döner false ise tekrar donmeden donguden çıkar.
   ** while döngüsünde , koşul başta olduğu için hiç döngüye girmeden çıkar, ama do-while da koşul altta olduğu için koşu
   ** lu görene kadar her türlü bir kere çalışır. İki döngü arasında başka hiçbir fark yoktur. 
 --------------------------------------------------------------------------------------------------------------------*/
    let sayac2 = 1;
    do{
        console.log(sayac2);
        sayac2++;

    }while(sayac2<=10);




 /**-------------------------------------------------------------------------------------------------------------------
 *  TODO: Aşağıdaki örneği inveleyiniz.
 --------------------------------------------------------------------------------------------------------------------*/
    let age = 23;
    do{
        console.log("Ehliyeti alabilirsiniz..");


    }while(yas>=25);

 /**-------------------------------------------------------------------------------------------------------------------
 * TODO:  1 den 20 ye kadar olan tek sayıların toplamını bulalım.
 --------------------------------------------------------------------------------------------------------------------*/
    let sayac3 = 1;
    let sum = 0;
    do{
        if(sayac3%2==1){
            sum+=sayac3;
        }
        sayac3;
    }while(sayac3<=20);
    console.log("Toplam : ", sum);

 /**-------------------------------------------------------------------------------------------------------------------
 *  TODO: 1' den 10' a kadar sayıları yazdıralım 8' e geldiğimizde donguden çıkalım.
 --------------------------------------------------------------------------------------------------------------------*/

 let sayac4 = 1;
  while(true){
    console.log(sayac4);
    if(sayac4 == 10){
        break;
    }
    sayac++;
 }



 /**-------------------------------------------------------------------------------------------------------------------
 **  break - continue
 * break : bildiğimiz break. Döngüyü kırar atar. Döngüden çıkar. yukarıdaki örneği inceliyiniz. Döngüyü tamamen kırar
 * contınue : Döngünün sadece o adımını kırar. Bir kere kırar ve devam eder. 8 hariç diğerlerinı yazdırmak istiyorum : 
 * 1, 2, 3, 4, 5, 6, 7, 9, 10
 --------------------------------------------------------------------------------------------------------------------*/
 let count1 = 0;
 while(count1<=10){
    count1++;
    if(count1>10){ // 10 dan büyükse döngüden komple çıkar.
        break;
    }
    console.log(count1);
    if(count1==8){ //8 i atlar ve devam eder döngüye, contınue'nun altındaki bloklara inmez
       
        continue;
    }
       console.log(count1);
 }

 /**-------------------------------------------------------------------------------------------------------------------
 *  TODO: Çarpım tablosunu yazınız. (Bildiğimiz içiçe döngüdür..)
 * İçerideki döndü tamamlanmadan dıştaki döngü 2. adıma geçmez.
 * 1x1=1
 * 1x2=2
 * 1x3=3
 *   .
 *   .
 *   .
 *   .
 * 
 --------------------------------------------------------------------------------------------------------------------*/

 for(let i = 1; i<=10; i++){
    for(let j=1; i<=10; j++){
        console.log(i + "x" + j + "=" + (i*j));
    }
    console.log("--------------------------------------");
 }






 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: Asal sayı bulma uygulaması.
   - Math.floor(7.9) :  7' ye yuvarlar.
   - Girilen sayının yarısına kadar döngüye sokuyoruz.

 --------------------------------------------------------------------------------------------------------------------*/

    let sayi = Number(prompt("Lütfen bir sayı giriniz :"));
    let sonuc = true;
    for(let i=2; i<=Math.floor(sayi/2) ; i++){
        if(sayi%i==0){
            sonuc=false;
            break;
        }
    }
    if(sonuc){
        alert(sayi + " asaldır.");

    }else{
        alert(sayi +" asal değildir!");
    }
 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: Faktöriyel hesaplama.
 --------------------------------------------------------------------------------------------------------------------*/
    let sayi1 = Number(prompt("Bir sayı giriniz"));
    let carpim=1;

    for(let i = 1; i <= sayi; i++){
        carpim=carpim*i;
    }
    alert("Sonuç :" + carpim);

 /**-------------------------------------------------------------------------------------------------------------------
 *  TODO: Armstrong bulma. Bir sayının rakamlarını küpünün toplamı kendisini veriyorsa armstrong dur.
 * Döngü girilen sayının basamak sayısı kadar olcak.
 * 153 | 370 | 407
 * 153 = 1*1*1 + 5*5*5 + 3*3*3
 * String in metodlarını kullanabilmek için aldığımız sayıyı Number' a çevirmiyoruz.
 --------------------------------------------------------------------------------------------------------------------*/
     let sayi3 = prompt("Sayı giriniz");
     let total = 0;
     for(let i = 0; i < sayi.length; i++){
        let rakam = sayi.charAt(i);
        total += rakam * rakam * rakam; //Burada JavaScript otomatik tip dönüşümü yapar (type coercion)
        sayi.chatAt()
     }
     if(Number(sayi) == toplam){
        alert("Armstrong sayısıdr :) ");

     }else{
        alert("Armstrong sayısı değildir");
     }



