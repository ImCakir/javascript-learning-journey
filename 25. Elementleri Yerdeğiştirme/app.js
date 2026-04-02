 /**-------------------------------------------------------------------------------------------------------------------
  // ? ELEMENTLERİ YERDEĞİŞTİRME
 --------------------------------------------------------------------------------------------------------------------*/
 /**-------------------------------------------------------------------------------------------------------------------
 Todo Listesi yazan yeri değiştircez.
                <div class="card-body">
                    <h5 class="card-title">Todo Listesi</h5>
                    <form name="form2" id="todoListForm">
                        <input id="todoSearch" type="text" class="form-control mt-3" placeholder="Todo Arayınız">
                     <hr/>
     card-body' nin içerisindeki h5 elementi yerine başka element koycaz.   
     
     ** 2 tane card-body var. biz 2. sini yakalıcaz. yani 1. index

     element.replaceChild(newNode, element.childNodes[0]);
 --------------------------------------------------------------------------------------------------------------------*/

 const cardBody = document.querySelectorAll(".card-body")[1];

 // <h5 class="card-title">Todo Listesi</h5> 
 const newTitle = document.createElement("h2");
 newTitle.className="card-title";
 newTitle.textContent = "Todo Listesi - Yeni";

 console.log(cardBody.childNodes[1]); // Node tipinde getir demek.


  cardBody.replaceChild(newTitle, cardBody.childNodes[1]); // '2. parametre her zaman node tipinde olduğuna dikkat edin.