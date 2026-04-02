 /*------------------------------------------------------------------------------------------------------------------
 // ? SPREAD OPERATÖRÜ
 
    •   Spread operatörü ... şeklinde yazılır ve bir array veya object’in elemanlarını açmak için kullanılır.
	•	Array veya object kopyalamak, birleştirmek veya fonksiyona parametre olarak göndermek için kullanılır.

 -------------------------------------------------------------------------------------------------------------------*/
 
 let number = [10, 20, 30, 40]
  function add(a, b, c, d){
    console.log(a + b + c + d)
  }

 //   add(10, 20, 30, 40)
 // Eski Yöntem
 // add(numbers[0], numbers[1], numbers[2], numbers[3])
 // Yeni Yöntem
 add(...number) // ... dizi adı verildiğinde karşılığı şu (dilimleme): numbers[0], numbers[1], numbers[2], numbers[3]

 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
 -------------------------------------------------------------------------------------------------------------------*/ 
   const diller1 = ["java", "c#"]

   //ESki yöntem
   //* const diller2 = ["php", "python",diller1[0], diller1[1]]
   
   console.log(diller2)

    // Yeni yöntem
    const diller2 = ["php","python", ...diller1] //* ...diller1 : bu kapalu hali ; açık hali ise: diller1[0], diller1[1]

   console.log(diller2)
 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
 	•	... → rest operator, destructuring’de “geriye kalan tüm elemanları array olarak al” demek
	•	a, b → ilk iki eleman ayrı değişken
	•	kalanSayilar → array olarak geri kalan elemanlar
 -------------------------------------------------------------------------------------------------------------------*/  

   const numbers = [1,2,3,4,5,6,7,8,9]

   let [a,b, ...kalanSayilar] = numbers; // numbers daki 1'i a ya 2' yi b değişkenine koy. geri kalanları bir dizide topla

   console.log(a,b, kalanSayilar);
 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
 -------------------------------------------------------------------------------------------------------------------*/ 
 
   const array1 = ["Çağla", "Onur", "Veli", "Mehmet"]
   let array2 = [];

    array2[0] = array1[0];
    array2[1] = array1[1];
    array2[2] = array1[2];
    array2[3] = array1[3];

    console.log(array2);
 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz. Yukarıdaki örnek aşağıdaki gibi yapılabilir.
 -------------------------------------------------------------------------------------------------------------------*/  

 array2 = [...array1]
 console.log(array2);
 /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz. En temiz haliyle atama aşamasında kopyalama yapılabiilir.
 -------------------------------------------------------------------------------------------------------------------*/  
  const array3 = [...array1]
  console.log(array3)