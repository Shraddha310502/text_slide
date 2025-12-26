var texts=[
    "Welcome to our presentation!",
    "Here we will explore various topics.",
    "Feel free to ask questions at any time.",
    "Thank you for your attention!"
];

var i=0;
function textSlide(){
    var textElement=document.getElementById("text");
    textElement.innerHTML=texts[i];
    i++;
    if(i==texts.length){
        i=0;
    }
    setTimeout(textSlide,1000);
}