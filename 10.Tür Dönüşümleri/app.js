


  
 /**-------------------------------------------------------------------------------------------------------------------
    TÜR DÖNÜŞÜMLERİ

    strings, numbers, booleans, undefined, and null.
    object, function
 --------------------------------------------------------------------------------------------------------------------*/

 /** JavaScript ile verileri saklamak, veriler üzerinde hesaplamak yapmak için kullanılan veri türlerinin dönüşümü ile
 *  ilgili bilgiler yer alıyor.

 JavaScript tip dönüşümlerini otomatik olarak kendisi yapabileceği gibi Number ile number türüne, String ile string 
 türüne, Boolean ile boolean türüne dönüşüm yapılabilir.

 JavaScript değişken tipleri
 JavaScript’te değer saklanabilen 5 değişken türü vardır.

 string
 number
 boolean
 object
 function
 JavaScript’te 3 farklı nesne türü vardır.

 Object
 Date
 Array
 JavaScript’te değer içermeyen 2 değişken türü vardır.

 null
 undefined
 JavaScript typeof operatörü

  ----------------------------------------------------------------------------------------------------------------------*/
 /**-------------------------------------------------------------------------------------------------------------------
 - String ile bir int değer toplanamaz. + birleştirme işlemi yapar sonuc 510 olur. 
 --------------------------------------------------------------------------------------------------------------------*/
   let a = 5;
   let b ="10";
   console.log(a+b); 
 /**-------------------------------------------------------------------------------------------------------------------
 - //! String veri tipinden number veri tipine dönüşüm iki şekilde olur:
   1. Number sınıfının constructor'ını kullanaral --> Number() aldığı değeri number olarak geri döner
 --------------------------------------------------------------------------------------------------------------------*/
   let c = Number(b);
   console.log(typeof c);
   console.log(a + c); // -> Sonuc number olur

 /**-------------------------------------------------------------------------------------------------------------------
    Değişken tanımlanırken de dönüşümü gerçekleştirebiliz.
 --------------------------------------------------------------------------------------------------------------------*/
   let a1 = 5;
   let b1 = Number("10");
   console.log(a1 + b1); //* Çıktı : 15

 /**-------------------------------------------------------------------------------------------------------------------
   2. parseInt() ve parseFloat(ondalıklı sayıya dönüştürür) fonksiyonunu kullanrak String <--> int dönüşümü olur. Bu 
   fonksiyon window objesinde bulunan bir fonksiyondur. 
   console.log(window); ile check edebilirsin.
   Kodları çalışıp test edin.
 --------------------------------------------------------------------------------------------------------------------*/
   let c1 = 8;
   let d = parseInt("12");
   console.log(c1 + d); //* Çıktı: 20
 /**-------------------------------------------------------------------------------------------------------------------
 - parseFloat(); için typeof ile tür kontrolü yapıldığında number verir. Tüm sayısal tipler number altındadır.Yani int
 de olsa ondalıklı da olsa tür kontrolünde her zaman number verir.
 - let d1 = parseFloat("12.5"); --> Bu kısmı parseInt("12.5"); olarak verseydik çıktısı: 12 olurdu
 --------------------------------------------------------------------------------------------------------------------*/
   let c2 = 8;
   let d1 = parseFloat("12.5");
   console.log(d1); //* Çıktı: 12.5
   console.log(typeof d1); //* Çıktı : number 
 /**-------------------------------------------------------------------------------------------------------------------
   Aşağıdaki dönüşüm yapılamaz.  NaN : Not a Number hatası alınır. Bir sayı değildir.
 --------------------------------------------------------------------------------------------------------------------*/
   let y = Number("E");
   console.log(y); // ?  NaN : Not a Number hatası alınır. Bir sayı değildir.
 /**-------------------------------------------------------------------------------------------------------------------
   // ! Number türünden String tipine dönüşüm
   - 1. String() 'in ctor u ile yapılabilir. Aldığı herhangi bir değeri String olarak geri döndürür.
 --------------------------------------------------------------------------------------------------------------------*/
   let x = String(55);
   console.log(typeof x); //* Çıktı : String
   console.log(x); //* çıktı : 55

 /**-------------------------------------------------------------------------------------------------------------------
 - 2. toString(); fonksiyonu kullanılarak da dönüşüm gerçekleşebilir. Kullanımı için örneği inceleyiniz.
 --------------------------------------------------------------------------------------------------------------------*/

   let x1 = (55).toString();
   console.log(typeof x); //* Çıktı : String
   console.log(x); //* çıktı : 55
 /**-------------------------------------------------------------------------------------------------------------------
 * Boolean'dan String'e dönüşüm mevcut.
 --------------------------------------------------------------------------------------------------------------------*/
   let sonuc = String(true);
   console.log(typeof sonuc); //* Çıktı : String
   console.log(sonuc); //* çıktı : true. Türü boolean değildir Stringdir.


 /**-------------------------------------------------------------------------------------------------------------------
 - arrayLer String türüne dönüştürülebilir.
 --------------------------------------------------------------------------------------------------------------------*/
   // let rakamlar = [1, 2, 3, 4];
   // console.log(typeof rakamlar); //* Çıktı: object

   let rakamlar = String([1, 2, 3, 4]);
   console.log(typeof rakamlar);
   console.log(rakamlar);
 /**-------------------------------------------------------------------------------------------------------------------
 - arrayLer Number türüne dönüştürüldüğünde NaN hatası alınır.
 --------------------------------------------------------------------------------------------------------------------*/
   // let sayılar = [1, 2, 3, 4];
   // console.log(typeof rakamlar); //* Çıktı: object

   let sayılar = Number([1, 2, 3, 4]);
   console.log(typeof sayılar); 
   console.log(sayılar); //? NaN