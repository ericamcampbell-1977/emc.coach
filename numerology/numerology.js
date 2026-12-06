/* ---------- CALC ---------- */
var NUMLIB=(function(){
  var MASTERS=[11,22,33];
  function digitsum(n){var s=0;n=Math.abs(n);while(n>0){s+=n%10;n=Math.floor(n/10);}return s;}
  function red(n,keep){while(n>9&&!(keep&&MASTERS.indexOf(n)>-1)){n=digitsum(n);}return n;}
  function root(n){return red(n,false);}
  function val(ch){return ((ch.charCodeAt(0)-65)%9)+1;}
  function isVowel(ch){return "AEIOU".indexOf(ch)>-1;}
  function clean(s){return (s||"").toUpperCase().replace(/[^A-Z]/g,"");}
  function sumLetters(str,filter){var t=0;for(var i=0;i<str.length;i++){if(!filter||filter(str[i]))t+=val(str[i]);}return t;}
  function lab(n){return MASTERS.indexOf(n)>-1?(n+"/"+root(n)):String(n);}
  function essenceAt(parts,age){
    var total=0,act=[];
    parts.forEach(function(p){
      var cyc=sumLetters(p),pos=age%cyc,cum=0,hit=null;
      for(var i=0;i<p.length;i++){cum+=val(p[i]);if(pos<cum){hit=p[i];break;}}
      total+=val(hit);act.push(hit+"("+val(hit)+")");
    });
    return {sum:total,num:red(total,true),letters:act.join(" + ")};
  }
  function calc(names,y,m,d,today){
    var parts=names.map(clean).filter(Boolean),full=parts.join("");
    var m1=red(m,true),d1=red(d,true),y1=red(digitsum(y),true);
    var lp=red(m1+d1+y1,true),lpRoot=root(lp);
    var core={
      lifePath:lp,birthday:red(d,true),
      expression:red(sumLetters(full),true),
      soul:red(sumLetters(full,isVowel),true),
      personality:red(sumLetters(full,function(c){return !isVowel(c);}),true)
    };
    core.maturity=red(core.lifePath+core.expression,true);
    var ms=root(m),ds=root(d),ys=root(digitsum(y));
    var P=[red(ms+ds,true),red(ds+ys,true)];
    P.push(root(P[0]+P[1]));P.push(red(ms+ys,true));
    var C=[Math.abs(ms-ds),Math.abs(ds-ys)];
    C.push(Math.abs(C[0]-C[1]));C.push(Math.abs(ms-ys));
    var end1=36-lpRoot;
    var starts=[0,end1+1,end1+10,end1+19];
    var ends=[end1,end1+9,end1+18,null];
    var age=today.getFullYear()-y;
    if(today.getMonth()+1<m||(today.getMonth()+1===m&&today.getDate()<d))age--;
    var cur=age>=starts[3]?3:age>=starts[2]?2:age>=starts[1]?1:0;
    var pinnacles=[0,1,2,3].map(function(i){return{pinnacle:P[i],challenge:C[i],from:starts[i],to:ends[i],year:y+starts[i]};});
    var cy=today.getFullYear();
    var py=function(yr){return red(m1+d1+red(digitsum(yr),true),true);};
    var pm=[];
    for(var i2=0;i2<12;i2++){var dt=new Date(today.getFullYear(),today.getMonth()+i2,1);var pyr=root(py(dt.getFullYear()));pm.push({year:dt.getFullYear(),month:dt.getMonth()+1,num:red(pyr+dt.getMonth()+1,true)});}
    var ess=[];
    for(var a=Math.max(0,age-1);a<=age+6;a++){var e=essenceAt(parts,a);e.age=a;e.year=y+a;ess.push(e);}
    var counts={};
    [core.lifePath,core.birthday,core.expression,core.soul,core.personality,core.maturity].forEach(function(n){var r=root(n);counts[r]=(counts[r]||0)+1;});
    var max=0,k;for(k in counts)if(counts[k]>max)max=counts[k];
    var quint=Object.keys(counts).filter(function(k){return counts[k]===max;}).map(Number).sort(function(a,b){return a-b;});
    var letterCount={};
    for(var i=0;i<full.length;i++){var v=val(full[i]);letterCount[v]=(letterCount[v]||0)+1;}
    var maxL=0;for(k in letterCount)if(letterCount[k]>maxL)maxL=letterCount[k];
    var hidden=Object.keys(letterCount).filter(function(k){return letterCount[k]===maxL;}).map(Number);
    var missing=[];for(var n=1;n<=9;n++)if(!letterCount[n])missing.push(n);
    return {age:age,core:core,pinnacles:pinnacles,cur:cur,pyNow:py(cy),pyNext:py(cy+1),cy:cy,ess:ess,pm:pm,quint:quint,quintCount:max,counts:counts,hidden:hidden,hiddenCount:maxL,missing:missing};
  }
  return {calc:calc,lab:lab,root:root,essenceAt:essenceAt,clean:clean};
})();

