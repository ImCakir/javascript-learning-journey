 /**-------------------------------------------------------------------------------------------------------------------
 // ? SESSION STORAGE KULLANIMI

  JavaScript’te tarayıcı içinde veri saklamamızı sağlayan yapıya Web Storage API denir.

 İki türü var:
	•	localStorage
	•	sessionStorage

 İkisi de:
	•	Key–value (anahtar–değer) mantığıyla çalışır
	•	Sadece string veri saklar
	•	Tarayıcıda saklanır (database değil)

  1️⃣ localStorage Nedir?

 👉 Kalıcı veri saklar.
	•	Tarayıcı kapansa bile silinmez.
	•	Bilgisayar kapansa bile kalır.
	•	Manuel silinene kadar durur.

 📌 Ne zaman kullanılır?
	•	Tema tercihi (dark mode)
	•	Kullanıcı adı hatırlama
	•	Dil seçimi  

    2️⃣ sessionStorage Nedir?

 👉 Geçici veri saklar.
	•	Sekme kapanınca silinir
	•	Yeni sekmede görünmez
	•	Aynı sekme içinde yenilesen bile silinmez.

    ** Session ve Local Storage window objesinin içerisindedir. Dolayısıyla window yazmadan erişim mümkün.
    ** var olan değer live server ın değeridir.
 --------------------------------------------------------------------------------------------------------------------*/
    console.log(window);

    // Değer Ekleme
    sessionStorage.setItem("350", "Çağla"); // key, value olarak çalışır
    sessionStorage.setItem("216", "Onur");
    sessionStrorage.setItem("154", "Ozcan");
    sessionStorage.setItem(522, 37); //olarak verilse de Stringdir


    //Değer Silme

    sessionStorage.removeItem("154"); // key vericez, değeri ile birlikte silinecek.


    // Değer Alma

    let value = sessionStorage.getItem("350"); // key alır, değeri varsa döner yoksa null döner. string | null
    console.log(value);

    let val = sessionStorage.getItem("700");
    if(val === null){
        console.log("Değer Bulunamadı");
    }else{
        console.log("Değer bulundu : ", value);
    }

    // Herşeyi silme (manuel olarak da silebiliriz.)

    sessionStroage.clear();

 /**-------------------------------------------------------------------------------------------------------------------
   // Session Storage - Array Yazdırma
 --------------------------------------------------------------------------------------------------------------------*/


   let names = ["Ali", "Ayşe", "Fatma", "Çağla", "Onur"];

   sessionStorage.setItem("names", names);

 //    let value2 =  sessionStorage.getItem("names");
 //    console.log(value2);
 //    console.log(typeof value2); // array vermesini bekliyoruz ancak string verir

   //Array gibi gelmesini istiyorsak;

   sessionStorage.setItem("names", JSON.stringify(names)); // diziymiş gibi kaydeder
   let value2 = JSON.parse(sessionStorage.getItem("names"));  // array e çevrilmiş şekilde almak için 
   value.forEach(function(name){
    console.log(name);
   })
   console.log(value2);



