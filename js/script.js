
// Input all voice Button part start 
let voiceHeadline =document.getElementById("voiceHeadline");
let inputVoice =document.getElementById("inputVoice");
let voiceBtn =document.getElementById("voiceBtn");

inputVoice.addEventListener("keyup", ()=> {
    if( inputVoice.value!==""){
        voiceHeadline.style.color="red"
        voiceBtn.style.color="red"
    }
    else{
        voiceHeadline.style.color=""
         voiceBtn.style.color=""
    }
})

voiceBtn.addEventListener("click", ()=>{
    let utterance = new SpeechSynthesisUtterance(inputVoice.value);
    speechSynthesis.speak(utterance);
});

// Input all voice Button part end 


// Input Voice and Delete button part start 

let voiceHeadline2 =document.getElementById("voiceHeadline2");
let inputVoice2 =document.getElementById("inputVoice2");
let voiceBtn2 =document.getElementById("voiceBtn2");
let deleteBtn2 =document.getElementById("deleteBtn2");

inputVoice2.addEventListener("keyup", function(){
    if(inputVoice2.value!==""){
        deleteBtn2.disabled=false;
        voiceBtn2.style.color="red"
        deleteBtn2.style.color="red"
        
    }
    else{
        deleteBtn2.disabled=true;
        voiceBtn2.style.color="";
        deleteBtn2.style.color="";
        
    }
});

deleteBtn2.addEventListener("click", ()=>{
    if(inputVoice2.value!==""){
        inputVoice2.value=""
        voiceBtn2.style.color="";
        deleteBtn2.style.color="";
        deleteBtn2.disabled=true;
        voiceHeadline2.remove();
    }
});

voiceBtn2.addEventListener("click", function(){
    let utterance = new SpeechSynthesisUtterance(inputVoice2.value);
    speechSynthesis.speak(utterance);
});

// Input Voice and Delete button part end


// Number Up Down part start 

let number =document.getElementById("number");
let plus =document.getElementById("plus");
let minus =document.getElementById("minus");

let count =0;

plus.addEventListener("click", function(){
    count++;
    number.innerText=count;
})

minus.addEventListener("click", function(){
    count--;
    number.innerText=count;
});





let number1 =document.getElementById("number1")
let plus1 =document.getElementById("plus1")
let minus1 =document.getElementById("minus1")

let count1 =0;

plus1.addEventListener("click", ()=>{
    count1++;
    number1.innerText=count1;
})

minus1.addEventListener("click", ()=>{
    count1--;
    if(count1 >=0){
        number1.innerText=count1;
    }
})





// Number Up Down part end


let themeSwitch =document.getElementById("themeSwitch");
let darkMode =document.getElementById("darkMode");
let moonBtn =document.getElementById("moonBtn")
let sunBtn =document.getElementById("sunBtn")

themeSwitch.addEventListener("click", ()=>{
    document.body.classList.toggle('darkMode')
    
})