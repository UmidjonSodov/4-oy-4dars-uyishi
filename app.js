
// let n = 8; 


// let alphabet = "sodikhov tech ";


// let result = alphabet.slice(0, n);


// console.log(result.split("").join(" "));


// 4-masala


// let n = 5;       
// let belgi = 'A'; 

// let natija = belgi.repeat(n);
// console.log(natija);


// 5-masala


// let satr = "sodikhov tech"; 
// 
// let teskari = satr.split("").reverse().join("");
// 
// console.log(teskari);


// 6-masala

// function getStringStars(smtech, N) {
    // let result = "";
    // for (let i = 0; i < smtech.length; i++) {
        // result += smtech[i];
    // 
        // if (i !== smtech.length - 1) {
            // result += "*".repeat(N);
        // }
    // }
    // return result;
// }
// 
// 
// let smtech = "sodikhov tech";
// let N = 1;
// 
// console.log(getStringStars(smtech, N)); 


// 7-masala



// let satr = "sodikhov tech obunachilari 1.5k ga yetdi";
// let count = 0;
// 
// for (let belgi of satr) {
    // if (!isNaN(belgi) && belgi !== " ") {
        // count++;
    // }
// }
// 
// console.log("Raqamlar soni:", count);


// 8-masala
// 
// let satr = "sodikhov tech содихов теч"; 
// 
// let count = 0;
// 
// for (let belgi of satr) {
    // if ((belgi >= 'a' && belgi <= 'z') || (belgi >= 'а' && belgi <= 'я')) {
        // count++;
    // }
// }
// 
// console.log("Kichik lotin va kirill harflari soni:", count);


// 9-masala

// let satr = "sodikhov Tech  JavaScript da";
// 
// 
// let natija = satr.replace(/[A-Z]/g, belgi => belgi.toLowerCase());
// 
// console.log(natija);


// 10-masala
// 
// 
// let satr = "sodikhov Tech JavaScript";
// 
// let natija = "";
// 
// for (let belgi of satr) {
    // if (belgi >= 'A' && belgi <= 'Z') {
    //    
        // natija += belgi.toLowerCase();
    // } else if (belgi >= 'a' && belgi <= 'z') {
    //    
        // natija += belgi.toUpperCase();
    // } else {
    // 
        // natija += belgi;
    // }
// }
// 
// console.log(natija);


// 14-masala

// let N1 = 3;
// let N2 = 4;
// 
// let S1 = "JavaScript";
// let S2 = "Programming";
// 
// let yangiSatr = S1.substring(0, N1) + S2.substring(S2.length - N2);
// 
// console.log(yangiSatr);



// 15-masala


// let C = "tech";
// let S = "sodikhov tech";
// 
// let natija = "";
// 
// for (let belgi of S) {
    // if (belgi === C) {
        // natija += belgi.repeat(2); 
        // 
    // } else {
        // natija += belgi;
    // }
// }
// 
// console.log(natija);



// 16-masala


// 
// let C = "x";
// let S1 = "Soft Matrix";
// let S2 = "+++";
// 
// let natija = "";
// 
// for (let smtech of S1) {
    // if (smtech === C) {
        // natija += S2 + smtech; 
    // } else {
        // natija += smtech;
    // }
// }
// 
// console.log(natija);


// 17-masala

// let S1 = "sodikhov tech tech sm tech";
// let S2 = "tech";
// 
// let count = 0;
// let index = 0;
// 
// while ((index = S1.indexOf(S2, index)) !== -1) {
    // count++;
    // index += S2.length; 
// }
// 
// console.log(`"${S2}" so‘zi ${count} marta takrorlandi.`);


// 18-masala

// let S1 = "sodikhov tech tech sm tech";
// let S2 = "tech";
// 
// let index = S1.indexOf(S2);
// 
// if (index !== -1) {
//    
    // S1 = S1.slice(0, index) + S1.slice(index + S2.length);
// }
// 
// console.log(S1);


// 19-masala

// let S1 = "sodikhov tech tech sm tech";
// let S2 = "tech";
// 
// let natija = S1.split(S2).join("");
// 
// console.log(natija);


// 20-masala    




// let S1 = "sodikhov tech sm tech";
// let S2 = "sm";
// let S3 = "tech";
// 
// let index = S1.indexOf(S2);
// 
// if (index !== -1) {
    // S1 = S1.slice(0, index) + S3 + S1.slice(index + S2.length);
// }
// 
// console.log(S1);


// 21-masala





// let S1 = "hello sm tech byee tech";
// let S2 = "hi";
// let S3 = "hello";
// 
// let index = S1.lastIndexOf(S2);
// 
// if (index !== -1) {
    // S1 = S1.slice(0, index) + S3 + S1.slice(index + S2.length);
// }
// 
// console.log(S1);



// 22- masala

// let satr = "ABRURAHMON QIZQ DEYAMISH";
// 
// let sozlar = satr.split(" ");
// let count = 0;
// 
// for (let soz of sozlar) {
    // if (soz[0] === soz[soz.length - 1]) {
        // count++;
    // }
// }
// 
// console.log(`Bunday so'zlar soni: ${count}`);



// 23-masala


// let smtech = "ABDURAHMON AAKAAA QIZQ DEYAAMISH";
// 
// let sozlar = smtech.split(" ");
// let count = 0;
// 
// for (let soz of sozlar) {
    // let aCount = 0;
    // for (let belgi of soz) {
        // if (belgi === "A") {
            // aCount++;
        // }
    // }
    // if (aCount === 2) {
        // count++;
    // }
// }
// 
// console.log(`Aniq 2 ta 'A' bo'lgan so'zlar soni: ${count}`);




// 24-masala

// 
// function getMaxOfString(str) {
    // let sozlar = str.split(" ");
    // let engUzun = sozlar[0];
// 
    // for (let soz of sozlar) {
        // if (soz.length > engUzun.length) {
            // engUzun = soz;
        // }
    // }
// 
    // return engUzun;
// }
// 
// 
// let matn = "olma nok anor banan shaftoli";
// console.log(getMaxOfString(matn)); 


// 25-masala


// let satr = "olma nok anor banan shaftoli";
// 
// let natija = satr.split(" ").join(".");
// 
// console.log(natija);



// 26-masala

// let satr = "olma nok anor banan shaftoli";
// 
// let natija = satr
    // .split(" ")
    // .map(soz => soz[0].toUpperCase() + soz.slice(1))
    // .join(" ");
// 
// console.log(natija);



// 27-masala

// let sm = "Salom, dunyo! Bugun yaxshi-mi?";
// let tech = [".", ",", ";", ":", "?", "!", "-", "'", '"', "(", ")"];
// 
// let count = 0;
// 
// for (let belgi of sm) {
    // if (tech.includes(belgi)) {
        // count++;
    // }
// }
// 
// console.log(`Tinish belgilari soni: ${count}`);


// 28-masala


// let sm = "D:/Qudrat_c++/books/My_book.exe";
// 
// 
// let fileWithExt = sm.split("/").pop();
// 
// 
// let fileName = fileWithExt.split(".")[0];
// 
// console.log(fileName); 



// 29-masala

// let sm = "D:/Qudrat_c++/books/My_book.exe";
// 
// 
// let fileWithExt = sm.split("/").pop();
// 
// 
// let extension = fileWithExt.split(".").pop();
// 
// console.log(extension); 



// 30-masala



// let sm = "D:/Qudrat_c++/books/My_book.exe";
// 
// 
// let qism = sm.split("/");
// 
// 
// let oxiri = qism.length > 2 ? qism[qism.length - 2] : "/";
// 
// console.log(oxiri); 
