// Arama işlemi, Temizleme işleme ve input içerisindeki değeri almak için bunları seçmek lazım.
//** 1. form'u yakalamak için  ---> from-wrapper    
//**  2. input' u yakalamak için ---> searchInput 
//**  3.  butonları yakalamak için --> button-wrapper


const formWrapper = document.querySelector(".form-wrapper");
const form = document.querySelector("#form");
const searchInput = document.querySelector("#searchInput");
const buttonWrapper = document.querySelector("#searchButton");
const clearButton = document.querySelector("#clearButton");
const imageListWrapper = document.querySelector(".imagelist-wrapper");


runEventListeners();

//Ara butonu form'un içerisinde olduğu için formun submit event'ı tetıklendi. form' un submit' i twtiklendiğinde search metodu çalışsın :)

// Eventları topladığımınz functiondır
function runEventListeners(){
    // ilk olarak bir submit yapıldığında unsplash' dan görselleri getirsin.bu yuzden form u alıyorum
    form.addEventListener("submit", search);
    clearButton.addEventListener("click", clear);
    

}

function clear(){
 searchInput.value=""; // arama butonundaki değeride kaldırdık :)

 console.log(imageListWrapper);
 Array.from(imageListWrapper.children).forEach((child) => child.remove()); // tüm görsellere erişip sildik. :) child özelliği ile :)
 // şu şekilde de yapılabılır
 // imageListWrapper.innerHTLML="" ; 32. satıl ıle aynı ısı yapar :)
}


function search(e){

    const value = searchInput.value.trim(); // girdiğim input.trimledik

     //@RequestParam - Spring - Rest API
    fetch(`https://api.unsplash.com/search/photos?query=${value}`, { // burası Promise<Response> döner :) query parametresi bizim ekrandan aradığımız girdiğimiz değer.
         method : "GET",
        headers : {
            Authorization : "Client-ID yaQxEInlfLUXngqfzzl7aDiFM0vA2vWOwKkKBi9cMFY" // Token
        }
        })
        .then((res) => res.json())
        .then((data) => {

            //console.log(data.results) data result ım bir array.forEach ile dolaşıyorum :)
            Array.from(data.results).forEach((image) => {
               // console.log(image.urls.small) // aldığım resimleri ekrana basıcaz.
                // isteği attık, cevabımıızı aldık data, içindeki data yı aldık array'e cevırdık. forEach ile herbir objenin üzerinde dönüp iamge ile yakaladık
                // iamge iindeki urls e gidip urls içindeki smalları aldık. ekrana resim olarak cıktı vercez.suan console da 
                addImageToIU(image.urls.small)
            })
         })    
        .catch((err) => console.log(err));

    console.log("çağla");
    e.preventDefault(); // ekran yenılenmesı kapansın
}

// console - results - ve  herhangi bir indeksi aç - urls' den ekran boyutunu seçicez. small' u alcaz ve ekranda göstericez :)
/* urls
: full:"https://images.unsplash.com/photo-1704340142770-b52988e5b6eb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w5MDM2MzV8MXwxfHNlYXJjaHw3fHxjYXJ8ZW58MHx8fHwxNzc0Mjk2NjE3fDA&ixlib=rb-4.1.0&q=85"
raw:"https://images.unsplash.com/photo-1704340142770-b52988e5b6eb?ixid=M3w5MDM2MzV8MXwxfHNlYXJjaHw3fHxjYXJ8ZW58MHx8fHwxNzc0Mjk2NjE3fDA&ixlib=rb-4.1.0"
regular:"https://images.unsplash.com/photo-1704340142770-b52988e5b6eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MDM2MzV8MXwxfHNlYXJjaHw3fHxjYXJ8ZW58MHx8fHwxNzc0Mjk2NjE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
small:"https://images.unsplash.com/photo-1704340142770-b52988e5b6eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MDM2MzV8MXwxfHNlYXJjaHw3fHxjYXJ8ZW58MHx8fHwxNzc0Mjk2NjE3fDA&ixlib=rb-4.1.0&q=80&w=400"
small_s3:"https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/photo-1704340142770-b52988e5b6eb"
thumb: "https://images.unsplash.com/photo-1704340142770-b52988e5b6eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MDM2MzV8MXwxfHNlYXJjaHw3fHxjYXJ8ZW58MHx8fHwxNzc0Mjk2NjE3fDA&ixlib=rb-4.1.0&q=80&w=200"
*/

// resimlerin url ini verdik
function addImageToIU(url){
    //bir div ve bir image ihtiyac var.
    /** Formatımın bu olmasını istiyorum.
     *  <div class="card">
     *      <img src ="" alt=""> gorselın kaynağı
     *  </div>
     */
    const div = document.createElement("div");
    div.className = "card";

    const img = document.createElement("img");
    img.setAttribute("src", url)
    img.height = '400';
    img.width='400';

  // img etiketini div içerisine koymamız gerekiyor :)

  div.append(img); // bunu da index.html de olan  <div class="imagelist-wrapper"> bu div içerisine koymamız lazım :)
  imageListWrapper.append(div);

}