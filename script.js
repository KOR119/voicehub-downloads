(function(){
  var defs=[
    ["딩동","sine",880,660,.5,"--c2"],["북","sine",160,50,.35,"--c1"],["슝","sawtooth",200,1400,.45,"--c5"],["팡","square",520,90,.25,"--c4"],
    ["경고","square",740,740,.6,"--c1"],["레이저","sawtooth",1600,200,.3,"--c6"],["뽀잉","sine",300,900,.4,"--c3"],["종","triangle",1040,1040,.9,"--c2"]
  ];
  var ctx=null, box=document.getElementById("pads");
  function play(d,el){
    try{
      ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==="suspended") ctx.resume();
      var o=ctx.createOscillator(), g=ctx.createGain(), t=ctx.currentTime;
      o.type=d[1]; o.frequency.setValueAtTime(d[2],t); o.frequency.exponentialRampToValueAtTime(Math.max(d[3],20),t+d[4]);
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.25,t+.01); g.gain.exponentialRampToValueAtTime(.0001,t+d[4]);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+d[4]+.02);
    }catch(e){}
    el.classList.add("on"); setTimeout(function(){el.classList.remove("on");},Math.min(d[4]*1000,300));
  }
  defs.forEach(function(d,i){
    var b=document.createElement("button");
    b.className="pad"; b.type="button"; b.style.background="var("+d[5]+")";
    var s=document.createElement("small"); s.textContent=String(i+1);
    b.append(s, document.createTextNode(d[0]));
    b.addEventListener("click",function(){play(d,b);});
    box.append(b);
  });
  document.addEventListener("keydown",function(e){
    if(e.ctrlKey||e.metaKey||e.altKey) return;
    var n=parseInt(e.key,10);
    if(n>=1&&n<=8){ box.children[n-1].click(); }
  });
})();
