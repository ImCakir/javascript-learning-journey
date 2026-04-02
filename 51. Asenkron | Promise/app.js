/**
 * 1.Promise Nedir?
	•	Promise, gelecekte tamamlanacak bir işlemi temsil eden bir nesnedir.
	•	Promise bize şunu söyler:

 “Bu işlem tamamlandığında bana haber ver, ya başarılı olursa sonuç verecek (fulfilled), ya da hata olursa bilgi verecek (rejected).”

	•	Yani Promise, asenkron işlemi bekleyen bir söz gibidir.

 * 2.Promise’in Yapısı   
    const promise = new Promise((resolve, reject) => {
    // burası executor fonksiyonu
    // asenkron işlem burada yapılır
    });
	•	new Promise(executor) → burada executor dediğimiz fonksiyon çalıştırılır.
	•	executor fonksiyonunun parametreleri:
	•	resolve(value) → işlem başarılı olursa çağırılır (fulfilled)
	•	reject(reason) → işlem başarısız olursa çağırılır (rejected)

 * 3.Promise’in Durumları (States)

 Bir Promise’in üç durumu vardır:
	1.	Pending (Beklemede)
	•	İşlem henüz tamamlanmadı.
	•	Örnek: API’ye istek gönderildi, cevap gelmedi.
	2.	Fulfilled (Tamamlandı / Başarılı)
	•	İşlem başarıyla tamamlandı.
	•	Promise, sonucu (value) verir.
	3.	Rejected (Reddedildi / Hata)
	•	İşlem başarısız oldu.
	•	Promise, hata (reason) verir.


 */

    const myPromise = new Promise((resolve, reject) => {
    let success = true; // işlemin başarılı mı, başarısız mı olacağını belirleyelim

        if(success){
            resolve("İşlem başarılı! ✅"); // fulfilled
        } else {
            reject("Bir hata oluştu! ❌"); // rejected
        }
});

/**
 * Açıklama:
	1.	new Promise((resolve, reject) => { ... }) → Promise oluşturuyoruz.
	2.	resolve(value) → işlem başarılıysa, Promise fulfilled olur ve .then() çalışır.
	3.	reject(reason) → işlem başarısızsa, Promise rejected olur ve .catch() çalışır.
	4.	Başlangıçta Promise pending durumundadır.

    •	Pending: bekliyor
	•	Fulfilled: tamamlandı → result kullanılır
	•	Rejected: hata → error kullanılır

    ** Promise' ın metodlarını kullanıcaz. --> then, catch, finally

     .then() → Başarılı durum (Fulfilled)
	•	Promise başarılı olursa çalışır
	•	resolve() ile gönderilen değeri alır
    .   Veri taşır

    .catch() → Hata durumu (Rejected)
	•	Promise hata verirse çalışır
	•	reject() ile gelen hatayı yakalar
    .   Hata yakalar

     .finally() → Her durumda çalışır
	•	Promise başarılı da olsa, hatalı da olsa çalışır
	•	Genelde temizlik işleri için kullanılır
    .   veri almaz sadece çalışır :) 

    
 */

    let check = true;
    function createPromise(){
       return new((resolve, reject) => {
        if(check){
            resolve("Promise herhangi bir sıkıntı yok..");
        }else{
            reject("Sıkıntı büyük..");
      }
        }) 

    }

    createPromise()
    .then((response) => {
        console.log(response);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => console.log("Her zaman çalışır..")); 
        
  

 // Asenkron yapıları senkrona çevirmek için kullanıyoruz.
 // CALLBACK lerin alternatifidir...
 // promise.all --> bahsedilecek

  function readStudents(url){
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
       try{
         xhr.addEventListener("readystatechange", () => {
            if(xhr.readyState === 4 && xhr.status === 200){
                try{
                    const students = JSON.parse(xhr.responseText); // çevirirken de bir hata olabilir.
                     resolve(students);
                }catch(error){
                    console.log("Json da bir problem var..");
                }
               
            }

             })
       } catch(error){
        reject(error);

       }
       xhr.open("GET", url);
       xhr.send();

    })
  }
 
  readStudents("student.json") // dosyadan okuduk
  .then((data) => console.log(data))
  .catch((err) => console.log(err))

  // jsonplaceholder dan user ları çekelim

  function getUsers(url){
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.addEventListener("readystatechange", () => {
            try {
            if(xhr.readyState===4 && xhr.status===200){
                resolve(JSON.parse(xhr.responseText));
             }
            }catch(error){
                reject(error);

            }
        })
        xhr.open("GET", url);
        xhr.send();
    })
  }

  getUsers("https://jsonplaceholder.typicode.com/users")
  .then((data) => {
    console.log(data.name) // burası array döner 
    data.forEach((user) => {
        console.log(user.name)
    })
    console.log("Daha sonra farklı asenkron kodlarını çalıştırabiliriz..")
     })
  .catch((err) => console.log(err))
  .finally(() => {
    // Mail atma kodları yazılabilir..
  });

  // id = 3 olan kişinin commendlerini getir örneği :) 

   function getUsers(url){
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.addEventListener("readystatechange", () => {
            try {
            if(xhr.readyState===4 && xhr.status===200){
                resolve(JSON.parse(xhr.responseText));
             }
            }catch(error){
                reject(error);

            }
        })
        xhr.open("GET", url);
        xhr.send();
    })
  }

  function getCommentsByUserID(url){
     return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.addEventListener("readystatechange", () => {
            try {
            if(xhr.readyState===4 && xhr.status===200){
                resolve(JSON.parse(xhr.responseText));
             }
            }catch(error){
                reject(error);

            }
        })
        xhr.open("GET", url);
        xhr.send();
    })

  }

  getUsers("https://jsonplaceholder.typicode.com/users/3")
  .then((data) => { // userlar bulundu
    console.log(data.id) 
    return getCommentsByUserID(`https://jsonplaceholder.typicode.com/users/${data.id}`) // buradan promise döner 
    })
  .then((res) => console.log(res)) // yakaldık
  .catch((err) => console.log(err))
  .finally(() => {
    // Mail atma kodları yazılabilir..
  });


  // promise.all: butun promıse lar basarılı ıse then e gırer, en az bırı hatalı ıse catch e girer.

  const p1 = Promise.resolve("birinci promise başarılı..");
  const p2= Promise.resolve("ikinci promise başarılı..");
  const p3 = new Promise((resolve, reject) => {
    resolve("3. promise başarılıdr..")
  })
  const p4 = Promise.reject("Hata var..");

  Promise.all([p1, p2, p3, p4]) // array olarak verdik :)
  .then((res) => {
    console.log(res)
    for(let value of res){
        console.log(valıe)
    }

  })
  .catch((err) => console.log(err)); // hatalı olanın mesajını da verır