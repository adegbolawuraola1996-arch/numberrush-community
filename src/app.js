/* Copyright (c) 2026 adegbolawuraola1996-arch
 * SPDX-License-Identifier: AGPL-3.0-only
 * Original MIT notice retained in LICENSES/MIT.txt.
 */
import {topics, makeRound, isCorrect, parseAnswer} from "./questions.js";
const byId = id => document.getElementById(id);
const settings=byId("settings"), form=byId("answer-form");
for(const [key,label] of Object.entries(topics)){
  const option=document.createElement("option");option.value=key;option.textContent=label;byId("topic").append(option);
}
let round=[], index=0, reviewed=[], answered=false;
function show(screen){
  for(const id of ["setup","play","summary"]) byId(id).hidden=id!==screen;
}
function renderQuestion(){
  answered=false;
  const q=round[index];
  byId("progressText").textContent="Question "+(index+1)+" of "+round.length;
  byId("progress").max=round.length;byId("progress").value=index;
  byId("topicLabel").textContent=topics[q.topic];
  byId("question-heading").textContent=q.prompt;
  byId("unit").textContent=q.unit==="fraction"?"(fraction)":q.unit?"("+q.unit+")":"";
  byId("answer-error").textContent="";byId("answer").removeAttribute("aria-invalid");
  byId("answer").disabled=false;byId("answer").value="";
  byId("check").disabled=false;byId("skip").hidden=false;byId("next").hidden=true;byId("feedback").hidden=true;
  byId("question-heading").focus();
}
function answer(skip=false){
  if(answered)return;
  const q=round[index], raw=byId("answer").value;
  if(!skip&&!Number.isFinite(parseAnswer(raw))){
    byId("answer-error").textContent="Enter a number or fraction, for example 12 or 1/2.";
    byId("answer").setAttribute("aria-invalid","true");byId("answer").focus();return;
  }
  byId("answer-error").textContent="";byId("answer").removeAttribute("aria-invalid");
  answered=true;
  const correct=!skip&&isCorrect(raw,q.answer);
  reviewed.push({question:q,correct,skipped:skip});
  byId("feedback-title").textContent=correct?"That's correct!":skip?"Let's work through it.":"Not quite — here's how.";
  byId("explanation").textContent=q.explanation;
  byId("feedback").hidden=false;
  byId("answer").disabled=true;byId("check").disabled=true;byId("skip").hidden=true;
  byId("progress").value=index+1;
  byId("next").textContent=index===round.length-1?"See my review":"Next question";
  byId("next").hidden=false;byId("next").focus();
}
function finish(){
  show("summary");
  const correct=reviewed.filter(r=>r.correct).length;
  byId("score").textContent=correct+"/"+reviewed.length;
  byId("completed").textContent=reviewed.length+"/"+round.length;
  byId("summary-copy").textContent=reviewed.length===0?"You ended this round before answering a question. Start a new round whenever you're ready.":"You reviewed "+reviewed.length+" question"+(reviewed.length===1?"":"s")+". Every attempt helps you learn.";
  const ul=byId("review");ul.replaceChildren();
  const missed=reviewed.filter(r=>!r.correct);
  if(missed.length===0){const li=document.createElement("li");li.textContent=reviewed.length?"Great work. Try another topic or a more challenging level.":"Pick a topic and give it a go.";ul.append(li);}
  for(const r of missed){const li=document.createElement("li"), bold=document.createElement("strong"), p=document.createElement("p");bold.textContent=r.question.prompt;p.textContent=r.question.explanation;li.append(bold,p);ul.append(li);}
  byId("summary-title").focus();
}
settings.addEventListener("submit",e=>{e.preventDefault();round=makeRound({topic:byId("topic").value,level:byId("level").value,count:Number(byId("count").value)});index=0;reviewed=[];show("play");renderQuestion();});
form.addEventListener("submit",e=>{e.preventDefault();answer();});
byId("skip").addEventListener("click",()=>answer(true));
byId("next").addEventListener("click",()=>{index++;if(index>=round.length)finish();else renderQuestion();});
byId("exit").addEventListener("click",finish);
byId("again").addEventListener("click",()=>{show("setup");byId("topic").focus();});
byId("print").addEventListener("click",()=>window.print());
