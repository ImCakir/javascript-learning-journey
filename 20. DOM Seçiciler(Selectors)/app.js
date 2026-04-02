/**-------------------------------------------------------------------------------------------------------------------
 //  ?SELECTORS
 * HTML den 3 şekilde html etiketleri seçilip yaklanır.
  Bir şeyi yakalamak için 3 yöntem var:
  classname, id, tag name' e göre.
  tag name etiket ismi : mesela button

 // TODO: 1. getElementById : id' ye göre elementi yakalar.
 --------------------------------------------------------------------------------------------------------------------*/
  const button = document.getElementById("todoAddButton"); // Çıktısı aşağıdadır
  //<button id="todoAddButton" type="submit" class="btn btn-primary mt-4 btn-sm">Todo Ekleyin</button>
  // id, type, class bunların hepsi attribute olarak adlandırılır.
   



    console.log(button);
    console.log(button.id);
    console.log(button.getAttribute("id")); //* todoAddButton  
    console.log(button.className); //* btn btn-primary mt-4 btn-sm --> burada her bir boşluğa kadar olan yer bir classtır.
                                   //* Burada 4 class var. 1:btn, 2: btn-primary 3: mt-4 4:btn-sm

    console.log(button.getAttribute("class")); //* console.log(button.className); aynı çıktıyı verir.
    //const classListesi = button.classList;
    console.log(classListesi); /*Çıktı :  DOMTokenList(4) --> Bunun bir dizi olduğuna dikkat ediniz.
                                            0 : "btn"
                                            1 : "btn-primary"
                                            2 : "mt-4"
                                            3 : "btn-sm"
                                            length : 4
                                            value : "btn btn-primary mt-4 btn-sm"
                                            [[Prototype]]:  DOMTokenList */

     const classListesi = button.classList[3];                                      
    console.log(classListesi); // btn-sm


    classListesi.forEach(function(className){ // forEach ile class dizisinde gezinebiliriz
        console.log(className);
    })
    console.log(classListesi);


    let buttonText = button.textContent;
    console.log(buttonText); //* Todo Ekleyin

    let buttonText2 = button.innerHTML; // text'in sağ ve solunda html elementi varsa onu da algılar.
    //  O elementın gorevı neyse onu yapar.
    // örn; button. innerHTML = "<b>Todo Ekleyin</b>"; bu yazıyı bold yapar. b etiketinin görevi bu.
    // ama textContent olsaydı cıktıyı dırekt strıng olarak verırdı. <b>Todo Ekleyin</b> b etiketi işlevini yapmazdı.
    console.log(buttonText2);

 /**-------------------------------------------------------------------------------------------------------------------
  // TODO: 2. getElementByClassName: class ismine göre elementi yakalar.
 --------------------------------------------------------------------------------------------------------------------*/

    const todoList = Array.from(document.getElementsByClassName("list-group-item")); //array döner. 4 tane elementi yakalar.
    //Array.from' u diziye çevirmek için kullandık.

    todoList.forEach(function(todo){
        console.log(todo);
        console.log(todo.className);
        console.log(todo.textContent);

    })

    console.log(todoList);
 /**-------------------------------------------------------------------------------------------------------------------
 // TODO: 3. getElementByTagName: etiket ismine göre elementi yakalar.
 --------------------------------------------------------------------------------------------------------------------*/
    
    const forms = Array.from(document.getElementsByTagName("form"));
    forms.forEach(function(form){
        console.log(form);

    })
    console.log(forms);
    console.log(forms[0]);
    console.log(forms[1].id);
    console.log(forms[1].name);


    const todoList1 =  document.getElementsByTagName("li");
    console.log(todoList1);
 /**-------------------------------------------------------------------------------------------------------------------
 // ! Bir metodla yukarıda ki 3 metodun yaptığı işi yapan 2 metod var: 
 //? Bunlar daha çok kullanılmaktadır.
 //? CSS selectorlar kullanılır. . | # | first-child ...
 // TODO: querySelector - querySelectorAll
 --------------------------------------------------------------------------------------------------------------------*/
    const clearButton = document.querySelector("#todoClearButton");
    // # sembol css den gelen bir özellik. # --> id yi temsil eder.
        console.log(clearButton);
    console.log(document.getElementById("todoClearButton")); // ikisi aynı işi yapar.

    const todoList3 = document.querySelector(".list-group");
    // . css den gelen bir özelliktir. . --> class ı temsil eder.
    console.log(todoList3);

    //Aynı class ismi birden fazla kullanıldıysa ve hepsini getirmek istiyorsM QuerySelectorAll ile kullanılmalıdır.
    const todoListe = document.querySelectorAll(".list-group-item");
    console.log(todoListe);

     const todoListe1 = document.querySelectorAll(".list-group-item")[2]; // 2. index' i getir. Yani Todo 3' ü getirir.
    console.log(todoListe1);

    const todoLs = document.quearySelectorAll("li"); // etiket ismine göre
    console.log(todoLs);

    const todoLs1 = document.quearySelectorAll("li:last-child"); // etiket ismine göre son Todo 4 ü getirir.
    console.log(todoLs);

    const todoLs3 = document.quearySelectorAll("li:nth-child(2)"); // 1 den başlar. 2. Todo 2 yi getirir.
    console.log(todoLs3);

    // odd ve even
    // const todoLs3 = document.quearySelectorAll("li:nth-child(even)"); // Çiftleri getirir. 2 ve 4 ü
    // console.log(todoLs3);

    // const todoLs3 = document.quearySelectorAll("li:nth-child(odd)"); // Tekleri getirir. 1 ve 3 ü
    // console.log(todoLs3);

    // Şu da yapılabilir. Array e çevrilip arkaplan rengi değiştirilebilir.

    //* const todoLs3 = Array.from(document.quearySelectorAll("li:nth-child(even)")); Dİziye çevrildi
    //*  todoLs3.forEach(function(todo){ // 2 ve 4'ün 
    //*    todo.style.backgroundColor = "lightgrey"; arkaplan rengini açıkgri yap dedik.
    //*    })
    // console.log(todoLs3);
