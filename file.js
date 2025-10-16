let clues_object = {
    falseknight: {
        name: "False Knight",
        image: "./images/B_False_Knight.png",
        state: false,
        reveal: "images/B_False_Knight (1).webp"
    },
    hornet: {
        name: "Hornet",
        image: "images/hornet.png",
        state: false,
        reveal: "images/hornet_reveal.png"
    },
    radiance: {
        name: "The Radiance",
        image: "images/radiance.png",
        state: false,
        reveal: "./images/radiance_reveal.png"
    }
};
let randomValue;
let bossImage = document.getElementById("boss-image");
let mask = document.querySelectorAll(".mask");
const values = Object.values(clues_object);
function starter_function(){
    randomValue = values[Math.floor(Math.random() * values.length)];
    console.log(randomValue)
    bossImage.setAttribute("src", randomValue.image);
}
let result_text = document.getElementById("result-text");
let text_field = document.getElementById("text-field");
let counter_number = document.getElementById("counter-number");
var score = 0;
var loss = 0;
text_field.addEventListener("keydown", function(event){
    if (event.key === "Enter"){
        if (randomValue.name === (text_field.value)){
            countDown();
            bossImage.setAttribute("src", randomValue.reveal);
            text_field.disabled = true;
            result_text.innerHTML = "You're correct!"
            result_text.classList.add("right-answer");
            score += 1;
            text_field.disabled = false;
        text_field.value = "";
        } else {
           result_text.innerHTML = "Nope!";
           result_text.classList.remove("right-answer");
           result_text.classList.add("wrong-result-answer");
           
            

    }
}
for (let i = loss; i >= 0; i++) {
                mask[i].style.display = "none";
            break;
            }
           console.log(loss, score)
           loss += 1;
if(loss == 5){
    alert();
}
});
let dont_know_button = document.getElementById("dont-know-button");
dont_know_button.addEventListener("click", function(){
    bossImage.setAttribute("src", randomValue.reveal);
    text_field.style.disabled = true;
});



let i = 60;
function countDown(){
    let counter_number = document.getElementById("counter-number");
    setInterval(() => {
    if(i > 0){
        counter_number.innerHTML = i;
        i--;
    }
    }, 1000);

     setTimeout(() => {
        randomValue = values[Math.floor(Math.random() * values.length)];
        bossImage.setAttribute("src", randomValue.image);
         
     }, 5000);
}



function counter(){
    
        if(i == 0){
        randomValue = values[Math.floor(Math.random() * values.length)];
        console.log(randomValue)
        bossImage.setAttribute("src", randomValue.image);
    
    
    }
        text_field.style.disabled = false;
        text_field.innerHTML = "";
}


window.onload = starter_function();