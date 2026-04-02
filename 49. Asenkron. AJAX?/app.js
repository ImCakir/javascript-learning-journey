 // AJAX = Asynchronous Js And XML
 // AJAX is not a programing language.
 //Sunucudan bir istek atıp veri almak için kullanılır.
 // Bir butona basıldığında bir server a gidiyoruz. Server a götüren sey ajax.SErverdan kullanıcıları,personellerı alıp 
 // tarayıcıya geri veriyoruz. Tarayocı- Servis arasındaki köprüdür.Katman.


 /**
  * AJAX = Asynchronous JavaScript And XML

  Ama günümüzde çoğunlukla JSON kullanıyoruz, XML artık çok yaygın değil.

 Ne işe yarar?
	•	Sayfa yenilenmeden sunucudan veri almak veya sunucuya veri göndermek
	•	Dinamik içerik oluşturmak

 Örnekler:
	•	Instagram feed yüklemesi
	•	Yorum ekleme
	•	Ürün listesi

    XMLHttpRequest (AJAX’ın temel objesi)

AJAX için klasik yöntem XMLHttpRequest objesidir.
  const xhr = new XMLHttpRequest();
  Bu obje bize şunları sağlar:
	•	sunucuya istek atmak
	•	cevap almak
	•	durumu kontrol etmek



    onreadystatechange

Bu, her readyState değiştiğinde çalışacak fonksiyondur.
xhr.onreadystatechange = function() {
  console.log(xhr.readyState);
}

readyState

readyState sayfada istek durumunu gösterir. 5 aşaması var:

readyState         Açıklama
    0               UNSENT → xhr open() çağrılmadı
    1               OPENED → open() çağrıldı
    2               HEADERS_RECEIVED → send() çağrıldı, headers geldi
    3               LOADING → veri geliyor (partial)
    4               DONE → tamamlandı, veri hazır

    status ve statusText

 Sunucudan gelen HTTP durum kodu:
	•	status → sayısal kod (200, 404, 500)
	•	statusText → açıklama (“OK”, “Not Found”, “Internal Server Error”)

 Örnek:
    xhr.status       // 200
    xhr.statusText   // "OK".
    
    
     Örnek: Basit GET isteği
  */
const xhr = new XMLHttpRequest();

// 1️⃣ open ile isteği hazırla
xhr.open("GET", "https://jsonplaceholder.typicode.com/users", true);

// 2️⃣ onreadystatechange ile kontrol et
xhr.onreadystatechange = function() {
  if(xhr.readyState === 4) { // DONE
    if(xhr.status === 200) {  // OK
      const data = JSON.parse(xhr.responseText);
      console.log(data);
    } else {
      console.log("Hata:", xhr.status, xhr.statusText);
    }
  }
}

// 3️⃣ Gönder
xhr.send();


/**Açıklama:

1️⃣ open() → isteği başlatıyor
2️⃣ onreadystatechange → her değişiklikte tetikleniyor
3️⃣ readyState === 4 → işlem tamam
4️⃣ status === 200 → başarılı cevap
5️⃣ xhr.responseText → sunucudan gelen veri
 */
