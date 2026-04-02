 /**-------------------------------------------------------------------------------------------------------------------
 * ? DOM (DOCUMENT OBJECT MODULE)
 --------------------------------------------------------------------------------------------------------------------*/
 /**-------------------------------------------------------------------------------------------------------------------
 **                                 Document
                                       |
 **                                Root Element
                                      <html>
         ______________________________|_____________________________________
        |                                                                    |
 **  Element                                                              Element
      <head>                                                               <body>
        |                                                                    |
        |                                                           ---------------------------
        |                                                          |                           |
 **  Element                                 Attribute ---------- Element                     Element
    <title>                                    "href"               <a>                         <h1>
        |                                                          |                           |
 **    Text                                                       Text                        Text
    "My title"                                                   "My link"                  "My head"
 --------------------------------------------------------------------------------------------------------------------*/
 /**-------------------------------------------------------------------------------------------------------------------
 * Html yapımızı tamamen objelere dönüştüren bir modeldir. Javascripti tarayıcıda kullanmamıza olanak sağlayan bir 
  Dom yapısı vardır.
 * Yukarıda göründüğü gibi Dom yapısı sayesinde istediğimiz yere ulaşabiliriz. Html yapımızda değişiklikler, düzenlemeler 
  veya ekleyip çıkarmalar yapabiliriz. Örnek olarak body etiketi altındaki bir butona ulaşıp butona tıklama anında 
  gerçekleştirilecek olan bir işlemi Javascript Dom aracılığıyla kolaylıkla yapabiliriz.
 
 * HTML dosyasında bulunan bütün öğeler, DOM üzerinde bir nesne olarak görülür. DOM modelin ismi, document ise bu 
 nesnelerin kapsayıcısıdır. Bu kapsayıcı içerisinde bulunan <html> evet bildiğiniz html etiketi head, body nesnelerinin 
 içerisinde bulunan diğer nesnelerin kapsayıcısıdır. Head ve body etiketleri de içerisinde bulunan diğer nesnelerin 
 kapsayıcılarıdır. Aynı örüntü üzerinde bu durum tekrar eder.
 * parent-child yapısı: html hepsini kapsar. html'in childları --> head ve body
 *  head'in child ı ---> title
 * body'nin child'i ----> a ve h1 dir
 * DOM = Document Object Model (Belge Nesne Modeli)
	•	Web sayfasındaki HTML ve XML belgelerini, bir ağaç yapısı gibi temsil eden modeldir.
	•	JavaScript sayesinde bu “ağaç” üzerinde okuma, değiştirme, ekleme ve silme işlemleri yapılabilir.
 * ? DOM’un Özellikleri
 **  1.	Web sayfası bir ağaç gibi düşünülür
	•	Her HTML etiketi bir “düğüm” (node) olarak kabul edilir.
	•	<html> → <body> → <div> → <p> gibi birbirine bağlıdır.
 **  2.	JavaScript ile DOM’a erişebiliriz
	•	Element seçme: getElementById, querySelector, getElementsByClassName
	•	İçerik değiştirme: innerHTML, textContent
	•	Stil değiştirme: style
 **  3.	DOM sayesinde sayfayı dinamik hale getirebiliriz
	•	Butona tıklandığında içerik değiştirme
	•	Yeni element ekleme
	•	Form doğrulama
	•	Animasyon ve efekt ekleme
 **  Özet
	•	DOM, HTML sayfasını JavaScript ile yönetmemizi sağlayan yapıdır.
	•	JavaScript olmasa DOM’a erişebiliriz ama değişiklik yapamayız.
	•	DOM, modern web uygulamalarının dinamik ve interaktif olmasını sağlar.

    1.	HTML → Sayfanın içeriği ve yapısı
	2.	DOM → JavaScript’in HTML içeriğine erişip değiştirebildiği ağaç yapısı
 --------------------------------------------------------------------------------------------------------------------*/
 /**-------------------------------------------------------------------------------------------------------------------
 * ?   DOCUMENT OBJESİ
 * console.log(window); içerisindeki document objesine bakınız
 * 
 🔹 document Objesi Nedir?
 document, tarayıcının bize verdiği ve açık olan web sayfasını temsil eden bir JavaScript objesidir.
 Yani:
 🌐 Açık olan HTML sayfanın tamamı = document
 Bir web sayfası açtığında:
	•	<html>
	•	<body>
	•	<p>
	•	<div>
	•	<button>

 Hepsi aslında document objesinin içindedir.

 Yani JavaScript şöyle düşünür:
  document
 └── html
      └── body
           ├── p
           ├── button
           └── div
  Bu yapıya DOM ağacı denir 🌳
  
  🌍 Açık olan tarayıcı sekmesinin tamamı = window
  İçinde neler var?
	•	document
	•	console
	•	alert
	•	location
	•	history
	•	setTimeout
	•	vs…

 Yani window en dış kapsayıcıdır.
 2️⃣ document Nedir?

 📄 Açık olan HTML sayfası = document

 Ve bu window’un içindedir.

 Yani hiyerarşi şöyle:
 window
 └── document
      └── html
           └── body
  	window = ev
	•	document = evin içindeki oda
	•	HTML elementleri = odadaki eşyalar

 JavaScript:
	•	Evle konuşabilir → window
	•	Odanın içini değiştirebilir → document
         

 --------------------------------------------------------------------------------------------------------------------*/

    let value;
    console.log(document.location)

    //value = document.location.href;
    //value = document.location.hostname;
    //value = document.location.port;
    //value = document.location.pathname;
    //value = document.characterSet;
    value = document.title;
    console.log(value);

