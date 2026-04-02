 /*------------------------------------------------------------------------------------------------------------------
 //? STATIC KEYWORD

 - Bir sınıfın özelliklerini kullanabilmek için bu sınıftan nesne üretilmesi gerekir.
 - Java da olduğu gibi ctor tanımlanmasa bile default ctor oluşur.
 //* Static olarak tanımlı değilse : NESNE üzerinden erişim
 -------------------------------------------------------------------------------------------------------------------*/ 


 class Matematik {
    topla(a,b){
        console.log(a+b);
    }
    cıkar(a,b){
        console.log(a-b);
    }
    carp(a,b){
        console.log(a*b);
    }
    bol(a,b){
        console.log(a/b);
    }
 }
 const matematik = new Matematik();
 matematik.topla(10,5);
 matematik.carp(5,7);






 /*------------------------------------------------------------------------------------------------------------------
 - bir sınıfın içerisindeki özellik static olarak tanımlanmıssa nesne uzerınden erişilemez. Sınıf üzerinden erişilir.
 //* Static ise CLASS ismi ile erişilir.
 - Bir şey staticse (özellik) CLASS' a özgüdür. Değilse nesneye özgüdür.
 - Genenlde utility paketler altında kullanılır. staticler gercek hayatta yardımcı metod olarak kullanılır.
 - değişkenler de static olarak tanımlanabilir.
 -------------------------------------------------------------------------------------------------------------------*/ 

 class Matematik {
   static topla(a,b){
        console.log(a+b);
    }
   static cıkar(a,b){
        console.log(a-b);
    }
    static carp(a,b){
        console.log(a*b);
    }
   static  bol(a,b){
        console.log(a/b);
    }
 }

 Matematik.topla(10,5);










  