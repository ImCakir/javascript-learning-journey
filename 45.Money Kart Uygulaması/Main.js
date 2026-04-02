// Bu sınıf içerisinde diğer iki sınıfı yöneticez.

// Anasayfa
let mesaj =
`
Migros' a hoşgeldiniz.
Money KArtınız var mı?
1-Evet
2-Hayır
`;

//Müşterinin birden fazla ürünü olabilir o sebepten dizi. ama elemanlarının her biri objedir.
// Her bir ürünün farklı özellikleri olabileceği için obje.
const urunler = [
{   
    urunIsmi : "Süt",
    fiyat : 40
},
{
    urunIsmi : "Kedi Yaş Mama",
    fiyat : 30
},
{
    urunIsmi : "Kedi Kumu",
    fiyat : 200
}
]


// true veya false
let sonuc = confirm(mesaj);
let odenecekTutar;

if(sonuc){
    //Money kart vardır.
    let isim = prompt("Adınızı Giriniz: ");
    let soyisim = prompt("Soyisminizi giriniz: ");


    const musteri = new Musteri(isim, soyisim, sonuc, urunler);
     odenecekTutar = musteri.hesapla();

    alert(
        `Müşteri Bilgileri : ${musteri.isim} ${musteri.soyisim} //* ${musteri.getIsim()} ${musteri.getSoyisim} şeklindede kulanılabilir.
        Ödenecek Tutar : ${odenecekTutar}
        `);

}else{
    const musteri = new Musteri(null, null, sonuc, urunler);
    odenecekTutar = musteri.hesapla();
    alert(`Ödenecek Tutar : ${odenecekTutar}`);

}


// MAinden --> müsteri' ye --> müsteri'den MigrosBase' e doğru bir akış vardır. Her şey MigrosBase'de artık :)