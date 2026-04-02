 /**-------------------------------------------------------------------------------------------------------------------
 //? TODO PROJESİ
 - Ekleme silme gibi işleri yapabilmek için index.html deki html etiketlerini yakalamamız gerekiyor.
 - Bunlar kimler?
 //! 1.---------------------------------------------------------------------------------------------------------------
  </div>
         <div class="card-body">
            <form id="todoAddForm" class="mt-2">
                <input type="text" class="form-control mt-2" id="todoName" aria-describedby="todo" placeholder="Todo Giriniz">
                // Bu kısma girdi yapıcaz ve button ile submit yapılcak ve değeri almış olcaz. Bu yüzden form un ıd si ile yakala
                    
                  <button id="todoAddButton" type="submit"  class="btn btn-primary mt-4 btn-sm">Todo Ekleyin</button>
            </form>
        </div>
     Butona submit yapıldığında   
     ....
 //! 2.---------------------------------------------------------------------------------------------------------------  
<div class="card-body"> ----> card bodylere ıhtıyac var. cunku araya bılgılendırme kutucugu koycaz başarılı şekilde eklendi gib 
     <h5 class="card-title">Todo Listesi</h5>
        <form name="form2" id="todoListForm">
            <input id="todoSearch" type="text" class="form-control mt-3" placeholder="Todo Arayınız">
 <hr/>
        </form>

     <ul class="list-group"> ---> Todo ekleyeceğimiz için burayı yakalarız
        <li class="list-group-item d-flex justify-content-between">Todo 1
            <a href="#" class="delete-item">
            <i class="fa fa-remove"></i>
            </a>
        </li>
    ......
 //! 3.---------------------------------------------------------------------------------------------------------------

     <a href="#" id="clearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>
 --------------------------------------------------------------------------------------------------------------------*/ 
  
         const form = document.querySelector("#todoAddForm"); // Form u alıcaz.
         const addInput = document.querySelector("#todoName"); // içindeki değeri alıcaz
         const todoList = document.querySelector(".list-group"); // Todo eklicez
         const firstCardBody = document.querySelectorAll(".card-body")[0];
         const secondCardBody = document.querySelectorAll(".card-body")[1];
         const clearButton = document.querySelector("#clearButton");
         const filterInput = document.querySelector("#todoSearch");

         let todos = [];

         runEvents();

         function runEvents(){ // eventları tanımlayacağımız metod
            form.addEventListener("submit", addTodo);
            //? 4. Storage daki değerleri önyüze alma.  Sayfa yüklendiğinde storoage daki değerler ön yüze gelsin istiyruz :)
            document.addEventListener("DOMContentLoaded", pageLoaded);
             //? 5. Çarpı butonuna basıldığında Todo Silme :)
             //? 6. Storage dan değer silme--> silinmediğinde arayuzden siliniyor. ama sayfa yenılendıgınde geri gelir. :)
            secondCardBody.addEventListener("click", removeTodoToUI);
            //? 7. Tüm toDo' ları temizleyin butonu. Hem arayuz hem sotrage den sılınsın
            clearButton.addEventListener("click", allTodosEveryWhere);
            //? 8. Todo ÜZerinde filtreleme yapma. TodoSearch uzerınde filtreleme yapıcaz :) 
            filterInput.addEventListener("keyup", filter);


            

         }
         function pageLoaded(){
            checkTodosFromStorage();
            todos.forEach(function(todo){
                  console.log(todo);
                  addTodoUI(todo);// ul etiketine eklıyordu :) 
            });

         }

         function filter(e){ // e parametresi nerde ihtiyaç varsa orda yazılır.Burada var. e.target ile deger alıcaz
            const filterValue = e.target.value.toLowerCase().trim();// --> arama kısmına yazdığımız deger
            const todoListesi = document.querySelectorAll(".list-group-item"); // li' ler üzerinde search yapıcaz.hepsını sectık
                // tum todoları yakaladık
            if(todoListesi.length > 0) { // en az gırılmış bır todo varsa uygula
                todoListesi.forEach(function(todo){ // forEach ıle herbır todo yu yakala
                    if(todo.textContent.toLowerCase().trim().includes(filterValue)){// yazdığım todo listesindekı herhangı bır değeri içeriyor mu
                        todo.setAttribute("style", "display : block"); // ekranda göster --> içerenleri göster

                    }else{
                        todo.setAttribute("style", "display : none !important"); // görünürlülüğünü gösterme yok et. Ekranda gosterme
                        //bootstrapten gelen i değilde burdakını kullan  demek. 
                    }
                });

            }else{
                showAlert("warning", "Filtreleme yapmak için en az bir todo olmalıdır..");
            }

         }



         function allTodosEveryWhere(){ // burda yazmadık ihtiyaç yoktu 
            const todoListesi = document.querySelectorAll(".list-group-item"); // li'lerin hepsini alıyorum.
            console.log(todoListesi);
            // Ekrandan Silme
            if(todoListesi.length > 0){ // silinecek bir li vardır demek
                todoListesi.forEach(function(todo){ // herbiri li etiketidir
                    todo.remove();
                });
                // Storage' den Sİlme
                todos = []; // mevcuttaki arrayı tertemiz hale getirdik
                localStorage.setItem("todos", JSON.stringify(todos)); // storage a yazdırdık
                showAlert("success", "Başarılı bir şekilde silindi...");
            }else{
                showAlert("warning", "Silmek için en az bir todo olmalıdır..");
            }

         }

         function removeTodoToUI(e){
            console.log(e.target); // x ya basıldığında silinsin istiyorum. Bunun target' ına bakıyoruz. 
             /*
             <li class="list-group-item d-flex justify-content-between">Todo 1
                <a href="#" class="delete-item">
                     <i class="fa fa-remove"></i> Burada çarpıya basıldı. Silmek için a' ya gidicem, ordan li'ye gidicem yakalayıp kaldırcam. :) 
                </a>
            </li>
             */
            if(e.target.className==="fa fa-remove"){
                console.log("Çarpıya basmıştır..");
                //Ekrandan silme
                const todo = e.target.parentElement.parentElement; //li elementine cıkıp yakaladım :)
                todo.remove(); //Kaldırıldı :) 
                // Storage dan silmek :)
                removeTodoToStorage(todo.textContent); // todo nun textContent'i : bizim girdiğimiz değer. mesela(spor yapmak)
                showAlert("success", "Todo başarılya silindi..");

            }

         }
         function removeTodoToStorage(removeTodo){ // spor yapmak(sileceğim değer)
            checkTodosFromStorage(); //storage dan güncel todoları aldık
            todos.forEach(function(todo, index){ //todo lar forEach ile index ile bu şekilde yakalanabilir.
              if(removeTodo === todo){ // removeTodo: gelen değer, todo: todos tan gelen değerdir.
                    todos.splice(index,1); // verılen değerden sonra kac değer silinsin. gelen index den başla 1 tane sil 
                                           // yanı kendısını sil
              } 

         });
         localStorage.setItem("todos", JSON.stringify(todos));    

         }
        
         function addTodo(e){
            const inputText = addInput.value.trim(); //girilen todonun değerini sağ ve soldan boşluklar atılmış 
            //haliyle dön.
            if(inputText == null || inputText==""){
                //alert("Lütfen bir değer giriniz!");
                showAlert("warning", "Lütfen boş bırakmayınız!");
            }else{
            //? 1. Arayüze ekleme
            addTodoUI(inputText);
            //?  2. Storage ekleme
            addTodoStorage(inputText);
            //? 3. Bilgilendirme mesajı yapma
            showAlert("success", "Todo Eklendi.."); // 2 parametre alcak. Bir text' i alcak; başarılı olduğunda mesaj ile hatalı giriş olduğundakı mesaj 
            //farklı, 2. olarak da rengi değişecek. warnıng : sarı, sucess : yeşil

            }
            //console.log("submit eventi çalıştı..");
            
          
            e.preventDefault(); //farklı sayfaya gitmesin.

         }

         function addTodoUI(newTodo){
           // todoList.innerHTML = ""; // eski hazır li’leri temizle

         /* arayüze bu şekilde eklemişiz
         <li class="list-group-item d-flex justify-content-between">Todo 1
            <a href="#" class="delete-item">
              <i class="fa fa-remove"></i>
            </a>
         </li>  
         */ 
         const li = document.createElement("li");
         li.className="list-group-item d-flex justify-content-between";
         li.textContent = newTodo;
         const a = document.createElement("a");
         a.href="#";
         a.className="delete-item";
         const i = document.createElement("i");
         i.className= "fa fa-remove";
         // ul(li(a(i)))
         a.appendChild(i);
         li.appendChild(a);
         todoList.appendChild(li);

         addInput.value = "";


         }

         /* Hazır Todo 1–4’ü HTML’den kaldır, listeyi başlangıçta boş yap


           <ul class="list-group">
              <!-- Başlangıçta boş -->
          </ul>

          	•	Sonra addTodoUI fonksiyonun her yeni todo eklediğinde liste altına ekler.

            eğer hazir li etiketleri kalkmazsa altında ekler onların. 
            todoList.innerHTML = ""; // eski hazır li’leri temizler. ama birden fazla todo eklenırse sıler onlarıda.



         */

         function addTodoStorage(newTodo){
            checkTodosFromStorage();
            todos.push(newTodo);
            localStorage.setItem("todos", JSON.stringify(todos));
	     // 3.	Yeni todo’yu push ile ekliyor.
	     // 4.	Güncellenmiş array’i tekrar storage’a yazıyor.

         }   
        
         function checkTodosFromStorage(){
            //storage kontrolu.Storage dolu mu boş mu?
            if(localStorage.getItem("todos") ===null){
                todos = [];
            }else{
                todos = JSON.parse(localStorage.getItem("todos"));

         // 1.	Önce storage’daki mevcut todos’ları alıyor.
	     // 2.	Onları todos array’ine atıyor.
            }
         }


         //? 3. Bilgilendirme mesajı yapma
         //Bir todoGirinizden todo girilip todo ekleyınız butonuna basıldığında "Eklendi" mesajı çıkartmak
         //bootstrap alertini kulllncaz

         function showAlert(type, message){
         // <div class="alert alert-warning" role="alert"> --> type ya success olcak ya da warning olcak. ne gönderirsek onu  alcak.
         // This is a warning alert-check it out!
         // </div>
         const div = document.createElement("div");
         div.className="alert alert-"+type;
         //Alert type için aşağıdakı kodda kullanılabılır
         //divClassName= `alert alert-${type}`;
         div.textContent = message;

         firstCardBody.appendChild(div);
         //Todo Ekleyin butonunun altına eklenmiş oldu. o yüzden CardBody yi seçtik.

         // uyarı yazıları bırkac sanıye sonra kalksın
         setTimeout(function(){
            div.remove();
         },2500) // 2 bucuk sanıyeye ayarladık :)

         }

    
