// JS senkron bir programlama dilidir. :)

// Yukarıdan aşağıya doğru çalışır. Çalıştırıp gözlemleyiniz.

console.log("1");
console.log("2");
console.log("Çağla");


function selamla(){
    console.log("Selam");
}

// ? Js in asenkron çalışmasına sebebiyet veren durumlar: 
// ** 1.Timing : Zamansal fnx. hepsi asenkron çalışır. 
// ** 2.Event : Bir şey tetiklendiği durumlarda asenkron çalışır.
// ** 3.Http İsteklerinde : Uygulama ara ara servise gidicek ve ordan veri çekicek. Bu istekler atıldığında cevap beklerken
// asenkron çalışır. 
// asenkorun çalışır.
// WEB API tarafında yönetilen her şey asenkron çalışır. bkz: developer.mozilla.org/en-US/docs/Web/API

// Aşağıdaki örneği inceleyiniz. Aşağıda olan şudur; ince Çağla yazacak. 26. satır 1. sn bekleyecek. Çakır yazıcak. 1 sm.
// dolduktan sonra Süre doldu ve çalıştı.. yazısını görmüş olacağız. :) 
// Çıktı: ÇAğla
//.       ÇAkır
//.       Süre doldu ve çalıştı.. Sıryla yukarıdan aşağıya çalışma olmadı.

console.log("Çağla");

setTimeout(() => {
    console.log("Süre doldu ve çalıştı...");

}, 1000);

console.log("Çakır");

// Asenkron olmayan kodlar asenkron olan metodların çalışmasını beklemicek. Beklenilen süreye göre çalışılmış oldu.senkron
// çalışan asenkron çalışanı beklemez. Onları atlar , asenkron olanalrı kenara atar, senkron olanalr çalıştıktan sonra
// asenkron olanları çalıştırır. Zamansal mantık sırası göre çalışırlar.

console.log("Çağla"); //--> çalıştı

setTimeout(() => {
    console.log("1000 ms. bekledi ve çalıştı..."); // *, *' lı olan asenkron kodlar kendı aralarında zamansal olarak yarısır 
    // ve o sıraya göre işlemler yapılır. 

}, 1000);

setTimeout(() => {
    console.log("S00 ms. bekledi ve çalıştı.."); // *
}, 500);
setTimeout(() => {
    console.log("750 ms. bekledi ve çalıştı.."); // *

}, 750);

console.log("Çakır"); //---> çalıştı

/*------------------------------------------------------------------------------------------------------------------
JavaScript’te “asenkron problemler” dediğimiz şey, genelde işlerin beklediğin sırada tamamlanmaması yüzünden çıkan 
sorunlardır.

En yaygın olanları bunlar:

1. Sıra problemi

Kod yukarıdan aşağı gider ama asenkron işlem geç biter.
Örneği inceleyiniz.
-------------------------------------------------------------------------------------------------------------------*/


console.log("1")

setTimeout(() => {
  console.log("2")
}, 1000)

console.log("3")
/*--------------------------------------------------------------------------------------------------------------------
Beklenen gibi değil, çıktı: 
1
3
2
Yani problem:
“Ben önce bu bitsin, sonra öbürü çalışsın” isteğinin bozulması.
--------------------------------------------------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------------------------------------------------

2. Veri gelmeden kullanma problemi

Mesela API’den veri çekiyorsun ama veri daha gelmeden kullanmaya çalışıyorsun
---------------------------------------------------------------------------------------------------------------------*/

let kullanici;

fetch("url")
  .then(response => response.json())
  .then(data => {
    kullanici = data;
  });

console.log(kullanici);
/*-------------------------------------------------------------------------------------------------------------------
Burada console.log(kullanici) büyük ihtimalle undefined verir.
Çünkü veri henüz gelmemiştir.
--------------------------------------------------------------------------------------------------------------------*/
/*--------------------------------------------------------------------------------------------------------------------
3. Callback hell

Asenkron işlemleri callback içine callback yazarak yapınca kod çok iç içe olur.
---------------------------------------------------------------------------------------------------------------------*/

birinciIslem(() => {
  ikinciIslem(() => {
    ucuncuIslem(() => {
      dorduncuIslem(() => {
        console.log("Bitti");
      });
    });
  });
});

/*-------------------------------------------------------------------------------------------------------------------
Bu yapı:
	•	okumayı zorlaştırır
	•	hata ayıklamayı zorlaştırır
	•	kodu bakımsız hale getirir
--------------------------------------------------------------------------------------------------------------------*/
/*-------------------------------------------------------------------------------------------------------------------
4. Hata yakalama problemi

Asenkron yapılarda hata bazen normal try-catch ile yakalanmaz.

Özellikle callback kullanırken bu karışır.
Promise ve async/await burada daha düzenlidir.

⸻

5. Race condition

İki asenkron işlem yarışır ve hangisi önce biterse sonucu o etkiler.

Mesela kullanıcı iki kere hızlıca arama yapar:
	•	ilk istek geç gider
	•	ikinci istek hızlı gelir
	•	ama sonra ilk istek geç de olsa dönüp ekranı eski veriyle doldurur

Yani yanlış veri ekranda kalabilir.

⸻

6. Beklenmeyen zamanlama sorunları

Bir değişkenin ne zaman değiştiği karışabilir.

Mesela:
	•	butona basıldı
	•	istek gönderildi
	•	kullanıcı başka işlem yaptı
	•	eski işlem sonradan dönüp yeni durumu bozdu

Bu özellikle arayüz tarafında çok olur.

⸻

7. Promise zincirlerinin karışması

Çok fazla .then() kullanılırsa kod yine karışabilir.

--------------------------------------------------------------------------------------------------------------------*/
fetch(url)
  .then(res => res.json())
  .then(data => {
    return başkaIslem(data);
  })
  .then(sonuc => {
    return başkaBirIslem(sonuc);
  })
  .then(finalData => {
    console.log(finalData);
  });
 /* ----------------------------------------------------------------------------------------------------------------  
  Bu callback hell kadar kötü değil ama büyüyünce yine zorlaşır.


 8. Unhandled promise rejection

 Bir Promise hata verir ama sen catch yazmazsan uygulama sorun çıkarabilir.
 Promise.reject("Hata");

 Bunu yakalamazsan problem olur.

  ⸻

 9. Aynı veriye aynı anda erişim

 Birden fazla asenkron işlem aynı veriyi değiştirirse tutarsızlık olabilir.

  Mesela:
	•	biri sepeti güncelliyor
	•	diğeri toplam fiyatı hesaplıyor
	•	biri eski veriyle çalışıyor

 Bu da yanlış sonuç üretir.

 ⸻

 En kısa özeti

 Asenkron problemlerin özü şudur:
	•	işler sırayla bitmeyebilir
	•	veri geç gelebilir
	•	hata kontrolü zorlaşabilir
	•	birden fazla işlem birbirini bozabilir
	•	kod karmaşıklaşabilir

 Bunları çözmek için ne kullanılır?

  Genelde:
	•	callback
	•	Promise
	•	async/await

 Ama bugün en temiz yöntem çoğu durumda async/await + try/catch.

 Bu problem nasıl çözülür?

 JavaScript’te temel 3 yöntem var:

 1. Callback
 2. Promise

 Asenkron işlemi daha düzenli yönetir.

 3. Async / Await

 En temiz ve en kolay yöntem budur.
--------------------------------------------------------------------------------------------------------------------*/