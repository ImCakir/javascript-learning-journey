  /**-------------------------------------------------------------------------------------------------------------------
 * ? STRING METODLARI
 * 
 * charAt()
 * concat()
 * indexOf()
 * lastindexOf()
 * toUpperCase()
 * toLowerCase()
 * trim()
 * slice()
 * substring()
 * replace()
 * split()
 * valueOf()
 * startWith()
 * endsWith()
 --------------------------------------------------------------------------------------------------------------------*/

  let kurs = "Modern Web Geliştirme Kursu";
  let text = "              Modern Web Geliştirme Kursu             ";
  let tarih = "2026";

  let karakter = kurs.charAt(1);
  console.log(karakter);

  let sonuc = kurs.concat(" ",tarih);
  console.log(sonuc);

  let index = kurs.indexOf("o");
  console.log(index);

  let indis = kurs.lastIndexOf("Kursu");
  console.log(indis);

  let upper = kurs.toUpperCase(kurs);
  console.log(kurs);
  console.log(upper);


  let lower= kurs.toLowerCase(kurs);
  console.log(kurs);
  console.log(upper);

  console.log(text);
  console.log(text.trim());

  console.log(kurs);
  console.log(kurs.slice(7,10)); // 7. index ten başla 10. index e kadar git. 10 dahil değil.

  console.log(kurs);
  console.log(kurs.replace("Modern","Güncel"));
  

  console.log(kurs);
  let dizi = kurs.split(",");
  console.log(dizi);

  console.log(kurs.valueOf());

  console.log(kurs);
  console.log(kurs.startsWith("M"));

  console.log(kurs);
  console.log(kurs.endsWith("Kursu"));




















