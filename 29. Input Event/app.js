 /**-------------------------------------------------------------------------------------------------------------------
 // ? INPUT EVENTLERİ

 - focus
 - blur
 - copy
 - paste
 - cut
 - select
 
 /**-------------------------------------------------------------------------------------------------------------------
 - focus: inputa imleç girdiğinde tetiklenir.
 - blur: imleç inputtan çıkıldığında tetiklenir.
 
 <input type="text" class="form-control mt-2" id="todoName" aria-describedby="todo" placeholder="Todo Giriniz">
 - imleç ToDo Giriniz kutucugunun içine girdiğinde focus çalışır.
 --------------------------------------------------------------------------------------------------------------------*/
  const todo = document.querySelector("#todoName");
  todo.addEventListener("focus", run);
  todo.addEventListener("blur",run);
    function run(e){
      console.log(e.type);

    }
 /**-------------------------------------------------------------------------------------------------------------------
  - copy: inputta var olan değer command + c yapıldığında tetiklenir. Kopyaladığımız şeyi tutar.
  - paste : command + v yapıldığında tetiklenir. aynı şekilde paste yapılan değerı tutar.
  - cut : command + x ile kesme işlemi yapıldığında o etiket üzeirnde bunu hem yapar hem tutar.
 - select : command + a ; imleçle var olan yerı seçtiğimizde ve bıraktıgımızda tetiklenir.
 --------------------------------------------------------------------------------------------------------------------*/
 // const todo = document.querySelector("#todoName");
  todo.addEventListener("copy", run);
  todo.addEventListener("paste", run);
  todo.addEventListener("cut", run);
  todo.addEventListener("select", run);

    function run(e){
      console.log(e.type);

    }


 