/* Copyright (c) 2026 adegbolawuraola1996-arch
 * SPDX-License-Identifier: AGPL-3.0-only
 * Original MIT notice retained in LICENSES/MIT.txt.
 */
// Original, dependency-free question generators. Questions are not official exam items.
export const topics = Object.freeze({
  arithmetic: "Number & calculations",
  fractions: "Fractions",
  percentages: "Percentages",
  algebra: "Algebra",
  probability: "Probability",
  measures: "Measures & geometry",
  ratio: "Ratio & proportion",
  rounding: "Rounding & place value",
  statistics: "Statistics"
});
export const levels = Object.freeze({foundation:"Grades 1–2", building:"Grades 3–4"});
const randomInt = (rng, min, max) => Math.floor(rng() * (max - min + 1)) + min;
const item = (prompt, answer, explanation, unit = "") => ({prompt, answer, explanation, unit});
function gcd(a,b){return b===0?Math.abs(a):gcd(b,a%b);}
function reduced(a,b){const d=gcd(a,b);return b/d===1?String(a/d):a/d+"/"+b/d;}

export function question(topic, level="foundation", rng=Math.random) {
  if (!Object.hasOwn(topics,topic)) throw new RangeError("Unknown topic");
  if (!Object.hasOwn(levels,level)) throw new RangeError("Unknown level");
  const hard=level==="building", pick=(a,b)=>randomInt(rng,a,b);
  const a=pick(2,hard?30:12), b=pick(2,hard?15:9);
  switch(topic) {
    case "arithmetic": {
      if(hard){
        const c=pick(2,8);
        return item(a+" + "+b+" × "+c,a+b*c,"Multiply first: "+b+" × "+c+" = "+b*c+". Then add "+a+".");
      }
      switch(pick(0,2)) {
        case 0:return item((a*10)+" + "+b,a*10+b,"Start with "+a*10+" and add "+b+".");
        case 1:return item(a*b+" ÷ "+b,a,b+" × "+a+" = "+a*b+", so the answer is "+a+".");
        default:return item(a+" × "+b,a*b,"Add "+a+" a total of "+b+" times.");
      }
    }
    case "fractions": {
      const d=pick(2,hard?10:5), n=hard?pick(1,d-1):1, part=pick(2,12), full=d*part;
      return item(n+"/"+d+" of "+full,n*part,"Divide "+full+" by "+d+" to get "+part+". Multiply by "+n+" to get "+n*part+".");
    }
    case "percentages": {
      const p=(hard?[15,20,35,45,60,75]:[10,25,50])[pick(0,hard?5:2)], whole=pick(2,hard?25:10)*20;
      return item("Find "+p+"% of "+whole,p*whole/100,"Divide "+whole+" by 100 and multiply by "+p+". This gives "+p*whole/100+".");
    }
    case "algebra": {
      const x=pick(2,12), c=pick(2,9), add=pick(2,12);
      if(hard) return item("Solve "+c+"x + "+add+" = "+(c*x+add)+". What is x?",x,"Subtract "+add+" from both sides: "+c+"x = "+c*x+". Divide both sides by "+c+".");
      return item("Solve x + "+add+" = "+(x+add)+". What is x?",x,"Subtract "+add+" from both sides: x = "+(x+add)+" − "+add+".");
    }
    case "probability": {
      const red=pick(1,hard?10:5), blue=pick(1,hard?12:6), total=red+blue;
      const colour=hard&&pick(0,1)===0?"blue":"red", count=colour==="red"?red:blue;
      return item("A bag has "+red+" red and "+blue+" blue counters. One is picked at random. What is the probability of "+colour+"? Give a fraction.",count/total,"There are "+total+" equally likely counters and "+count+" are "+colour+". The probability is "+reduced(count,total)+".","fraction");
    }
    case "ratio": {
      const share=pick(2,hard?12:6), r=pick(2,5), other=pick(1,5);
      if(hard) return item("Share "+(r+other)*share+" in the ratio "+r+":"+other+". What is the first share?",r*share,"Add the ratio parts: "+r+" + "+other+" = "+(r+other)+". One part is "+share+". The first share is "+r+" × "+share+" = "+r*share+".");
      return item("One notebook costs £"+share+". What do "+r+" notebooks cost?",share*r,"Multiply "+share+" by "+r+" to get "+share*r+".","£");
    }
    case "rounding": {
      const step=hard?100:10, base=pick(1,9)*step, extra=pick(1,step-1), n=base+extra;
      const rounded=Math.round(n/step)*step;
      return item("Round "+n+" to the nearest "+step+".",rounded,"The nearest multiples of "+step+" are "+base+" and "+(base+step)+". "+n+" rounds to "+rounded+"; halfway values round up.");
    }
    case "statistics": {
      const m=pick(3,12), d=pick(1,2), e=pick(1,3);
      if(hard) return item("Find the mean of "+(m-d)+", "+m+", "+(m+d)+".",m,"Add the three values to get "+3*m+". Divide by 3 to get "+m+".");
      return item("Find the range of "+(m-d)+", "+(m+e)+", "+m+".",d+e,"Subtract the smallest value, "+(m-d)+", from the largest, "+(m+e)+": "+(d+e)+".");
    }
    case "measures": {
      const w=pick(2,hard?15:8), l=pick(4,hard?20:12);
      if(hard) return item("A rectangular garden is "+l+" m long and "+w+" m wide. Find its area.",l*w,"Area = length × width = "+l+" × "+w+" = "+l*w+" m².","m²");
      return item("A rectangle is "+l+" cm long and "+w+" cm wide. Find its perimeter.",2*(l+w),"Add all four sides: "+l+" + "+w+" + "+l+" + "+w+" = "+2*(l+w)+" cm.","cm");
    }
  }
}

export function parseAnswer(input){
  const clean=String(input).trim().replace(/−/g,"-");
  if (!clean) return NaN;
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(clean)) return Number(clean);
  const frac=clean.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
  if (frac && Number(frac[2])!==0) return Number(frac[1])/Number(frac[2]);
  return NaN;
}
export function isCorrect(input, answer){
  const parsed=parseAnswer(input);
  return Number.isFinite(parsed)&&Math.abs(parsed-answer)<1e-9;
}
export function makeRound({topic="mixed", level="foundation", count=10, rng=Math.random}={}){
  if(!Number.isInteger(count)||count<1||count>30) throw new RangeError("Choose 1–30 questions");
  if(topic!=="mixed"&&!Object.hasOwn(topics,topic)) throw new RangeError("Unknown topic");
  const keys=Object.keys(topics), result=[];
  for(let i=0;i<count;i++){
    let t=topic==="mixed"?keys[i%keys.length]:topic;
    let q=question(t,level,rng);
    for(let retry=0; retry<15 && result.some(v=>v.prompt===q.prompt); retry++) q=question(t,level,rng);
    result.push({...q,topic:t});
  }
  return result;
}
