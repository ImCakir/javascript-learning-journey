 /**-------------------------------------------------------------------------------------------------------------------
 // ? LOCAL STORAGE
 -- Kullanımı Session Storage ile aynıdır.
 --------------------------------------------------------------------------------------------------------------------*/
 // Değer ekleme
 localStorage.setItem("motion1", "Push Up");
 localStorage.setItem("motion2", "Barfix");
 localStorage.setItem("motion3", "Burpee");
 localStorage.setItem("motion4", "Squat");

 // Değer Alma

 let value = localStorage.getItem("motion1");
 console.log(value);


 // Değer Silme
 localStorage.removeItem("motion4");

 // Tümünü temizle

 // localStorage.clear();


 let motions = ["push up", "Barfix", "Burpee", "Squat", "Chin up"];

 localStorage.setItem("motions", motions); // String gibi algılar
 localStorage.setItem("motions",JSON.stringify (motions)); // Array mış gibi gömer. 

 let val = JSON.parse(localStorage.getItem("motions"));
 val.forEach(function(motion){
  console.log(motion);
 })
 