/* ---------- COPY ---------- */
var MEAN={
1:"Initiative, independence, new beginnings.",
2:"Cooperation, sensitivity, discernment.",
3:"Expression, creativity, voice.",
4:"Structure, discipline, building steadily.",
5:"Freedom, change, curiosity, range.",
6:"Care, responsibility, home and community.",
7:"Analysis, inner truth, depth of study.",
8:"Authority, resources, tangible results.",
9:"Completion, wisdom, service, letting go.",
11:"Intuition and illumination; a high-voltage 2.",
22:"The master builder; big vision made practical.",
33:"The master teacher; compassion in action."
};
var ROLE={
lifePath:["Life Path","The central road of your life and how you learn."],
birthday:["Birthday","A natural talent you carry from the day you arrived."],
expression:["Expression / Destiny","What you are built to do and express in the world."],
soul:["Soul Urge","What you want underneath, the motive behind the choices."],
personality:["Personality","The impression people pick up before they know you."],
maturity:["Maturity","The theme that grows stronger in the second half of life."]
};
var PYEAR={
1:"Fresh starts and self-direction.",2:"Patience, partnership, listening.",3:"Visibility, creativity, saying it out loud.",
4:"Foundations, systems and steady work.",5:"Change, movement, open doors.",6:"Home, commitments, care.",
7:"Reflection, study, quiet recalibration.",8:"Authority, money, results.",9:"Closing chapters; clearing what is finished."
};
var QUINT={
1:"Self-authorship. Your chart keeps asking you to start things on your own terms.",
2:"Discernment. Your chart keeps returning to listening, balance and reading what is underneath.",
3:"Voice. Your chart keeps returning to expression and getting the message out cleanly.",
4:"Structure. Your chart keeps returning to building something that lasts.",
5:"Freedom and reinvention. Your chart keeps returning to movement, change and agency over routine. The practical anchor is pairing that freedom with chosen commitments.",
6:"Stewardship. Your chart keeps returning to care, responsibility and the people in your orbit.",
7:"Depth. Your chart keeps returning to analysis, solitude and inner authority.",
8:"Authority. Your chart keeps returning to resources, leadership and owning power cleanly.",
9:"Completion. Your chart keeps returning to wisdom, service and finishing what matters."
};
var MONTH=["January","February","March","April","May","June","July","August","September","October","November","December"];
var KARMA={
1:"Trusting your own lead without waiting for permission.",
2:"Reading timing and partnership; letting things take root without forcing them.",
3:"Putting your voice out cleanly, without over-editing.",
4:"Building routines and systems that hold.",
5:"Staying flexible; learning from change instead of bracing against it.",
6:"Holding responsibility without over-carrying others. Distinguishing support from rescuing.",
7:"Making space for study, solitude and trusting your inner read.",
8:"Owning authority, money and commercial value cleanly."
};
var CHAL={
0:"Zero challenge: no single friction point, so choice itself is the lesson.",
1:"Standing on your own convictions without waiting for permission.",
2:"Boundaries and self-trust; sensitivity without people-pleasing.",
3:"Clean self-expression without over-editing or scattering your focus.",
4:"Patience with structure and routine without rigidity.",
5:"Using freedom wisely; avoiding restlessness or excess.",
6:"Responsibility without over-carrying others, and without perfectionism.",
7:"Trust and openness, not isolation or doubt.",
8:"A clean relationship with power and money."
};

