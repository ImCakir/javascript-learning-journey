 // ? CALLBACK NEDİR?

 //**  timig - event - http istekleri asenkron idi :)
 // aşağıdaki örnek bir senkron örneğidir.
 function getName(){
    console.log("Çağla");
 }

  function getSurname(){
    console.log("Çakır");
 }

 getName();
 getSurname();

 // Aynı ornek asenkron yapalım :)


  function getName(){
    setTimeout(() => {
        // servisten ismimi getirdi  1 sn de :)
      console.log("Çağla");  
    }, 1000);
    
 }
 // yarın sn de de bu bilgi geldi :)

  function getSurname(){
    setTimeout(() => {
      console.log("Çakır");
    }, 500);
    
 }

 getName(); // Asenkron çalışacağı için eş zamanlı çalışmaya başlar. yarım sn geçer geçmez ÇAkır ı görcez, diğer yarım sn de ÇAğla' yı görcez
 getSurname(); // Metodların çağırma sırarını değiştirsek de aynı çıktı gelcek.
 // Bir servisten dönen cevabın süresini tahmin edemeyiz. Dönülecek değerin süresi değişeceği için hep asenkron problemi yaşanır.
 // ad beklerken soyad gelcek ya da tam tersı gibi durumlar meydana gelebilir. Bu sorunu yönetebilmek iin Callback - promise - async await
 // leri kullancağız. En eski yöntem callback lerdir :) 

 // Mdtodlarımız asenkron ve bunları çağırma sırasının hiçbir önemi yoktur. Çünkü aynı anda çalışacaklardır. Döndükleri süreye göre
 // çıktılarda farkllılıklar olacaktır.
 // Callbackler ile metodları önceliklendireceğiz. Yani önve GetName() çalışsın sonra getSurname(); metodu çalışsın :) Asenkronu 
 // senkrona çevirdiğimiz için 1.5 sn de tamamlanacak. Asenkron durumda 1 sn de tamamlanıyordu. Bu anlamda bir dezavantaj vardır.
 // Ama kodun çalışma mantığı olarak da bir avantaj sağlar. Dieğr türlü kod elimizde patlayacaktır :) 
 // Callback : bir fonksiyonu bir fonksiyona parametre geçerek asenkron yapıyı senkrona çeviririz :)

   function getName(callback){ // --> callback = getSurname 
    setTimeout(() => {
       
      console.log("Çağla");   //burası yazıldıktan sonra
      callback(); //isimli metodu tetikliyorum :) callback getSurname'i temsil ediyordu :)
      // getSurname metodu tam olarak bu noktda çalışır
    }, 1000);
 }

  function getSurname(){
    setTimeout(() => {
      console.log("Çakır");
    }, 500);
    
 }

 getName(getSurname) // --> parametremi verdim (bir fnx.'u bir fnx'a parametre olarak verdim)

// Program çalıştı
//getName e callbak verdim. getName ', çağırırken getSurname'i parametre olarak geçtim. 
// callback artık getSurname'i tutuyor. 1 sn sonra Çağla' yı yazdı, callback(); kısmında getSurname metodu çağırılır
// yarım sn sonra ÇAkır çıktısı alınır :)

// Örneği inceleyiniz :)

 function getName(callback){  //ilk bu çalışır
    setTimeout(() => { 
       let name = "Çağla"; // servisten geldi :)
      callback(name); //servisten gelen name ' i callback e verdim. giderken name'i de götür demiş oluyoruz
    }, 1000);
 }

  function getSurname(name){ // yukarıdan almıştık . sonra bu metod çalışır
    setTimeout(() => {
        let surname = "Çakır" // servisten geldi
      console.log(name, surname);
    }, 500);
    
 }

 getName(getSurname);

 //** */ Örneği inceleyiniz.  Aşağıdaki gibi de metodlar çağırılabilir. :)
 // const a = () => {} --> u kısım callback ı temsil edir.



  function getName(callback){  //ilk bu çalışır
    setTimeout(() => { 
       let name = "Çağla"; // servisten geldi :)
      callback(name); //servisten gelen name ' i callback e verdim. giderken name'i de götür demiş oluyoruz
    }, 1000);
 }

  function getSurname(name){ // yukarıdan almıştık . sonra bu metod çalışır
    setTimeout(() => {
        let surname = "Çakır" // servisten geldi
        callback(surname);
    }, 500);
    
 }

 getName((name) => { // 1. callback olan arrrow function.Mor parantezler ilk callback
    getSurname(name, (surname) => { // 2. callback olan arrow functıon. sarı parantezli kısım 2. callback
        conaole.log(name, surname);
    })
 });

// **  Örneği inceleyiniz :) Okunabilir olmadığına dikkat ediniz. callback hell
// ismi bulmak için soy isme, yaşı bulmak için isim + sorisme ihtiyac vardır.

function getAge(name, surname, callback){
    setTimeout(() => {
        let age = 23; // ismi çağla ve soyadı çakır olanı yaşı servisten getirdi :)
        callback(age);
    }, 300);
    
}

 function getName(callback){  //ilk bu çalışır
    setTimeout(() => { 
       let name = "Çağla"; // servisten geldi :)
      callback(name); //servisten gelen name ' i callback e verdim. giderken name'i de götür demiş oluyoruz
    }, 1000);
 }

  function getSurname(name){ // yukarıdan almıştık . sonra bu metod çalışır
    setTimeout(() => {
        let surname = "Çakır" // servisten geldi
        callback(surname);
    }, 500);
    
 }

 getName((name) => { // 1. callback olan arrrow function.Mor parantezler ilk callback
    getSurname(name, (surname) => { // 2. callback olan arrow functıon. sarı parantezli kısım 2. callback
       getAge(name, surname, (age) => {
            console.log(name, surname, age);
       })
    })
 });