 /*------------------------------------------------------------------------------------------------------------------
 //? INHERITANCE (MİRAS ALMA) 
  bir nesnenin (çocuk/alt sınıf) başka bir nesnenin (ebeveyn/üst sınıf) özelliklerini ve metotlarını prototip 
 zinciri (prototype chain) aracılığıyla kullanmasıdır.

  Kalıtım, bir sınıfın özelliklerine sahip yeni sınıflar oluşturmayı sağlar. Örneğin Araç adında bir sınıfımız olduğunu
 varsayalım, bu sınıftan Otomobil adında bir sınıf türetirsek, Otomobil sınıfı Araç sınıfının bütün özelliklerine sahip
 olur.

   Yani kalıtım tüm alt sınıfların üst sınıflarına ait olan tüm özelliklerini (değişkenlerini ve metotlarını) miras
 alması anlamına gelmektedir. Bir sınıfa ait tüm nesneler aynı zamanda daha genel yapıdaki başka bir sınıfa ait ise
 bu iki sınıf arasında kalıtım ilişkisi vardır.
 -------------------------------------------------------------------------------------------------------------------*/ 
  /*------------------------------------------------------------------------------------------------------------------
 * Örneği inceleyiniz.
  - Person içerisinde firstName tanımlı ve biz diğer classlarımzıda firstName kullanmamız gerekiyor.Ve kod tekrarı yap
  mamamız gerekiyor okunabilirlik açısından. Person bizim ana sınıfımız gibi düşünebiliriz.Alt sınıflarda ana sınıfın
  özelliklerini kullanmış olacak.
  - Bir sınıfı miras alırken özellik ve metodlarını da alabilir.
  - extends anaktar sözcüğü kullanılır.
  - Student içersinde sanki Person tanımlanmış gibi 
  //!  - this.write() --> bu sınıf içerisinde , super.write() --> üst sınıfın içerisinde demek
 -------------------------------------------------------------------------------------------------------------------*/ 

   class Person {
    firstName = "Çağla";

    write(){
        console.log("Person write:", this.firstName);
    }
   }

   class Student extends Person {
        write(){
            console.log("Student write:", this.firstName);
            console.log(super.write()); 
        }
   }
   const student1 = new Student();
   student1.write();
 //    const person = new Person();
 //    person.write();






  /*------------------------------------------------------------------------------------------------------------------
 * 
 -------------------------------------------------------------------------------------------------------------------*/ 
  /*------------------------------------------------------------------------------------------------------------------
 * 
 -------------------------------------------------------------------------------------------------------------------*/ 
  /*------------------------------------------------------------------------------------------------------------------
 * 
 -------------------------------------------------------------------------------------------------------------------*/ 
  /*------------------------------------------------------------------------------------------------------------------
 * 
 -------------------------------------------------------------------------------------------------------------------*/ 
  /*------------------------------------------------------------------------------------------------------------------
 * 
 -------------------------------------------------------------------------------------------------------------------*/ 
  /*------------------------------------------------------------------------------------------------------------------
 * 
 -------------------------------------------------------------------------------------------------------------------*/ 