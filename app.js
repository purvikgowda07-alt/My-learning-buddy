"use strict";

const activities = [
  {id:"alphabet", title:"Alphabet", icon:"🔤", subtitle:"Letters and words", tone:"pink"},
  {id:"numbers", title:"Numbers", icon:"🔢", subtitle:"Recognize 1 to 5", tone:"blue"},
  {id:"colors", title:"Colors", icon:"🎨", subtitle:"Find basic colors", tone:"green"},
  {id:"shapes", title:"Shapes", icon:"🔷", subtitle:"Circle, square, triangle", tone:"yellow"},
  {id:"animals", title:"Animals", icon:"🐶", subtitle:"Identify common animals", tone:"purple"},
  {id:"daily", title:"Daily Life", icon:"🪥", subtitle:"Everyday objects", tone:"orange"},
  {id:"emotions", title:"Emotions", icon:"😊", subtitle:"Recognize feelings", tone:"teal"},
  {id:"matching", title:"Matching", icon:"🧩", subtitle:"Match picture pairs", tone:"red"}
];

const banks = {
  alphabet: [
    {q:"Which letter is A?", say:"Which letter is A?", answer:"A", choices:[v("A","🍎","A for Apple"),v("B","⚽","B for Ball"),v("C","🐱","C for Cat"),v("D","🐶","D for Dog")]},
    {q:"Which letter is B?", say:"Which letter is B?", answer:"B", choices:[v("D","🐶","D for Dog"),v("B","⚽","B for Ball"),v("A","🍎","A for Apple"),v("C","🐱","C for Cat")]},
    {q:"Which letter starts the word CAT?", say:"Which letter starts the word cat?", answer:"C", choices:[v("A","🍎","A"),v("C","🐱","C"),v("D","🐶","D"),v("B","⚽","B")]},
    {q:"Find D for Dog", say:"Find D for dog", answer:"D", choices:[v("B","⚽","B"),v("A","🍎","A"),v("D","🐶","D"),v("C","🐱","C")]},
    {q:"Find A for Apple", say:"Find A for apple", answer:"A", choices:[v("C","🐱","C"),v("D","🐶","D"),v("B","⚽","B"),v("A","🍎","A")]}
  ],
  numbers: [
    {q:"Which number is ONE?",say:"Which number is one?",answer:"1",choices:[t("1"),t("2"),t("3"),t("4")]},
    {q:"Which number is TWO?",say:"Which number is two?",answer:"2",choices:[t("4"),t("2"),t("1"),t("3")]},
    {q:"How many apples do you see? 🍎🍎🍎",say:"How many apples do you see?",answer:"3",choices:[t("2"),t("4"),t("3"),t("1")]},
    {q:"Which number is FOUR?",say:"Which number is four?",answer:"4",choices:[t("1"),t("3"),t("2"),t("4")]},
    {q:"How many stars do you see? ⭐⭐⭐⭐⭐",say:"How many stars do you see?",answer:"5",choices:[t("3"),t("5"),t("2"),t("4")]}
  ],
  colors: [
    {q:"Touch the RED color",say:"Touch the red color",answer:"Red",choices:[c("Red","#ef4444"),c("Blue","#3b82f6"),c("Yellow","#facc15"),c("Green","#22c55e")]},
    {q:"Touch the BLUE color",say:"Touch the blue color",answer:"Blue",choices:[c("Green","#22c55e"),c("Red","#ef4444"),c("Blue","#3b82f6"),c("Yellow","#facc15")]},
    {q:"Touch the YELLOW color",say:"Touch the yellow color",answer:"Yellow",choices:[c("Blue","#3b82f6"),c("Yellow","#facc15"),c("Green","#22c55e"),c("Red","#ef4444")]},
    {q:"Touch the GREEN color",say:"Touch the green color",answer:"Green",choices:[c("Yellow","#facc15"),c("Red","#ef4444"),c("Green","#22c55e"),c("Blue","#3b82f6")]},
    {q:"What color is an apple? 🍎",say:"What color is an apple?",answer:"Red",choices:[c("Blue","#3b82f6"),c("Green","#22c55e"),c("Red","#ef4444"),c("Yellow","#facc15")]}
  ],
  shapes: [
    {q:"Find the CIRCLE",say:"Find the circle",answer:"Circle",choices:[v("Circle","●","Circle"),v("Square","■","Square"),v("Triangle","▲","Triangle"),v("Star","★","Star")]},
    {q:"Find the SQUARE",say:"Find the square",answer:"Square",choices:[v("Triangle","▲","Triangle"),v("Circle","●","Circle"),v("Square","■","Square"),v("Star","★","Star")]},
    {q:"Find the TRIANGLE",say:"Find the triangle",answer:"Triangle",choices:[v("Square","■","Square"),v("Star","★","Star"),v("Triangle","▲","Triangle"),v("Circle","●","Circle")]},
    {q:"Find the STAR",say:"Find the star",answer:"Star",choices:[v("Circle","●","Circle"),v("Star","★","Star"),v("Square","■","Square"),v("Triangle","▲","Triangle")]},
    {q:"Which shape is round?",say:"Which shape is round?",answer:"Circle",choices:[v("Triangle","▲","Triangle"),v("Square","■","Square"),v("Star","★","Star"),v("Circle","●","Circle")]}
  ],
  animals: [
    {q:"Find the DOG",say:"Find the dog",answer:"Dog",choices:[v("Dog","🐶","Dog"),v("Cat","🐱","Cat"),v("Cow","🐮","Cow"),v("Bird","🐦","Bird")]},
    {q:"Find the CAT",say:"Find the cat",answer:"Cat",choices:[v("Bird","🐦","Bird"),v("Dog","🐶","Dog"),v("Cat","🐱","Cat"),v("Cow","🐮","Cow")]},
    {q:"Which animal says MOO?",say:"Which animal says moo?",answer:"Cow",choices:[v("Cat","🐱","Cat"),v("Cow","🐮","Cow"),v("Bird","🐦","Bird"),v("Dog","🐶","Dog")]},
    {q:"Find the BIRD",say:"Find the bird",answer:"Bird",choices:[v("Cow","🐮","Cow"),v("Dog","🐶","Dog"),v("Bird","🐦","Bird"),v("Cat","🐱","Cat")]},
    {q:"Which animal says WOOF?",say:"Which animal says woof?",answer:"Dog",choices:[v("Cat","🐱","Cat"),v("Bird","🐦","Bird"),v("Dog","🐶","Dog"),v("Cow","🐮","Cow")]}
  ],
  daily: [
    {q:"What do we use to brush our teeth?",say:"What do we use to brush our teeth?",answer:"Toothbrush",choices:[v("Toothbrush","🪥","Toothbrush"),v("Spoon","🥄","Spoon"),v("Shoe","👟","Shoe"),v("Cup","🥤","Cup")]},
    {q:"What do we wear on our feet?",say:"What do we wear on our feet?",answer:"Shoes",choices:[v("Hat","🧢","Hat"),v("Shoes","👟","Shoes"),v("Gloves","🧤","Gloves"),v("Shirt","👕","Shirt")]},
    {q:"What do we use to drink water?",say:"What do we use to drink water?",answer:"Cup",choices:[v("Book","📘","Book"),v("Cup","🥤","Cup"),v("Ball","⚽","Ball"),v("Key","🔑","Key")]},
    {q:"What do we use to eat soup?",say:"What do we use to eat soup?",answer:"Spoon",choices:[v("Spoon","🥄","Spoon"),v("Pencil","✏️","Pencil"),v("Soap","🧼","Soap"),v("Shoe","👟","Shoe")]},
    {q:"What do we use to wash our hands?",say:"What do we use to wash our hands?",answer:"Soap",choices:[v("Book","📘","Book"),v("Soap","🧼","Soap"),v("Ball","⚽","Ball"),v("Hat","🧢","Hat")]}
  ],
  emotions: [
    {q:"Which face is HAPPY?",say:"Which face is happy?",answer:"Happy",choices:[v("Happy","😊","Happy"),v("Sad","😢","Sad"),v("Angry","😠","Angry"),v("Sleepy","😴","Sleepy")]},
    {q:"Which face is SAD?",say:"Which face is sad?",answer:"Sad",choices:[v("Sleepy","😴","Sleepy"),v("Happy","😊","Happy"),v("Sad","😢","Sad"),v("Angry","😠","Angry")]},
    {q:"Which face is ANGRY?",say:"Which face is angry?",answer:"Angry",choices:[v("Sad","😢","Sad"),v("Angry","😠","Angry"),v("Happy","😊","Happy"),v("Sleepy","😴","Sleepy")]},
    {q:"Which face is SLEEPY?",say:"Which face is sleepy?",answer:"Sleepy",choices:[v("Happy","😊","Happy"),v("Sad","😢","Sad"),v("Sleepy","😴","Sleepy"),v("Angry","😠","Angry")]},
    {q:"How might you feel when a friend helps you?",say:"How might you feel when a friend helps you?",answer:"Happy",choices:[v("Angry","😠","Angry"),v("Sleepy","😴","Sleepy"),v("Sad","😢","Sad"),v("Happy","😊","Happy")]}
  ]
};

