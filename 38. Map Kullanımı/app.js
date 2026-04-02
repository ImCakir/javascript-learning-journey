 /*------------------------------------------------------------------------------------------------------------------
  //? MAP KULLANIMI

 * Key(anahtar) value(değer)
 * Dizilerin alternatifi olarak kullanılır. Bir dizi türüdür.
 * set: Map'in içini doldurmak için kullanılan metod.
 * key ve value ya istenilen tipte değer verilebilir.
 * get metodu aldığı key' e göre value' yu getirir.return eder.
 * size : bir property olduğu için size() --> bu şekilde kullanılmaz. direkt size --> bu şekilde kullanılır.
 * değer silme, delete metodu ile gerçekleştirilir. parametre olarak key alır. Geriye boolean olarak döner :) 
 * has metodu: map içinde bu değer var mı? key alır, boolean döner.
 * map üzerinde for of ile dönülebilir.
 * keys metodu key leri döner.
 * values metodu value ları döner.
 
 -------------------------------------------------------------------------------------------------------------------*/ 
 /*------------------------------------------------------------------------------------------------------------------
 * Verilen key value değerlerini inceleyiniz.
 -------------------------------------------------------------------------------------------------------------------*/ 
 
 
 const map_ = new Map();
 map_.set(1, "Çağla");
 map_.set(true, 5);
 map_.set([1,2,3],{firstName : "Onur", lastName : "Özcan"});
 map_.set(true,"5");

 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
 -------------------------------------------------------------------------------------------------------------------*/ 
  const map1 = new Map();

  let value;
  map1.set(34, "İstanbul");
  map1.set(35,"İzmir");
  map1.set(6, "Ankara");
  map1.set(1,"Adana");
   
  console.log(map1.get(6));
  console.log(map1.get(34));

  value = map1.size;

  value = map1.delete(34);
  console.log(map1.size);
  console.log(value);

  comsole.log(map1.has(35));
  comsole.log(map1.has(55));

  for(let [key, value] of map1){ // Destructing 
    console.log(key, value);
  }
 //  let array = [34, 'İstanbul'];
 //  let[a,b]  = array;
 //  console.log(a,b);

 //   for(let value of map1){ // cıktı olarak her bır key value yu bir dizi olarak verir
 //     console.log(value);
 //   }

 //const keys = map1.keys();
 //  const keys = Array.from(map1.keys());
 //  console.log(keys); // bu array değildir. forEach ile dönülmez.

 //  keys.forEach((key) => {
 //     console.log(key, map1.get(key)); // value lara keyler üzerinden erişiliyordu. get metoduna keyleri veririz, 
 //çünkü elimizde var.
 //  })
 for(let key of map1.keys()){
    console.log(key);
 }

 for (let value of map1.values()){
    console.log(value);
 }

  
 // MAPTEN ARRAY E ÇEVİRMEK
 //    const array2 = [
 //     [34, "İstanbul"],
 //     [35,"İzmir"],
 //     [6, "Ankara"],
 //     [1, "Adana"]
 //   ]
 const array = Array.from(map1); // çıktı da array içinde array görürüz

 console.log(map1);
 array.forEach((value) => {
    console.log(value[0], value[1]); // 1. index valueları 0. index key leri yazdırır
 })
 // ARRAY 'i MAP' e ÇEVİRMEK
   const array2 = [
   [34, "İstanbul"],
   [35,"İzmir"],
   [6, "Ankara"],
   [1, "Adana"]
  ]
 const myMap = new Map(array2);
 console.log(myMap);

 const myArray = Array.from(myMap);
 console.log(myArray);

 let key = [1, 2, 3];

 map1.set(34, "İstanbul");
 map1.set(35, "İzmir");
 map1.set(6, "Ankara");
 map1.set(1,"Adana");
 map1.set(key,"Array");

 console.log(map1.get(key)); // Çıktı olarak: Array verir. Aynı key'i kullanıyorum.



 //  map1.set(34, "İstanbul");
 //  map1.set(35, "İzmir");
 //  map1.set(6, "Ankara");
 //  map1.set(1,"Adana");
 //  map1.set([1,2,3],"Array");

 //  console.log(map1.get([1,2,3])); // Çıktı olarak: undifened verir. Direkt referans tipi verildiğinde aynı yerı gostermez ram de
 // bu sebepten bu şekilde yapılmsı dogru değildir. Referans tipi verilemez. Ancak aynı değişkende tutulursa olur.Obje tipi
 // içinde bu geçerlidir.










 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
 -------------------------------------------------------------------------------------------------------------------*/ 