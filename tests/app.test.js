/* Copyright (c) 2026 adegbolawuraola1996-arch
 * SPDX-License-Identifier: AGPL-3.0-only
 * Original MIT notice retained in LICENSES/MIT.txt.
 */
// Dependency-free controller integration test. This is not a real browser or accessibility audit.
import {test} from "node:test";
import assert from "node:assert/strict";
class Element {
  constructor(){this.value="";this.hidden=false;this.disabled=false;this.children=[];this.handlers={};this.attributes={};this.textContent="";}
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.children=children;}
  addEventListener(type,handler){this.handlers[type]=handler;}
  fire(type){this.handlers[type]({preventDefault(){}});}
  focus(){globalThis.document.activeElement=this;}
  setAttribute(k,v){this.attributes[k]=v;}
  removeAttribute(k){delete this.attributes[k];}
}
test("controller: configure, validate, answer, skip, review, retry and early exit",async()=>{
  const elements=new Map();
  globalThis.document={getElementById(id){if(!elements.has(id))elements.set(id,new Element());return elements.get(id);},createElement(){return new Element();}};
  const el=id=>document.getElementById(id);
  let printed=false;
  globalThis.window={print(){printed=true;}};
  try {
    await import("../src/app.js");
    assert.equal(el("topic").children.length,9);
    el("topic").value="rounding";el("level").value="foundation";el("count").value="5";
    el("settings").fire("submit");
    assert.equal(el("play").hidden,false);
    assert.equal(document.activeElement,el("question-heading"));
    for(let i=0;i<5;i++){
      const [,n,step]=el("question-heading").textContent.match(/Round (\d+) to the nearest (\d+)/);
      if(i===0){
        el("answer").value="not a number";el("answer-form").fire("submit");
        assert.equal(el("answer").attributes["aria-invalid"],"true");
        assert.equal(el("next").hidden,true);
      }
      if(i===1){
        el("skip").fire("click");
        assert.match(el("feedback-title").textContent,/work through/);
      }else{
        el("answer").value=String(Math.floor((+n+(+step/2))/+step)*+step);
        el("answer-form").fire("submit");
        assert.equal(el("feedback-title").textContent,"That's correct!");
      }
      el("next").fire("click");
    }
    assert.equal(el("summary").hidden,false);
    assert.equal(el("score").textContent,"4/5");
    assert.equal(el("completed").textContent,"5/5");
    assert.equal(el("review").children.length,1);
    el("print").fire("click");assert.ok(printed);
    el("again").fire("click");assert.equal(el("setup").hidden,false);
    el("settings").fire("submit");el("exit").fire("click");
    assert.equal(el("score").textContent,"0/0");
    assert.equal(el("summary").hidden,false);
  } finally {
    delete globalThis.document;delete globalThis.window;
  }
});
