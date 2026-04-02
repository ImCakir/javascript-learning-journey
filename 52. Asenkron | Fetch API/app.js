 // ?  FETCH API
 // callback - promise
 // ajax(xmlhttprequest) ile istek atıyorduk - fetch api' ler ile isteklerimizi atıcaz :)
 /**
  * Fetch API Nedir?

 👉 fetch, tarayıcının bize verdiği hazır bir fonksiyondur.

 Şunu yapmak için kullanılır:
	•	API’den veri çekmek (GET)
	•	Sunucuya veri göndermek (POST)
	•	Güncellemek (PUT/PATCH)
	•	Silmek (DELETE)

 💡 Kısaca:
 fetch = internetten veri alıp verme aracı
 - window objesinin bir metodudur.
 - fetch metodu bir url alır , Promise geri döner.
 FETCH API ile bir şey okuduğumuzda  promise döner. Ama promise response tipinde döner. Bunun altında ki json metodu ile ana donen değeri
 alırız.
 // Yani istek attığımızda Response tipinde dönüyor.Dönen response un içindeki gittiğimiz adresteki verinin kaynağının içini almak
 için json metudu kullanılarak veri alınır. response'un json metodu da promise dönmektedir. :) Dönen promise'ı da then ile yakalarız.

    console.log(this); ile görebiliriz.
  */

    function getStudents(url){
        fetch(url) // istek atıldı. Buradan bize bir response döner
        .then((response) => { // Dönen promise --> Response tipinde. Promise<Response> --> bunun içindeki json metodunu kullanmamız lazım
            return response.json(); // Dönen Response'un json metodunu çalıştırdık. Buradan Promise döner.
        })
        .then((data) => console.log(data)) // response.json' dan dönen promise buraya geldi. Yakaladık :)
        .catch((err) => console.log(err))
       
    }
    getStudents("students.json");


    // Örneği inceleyiniz. Daha sadece ve okunabilir olduğuna dikkat ediniz :)
 

    function getData(url){
        fetch(url)
        .then((response) => response.json()) // return kullanılmasa da olur. Tek satır olduğu için arraw funx. 
        .then((data) => console.log(data))
        .catch((err) => console.log(err))
    }


    getData("https://jsonplaceholder.typicode.com/users")


 // Aynı örneği aşağıdaki gibi de yazabiliriz. :)

   function getData(url){
       return fetch(url)   
    }


    getData("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())  
    .then((data) => console.log(data))
    .catch((err) => console.log(err))



    // PUT örneği

    function saveStudents(){
        fetch("https://jsonplaceholder.typicode.com/albums",{
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                "id" : 2,
                "firstName" : "Çağla",
                "lastName" : "ÇAkır"
            })
            
         })
    }