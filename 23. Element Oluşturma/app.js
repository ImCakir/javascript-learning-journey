 /**-------------------------------------------------------------------------------------------------------------------
 // ? ELEMENT OLUŞTURMA

 ** Yeni bir buton oluşturcaz.
 ** document objesinin içindeki createElement ile yapıcaz.
 ** card-body e bir çocuk eklicez. Tüm Todoları Temizle butonu bunun içinde. Bunun soluna eklıcez.
 --------------------------------------------------------------------------------------------------------------------*/
 
 const cardBody = document.querySelectorAll(".card-body")[1]; // 2 tane card-body var. 2. olanı sectık.
 const todoList = document.querySelector(".list-group");
 console.log(cardBody)
 
 const link = document.createElement("a");
 link.id="goBlogWebsite";
 link.className="btn btn-dark btn-sm mt-3";
 link.href="http://enesbayram.net";
 link.target="_blank";
 link.innerHTML = "Kişisel Websiteme Git";

 cardBody.appendChild(link); // Sonuna bunu ekle demek. yani yanına ekle

 console.log(link);

/* TODO 5 Ekleyelim

     <li class="list-group-item d-flex justify-content-between">Todo 3
         <a href="#" class="delete-item">
            <i class="fa fa-remove"></i>
        </a>
    </li>

*/

 const todo = document.createElement("li");
 const todoLink = document.createElement("a");
 const i = document.createElement("i");

  todo.className = "list-group-item d-flex justify-content-between";
  todo.innerHTML = "Todo 5";

  todoLink.href = "#";
  todoLink.className = "delete-item";

  i.className="fa fa-remove";

 // i etiketi a nın içerisinde olduğu için;

 todoLink.appendChild(i); // i 'yi a nın içine koyduk.
 todo.apeendChild(todoLink); //a 'yı da li' nin içine koyduk. Bunların hepsı de ul'nin içinde olduğu için ul 'ye koyucaz.

 todoList.appendChild(todo); // li' yi ul' ye koymuş olduk. Todo 5 eklendi :)























