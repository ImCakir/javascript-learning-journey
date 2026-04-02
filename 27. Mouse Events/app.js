 /**-------------------------------------------------------------------------------------------------------------------
 // ? MOUSE EVENTLERİ

 - DOMContentLoaded
 - load
 - click
 - dblclick
 - mouseover
 - mouseout
 - mouseenter
 - mouseleave
 --------------------------------------------------------------------------------------------------------------------*/
 
 /**-------------------------------------------------------------------------------------------------------------------
 - DOMContentLoaded : Sayfa yüklendiğinde çalışacak event
 -  document sayfanın kendisidir
 - bir buton seçilmedi
 --------------------------------------------------------------------------------------------------------------------*/
 document.addEventListener("DOMContentLoaded", run);

 function run(){
    alert("Sayfa Yüklendi");
    console.log("Sayfa Yüklendi");

 }
 
 /**-------------------------------------------------------------------------------------------------------------------
 - load : Sayfa yüklendiğinde çalışacak event
 - window ile çalışır.
 --------------------------------------------------------------------------------------------------------------------*/
  window.addEventListener("load", run);

  function run(){
    console.log("Sayfa yüklendi");
  }

 /**-------------------------------------------------------------------------------------------------------------------
 - click : buton tıklama

 - Todo Listesini seçtik
 <div class="card-body">
                    <h5 class="card-title">Todo Listesi</h5>
                    <form name="form2" id="todoListForm">
                        <input id="todoSearch" type="text" class="form-control mt-3" placeholder="Todo Arayınız">
                        <hr/>
                    </form>
 --------------------------------------------------------------------------------------------------------------------*/
  const cardTitle = document.querySelectorAll(".card-title")[1];

  cardTitle.addEventListener("click", run);

  function run(e){
    console.log(e.type);
  }
 /**-------------------------------------------------------------------------------------------------------------------
 - dblclick : click ile aynı çalışır. sadece çift tıklandığında tetiklenir.
 --------------------------------------------------------------------------------------------------------------------*/
   //const cardTitle = document.querySelectorAll(".card-title")[1];

  cardTitle.addEventListener("dblclick", run);

  function run(e){
    console.log(e.type);
  }

 /**-------------------------------------------------------------------------------------------------------------------
 - mouseover
 - mouseout : mouseover ın tersi şeklinde çalışır.  cardBody içindeyken çalışmaz. dışına çıkıldığında çalışır.
 cardBody içerisindeki html etiketleri üzerinde gezildiği takdirde mouseout tetiklenir.



 cardBody ve cardBody içerisindeki html etiketleri üzerinde gezildiği takdirde mouseover tetiklenir.
  <div class="card-body"> --> burası ile çalışıyoruz. üzerine gelındıgınde run çalışır. 
                    <h5 class="card-title">Todo Listesi</h5>
                    <form name="form2" id="todoListForm">
                        <input id="todoSearch" type="text" class="form-control mt-3" placeholder="Todo Arayınız">
                        <hr/>
                    </form>

 --------------------------------------------------------------------------------------------------------------------*/

 const cardBody = document.querySelectorAll(".card-body")[1];
 cardBody.addEventListener("mouseover", run);
 cardBody.addEventListener("mouseout", run); // aynı anda da çalışır.

 function run(e){
    console.log(e.type);

 }

 /**-------------------------------------------------------------------------------------------------------------------
 - mouseenter : cardBody' ye geldiğinde tetiklenir ancak cardBody içerisindeki etiketierde gezinirken tetiklenmez.
 yani sadece hangı etıkette tetıklenmesı ıstenıyorsa orda tetıklenır.
 - mouseleave : Aynı mantık vardır. Etiket içinde eğil dışındayken tetıklenır.o etıket içerisindeki etiketlerde gezınırken
 de tetıklenmez.
 --------------------------------------------------------------------------------------------------------------------*/
  //const cardBody = document.querySelectorAll(".card-body")[1];

  cardBody.addEventListener("mouseenter", run);
  cardBody.addEventListener("mousekeave", run);

  function run(e){
    console.log(e.type);
  }