/*UI*/
(function(){
  if(typeof document==="undefined")return;
  var $=function(id){return document.getElementById(id);};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function means(n){return MEAN[n]||MEAN[NUMLIB.root(n)];}
  function range(p){return p.to===null?("Age "+p.from+"+"):("Ages "+p.from+" to "+p.to);}
  $("f").addEventListener("submit",function(e){
    e.preventDefault();
    var f=$("first").value.trim(),mi=$("middle").value.trim(),l=$("last").value.trim(),dob=$("dob").value;
    var err=$("err");err.textContent="";err.hidden=true;
    var names=[f].concat(mi.split(/\s+/)).concat([l]).filter(Boolean);
    if(!NUMLIB.clean(f)||!NUMLIB.clean(l)||!dob){err.textContent="Please enter a first name, last name and birth date using letters A to Z.";err.hidden=false;return;}
    var dp=dob.split("-").map(Number),y=dp[0],m=dp[1],d=dp[2];
    var today=new Date();
    if(y<1900||new Date(y,m-1,d)>today){err.textContent="Please enter a valid birth date in the past.";err.hidden=false;return;}
    var r=NUMLIB.calc(names,y,m,d,today),L=NUMLIB.lab;
    $("who").textContent=names.join(" ")+" · Age "+r.age;
    var q=r.quint,qn=q.map(function(n){return "<span class='n'>"+n+"</span>";}).join("<span class='n'> &amp; </span>");
    $("quint").innerHTML=qn+"<p>"+q.map(function(n){return esc(QUINT[n]);}).join("</p><p>")+"</p><small class='hint'>"+(q.length>1?"Tied: ":"")+"Appears "+r.quintCount+" times across your six core numbers.</small>";
    var h="";
    Object.keys(ROLE).forEach(function(k){
      var n=r.core[k];
      h+="<div class='card'><div class='k'>"+ROLE[k][0]+"</div><div class='n'>"+L(n)+"</div><p>"+esc(means(n))+"</p><small>"+esc(ROLE[k][1])+"</small></div>";
    });
    $("core").innerHTML=h;
    var t="<tr><th>Era</th><th>Pinnacle</th><th>Challenge</th><th>Terrain</th></tr>";
    r.pinnacles.forEach(function(p,i){
      t+="<tr"+(i===r.cur?" class='now'":"")+"><td>"+(i+1)+". "+range(p)+"<br><small>from "+p.year+(i===r.cur?" · you are here":"")+"</small></td><td>"+L(p.pinnacle)+"</td><td>"+p.challenge+"</td><td>"+esc(means(p.pinnacle))+" <em>Lesson: "+esc(CHAL[p.challenge])+"</em></td></tr>";
    });
    $("pin").innerHTML=t;
    $("py").innerHTML="<div class='card'><div class='k'>"+r.cy+"</div><div class='n'>"+L(r.pyNow)+"</div><p>"+esc(PYEAR[NUMLIB.root(r.pyNow)])+"</p></div><div class='card'><div class='k'>"+(r.cy+1)+"</div><div class='n'>"+L(r.pyNext)+"</div><p>"+esc(PYEAR[NUMLIB.root(r.pyNext)])+"</p></div>";
    var pmh="<tr><th>Month</th><th>Number</th><th>Focus</th></tr>";
    r.pm.forEach(function(x){pmh+="<tr><td>"+MONTH[x.month-1]+" "+x.year+"</td><td>"+L(x.num)+"</td><td>"+esc(means(x.num))+"</td></tr>";});
    $("pm").innerHTML=pmh;
    var e2="<tr><th>Age</th><th>Active letters</th><th>Essence</th><th>Theme</th></tr>";
    r.ess.forEach(function(x){
      e2+="<tr"+(x.age===r.age?" class='now'":"")+"><td>"+x.age+"<br><small>"+x.year+"</small></td><td>"+esc(x.letters)+" = "+x.sum+"</td><td>"+L(x.num)+"</td><td>"+esc(means(x.num))+"</td></tr>";
    });
    $("ess").innerHTML=e2;
    $("kar").innerHTML="<div class='card'><div class='k'>Karmic lessons</div><div class='n'>"+(r.missing.length?r.missing.join(", "):"None")+"</div><p>"+(r.missing.length?"Numbers missing from your name; areas you grow into through experience. "+r.missing.map(function(n){return "<strong>"+n+":</strong> "+esc(KARMA[n]);}).join(" "):"Every number 1 to 9 appears in your name.")+"</p></div><div class='card'><div class='k'>Hidden passion</div><div class='n'>"+r.hidden.join(", ")+"</div><p>The most repeated letter value"+(r.hidden.length>1?"s":"")+" in your name ("+r.hiddenCount+" times each). "+r.hidden.map(function(n){return esc(means(n));}).join(" ")+"</p></div>";
    var T="NUMEROLOGY & QUINTESSENCE\n"+names.join(" ")+" | Born "+dob+" | Age "+r.age+"\n\nQuintessence: "+q.join(" & ")+"\n";
    Object.keys(ROLE).forEach(function(k){T+=ROLE[k][0]+": "+L(r.core[k])+" - "+means(r.core[k])+"\n";});
    T+="\nPinnacles & Challenges\n";
    r.pinnacles.forEach(function(p,i){T+=(i+1)+". "+range(p)+": Pinnacle "+L(p.pinnacle)+", Challenge "+p.challenge+(i===r.cur?" (current)":"")+"\n";});
    T+="\nPersonal Year "+r.cy+": "+L(r.pyNow)+" | "+(r.cy+1)+": "+L(r.pyNext)+"\n";
    T+="Karmic lessons: "+(r.missing.length?r.missing.join(", "):"none")+" | Hidden passion: "+r.hidden.join(", ")+"\n";
    T+="\nFor reflection and entertainment only. Not a prediction, diagnosis or therapy.\nFrom The Evolution Lab Collective - https://emc.coach/numerology/";
    $("emailBtn").onclick=function(){
      var a=$("mailto").value.trim(),msg=$("shareMsg");
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a)){msg.textContent="Please enter a valid email address.";msg.hidden=false;return;}
      msg.textContent="Opening your email app. Use Save as PDF for the full tables.";msg.hidden=false;
      location.href="mailto:"+encodeURIComponent(a).replace(/%40/g,"@")+"?subject="+encodeURIComponent("My numerology results")+"&body="+encodeURIComponent(T);
    };
    $("pdfBtn").onclick=function(){window.print();};
    $("out").hidden=false;
    $("out").scrollIntoView({behavior:"smooth"});
  });
})();
