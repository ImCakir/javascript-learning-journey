// ortak olan tüm özellikler burada yapılacak.


class MigrosBase{
    indirimOrani = 20;
/**
  urunler [ 
  {
  fiyat :10,
  urunAdi: "Süt"
   }
  ]
   urunler adlı bir liste var ve listede ürün nesneleri var.
 Şu şekilde düşünebilirsin: 
 urunler
   |
   |-- 0
        |-- fiyat: 10
        |-- urunAdi: "Süt"
 */
    constructor(isim, soyisim, kartVarmi, urunler){
        this.isim = isim;
        this.soyisim = soyisim;
        this.kartVarmi = kartVarmi;
        this.urunler = urunler;
    }

    hesapla(){
        odenecekTutar = 0;
        if(this.urunlerKontrolEt(this.urunler)){
            if(this.kartVarmi){
                    this.urunler.forEach((urun) => {
                odenecekTutar += (urun.fiyat*(100-this.indirimOrani)/100);
            })
                
            }else{
                  this.urunler.forEach((urun) => {
                odenecekTutar += urun.fiyat;
            })

            } 

        } else{
            alert("En az bir tane ürün satın almalısınız");

        }
        return odenecekTutar;

    }

    urunlerKontrolEt(urunler){
        if(urunler != null && urunler.length>0){
            return true;
        }
        return false;
    }


    // Get ve Set metodları kullanılarak da bu değişkenlere erişim sağlanabilir.

    // getIsim(){
    //     return this.isim;
    // }

    // getSoyisim(){
    //     return this.soyisim;
    // }
}