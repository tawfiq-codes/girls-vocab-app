let words=[
{word:"apple",meaning:"سیب"},
{word:"book",meaning:"کتاب"},
{word:"water",meaning:"آب"},
{word:"sun",meaning:"خورشید"},
{word:"teacher",meaning:"معلم"},
{word:"future",meaning:"آینده"},
{word:"learn",meaning:"یاد گرفتن"}
];

let current=0;

function showWord(){
document.getElementById("word").textContent=words[current].word;
document.getElementById("result").textContent="";
document.getElementById("answer").value="";
}

function check(){
let input=document.getElementById("answer").value.trim();
let correct=words[current].meaning;

if(input===correct){
document.getElementById("result").textContent="Correct ✅";
}else{
document.getElementById("result").textContent="Wrong ❌ Correct: "+correct;
}
}

function nextWord(){
current=Math.floor(Math.random()*words.length);
showWord();
}

showWord();
