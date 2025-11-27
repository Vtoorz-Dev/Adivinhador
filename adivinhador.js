const fortune1 = "Seu dia será marcado por um encontro inesperado e agradável.";
const fortune2 = "Novas oportunidades financeiras surgirão nos próximos dias. Fique atento.";
const fortune3 = "Uma decisão difícil exige coragem; confie no seu instinto.";
const fortune4 = "A paciência será sua maior virtude ao lidar com um obstáculo iminente.";
const fortune5 = "Um velho amigo trará notícias que mudarão sua perspectiva de futuro.";
let selectedFortune = ""

randomNumber = Math.floor(Math.random() * 5) + 1;

if (randomNumber === 1){
    selectedFortune = fortune1 ;
} else if (randomNumber === 2){
     selectedFortune = fortune2 ;
} else if (randomNumber === 3){
    selectedFortune = fortune3 ;
} else if (randomNumber ===  4){
    selectedFortune = fortune4  ;
} else {
     randomNumbe = fortune5 ;
}

console.log(selectedFortune);