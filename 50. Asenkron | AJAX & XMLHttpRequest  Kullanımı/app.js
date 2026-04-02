 // https://jsonplaceholder.typicode.com/comments' e istek atıcaz. Cevabı alıp kullanıcaz.

 function prepareURL(url, id){
    if(id===null){
        return url;
    }
    return `${url}?postId=${id}`

  }

 function getComments(url, id){
    let newURL = prepareURL(url, id);


    const xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", () => {
        if(xhr.readyState === 4 && xhr.status === 200){
            console.log(xhr.responseText); // String döner
           // console.log(JSON.parse(xhr.responseText)); //jSON' a parse ettik

        }
    })

    xhr.open("GET", newURL); // veriyi git bu adresten
    xhr.send();
 }
 getComments("https://jsonplaceholder.typicode.com/comments", null); //id vermedik.Hepsi gelsin
 getComments("https://jsonplaceholder.typicode.com/comments", 1); //id = 1 olanları getir.


 /**
  //* * 1️⃣ prepareURL fonksiyonu
  * 	•	Bu fonksiyonun görevi: API URL’sini doğru şekilde hazırlamak.
	•	Eğer id null ise, filtreleme yapılmaz ve tüm yorumları alır.
	•	Eğer id verilmişse, URL’nin sonuna ?postId=id ekler.
 Örnek:
	•	prepareURL("https://jsonplaceholder.typicode.com/comments", null) → "https://jsonplaceholder.typicode.com/comments"
	•	prepareURL("https://jsonplaceholder.typicode.com/comments", 1) → "https://jsonplaceholder.typicode.com/comments?postId=1"
 Böylece sadece belirli post’a ait yorumlar gelir.

  */

 /**
  //* * 2️⃣ getComments fonksiyonu
  * Adım adım:
	1.	prepareURL ile doğru URL oluşturulur (newURL).
	2.	Yeni bir XMLHttpRequest (xhr) objesi oluşturulur.
	3.	readystatechange event’i ile isteğin durumu değiştiğinde çalışacak bir fonksiyon eklenir.
	4.	xhr.readyState === 4 → İstek tamamlandı.
	5.	xhr.status === 200 → Sunucudan başarıyla cevap geldi.
	6.	xhr.responseText → sunucudan gelen veri string olarak gelir.
 Eğer bunu JavaScript objesi olarak kullanmak istersen: JSON.parse(xhr.responseText) kullanabilirsin.
	7.	xhr.open("GET", newURL) → belirtilen URL’ye GET isteği açılır.
	8.	xhr.send() → istek gönderilir.
  */