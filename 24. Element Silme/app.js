 /**-------------------------------------------------------------------------------------------------------------------
 // ? ELEMENT SİLMEK

 ** Todo 1 i silicez.
 1. Todo 1 i yakalıcaz.
 2. Todo ların bulunduğu ul ' yi yakalıcaz.

 --------------------------------------------------------------------------------------------------------------------*/

    const todoList = document.querySelector(".list-group");
    const todos = document.querySelectorAll(".list-group-item");
    const too1 = document.querySelector(".list-group-item");
      
 console.log(todos); // hepsi nodeList tipinde
    // 1. silme yontemi

    // todos[0].remove(); // todo 1 gider.
    // todos[1].remove(); // todo 2 gitti.
     console.log(todos);

    // todos[todos.length-1].remove();

    // todo1.remove();

    // 2. yontem. Annesi uzerınden silmek.
    // removeChild() : child ister : Node tipinde


    // todoList.removeChild(todos[0]);

    // todoList.removeChild(todos[todos.length-1]);
    // todoList.removeChild(todoList.lastElementChild);




    const todo = todoList.children[0];


    console.log(todo);
