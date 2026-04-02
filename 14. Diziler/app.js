
 /**-------------------------------------------------------------------------------------------------------------------
 * ? DİZİLER
 * Diziler bir değişkende birden fazla değer tutabilen değişken türüdür.
 *  diziler birden fazla değeri bir değişkende depolamak için kullanılır.
 *  var liste = [];
 * Dizi içersinde elemanların türleri aynı olmaz zorunda değil. Farklı olablir.
 --------------------------------------------------------------------------------------------------------------------*/

   //   let = ["Elma", "Armut", "Portakal"];

 /**-------------------------------------------------------------------------------------------------------------------
 * index = 0 dan başlar.
 * ArrayIndexOutOFBoundException : index olmadığında böyle bir hata vermiyor. undefined döner.
 --------------------------------------------------------------------------------------------------------------------*/


   //  let sayilar = [0,1,2,3,4,5,6,7,"Çağla",8,9, "Onur"];

   //  console.log(dayilar[6]);

   //  sayilar[10] = "Mehmet";
   //  console.log(sayilar[10]);

 /**-------------------------------------------------------------------------------------------------------------------
 * İnceleyınız
 --------------------------------------------------------------------------------------------------------------------*/


   //  let isimler = ["Enes", "Kübra", "Çağla", "Onur"];
   //  isimler[2] = "Yakup";
   //  console.log(isimler[3]);
   //  console.log(isimler);


 /**-------------------------------------------------------------------------------------------------------------------
 * İnceleyınız
 --------------------------------------------------------------------------------------------------------------------*/


   //  let karisikDizi = [1, "Çağla", 5.7, true, null, undefined];
   //  console.log(karisikDizi[2]);

 /**-------------------------------------------------------------------------------------------------------------------
 * let dizi1 = []; --> boş dizi tanımlanabilir
 * let dizi2 = new Array(); şeklindede dizi tanımlanabilir. Nesne tanımlayarak oluşturuluyor. Çok tavsiye edilmez.Arrayler 
 * object verş tipidir.
 --------------------------------------------------------------------------------------------------------------------*/


   //  dizi1[0] = "Çağla";
   //  dizi1[1] = "Onur";

   //  dizi2[0] = "onur";
   //  dizi2[1] = "çağla";
   //  console.log(typeof dizi2);


 /**-------------------------------------------------------------------------------------------------------------------
 * TODO:.FOREACH Döngüsü
 * dizileri dolaşmak için kullanılır.
 --------------------------------------------------------------------------------------------------------------------*/

 //  let isimler = ["Enes", "Yakup", "Onur", "Çağla", "Ayşenur", "Adem"];

 //  isimler.forEach(function(isim){
 //     console.log(isim);
 
 //  });


 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: Dizinin Metodlrı

 * * push : dizinin sonuna eleman ekler, ayrıca dizinin uzunluğunu döner.
 * * unshift : dizinin başına eleman ekler, eleman sayısını geri döner.
 * 
 * * pop : dizinin sonundan eleman siler, eleman sayısını döner.
 * * shift : dizinin başından eleman siler, eleman sayısını döner.
 * 
 * * splice(index, incdex) : eleman eklemek ve silmek için kullanılır.
 * 
 * * toString : diziyi stringe çevirebiliriz.
 * * join : diziyi stringe çevirir. Farkı ise araya eleman ekleyebiliriz.
 * 
 * * concat : dizileri birleştirmek çin kullanılır.
 * * slice(dilimlemek) : diziyi istenilen yerden bölüp yeni bir dizi oluşturur.
 * * length : dizinin uzunluğunu verir.
 * * reverse : dizinin elemanlarını ters çevirmek.
 * * split(bölmek) : belirli bir ifadeye göre bölüp diziye çevirmek.
 * * indexOf : elemanın index numarasını verir. --> -1, 0, 1 döner
 * * includes : verilen elemanı içeriyor mu ona bakar. --> true false doner
 --------------------------------------------------------------------------------------------------------------------*/

 //  let arabalar = ["bmv", "toyota", "renault", "mercedes", "porsche"];

 //? PUSH METODU
 //  console.log(arabalar.length);
 //  let diziUzunluk = arabalar.push("opel");
 //  console.log(arabalar);

 //  console.log(diziUzunluk);

 // ? UNSHIFT METODU
 // arabalar.unshift("hundai");
 // console.log(arabalar);


 // ? POP METODU

 // let silinenEleman = arabalar.pop();
 // console.log(arabalar);
 // console.log(silinenEleman);

 // ? SHIFT METOD

 //  let silinenEleman = arabalar.shift();
 //  console.log(arabalar);
 //  console.log(silinenEleman);

 // ? SPLICE METOD
 //console.log(arabalar);
 //arabalar.splice(0, 0, "hundai"); //hangi index e eleman eklıyoruz. 0. index başlangıç , 0. indexe ekle, hundai
 //console.log(arabalar);


 // arabalar.splice(1, 2); //1. ındexten başla 2 tane eleman sil için de kullanılabilir.


   // arabalar.splice(2, 2, "hundai"); // 2. ındekten sonrakı 2 elemanı sıl yerıne hundai ekle
   // arabalar.toString();
   // console.log(arabalar);

 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: 1. Ürün arama uygulamasını inceleyiniz.
 --------------------------------------------------------------------------------------------------------------------*/
      let urun1 = {
      isim : "ACER Swift",
      kategori : "Teknoloji",
      fiyat : 6.219

   }
      let urun2 = {
      isim : "ACER Nitro 5",
      kategori : "Teknoloji",
      fiyat : 15.475

   }

      let urun3 = {
      isim : "ACER Gaming",
      kategori : "Teknoloji",
      fiyat : 13.999

   }
      let urun4 = {
      isim : "Lenovo V15",
      kategori : "Teknoloji",
      fiyat : 10.999

   }
      let urun5 = {
      isim : "Lenovo V14",
      kategori : "Teknoloji",
      fiyat : 4.399

   }
      let urun6 = {
      isim : "Lenovo Ideaped",
      kategori : "Teknoloji",
      fiyat : 4.510

   }

   let urunler = [urun1,urun2,urun3,urun4,urun5,urun6];
   let filtreliUrunler = [];

   let kullaniciUrunIsmi = prompt("Bir ürün ismi giriniz: ");

   filtreliUrunleriDoldur(urunler);
   filtreliUrunleriYazdir(filtreliUrunler);

   function filtreliUrunleriDoldur(urunler){
         urunler.forEach(function(urun){ //gelen herbir urun yakalanıyor
      if(urun.isim.toUpperCase().includes(kullaniciUrunIsmi.toUpperCase(),0)){
         filtreliUrunler.push(urun);
      }
   });

   }

   function filtreliUrunleriYazdir(urunler){
      urunler.forEach(function(urun){
         console.log("------------------------------------------------------");
         console.log("|" + urun.isim + "|" + urun.fiyat + "|" + urun.kategori); 
         console.log("------------------------------------------------------");

      });
   }



















