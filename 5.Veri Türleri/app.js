/*
 ? Veri Tipleri

 1- String
 2- Number
 2.1 - BigInt
 3- Boolean
 4- Null
 5-Symbol
 6- Undefined --> 1-6 Buraya kadar olanlar primitive türlerdir. Symbol ve BigInt' te vardır.
 7- Object
 8- Function
 9- Array  --> Dizidir, Object olarak geçer. --> 7-12 Referance Typetır.
 10- Date
 11- Map
 12- Set 
 */


 // Primitive veri tipleri değer olarak saklanır.
 // Kopyalandığında adres değil değer kopyalanır.
 // Object, Array, Function → primitive DEĞİL.
 // 	•	Non-Primitive Types
 //	•	Reference Data Types
 //	•	Object Types
 // 🔹 Primitive olmayan veri tiplerine Reference Types denir
 // 🔹 Object, Array, Function → reference tiptir
 // 🔹 Kopyalama sırasında değer değil adres kopyalanır
 // Object’ten türeyen Reference Type’lar
 // Bunların hepsi reference type ama Object’in özel türleridir:
 // 	•	Array
 // 	•	Function --> bu istisna olarak türü function' dır.
 // 	•	Date
 // 	•	Map
 // 	•	Set

 /*----------------------------------------------------------------------------------------------------------------------
 1 - String ifadeler "" ve '' içerisinde yazılır.
  - Eğer console da değişkenin tipini görmek istiyorsak
  - String "hakkınızda, Ad- Soyad, harf içeren yerlerde" Sting tipi kullanılır.
  - Sayıda kullanılabilir. Ama o sayı Java da ki gibi String olur.
 ----------------------------------------------------------------------------------------------------------------------*/

 let isim = "Çağla 30 küsür yaşında..";
 console.log(isim); 
 console.log(typeof isim);

 /*----------------------------------------------------------------------------------------------------------------------
 2- Number: Yazılan değer tırnaksız ise bu number dır. Sayılar için kullanılır.Ondaliklı sayılarda aynı şekilde Number tipindedir.
 - let sayi1 = E; bu hata verir.
 ----------------------------------------------------------------------------------------------------------------------*/

 let sayi1 = 10;

 console.log(sayi1);
 console.log(typeof sayi1);

 let sayi2 = 10.7;
 let sayi3 = 5.3;

 console.log(sayi2 + sayi3);

 /*----------------------------------------------------------------------------------------------------------------------
 - İki String yanyana toplanmaya çalışıldığında toplamaz, birleştirme işlemi yapar Java da olduğu gibi.
 ----------------------------------------------------------------------------------------------------------------------*/

 let a = "5";
 let b = "2";

 console.log(a + b); //7 vermez 52 verir. İki String i birleştirmiş olur.

 /*----------------------------------------------------------------------------------------------------------------------
 - Aşağıdaki kodda bir birleştirme işlemidir.
 - yas değişkeni number dır. 
 - String + Number --> Toplayamayacağı için birliştirme işlemi yapar.
 // *  Çıktı : Yaşınız : 23
 ----------------------------------------------------------------------------------------------------------------------*/

 let stringDegisken = "Yaşınız : ";
 let yas = 23;

 console.log(stringDegisken + yas);


 /*----------------------------------------------------------------------------------------------------------------------
 2.1- BigInt : Çok büyük sayılar
 - Sonuna n eklenir
 - number ile karıştırılamaz
 ----------------------------------------------------------------------------------------------------------------------*/

 let bigSayi = 12345678901234567890n; 

 /*----------------------------------------------------------------------------------------------------------------------
 3- boolean : TRUE ve FALSE' tan oluşur.
 ----------------------------------------------------------------------------------------------------------------------*/

 console.log(5 > 2);

 let a1 = 3;
 let b1 = 12;

 let sonuc = a1 + b1;
 console.log(sonuc > 18);

 /*----------------------------------------------------------------------------------------------------------------------
 4- Null
 - Başlangıç deeğri olarak kullanılabilir.
 - Daha sonra değişkenin içi doldurulabilir.
 ----------------------------------------------------------------------------------------------------------------------*/

 let c = null; // boş: içerisinde değer ataması yapılmamış. c nin içi şuan boş. 

 /*----------------------------------------------------------------------------------------------------------------------
 5- Symbol
 - Benzersiz (unique) değer
 - Aynı değişkenin değeri aynı olsa bile eşit olmaz
 - Symbol("a") === Symbol("a"); // false
 ----------------------------------------------------------------------------------------------------------------------*/

 let id1 = Symbol("id");


 /*----------------------------------------------------------------------------------------------------------------------
 5- Undifined
 - Anlam olarak da tanımlanmamıştır.
 - Değişkeni yaratıp, ilk değer oluşturmadan kullanıldığıgında çıktı olarak undifined verilir.
 ----------------------------------------------------------------------------------------------------------------------*/

 let s;

 console.log(s);  // undfined' dır.
 console.log(typeof s);

 /*----------------------------------------------------------------------------------------------------------------------
 6- Object
 - Referance type tır.
 - let insan =  {
 // object veri tipinde olmuş olur
 // değerleri buraya yazılır
    
 }
 - Yukarıdaki gibi tanımlanır    
 - Aşağıdaki kodum çıktısı: 

 Object
 isim: "Çağla"
 soyisim: "Çakır"
 yas: 30
 [[Prototype]]: Object

 ----------------------------------------------------------------------------------------------------------------------*/
  

 let insan =  {
    isim : "Çağla",
    soyisim : "Çakır",
    yas : 30

 }

 console.log(insan); 
 console.log(typeof insan); // object


 /*----------------------------------------------------------------------------------------------------------------------
 7- Array 
 - Dizidir.
 - Object olarak geçer.
 - Aşağıdaki kodu çalıştırıp incele.
 ----------------------------------------------------------------------------------------------------------------------*/

 let rakamlar = [1,2,3,4,5];
 console.log(typeof rakamlar); // Çıktı: object

 /*----------------------------------------------------------------------------------------------------------------------
 8- Function
 -  function ı func adında bir değişkene atadık. 
 - func ın içindeki function ı çalıştırdık.
 - typeof u ile de türüne baktık.
 - Atama operatörünün sağında function koyduk. 
 ----------------------------------------------------------------------------------------------------------------------*/
    
    let func = function(){
        console.log("Merhaba");
    }

    func();
    console.log(typeof func); // function' dır.