
 // ? Değişken Tanımlama - var | let | const
 // ? var | let | const Neye Göre Seçilmektedir?
 // /*---------------------------------------------------------------------------------------------------------------------

 //** - Bizim java da bilidğimiz int yas = 23; değişkenin bir türü vardı. ve o türe göre isimelndirme yapıyorduk. int ise int, 
 //** - string ise String, char, long , int, boolean gibi gibi ..

 //** - Ama js de böylr bir değişken türü yoktur. Değişkenlerin hepsi var | let | const bunlarla tanımlanmaktadır. 

 //** - var/let/const degiskenIsmi = degiskenDegeri;
 //** - ** var ile tanımlanan her şey : function scope olur. Ancak blok ve functıon dışında tanımlıysa global scope tur.
 //** - functıon ıcerısınde tanımlandıgında zaten functıon scope, block scope 
 //** - içerisinde tanımlandıgında da functıon scope muş gibi davranır. Bu özelliği bakımından avantajdır.Ancak var kullanımının
 /** - dezavantajıda vardır. var functıon scope oldugu ıcın cogu yerden erısılıdgınden am bellekte cok yer kaplar. 
 //**  ve uygulamayı yavaşlatır. Bu sebepten Let ve Const vardır.

 // ---------------------------------------------------------------------------------------------------------------------*
 //**function dışında tanımlanan değişkenler : global scopetur. Her yerden erişim mümkün
 //?    function selamVer(){
 //?         var selam = "Herkese selam"; // function scope. fonx {}' ları içerisinde tanımlanan değişkenlerdir. 
 //?                                      if/while/for/do-while dışı + fonx içi erişim

 //  ?        if(true){  if/while/for/do-while {}' blokları içerisinde tanımlanır ve sadece burada erişim vardır.: blok scope. 
 //  ?             var b = 10; // ! burası block scope olmasına rağmen VAR ile tanımlanan her şey fUNCTION SCOPE tur.               // boyle olması sebebıyle functıon ıcerısınden de erişim vardır **
 //  ?            console.log(b);
 //  ?       }
 //  ?     console.log(b); // ** Burada b' ye functıon ıcerısınde erısım vardır. cunku b VAR olarak tanımlanmsıtır...
 //  ?      console.log(selam);
 //  ?    }

 //  ?  selamVer();

 /*---------------------------------------------------------------------------------------------------------------------
 //**    - Globale tanımlanan var tipine iki kere tanımlama yapılırsa en son yapılan tanımlamayı console da görürüz.
 //**    - Globale tanımlama için {} parantezler ile tanımlanmayan değişkenlerde diyebiliriz. Çünkü bunlar asla kıvırcık {} 
 //**    parantezler ile tanımlanmaz.
 // ---------------------------------------------------------------------------------------------------------------------*/

 //  ?    var a = 5;
 //  ?    var b = 10;
 //  ?    console.log(a); // !  a 'yı 10 olarak görürüz.

  /*--------------------------------------------------------------------------------------------------------------------
        let sayi = 10;
 //**  - let/const : block scope özelliğine sahiptir.
 //**  - Aşağıdaki örnekte block scope ta b --> let olarak tanımlandığından b'ye scope dışından erişilemez.
 // ---------------------------------------------------------------------------------------------------------------------*/

 // ? function selamVer(){
 // ?       var selam = "Herkese selam"; 

 // ?        if(true){   //  ** b' ye sadece bu block' ta ERİŞİM var..
 // ?              let b = 10; 
                           
 // ?              console.log(b); // Erişim var..
 // ?       }
        //?  console.log(b);  //** Erişim YOK.. b is not defined.
 // ?        console.log(selam);
 // ?     }

 // ?     selamVer();

 /*--------------------------------------------------------------------------------------------------------------------
 //**    - const için de aynı özellik geçerlidir.
 // ---------------------------------------------------------------------------------------------------------------------*/

 //   ?   function selamVer(){
 //   ?      var selam = "Herkese selam"; 

 //   ?      if(true){   //  ** b' ye sadece bu block' ta ERİŞİM var..
 //   ?           const b = 10; 
                           
 //   ?            console.log(b); // Erişim var..
 //   ?      }
        // ?  console.log(b);  //** Erişim YOK.. b is not defined.
 //  ?       console.log(selam);
 //  ?    }

 //  ?    selamVer();

 /*---------------------------------------------------------------------------------------------------------------------
 //**  - Block dışından erişim olmaz
 // ---------------------------------------------------------------------------------------------------------------------*/
       
 // ? if(true) {
 // ?       let a = 5;
 // ?       let b = 10; 
       
 //? }
 // ?  console.log(a); // !  'a' is not defined
 /*--------------------------------------------------------------------------------------------------------------------
 //**  - LET ve CONST Farkı
 //**  - const : constant dan gelir. : sabit, değişmez

 // ? const a = 10;
 // ?       a = 15;
 // ?   console.log(a); // a değeri sonradan değiştirelemez.Assignment to constant variable.

 // ---------------------------------------------------------------------------------------------------------------------*/

 //?   let a = 10;
 //?   a = 15;
 //?   a = 12;
 //?    console.log(a); // a değeri en son veriler değeri almasına izin verir.

 /*---------------------------------------------------------------------------------------------------------------------
  //**- Örneği inceleyiniz. Detaya takılmayınız, ileride anlatılacak. Sadece let ve const farkına odaklanınız. Kodu çalıştır
 //** ve console da ki çıktısına bak. 
 ---------------------------------------------------------------------------------------------------------------------*/

 //? const user = {
 //?        username : "cagla",
 //?        password : 7162

 //? }
 //? console.log(user);  // user objesindeki usernsme ve password değişkenlerini değerleriyle birlikte console da görürüz.



 /*---------------------------------------------------------------------------------------------------------------------
 //** - Eğer yukarıdaki kod şu şekilde olsaydı hata verir.
 ---------------------------------------------------------------------------------------------------------------------*/

 //?     const user = {  // ** user objesi burada tanımlandı ve içerisindeki değişkenlere değer verildi
 //?        username : "cagla",
 //?        password : 7162

 //?      }

 //?      user = {}; // ** Sonra user objesine yeni değer atamaya çalışıyorum

 //?       console.log(user); // ** buranın çıktısı şunu der "Assignment to constant variable." 

 /*---------------------------------------------------------------------------------------------------------------------
 //**  - Eğer yukarıdaki kod şu şekilde olsaydı hata verir.
 ---------------------------------------------------------------------------------------------------------------------*/

 //?      const user = {  // ** user objesi burada tanımlandı ve içerisindeki değişkenlere değer verildi
 //?        username : "cagla",
 //?        password : 7162
 //?     }

 //?      user = {age : 23}; // ** Bu şekilde bir atama yaparsam da hata alırım. user = diyip bir şey atamaya çalışıyorum

 //?      console.log(user); // ** buranın çıktısı şunu der "Assignment to constant variable." 

 /*---------------------------------------------------------------------------------------------------------------------
 //** - Yukarıdaki hataların hepsinin sebebi objenin const olarak tanımlanmasıdır. const' un değiştirilemez özelliğinden 
 //** kaynaklanır.
 ---------------------------------------------------------------------------------------------------------------------*/
 /*---------------------------------------------------------------------------------------------------------------------
 //** - Şu şekilde const ile değişiklik yapılabilir
 ---------------------------------------------------------------------------------------------------------------------*/

 //?      const user = {  // atamanın sağ taraıfına yeni bir şey atayamayız. ama değişiklik yapılabilir.
 //?        username : "cagla",
 //?        password : "7162"
 //?         }
 //?        user.username = "caglacakir"; // yeni bir atama yapıldı. user' ın içindeki username' i değiştiriyorum

 //??       console.log(user); user ı ekrana yazdırıyoruz.

 /*---------------------------------------------------------------------------------------------------------------------
 //** - const yerine let kullanıldığına dikkat ediniz.
 ---------------------------------------------------------------------------------------------------------------------*/

 let user = {  // ** user objesi burada tanımlandı ve içerisindeki değişkenlere değer verildi
       username : "cagla",
       password : 7162
 }

 user = {age : 23};  // ** user objesinin değiştirildiğine dikkat. user = dememk bir şey atamaya çalışıyorum demek 
 console.log(user); 