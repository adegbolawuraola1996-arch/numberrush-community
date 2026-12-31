/* Copyright (c) 2026 adegbolawuraola1996-arch
 * SPDX-License-Identifier: AGPL-3.0-only
 * Original MIT notice retained in LICENSES/MIT.txt.
 */
import {test} from "node:test";
import assert from "node:assert/strict";
import {topics,levels,question,isCorrect,parseAnswer,makeRound} from "../src/questions.js";
const zero=()=>0;
test("lowest boundary examples have known answers",()=>{
  assert.deepEqual(
    ["arithmetic","fractions","percentages","algebra","probability","measures"].map(t=>question(t,"foundation",zero).answer),
    [22,2,4,2,0.5,12]
  );
  assert.equal(question("arithmetic","building",zero).answer,6);
  assert.equal(question("measures","building",zero).answer,8);
});
test("fractions, decimals and whitespace parse safely",()=>{
  for(const [input,n] of [["1/2",0.5],[" 0.5 ",0.5],["-3",-3],["2/4",0.5],["−2",-2]])assert.equal(parseAnswer(input),n);
  for(const input of ["","1/0","2+2","NaN","1e2","<script>","Infinity"])assert.ok(Number.isNaN(parseAnswer(input)));
  assert.ok(isCorrect("2/4",.5));
  assert.ok(!isCorrect("0.4",.5));
});
test("all topics and both levels generate finite correct answers across 200 draws",()=>{
  let seed=2027;
  const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
  for(const t of Object.keys(topics))for(const level of Object.keys(levels))for(let n=0;n<200;n++){
    const q=question(t,level,rng);
    assert.ok(q.prompt.length>0&&q.explanation.length>0&&Number.isFinite(q.answer));
    assert.ok(isCorrect(q.answer.toFixed(12),q.answer));
    if(t==="probability")assert.ok(q.answer>0&&q.answer<1);
    else assert.ok(Number.isInteger(q.answer));
  }
});
test("mixed rounds include every topic and enforce count bounds",()=>{
  const r=makeRound({count:12,rng:zero});
  assert.equal(r.length,12);
  assert.deepEqual(new Set(r.map(q=>q.topic)),new Set(Object.keys(topics)));
  assert.throws(()=>makeRound({count:0}),RangeError);
  assert.throws(()=>makeRound({topic:"offtopic"}),RangeError);
  assert.throws(()=>question("algebra","unknown"),RangeError);
});

test("additional topics have independently calculated boundary examples",()=>{
  assert.equal(question("ratio","foundation",zero).answer,4);
  assert.equal(question("ratio","building",zero).answer,4);
  assert.equal(question("rounding","foundation",zero).answer,10);
  assert.equal(question("rounding","building",zero).answer,100);
  assert.equal(question("statistics","foundation",zero).answer,2);
  assert.equal(question("statistics","building",zero).answer,3);
});
test("rounding halfway rounds up, and decimals/fractions remain equivalent",()=>{
  const vals=[0,0,0,4/9];let i=0;
  assert.equal(question("rounding","foundation",()=>vals[i++]??0).answer,20);
  assert.ok(isCorrect("4/8",.5));
  assert.ok(!isCorrect("1/0",.5));
});
