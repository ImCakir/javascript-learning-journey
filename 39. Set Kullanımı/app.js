/*------------------------------------------------------------------------------------------------------------------
 // ? SET KULLANIMI
 //* konulan değerler yalnızca bir kere tutulur.
 * metodlaı maplerle aynıdır.
 * tek farkı birinci maddedir.
 * ve key value mantıgı yoktur. 
 * ekleme add( metodu ile yapılır
 -------------------------------------------------------------------------------------------------------------------*/ 
    const set = new Set();
    set.add(true)
    set.add(3.14)
    set.add("Çağla")
    set.add("Çağla")
    set.add("Çağla")
    set.add(7)
    set.add({username: "çağla", password : "1"});
    set.add([1,2,3,4])

    console.log(set.size); //6 . fazladan yazılan aynı değerler yalnzıca 1 kere tutulur

    set.delete("Çağla")
    set.delete([1,2,3,4]) // bu şekilde silinemez. referans tipleri değişkene atılır o şekilde silme yapılır
    console.log(set.size) // 5 


    console.log(set.has("Ali"));

    // for of dongusu
    for(let value of set){
        console.log(value);
    }
    const values = Array.from(set);
    console.log(values);
    values.forEach((values) => {
        console.log(value)
    })
    
    // SET den ARRAY OLUŞTURMA

    const value = Array.from(set);

    // ARRAY ' den SET OLUŞTURMA

    let array = [1, "Çağla", true, "Onur", 15, [1, 2, 3]]
    
    const newSet = new Set(array);
    console.log(newSet);



