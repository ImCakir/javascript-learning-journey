
 /**-------------------------------------------------------------------------------------------------------------------
 //? EVENT NEDİR?
 
 
 JavaScript’te events (olaylar), kullanıcı veya tarayıcı tarafından tetiklenen ve JavaScript’in buna tepki vermesini
  sağlayan aksiyonlardır. Basitçe söylemek gerekirse, “bir şey olduğunda çalışan kod” gibidir.

 ⸻

   1. Event (Olay) Nedir?
	•	Kullanıcı bir web sayfasında bir şey yapar: örneğin tıklar, fareyi hareket ettirir, klavyeye basar.
	•	Tarayıcı veya JavaScript bu aksiyonu algılar ve ona event denir.
	•	Bu olay gerçekleştiğinde, ona bağlı bir event handler (olay işleyici) çalışır.

  ⸻
  2. Yaygın Event Türleri

 | Olay Türü       | Açıklama                          |
 |-----------------|-----------------------------------|
 | click           | Bir elemente tıklanması           |
 | mouseover       | Fare elementin üzerine geldiğinde |
 | mouseout        | Fare elementten ayrıldığında      |
 | keydown         | Klavyede tuşa basıldığında        |
 | keyup           | Klavyeden tuş bırakıldığında      |
 | load            | Sayfa veya resim yüklendiğinde    |
 | submit          | Form gönderildiğinde              |
 | change          | Form input değeri değiştiğinde    |


 ⸻

 3. Event Nasıl Kullanılır? 
 1️⃣ HTML üzerinden:
    html etiketinin yanına bir attribute olarak ekleyebilriz

 // TODO: Bunları index.html de yerine koyup çalıştırın :) 
 Aşağıdaki kod bir html kodudur.index.html içinde 60. Satıra aşağıdaki kodu yapıştırıp çalıştır!!!
 //?     <a href="#" id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>
 //?   Tüm Todoları Temizle butonu için onclick yazalım. Üzerine tıklandığında alert ile Ekrana MErhaba yaz.
 --------------------------------------------------------------------------------------------------------------------*/
    // <a href="#" onclick= "alert('Merhaba')"
    //   id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>

 /**-------------------------------------------------------------------------------------------------------------------
 //? <a href="#" id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>
 //? Tüm Todoları Temizle butonu için onclick yazalım. Üzerine tıklandığında içindeki yazı değişsin.

 // TODO: this ---> bu buton anlamındadır. 
 --------------------------------------------------------------------------------------------------------------------*/
    //  <a href="#" onclick= "this.textContent = 'Çağla' "
    //   id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>
 /**-------------------------------------------------------------------------------------------------------------------
  //? <a href="#" id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>
 //? Tüm Todoları Temizle butonu için onclick yazalım. Üzerine tıklandığında Todo Listesi Yazan yerdeki yazı değişsin.
  <div class="card-body">
                    <h5 class="card-title">Todo Listesi</h5>. ---> bu yazının değişmesi bekleniyor.
                    <form name="form2" id="todoListForm">
                        <input id="todoSearch" type="text" class="form-control mt-3" placeholder="Todo Arayınız">
                        <hr/>
                    </form>
     - Önce class ismi ile bunu yakalıcaz. .card-title  --> 2 tane bu class isminden olduğu için indexli kullandık.              
 --------------------------------------------------------------------------------------------------------------------*/
 //  <a href="#" onclick= "document.querySelectorAll('.card-title)[1].textContent='Todo Başlığı Değişti..' "
 //    id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>
 /**-------------------------------------------------------------------------------------------------------------------
  Yukarıda bahsedilen yöntem efektif değildir. Çok fazla kod yazıldığında karışıklığa sebep olacaktır.

  2. Yöntem:
  onclick yapıldığında şu metodu çalıştır.
   <a href="#" onclick="changeTitle()" id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>
   Bunu html de tanımlayıp js tarafında yanı burada bu metodu yazmamız gerekir.
   //! <script src="app.js"></script> ---> bunun dahil edildiğine dikkat edin. dahil edilmezse çalışmaz.
 --------------------------------------------------------------------------------------------------------------------*/
  function changeTitle(){
    document.querySelectorAll('.card-title')[1].textContent="Todo Başlığı değişti...";
    console.log("Başlık değişti."); // ekrandan ve console dan görmüş oluruz.
  }
 /**-------------------------------------------------------------------------------------------------------------------
 3. Yöntem:
  - addEventListener(); metodunu kullanmak.
  Bu metod eventları dinler.
  1. parametre event tipini ister.
  2. parametre metod ismi

  <a href="#" id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a> bu button üzerinden
  örnek yapalım. html de onclick olarak geçerken js de click olarak geçer. js de kullanırken click kullanılmalıdır.
 --------------------------------------------------------------------------------------------------------------------*/
  const clearButton = document.querySelector("#todoClearButton"); // id üzerinden yakalandığına dikkat edin.
  clearButton.addEventListener("click", function(){
   // alert("Merhaba");
   document.querySelectorAll('.card-title')[1].textContent="Todo Başlığı değişti...";
    console.log("Başlık değişti.");
  });
 /**-------------------------------------------------------------------------------------------------------------------
 4. Yöntem: En çok kullanılan yöntemdir.
 click tetiklendiğinde şu metodu çalıştır.
 --------------------------------------------------------------------------------------------------------------------*/
  // const clearButton = document.querySelector("#todoClearButton");
  clearButton.addEventListener("click", changeTitle); // Burada changeTitle() parantez koyma. Event çalıştırılmadan 
  // yanı clıck tetiklenmeden metod çalışmış olur.

  function changeTitle(){
    document.querySelectorAll('.card-title')[1].textContent="Todo Başlığı değişti...";
  }

 /**-------------------------------------------------------------------------------------------------------------------
 Metod bir e , event parametresi alır. Genelde e olarak verilir. Buda bize event objesi döner. Bu objeninde metodları
 vardır. Onları kullanabiliriz. Örnekleri inceleyiniz.
  <a href="#" id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>

  e (veya event) event object / olay nesnesi olarak adlandırılır.
	•	Bir event handler çalıştırıldığında, tarayıcı otomatik olarak olaya dair bilgileri bu nesneye koyar ve fonksiyona 
    geçirir.

  e → event nesnesi. Bu nesne, tıklama hakkında bilgiler taşır:
	•	Tıklanan elementi (e.target)
	•	Tıklama koordinatlarını
	•	Varsayılan davranışları engelleme (e.preventDefault()) gibi özellikleri içerir.
	•	Fonksiyonun içinde, bu olay gerçekleştiğinde yapılacak işlemler yazılır (örneğin sayfa başlığını değiştirmek).

 --------------------------------------------------------------------------------------------------------------------*/
  
  clearButton.addEventListener("click", changeTitle);

  function changeTitle(e){
    console.log(e); //
    console.log(e.type); // event ın tipi. click kullandık click verir.
    console.log(e.target.textContent); // html etiketindeki textContent i verir. Tüm Todoları Temizle
    console.log(e.target.className);  // html etiketindeki textContent in name ini verir.btn btn-primary btn-sm mt-3

    
  }
