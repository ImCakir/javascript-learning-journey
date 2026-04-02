 /**-------------------------------------------------------------------------------------------------------------------
 * ? METOTLARA GİRİŞ
 * -Metodlar(function) yazıldıktan sonra çalışması için çağrılması gerekir.
 * -Sayfa içerisinde istenilen yerde yazılabilir metodla.r
 * - Yapısı aşağıdaki gibidir.
 * 
 * Parametresiz metodlar ve değer döndürmeyen metodlar
      
    **          function metodIsmi(){
    **              //kodlar
    **           }
 --------------------------------------------------------------------------------------------------------------------*/

    function yazdir(){
        debugger;
        console.log("Çağla");
    }

    yazdir();
    debugger; // debug modda öalıştırıyoruz. f6
    yazdir();

 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: Aşağıdaki metodu inceleyiniz.
 * bu metodlar parametresiz metodlardır , parametreli metodlarda vardır.
 --------------------------------------------------------------------------------------------------------------------*/
    toplam();

    function topla(){
        console.log(5 + 7);
    }
 /**-------------------------------------------------------------------------------------------------------------------
 * Parametreli metodlar.
 * parametreler yazılırken let,const vs yazılmaz
 --------------------------------------------------------------------------------------------------------------------*/

    function yazdir(isim,soyisim){
        debugger;
        console.log(isim + " " + soyisim);

    }

    debugger;
    yazdir("Çağla", "Çakır");
    yazdir("Onur", "Özcan");
 
 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: Metodu inceleyiniz.
 --------------------------------------------------------------------------------------------------------------------*/
    cube(5);
    cube(3);

    function cube(sayi){
        console.log(sayi*sayi*sayi);
    }

 /**-------------------------------------------------------------------------------------------------------------------
 * TODO: Metodu inceleyiniz.
 --------------------------------------------------------------------------------------------------------------------*/

    let age = Number(prompt("Yaşınızı Giriniz: ")); //buradaki age ile kontrolEt(age) aynı age değildir.

    kontrolEt(age);

    function kontrolEt(age){
        if(yas>18){
            console.log("Ehliyeti alabilirsiniz");
        }else{
            console.log("Ehliyeti alamazsınız");
        }
    }
 /**-------------------------------------------------------------------------------------------------------------------
 * ! Geriye Değer Döndüren Metodlar 
 * return ile yapılır
 * return den sonra yazılan hiçbir kod çalışmaz.
 --------------------------------------------------------------------------------------------------------------------*/



    let donenDeger = cube(2); // yanı buraya dönecek...
    kareAl(donenDeger);


    function kareAl(sayi){
        let sonuc = sayi*sayi;
        console.log(sonuc);
    }

    function cube(sayi){
        let sonuc = sayi*sayi*sayi;
        console.log(sonuc);
        return sonuc; // Çağırıldığı yere döner

    }

    //sonuc;  Buraya erişilemez. 
 /**-------------------------------------------------------------------------------------------------------------------
  RETURN 
 * 1- Bir değeri metodun dışarısına çıkarmak, taşımak için kullanılır.
 * 2- bir metodu bitiren anahtar kelimedir.
 --------------------------------------------------------------------------------------------------------------------*/

    //let donenDeger = cube(2); 
    function cube(sayi){
        let sonuc = sayi*sayi*sayi;
        console.log(sonuc);
        return sonuc; // Çağırıldığı yere döner
        console.log("Çağla");

    }

 /**-------------------------------------------------------------------------------------------------------------------
 * void metod : Geriye değer döndürmeyen metod
 --------------------------------------------------------------------------------------------------------------------*/

    yazdir();

    function yazdir(){
        console.log("Çağla");
        //void : geriye değer döndürmeyen
    }

 /**-------------------------------------------------------------------------------------------------------------------
 * Kelime sayısı bulma uygulamsı
 --------------------------------------------------------------------------------------------------------------------*/
    
    let metin = "Şuan manitama çok sinir olmaktayım"

    let harf = prompt("Harfi giriniz");

    let sonuc = bul(harf);
    alert("Harf Sayısı :" + sonuc);

    function blur(harf){
        let toplam = 0;
        for(let i = 0; i < metin.length; i++){
            if(metin.charAt(i).toLowerCase() === harf.toLowerCase()){
                toplam+=1;

            }
        }
        return toplam;    
    }


 /**-------------------------------------------------------------------------------------------------------------------
 * Mükemmel sayı uygulaması
 * 6 - 28 - 496
 * 6 = 1,2,3,6 = 12 6*2 = 12
 * Sayının bölenlerini buluyoruz.Toplamını alıp 2 katını alıyoruz.Sonuc sayının ıkı katıına eşit ise mukemmel sayıdır
 --------------------------------------------------------------------------------------------------------------------*/


    isPerfectNumber(496);

    function isPerfectNumber(number){
        let toplam = 0;
        for(let i=2; i<=number/2; i++){
            if(number%i==0){
                toplam+=i;

            }
        }
        toplam+=1+number; //1 ve sayının kendısını de eklıyoruz

        if(toplam==number*2){
            console.log("Mükemmel sayıdır..");
        }else{
            console.log("Mükemmel sayı değildir..");
        }



    }



 /**-------------------------------------------------------------------------------------------------------------------
  * Decimal to Binary Conversion
 --------------------------------------------------------------------------------------------------------------------*/

      convertDecimalToBinary(10);  
 
 function convertDecimalToBinary(number){
            let binary ="";
            while(true){
                binary+=(number%2).toString();
                number = Math.floor(number/2);
                if(number==1){
                    binary+=1;
                    break;
                }
            }
            let result = reverse(binary);
            console.log("Sonuç : " + result);
        }

 function reverse(binary){

    for(let i = binary.length-1; i>=0; i--){
        reverseBinary+=binary.charAt(i);
    }
    return reverseBinary;
 }


 /**-------------------------------------------------------------------------------------------------------------------
  * Binary to Decimal Conversion
 --------------------------------------------------------------------------------------------------------------------*/


    let binary = "1000000011";

    function convertBinaryToDecimal(binary){
        let toplam = 0;
        let ust = 0;

        for(let i = binary.length-1; i>=0; i--){
            if(Number(binary.charAt(i))!= 0){
            toplam+= Number(binary.charAt(i)) * Math.pow(2, ust);

            }
            ust++;

        }
        console.log("Sonuç: " + toplam);

    }


    convertBinaryToDecimal(binary);