function t(label){return {value:label,label,visual:label}} function c(label,color){return {value:label,label,color}} function v(value,visual,label){return {value,label,visual}}

const state = {activity:null,index:0,score:0,answered:false,sound:true,calm:false,choiceCount:4,speechRate:.8,autoSpeak:false,progress:{},totalStars:0,lastActivity:null,matchFirst:null,matchLock:false,matched:0};
const $ = id => document.getElementById(id);
const screens = ["homeScreen","lessonScreen","matchingScreen","completeScreen","progressScreen","teacherScreen"];

function showScreen(id){screens.forEach(x=>$(x).classList.toggle("hidden",x!==id));window.scrollTo(0,0)}
function renderMenu(){
  $("menuGrid").innerHTML="";
  activities.forEach(a=>{const b=document.createElement("button");b.type="button";b.className=`menu-card tone-${a.tone}`;b.innerHTML=`<span class="menu-icon" aria-hidden="true">${a.icon}</span><span>${a.title}</span><small>${a.subtitle}</small>`;b.addEventListener("click",()=>a.id==="matching"?startMatching():startLesson(a.id));$("menuGrid").appendChild(b)});
}
function startLesson(id){state.activity=id;state.lastActivity=id;state.index=0;state.score=0;showScreen("lessonScreen");renderQuestion()}
function renderQuestion(){
  const q=banks[state.activity][state.index], meta=activities.find(a=>a.id===state.activity);state.answered=false;
  $("lessonCategory").textContent=meta.title.toUpperCase();$("lessonTitle").textContent=`${meta.icon} Let us learn ${meta.title}`;$("questionCounter").textContent=`Question ${state.index+1} of ${banks[state.activity].length}`;$("lessonStars").textContent=state.score;$("questionText").textContent=q.q;$("feedback").textContent="";$("feedback").className="feedback";$("nextButton").classList.add("hidden");
  const grid=$("answerGrid");grid.innerHTML="";let choices=q.choices.slice();
  if(state.choiceCount<choices.length){const correct=choices.find(x=>x.value===q.answer);const others=choices.filter(x=>x.value!==q.answer).slice(0,state.choiceCount-1);choices=shuffle([correct,...others])}
  choices.forEach(ch=>{const b=document.createElement("button");b.type="button";b.className="answer-button";b.setAttribute("aria-label",ch.label);b.innerHTML=answerMarkup(ch);b.addEventListener("click",()=>checkAnswer(ch.value,q.answer,b));grid.appendChild(b)});
  if(state.autoSpeak)setTimeout(()=>speak(q.say),250);
}
function answerMarkup(ch){if(ch.color)return `<span class="color-swatch" style="background:${ch.color}"></span>${ch.label}`;return `<span class="answer-visual" aria-hidden="true">${ch.visual}</span>${ch.label}`}
function checkAnswer(selected,correct,button){if(state.answered)return;if(selected===correct){state.answered=true;state.score++;button.classList.add("correct");document.querySelectorAll(".answer-button").forEach(b=>b.disabled=true);$("feedback").textContent="⭐ Excellent! Great job!";$("feedback").className="feedback good";$("lessonStars").textContent=state.score;$("nextButton").classList.remove("hidden");speak("Excellent! Great job!")}else{button.classList.add("try-again");$("feedback").textContent="😊 Good try. Please try again.";$("feedback").className="feedback try";speak("Good try. Please try again.");setTimeout(()=>button.classList.remove("try-again"),700)}}
function nextQuestion(){state.index++;if(state.index<banks[state.activity].length)renderQuestion();else finishLesson()}
function finishLesson(){
  const total=banks[state.activity].length;state.totalStars+=state.score;const p=state.progress[state.activity]||{attempts:0,best:0,totalCorrect:0};p.attempts++;p.best=Math.max(p.best,state.score);p.totalCorrect+=state.score;state.progress[state.activity]=p;
  $("resultScore").textContent=`${state.score} out of ${total}`;$("completeMessage").textContent=state.score===total?"Amazing! You answered every question correctly.":state.score>=3?"You did a great job. Keep practicing and learning.":"Good effort. Let us practice together again.";$("homeStars").textContent=state.totalStars;showScreen("completeScreen");speak("Wonderful work! You completed the activity!")
}
function speak(text){if(!state.sound||!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=state.speechRate;u.pitch=1;window.speechSynthesis.speak(u)}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function goHome(){if("speechSynthesis" in window)window.speechSynthesis.cancel();$("homeStars").textContent=state.totalStars;showScreen("homeScreen")}

function startMatching(){state.lastActivity="matching";state.matchFirst=null;state.matchLock=false;state.matched=0;$("pairCount").textContent="0";$("matchStars").textContent="0";$("matchFeedback").textContent="";$("restartMatchButton").classList.add("hidden");const icons=["🐶","🐱","🍎","⚽"];const deck=shuffle([...icons,...icons].map((icon,i)=>({icon,id:i})));const grid=$("matchGrid");grid.innerHTML="";deck.forEach(card=>{const b=document.createElement("button");b.type="button";b.className="match-card";b.textContent="?";b.dataset.icon=card.icon;b.setAttribute("aria-label","Hidden matching card");b.addEventListener("click",()=>revealMatch(b));grid.appendChild(b)});showScreen("matchingScreen")}
function revealMatch(b){if(state.matchLock||b.classList.contains("matched")||b===state.matchFirst)return;b.classList.add("revealed");b.textContent=b.dataset.icon;b.setAttribute("aria-label",`Card showing ${b.dataset.icon}`);if(!state.matchFirst){state.matchFirst=b;return}if(state.matchFirst.dataset.icon===b.dataset.icon){state.matchFirst.classList.add("matched");b.classList.add("matched");state.matched++;$("pairCount").textContent=state.matched;$("matchStars").textContent=state.matched;$("matchFeedback").textContent="⭐ You found a matching pair!";$("matchFeedback").className="feedback good";state.matchFirst=null;speak("You found a matching pair!");if(state.matched===4){state.totalStars+=4;state.progress.matching={attempts:(state.progress.matching?.attempts||0)+1,best:4,totalCorrect:(state.progress.matching?.totalCorrect||0)+4};$("restartMatchButton").classList.remove("hidden");$("matchFeedback").textContent="🌟 Fantastic! You found all the pairs!";$("homeStars").textContent=state.totalStars}}else{state.matchLock=true;const first=state.matchFirst;$("matchFeedback").textContent="Good try. Look again.";$("matchFeedback").className="feedback try";setTimeout(()=>{first.classList.remove("revealed");b.classList.remove("revealed");first.textContent="?";b.textContent="?";state.matchFirst=null;state.matchLock=false},800)}}

function showProgress(){const entries=Object.entries(state.progress);const attempts=entries.reduce((s,[,p])=>s+p.attempts,0);const correct=entries.reduce((s,[,p])=>s+p.totalCorrect,0);$("progressSummary").innerHTML=`<div class="summary-tile"><strong>${state.totalStars}</strong>Total stars</div><div class="summary-tile"><strong>${attempts}</strong>Activities completed</div><div class="summary-tile"><strong>${correct}</strong>Correct answers/pairs</div>`;const list=$("progressList");list.innerHTML=entries.length?"<div class='progress-row'><strong>Activity</strong><strong>Attempts</strong><strong>Best result</strong></div>":"<p>No activities completed yet. Choose a learning card to begin.</p>";entries.forEach(([id,p])=>{const meta=activities.find(a=>a.id===id);list.insertAdjacentHTML("beforeend",`<div class="progress-row"><strong>${meta.icon} ${meta.title}</strong><span>${p.attempts}</span><span>${p.best} / ${id==="matching"?4:5}</span></div>`)});showScreen("progressScreen")}
function resetDemo(){if(confirm("Reset all stars and progress for this demo session?")){state.progress={};state.totalStars=0;$("homeStars").textContent="0";goHome()}}
function applyTextSize(){document.body.classList.toggle("larger-text",$("textSize").value==="larger")}

renderMenu();$("homeStars").textContent=state.totalStars;
$("listenButton").addEventListener("click",()=>speak(banks[state.activity][state.index].say));$("nextButton").addEventListener("click",nextQuestion);$("playAgainButton").addEventListener("click",()=>state.lastActivity==="matching"?startMatching():startLesson(state.lastActivity));$("restartMatchButton").addEventListener("click",startMatching);$("progressMenuButton").addEventListener("click",showProgress);$("teacherMenuButton").addEventListener("click",()=>showScreen("teacherScreen"));$("resetButton").addEventListener("click",resetDemo);
document.querySelectorAll('[data-action="home"]').forEach(b=>b.addEventListener("click",goHome));
$("soundToggle").addEventListener("click",()=>{state.sound=!state.sound;$("soundToggle").textContent=state.sound?"🔊 Sound On":"🔇 Sound Off";$("soundToggle").setAttribute("aria-pressed",String(state.sound));if(!state.sound&&"speechSynthesis" in window)window.speechSynthesis.cancel()});
$("calmToggle").addEventListener("click",()=>{state.calm=!state.calm;document.body.classList.toggle("calm",state.calm);$("calmToggle").setAttribute("aria-pressed",String(state.calm));$("calmToggle").textContent=state.calm?"☀️ Standard Mode":"🌙 Calm Mode"});
$("choiceCount").addEventListener("change",e=>state.choiceCount=Number(e.target.value));$("speechRate").addEventListener("change",e=>state.speechRate=Number(e.target.value));$("autoSpeak").addEventListener("change",e=>state.autoSpeak=e.target.checked);$("textSize").addEventListener("change",applyTextSize);
