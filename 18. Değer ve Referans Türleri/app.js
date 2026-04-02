
 /**-------------------------------------------------------------------------------------------------------------------
 *? DEĞER VE REFERANS TİPLERİ
 ** İlker Veri Tipleri(Primitive):
 ** String
 ** Number
 ** Boolean
 ** Undefined
 ** Null
 ** Symbol
 * ? REFERENCE VERİ TÜRLERİ
 * * Object
 * * Array
 * * Function
 * 
 *  Değer tipleri belleğin STACK kısmında tutulurken Referans tipleri HEAP te tutulur
 --------------------------------------------------------------------------------------------------------------------*/

 /**-------------------------------------------------------------------------------------------------------------------
 *  İlker Veri Tipleri(Primitive) birbirlerine değer ataması yaparken aralarında hiçbir bağ bulunmaz. Örneği incele
 * yiniz.
 * * b' nin değeri değişti ama bu a' nın değerini değiştirmedi.
 --------------------------------------------------------------------------------------------------------------------*/
  let a = 7;
  let b = a;

  console.log("a : " + a);
  console.log("b : " + b);

  console.log("------------------------");

  b = 10;
  console.log("a : " + a);
  console.log("b : " + b); 
 /**-------------------------------------------------------------------------------------------------------------------
 * *  Ram bellekteti adresleri farklıdır. O yüzden eşit değillerdir.
 --------------------------------------------------------------------------------------------------------------------*/

 let dizi1 = [1, 2, 3];
 let dizi2 = [1, 2, 3];
 // let dizi2 = dizi1; --> dizi1'in. baktığı yere bak demektir. Bu da aynı olduğundan eşit olur.
    
 if(dizi1 == dizi2){ // referans karşılaştırması. Burada aynı yere bakmamaktadırlar.
    console.log("eşittir");
 }else{
    console.log("eşit değildir.");
 }
 //  console.log(dizi1);
 //  console.log(dizi2);

 /**-------------------------------------------------------------------------------------------------------------------
 * * İnceleyınız. Yapılan değişiklikler birbirini etkilemişitr.
 --------------------------------------------------------------------------------------------------------------------*/

 let dizi3 = [1, 2, 3];
 let dizi4 = dizi3;
 
 dizi3.push(12);

 console.log(dizi3);
 console.log(dizi4);
