// ? ASENKRON PROBLEMİ

// http istekleri

const users = [
    {
        userId : 5,
        post : "Çağla post 1"
    },
    {
        userId : 5,
        post : "Çağla post 2"
    },
    {
        userId : 5,
        post : "Çağla post 3"
    },
    {
        userId : 6,
        post : "Onur post 1"
    },
    {
        userId : 7,
        post : "Tarçın post 1"
    },
]

// user id
// post by user id


// Senkrona çevireceğiz :)
// - callback
// -Promise-
//  async await
function  getUserId(){
    setTimeout(() => {
        //.. Servise gittik vr cevabı aldık..
        let userId = 7;
        return userId;
    },1000);
}

function  getPostByUserId(userId){
    console.log(userId);
    // Gerçek bir rest api ye istek atılır.
    setTimeout(() => {
        users.forEach((user) => {
            if(user.userId === userId){
                console.log(user.post);
            }
        })
    },500);
}

let userId = getUserId(); // Asenkron çalışır
getPostByUserId(userId); // Asenkron çalışır
// Aynı anda 2 metod çalıştı. Daha userId alamadı.undifined kaldı. 



// Problemin çözümü... 1.5 sn de bitmiş olur program
// Önce getUserId() çalışacak sonra getPostByUserId() çalışacak :)

function  getUserId(callback){
    setTimeout(() => {
        
        let userId = 5;
        callback(userId);
    },1000);
}

function  getPostByUserId(userId){
   
    setTimeout(() => {
        users.forEach((user) => {
            if(user.userId === userId){
                console.log(user.post);
            }
        })
    },500);
}

getUserId(getPostByUserId);

//Bağımlılıgı olmayan metodlar asenkron çallışabilir.Bİr yandan isim bilgisi getirirken aynı zamanda hava drumu bilgisi gelebilir.
// bunlar birbiriyle alakası olmadığı için asenkron çalışması avantajdır.Hız kazandırır.
// ama bir bağımlılık varsa, soyad için ad bilgisinin gelmesi gibi bu durumlarda asenkron convert to sencron olması gerekir :)
