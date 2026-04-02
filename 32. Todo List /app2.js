        
        
          const form = document.querySelector("#todoAddForm"); 
          const todoList = document.querySelector(".list-group"); 
          const firstCardBody = document.querySelectorAll(".cardBody")[0];
          const secondCardBody = document.querySelectorAll(".cardBody")[1];
          const clearButton = document.querySelector("#clearButton");
          let todos = [];
          runEvents();

          function runEvents(){ 
             form.addEventListener("submit", addTodo);

          }
        
          function addTodo(e){
          const inputText = addInput.value.trim();
             if(inputText == null || inputText==""){
                //alert("Lütfen bir değer giriniz!");
                showAlert("warning", "Lütfen boş bırakmayınız!");
             }else{
                //? 1. Arayüze ekleme
                addTodoUI(inputText);
                //?  2. Storage ekleme
                addTodoStorage(inputText);
                //? 3. Bilgilendirme mesajı yapma
                showAlert("success", "Todo Eklendi.."); 
             }
            
             e.preventDefault(); 

          }

          function addTodoUI(newTodo){
          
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

          function addTodoStorage(newTodo){
            checkTodosFromStorage();
            todos.push(newTodo);
            localStorage.setItem("todos", JSON.stringify(todos));
          }   
        
          function checkTodosFromStorage(){
            if(localStorage.getItem("todos") ===null){
                todos = [];
            }else{
                todos = JSON.parse(localStorage.getItem("todos"));

            }
          }

          function showAlerrt(type, message){
            const div = document.createElement("div");
            div.className="alert alert-"+type;
            
            div.textContent = message;

            firstCardBdoy.appendChild(div);

            settimeout(function(){
                div.remove();
            },2500)  

          }