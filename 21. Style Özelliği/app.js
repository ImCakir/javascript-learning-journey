 /**-------------------------------------------------------------------------------------------------------------------
 // ? STYLE ÖZELLİĞİNİ ANLAMAK
 //! https://www.w3schools.com/jsref/dom_obj_style.asp --> özellikler için burdan bakabılırsın. 

 **TODO1 in style özelliklerini değiştirelim. Aşağıda todo1 in html konu bulunmaktadır.
  <ul class="list-group"> --> 22. Satır için  
     <li class="list-group-item d-flex justify-content-between">Todo 1
                            <a href="#" class="delete-item">
                                <i class="fa fa-remove"></i>
                            </a>
    </li>

    //.... Kodlar

 //** Buton kısmı   
   <a href="#" id="todoClearButton"  class="btn btn-primary btn-sm mt-3">Tüm Todoları Temizle</a>

 --------------------------------------------------------------------------------------------------------------------*/

    const todo = document.querySelector(".list-group-item");
    console.log(todo);

    todo.style.color = "white"; //todo'nun style objesi vardır. Her html elementin style objesi ve bununda yüzlerce 
                              // özellik var. Ya da  # ile renk kodu yazılabılır. #ffff
     const todoList = document.querySelector(".list-group"); // ul etiketini seçtık.
     console.log(todoList);


     const clearButton = document.querySelector("#todoClearButton");
     console.log(clearButton);

     todo.style.backgroundColor = "purple";   
     todo.style.fontWeight = "bold";
     todo.style.paddingTop = "20px"; //üstten 20 px boşluk bırak  
     todo.style.paddingLeft = "70px"; //soldan 70px boşluk bırakır.   
     
     todoList.style.marginTop = "60px"; // üstten 60 px boşluk bırak
     todoList.style.marginLeft ="100px";

     //Button Özellikleri
     clearButton.style.backgroundColor = "red";
     clearButton.style.fontWeight = "bold";
     clearButton.style.padding = "10px"; // 4 taraftan boşluk
     clearButton.style.borderRadius = "50px" //button cercevesını oval yapar.




