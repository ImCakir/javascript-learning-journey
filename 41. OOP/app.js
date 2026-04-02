 /*------------------------------------------------------------------------------------------------------------------
 //? OOP GİRİŞ?
 - Bir sınıftan nesne oluşturulduğunda derleyici ilk önce o sınıfın ctro una gider ve yapıalcak işleri yapar. ve geri
 gelir. oluşturulan insan nesnesini de atama operatoru ile insan1 e atıyr. insan1 artık nesne tutuyor.
 - Bir sınıf içerisinde özellikler olur.
 - ctor olur. Parametre geçilebilir.
 - functıonlar olur.
 -------------------------------------------------------------------------------------------------------------------*/ 

    class Insan{ // --> Nesne tanımı
        cunstructor(){ // --> yapıcı metod
            console.log("Yapıcı metod çalıştı")
        }
    }

    const insan1 = new Insan();
     //Nesne oluşturmak

 /*------------------------------------------------------------------------------------------------------------------
 * Nesne oluştururken ctor kullanarak sınıf ıcerısındekı ozellıklere değer ataması yapıldı.
  - Her nesne kendine özgüdür. her biri kendi referansını tutar. insan2 ve insan3 un birbirinden haberi yoktur.
  - Birbirleriylr hiçbir bağı yoktur.

 -------------------------------------------------------------------------------------------------------------------*/ 



    class Insan{ 
        constructor(isim, soyisim, yas, maas){ 
            // özellik tanımı. this: bu sınıf içerisinde isim,soyisim,maas adında 4 değişken tanımlı.
            debugger
           this.isim = isim;
           this.soyisim = soyisim;
           this.yas = yas;
           this.maas = maas;            
        }
        // Functionlar bu alana yazılır

        bilgileriGoster(){
            debugger
            console.log(
                `İsim : ${this.isim}
                 Soyisim : ${this.soyisim} 
                 Yaş : ${this.yas} 
                 Maas : ${this.maas}`
                )
        }
    }

    const insan2 = new Insan("Çağla", "Çakır", 28,10000);
    const insan3 = new Insan("Onur", "Özcan", 23, 10000);
    insan2.bilgileriGoster();
    insan3.bilgileriGoster();

    console.log(insan2.isim); // sadece tek bır değere de erişebilirim. Referans uzerınden bir özelliğe eriştik.
    



 /*--------------------------------------------------------------------------------------------------------------------
 //* Bir sınıfın içindeki özelliklere, ctor una, ve functionlarına erişmek için  o  sınıftan nesne oluşturulması gerekir.
  Nesne oluşturma "new " ile oluşturulur. O nesneyi tutan değişkene de referans denir.
 ----------------------------------------------------------------------------------------------------------------------*/ 
 