 /**-------------------------------------------------------------------------------------------------------------------
 // ? KLAVYE EVENTLERİ

 - keypress
 - keydown
 - keyup

 
 --------------------------------------------------------------------------------------------------------------------*/
 
 /**-------------------------------------------------------------------------------------------------------------------
 - keypress : klavyede bir tuşa basıldığında tetiklenen bir olaydır.
 - harf ve sayıları algılar. diğer tuşları algılamaz.
 --------------------------------------------------------------------------------------------------------------------*/
 document.addEventListener("keypress", run);

 //  function run(e){
 //   console.log(e.type);
 //   console.log(e.key); //klavyeden basılan tusun ne oldugunu console da gösterir
 //   console.log(e.keyCode); // ACSII tablosundakı karsılıgını verır basılan tuşun
 //   console.log(e.which); // key ile aynı iişi yapar.

 // }
 
 /**-------------------------------------------------------------------------------------------------------------------
 keydown : klavyede bir tuşa basıldığında tetiklenen bir olaydır.
 - harf ve sayıları algılar ve diğer tuşları algılar.
 - tuşa basıldığında çalışır
 --------------------------------------------------------------------------------------------------------------------*/
 document.addEventListener("keyword", run);

 function run(e){
  console.log(e.type);
  console.log(e.key); 
  console.log(e.keyCode); 
  console.log(e.which);
  }
 /**-------------------------------------------------------------------------------------------------------------------
  - keyup : tuştan elimizi kaldırdığımızda çalışır.
  - tuşu bıraktığımızda çalışır.
 --------------------------------------------------------------------------------------------------------------------*/
 document.addEventListener("keyup", run);

 function run(e){
  console.log(e.type);
  console.log(e.key); 
  console.log(e.keyCode); 
  console.log(e.which);
  }
 /**-------------------------------------------------------------------------------------------------------------------
 preventDefault(); : Tarayıcının varsayılan (default) davranışını durdurur.

 Yani:

 “Bu olay gerçekleşti ama tarayıcı normalde yapacağı şeyi yapmasın.”

 Element    |   Varsayılan Davranış
 <a> (link) |  Tıklanınca başka sayfaya gider
 <form>     | Submit olunca sayfa yenilenir
 <input type="checkbox"> |Tıklanınca işaretlenir.
 İşte preventDefault() bunu durdurur.
 --------------------------------------------------------------------------------------------------------------------*/
  document.addEventListener("keydown", run);

  function run(e){
    console.log(e.keycode);
    if(e.keyCode == 116){ // f5 sayfa yenılme, ASCII karşılığı 116
      alert("Sayfa yenileme engelllendi");
    }
    e.preventDefault(); // engellenmiştir
  }

 /**-------------------------------------------------------------------------------------------------------------------
 input içerisine yazı yazıldığında tetıklenmıs olan event ın değerini alma. Todo Griniz kısmına bir şeyler yazıcaz.
 ınputu yakalıcaz, ve console a inputa girilen değeri yazıcaz. 
    <div class="card-body">
       <form id="todoAddForm mt-2">
         <input type="text" class="form-control mt-2" id="todoName" aria-describedby="todo" placeholder="Todo Giriniz">

 --------------------------------------------------------------------------------------------------------------------*/
  
  //const input = document.querySelector("#todoName"); // 78. satırı yakaladık

  console.log(input);
  input.addEventListener("keypress", run); // input üzerinde event koyduk.

  function run(e){
    console.log(e.target.value);
  }
 /**-------------------------------------------------------------------------------------------------------------------
 örneği inceleyiniz.
 inputta yazdığım şey cardtitle da da yazsın.
 --------------------------------------------------------------------------------------------------------------------*/
 const cardtitle = document.querySelectorAll(".card-title")[0]; 
 const input = document.querySelector("#todoName"); // 78. satırı yakaladık

 
  input.addEventListener("keyup", run); // input üzerinde event koyduk.

  function run(e){
    cardTitle.textContent = e.target.value;  }