 /*--------------------------------------------------------------------------------------------------------------------
 // ? DESTRUCTING KULLANIMI

 * Bir array veya object içindeki değerleri kolayca değişkenlere ayırma/atama yöntemidir.
 - Yani artık numbers[0], numbers[1]… demene gerek yok, direkt x, y, z ile ulaşabilirsin.
 * Eski yöntem ile
 --------------------------------------------------------------------------------------------------------------------*/
   const vehicles = ['mustang','f-150', 'expedition'];

   const car_ = vehicles[0];
   const truck_ = vehicles[1];
   const suv_ = vehicles[2];
 
 /*------------------------------------------------------------------------------------------------------------------
 * Desctructing kullanarak aynı ornegı ınceleyınız.
 	•	vehicles1 array’inin elemanları sırayla car, truck, suv değişkenlerine atanıyor:
 -------------------------------------------------------------------------------------------------------------------*/  

 const vehicles1 = ['mustang','f-150', 'expedition'];
 const [car, truck, suv] = vehicles1;
 console.log(vehicles1)
 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
 -------------------------------------------------------------------------------------------------------------------*/  
   const calculate = (a,b) => {
    const sum = a + b;
    const minus = a - b;
    const multi = a * b;
    const divided = a / b;

    const array = [sum, minus, multi, divided]
    return array;

   }
                // dizi döner
   let [a,b,c,d] = calculate(10,2);

   console.log(a,b,c,d);
 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
 *  [] --> Dizi 
 *  {} --> Obje
 -------------------------------------------------------------------------------------------------------------------*/ 
   const person = {
        firstName : "Çağla",
        lastName : "Çakır",
        salary : 5000,
        age : 23

   }

   //let isim, soyisim, maas, yas;

 //    isim = person.firstName
 //    soyisim = person.lastName
 //    maas = person.salary
 //    yas = person.age

 let {firstName,lastName , salary, age} = person // başka değişkenlerle kullanmak için

 // let {firstName : isim, lastName : soyisim, salary : maas, age : yas} = person 
 //  console.log(isim, soyisim ,maas , yas)


   console.log(firstName,lastName , salary, age)