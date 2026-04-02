/**
 *    ASYNC AWAIT
 * Promise-then zinciri oluşması okunabilirlik açısından iyi olmayabilir. Bu sebeple daha gelişmiş bir tekniktir :)
 * 
 *  then(){
 *          then(){
 *              then(){
 *                  console.log("Çağla..")
 *              }
 *          }
 *      }
 */

  // İnceleyiniz.
  // Bir fonksiyon async ile işaretlenirse geriye Promise döner.
    function hello(){
        return "Hello World!!..";
    }

    console.log(hello()); // ---> String döner

    // İnceleyiniz.

    async function hello(){
        return "Hello World!!..";
    }

    console.log(hello()); // ---> Promise döner  
    hello()
    .then((res) => console.log(res)); // ---> handle edildi :) 

 // İki istek atıcaz: 1. postId: 1 ' si 1 olanların post unu getir.Burdan aldığı id'yi postId' ye geçirip postun yorumlarını getircez.
 // Kodun karmaşıklaştığına dikkat ediniz.


    document.querySelector("#button").addEventListener("click", ()=>{
        fetch("https://jsonplaceholder.typicode.com/posts/1") // istek attık, post'u getir
        .then((response) => response.json())
        .then((post) => {
            console.log(post.id);  //id'si 1 olan postu getrdi.
            console.log(post);
            // yorumları burda getırcez..
            fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`) // promise<Response> döner
            .then((response) => response.json()) // promise aldım
            .then((comments) => console.log(comments)) // handle ettim. Yorumlar geldi

        })
    })


  // Aynı örneğin async await ile yapımını inceleyiniz.  Bİr yerde await kullanılıyorsa, kullanılan metodu kendısı async işaretlenmeli
  // sen bekle, bitince sonrakı satıra gec


     document.querySelector("#button").addEventListener("click", async ()=>{
      const responsePost =   await fetch("https://jsonplaceholder.typicode.com/posts/1") // isteğin gidip gelmesi için bir süre
     //  geçecek yani buranın istek at, ve bekle. Burası response tipinde promise döner.
        const post = await responsePost.json(); // burayı bekletiyoruz. await bu satırın bitmesini bekler. sonra sonrakı satıra 
        // gecer.
        console.log(responsePost);

        const responseComments = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`) 

        const comments = await responseComments.json();
        // console.log(post, comments);
        console.log(comments);
                                                                
     })


     // Yukarıda kı kodu bıraz daha kısaltabiliriz. Okunabilirliğin arttığına dikkat ediniz :) 

     document.querySelector("#button").addEventListener("click", async ()=>{
        const post =  await ( await fetch("https://jsonplaceholder.typicode.com/posts/1")).json();
        const comments = await (await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`)).json();
        console.log(post, comments);
                                                                
     })
