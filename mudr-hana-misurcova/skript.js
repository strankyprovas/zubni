(function(){
  var b=document.querySelector('.burger'),n=document.querySelector('.navig');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('otevreno');b.setAttribute('aria-expanded',o?'true':'false');});}
  var d=new Date().getDay();
  document.querySelectorAll('.hodiny tr[data-den="'+d+'"]').forEach(function(r){r.classList.add('dnes');});

  // rovnání zubů: posuvník měsíců léčby
  var svg=document.querySelector('.oblouk'),inp=document.getElementById('mesice'),out=document.getElementById('mesice-out');
  if(!svg||!inp)return;
  var zuby=[].slice.call(svg.querySelectorAll('.zub')),zamky=[].slice.call(svg.querySelectorAll('.zamek')),drat=svg.querySelector('.drat'),MAX=+inp.max;
  function kresli(m){
    var k=1-m/MAX; k=k*k*(3-2*k); // plynulý dojezd
    var body=[];
    zuby.forEach(function(z,i){
      var y=+z.dataset.y*k,o=+z.dataset.o*k,cx=+z.dataset.cx;
      z.setAttribute('transform','translate(0 '+y+') rotate('+o+' '+cx+' 100)');
      zamky[i].setAttribute('transform','translate(0 '+y+') rotate('+o+' '+cx+' 100)');
      body.push([cx,95+y]);
    });
    var p='M'+(body[0][0]-22)+' '+body[0][1];
    for(var i=0;i<body.length;i++){var a=body[i],nx=body[i+1]; if(nx){var mx=(a[0]+nx[0])/2;p+=' L'+a[0]+' '+a[1]+' C'+mx+' '+a[1]+' '+mx+' '+nx[1]+' '+nx[0]+' '+nx[1];}else{p+=' L'+(a[0]+22)+' '+a[1];}}
    drat.setAttribute('d',p);
    out.textContent=m<1?'před léčbou':(Math.round(m)+'. měsíc');
  }
  inp.addEventListener('input',function(){hraje=false;kresli(+inp.value);});
  var hraje=true;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){inp.value=MAX;kresli(MAX);return;}
  kresli(0);
  var t0=null,DOBA=3600,CEKEJ=900;
  function krok(t){ if(!hraje)return; if(t0===null)t0=t; var e=t-t0-CEKEJ; if(e<0){requestAnimationFrame(krok);return;}
    var m=Math.min(MAX,e/DOBA*MAX); inp.value=m; kresli(m); if(m<MAX)requestAnimationFrame(krok); }
  requestAnimationFrame(krok);
})();
