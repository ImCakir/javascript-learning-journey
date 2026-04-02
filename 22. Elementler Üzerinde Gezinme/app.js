 /**-------------------------------------------------------------------------------------------------------------------
 //? ELEMENTLER ÜZERİNDE GEZİNME
 ** Bir HTML elementinin içinde başka bir element varsa, içteki elementin dışındaki elementine parent denir.
 ** DOM’da parent-child ilişkisi, HTML elementlerinin iç içe yapısından oluşan ebeveyn–çocuk bağlantısını ifade eder.
 
            <div>
                <p>Merhaba</p>
            </div>

 ** • Aynı parent’a sahip elementler → sibling
 ** • <div> → parent
 **	• <p> → child

             <div>
                <p>Birinci</p>
                <p>İkinci</p>
                <p>Üçüncü</p>
            </div>

 ** Burada:
 **	•	Üç <p> elementinin parent’ı aynıdır → <div>
 **	•	Bu yüzden bu <p>’ler birbirinin kardeşidir
 **   📌 DOM Ağacı Görünümü
                div
                ├── p (Birinci)
                ├── p (İkinci)
                └── p (Üçüncü)

  ** Çünkü <p> div’in içindedir.

 ** Bir element başka bir elementin içindeyse, o element child olur.
 ** Yani:
 ** İçeride olan = child
 ** Onu saran = parent
 ** Tarayıcı HTML’i ağaç yapısında tutar:
                div
                └── p

 --------------------------------------------------------------------------------------------------------------------*/
 /**-------------------------------------------------------------------------------------------------------------------
 //TODO: Todo 1 'i Yakalayalım. 

 <ul class="list-group">. ---> Anne
        <li class="list-group-item d-flex justify-content-between">Todo 1. ---> Çocuk
            <a href="#" class="delete-item">
                <i class="fa fa-remove"></i>
            </a>
        </li>
        <li class="list-group-item d-flex justify-content-between">Todo 2 ---> Çocuk
            <a href="#" class="delete-item">
                <i class="fa fa-remove"></i>
            </a>
        </li>
        <li class="list-group-item d-flex justify-content-between">Todo 3 ---> Çocuk
            <a href="#" class="delete-item">
                <i class="fa fa-remove"></i>
            </a>
        </li>
        <li class="list-group-item d-flex justify-content-between">Todo 4 ---> Çocuk
            <a href="#" class="delete-item">
                <i class="fa fa-remove"></i>
            </a>
        </li>
 </ul>
 --------------------------------------------------------------------------------------------------------------------*/

 const todo = document.querySelector(".list-group-item");
 const todoList = document.querySelector(".list-group");
 const todoLastChild = document.querySelector(".list-group-item:neth-child(4");
 console.log(todoList);
 // const card = document.getElementsByClassName("card")[0];
 const card = document.querySelector(".card"); //html 16. satırı yakalıyoruz.
 console.log(card);

 let value;

 // Ebeveynden Çocuklara Erişmek
 
  value = todoList;
  value = todoList.children;  // çocukları array olarak döner.HTMLcollection type olarak
  value = todoList.children[1]; // 1. ındextekını getir.(0 dan başlar.)
  value = todoList.children[todoList.children.length-1]; // çok fazla çocuk olabilir ve son index e 
                                                        // erişmek istiyorsak bu şekilde erişebiliriz. 
  value = todoList.children[3].textContent = "Değişti";  
  
  value = Array.from(todoList.children);

  value.forEach(function(todo){
    console.log(todo.textContent);
  })
  console.log(value);

  // Çocukdan Anneye Erişmek
   let val;
   val = todo;
   val = todo.parentElement; //anneyi getirir.ul yi getirir
   val = todo.parentElement.parentElement; // bununda annesi <div class="card-body"> (30. satır)
   val = todo.parentElement.parentElement.parentElement; // bununda annesi <div class="card w-100 mt-3"> (16. satır)
   val = val.parentElement; // <div class="row"> (15. satır)
   console.log(val);

   // 2. yontem olarak şu şekilde de yapılabilir.

   let ul = todo.parentElement;
   let cardBody = ul.parentElement;
   let cardElement = cardBody.parentElement;
   //let row = cardElement.parentElement;
   let container = row.parentElement;

  console.log(container);



  // Kardeşler arasında gezinmek

  val1 = todo;
  val1 = todo.nextElementSibling.nextElementSibling.nextElementSibling; // başka kardeş yoksa null verir.

  val1 = todoLastChild;
  val1 = todoLastChild.previousElementSibling;
  val1 = todoLastChild.previousElementSibling.previousElementSibling
        .nextElementSibling.previousElementSibling;// başka kardeş yoksa null verir.

  console.log(val1);


 /**-------------------------------------------------------------------------------------------------------------------
  //TODO:  Örneği inceleyiniz.
  3. ındex asagıdakı kod parcasıdır. 
  <div class="card-body">
                    <h5 class="card-title">Todo Listesi</h5> ---> card-body'nin 0. indexsi
                    <form name="form2" id="todoListForm">
                        <input id="todoSearch" type="text" class="form-control mt-3" placeholder="Todo Arayınız">
                        <hr/>
                    </form>
    Buraya erişip burada değişiklik yapmak istiyorum.                

 --------------------------------------------------------------------------------------------------------------------*/
 
 const row = document.querySelector(".row");
 value = row.children[0].children[3].children[0].textContent = "Todo Listesi Başlığı değişti";

 console.log(value);

 /**-------------------------------------------------------------------------------------------------------------------
 cardbody nin 2. ındexindeki cocugunu degıstırın. Todo3 üzerinde değişiklik yapın
 --------------------------------------------------------------------------------------------------------------------*/
  const row = document.querySelector(".row");
  
  let todo3 = row.children[0].children[3].children[2].children[2];
  todo3.textCentent="Todo değişti";
  todo3.computedStyleMap.backgroundColor="lightgrey";
  todo3.computedStyleMap.color="red";

  console.log(todo3);
  
























