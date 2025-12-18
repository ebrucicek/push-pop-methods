//Kullanıcıdan Alınan Elemanı Diziye Ekleme (push)

 let cities = ["İstanbul", "Ankara", "İzmir"];

 let city = prompt("Bir şehir ismi yazınız.");

 cities.push(city);
 console.log(cities);
// --------------------------------------------------

// Birden Fazla Kullanıcı Girdisini Diziye Ekleme (push)

 let tasks = [];

 let count = Number(prompt("Kaç adet görev ekleyeceğinizi yazınız."));

 for (let i = 1; i <= count; i++) {
   let task = prompt(`${i}. görevi yazınız.`);
   tasks.push(task);
 }

 console.log(tasks);
// --------------------------------------------------

// Görev Listesinden Son Elemanı Silme (pop)

 let tasks = ["Mail gönder", "Toplantıya katıl", "Kod review yap"];

 let deletedTask = tasks.pop();
 console.log(deletedTask);
 console.log(tasks);
// --------------------------------------------------

// Kullanıcı Onayıyla Son Elemanı Kaldırma (pop)

let files = ["rapor.pdf", "sunum.pptx", "foto.jpg"];

let question = prompt("Son dosyayı silmek istiyor musunuz? (evet/hayır)");

question = question.toLowerCase().trim();

if (question == "evet") {
  let deletedFile = files.pop();
  console.log(deletedFile);
} else if
  (question == "hayır") {
  console.log(files);
} else {
  console.log("Geçersiz giriş");
}
// --------------------------------------------------


