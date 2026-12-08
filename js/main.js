(function(){var f=document.getElementById('msgform');if(!f)return;
  var to='aswinthbaskar4@gmail.com',note=document.getElementById('msgnote'),box=document.getElementById('sendopts'),gm=document.getElementById('gm'),ml=document.getElementById('ml'),cp=document.getElementById('cp'),txt='';
  f.addEventListener('submit',function(e){e.preventDefault();
   var el=f.elements,n=el['name'].value.trim(),m=el['email'].value.trim(),t=el['msg'].value.trim();
   var s='Portfolio message from '+n,b=t+'\n\nFrom: '+n+' ('+m+')';
   txt='To: '+to+'\nSubject: '+s+'\n\n'+b;
   gm.href='https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);
   ml.href='mailto:'+to+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);
   box.hidden=false;
   note.textContent='Your message is ready. Choose how to send it. If none of these opens, copy the message and email it to '+to+'.';
   gm.focus()});
  function fb(){var a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();
   try{document.execCommand('copy');note.textContent='Message copied. Paste it into an email to '+to+'.'}catch(x){note.textContent='Copy failed. Please email '+to+' directly.'}a.remove()}
  cp.addEventListener('click',function(){
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){note.textContent='Message copied. Paste it into an email to '+to+'.'},fb)}else fb()});
  })();
(function(){
var d=document,r=d.documentElement;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
r.classList.add('js');
d.querySelectorAll('.shot,.art').forEach(function(e){e.classList.add('pr')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
d.querySelectorAll('section h2,.case>div,.job,.cc,.list li,.skills dt,.group').forEach(function(el,i){el.classList.add('rv');el.style.setProperty('--i',i%4);io.observe(el)});
var bar=d.getElementById('bar'),pr=d.querySelectorAll('.pr'),trk=d.querySelector('.track'),tk=false;
function sc(){var sy=scrollY,h=r.scrollHeight-innerHeight,vh=innerHeight;
 bar.style.transform='scaleX('+(h>0?sy/h:0)+')';r.style.setProperty('--sy',sy);
 pr.forEach(function(el){var b=el.getBoundingClientRect(),p=1-Math.min(Math.max((b.top-vh*.3)/(vh*.7),0),1);el.style.setProperty('--p',p.toFixed(3))});
 if(trk)trk.style.transform='translateX('+(-sy*.45)+'px)';tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
r.classList.add('fx');
var hero=d.querySelector('.hero'),fl=d.querySelectorAll('.fl'),dot=d.getElementById('cd'),N=7,x=innerWidth/2,y=innerHeight/2,dots=[],pos=[];
for(var i=0;i<N;i++){var t=d.createElement('i');t.className='tr';t.style.setProperty('--k',i);d.body.appendChild(t);dots.push(t);pos.push({x:x,y:y})}
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;
 var b=hero.getBoundingClientRect();hero.style.setProperty('--mx',(x-b.left)+'px');hero.style.setProperty('--my',(y-b.top)+'px');
 var cx=x/innerWidth-.5,cy=y/innerHeight-.5;
 fl.forEach(function(f){var k=+f.dataset.d;f.style.setProperty('--tx',(-cx*k*700)+'px');f.style.setProperty('--ty',(-cy*k*700)+'px')})},{passive:true});
d.addEventListener('mouseover',function(e){r.classList.toggle('hv',!!(e.target.closest&&e.target.closest('a,button')))});
(function loop(){var px=x,py=y;dot.style.transform='translate('+x+'px,'+y+'px)';
 pos.forEach(function(p,i){var k=.36-i*.034;p.x+=(px-p.x)*k;p.y+=(py-p.y)*k;px=p.x;py=p.y;dots[i].style.transform='translate('+p.x+'px,'+p.y+'px)'});
 requestAnimationFrame(loop)})();
d.querySelectorAll('.btn,.soc a').forEach(function(b){b.addEventListener('mousemove',function(e){var q=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-q.left-q.width/2)*.28+'px,'+(e.clientY-q.top-q.height/2)*.28+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})});
})();
(function(){var n=document.querySelector('nav'),b=document.getElementById('menubtn');if(!n||!b)return;
function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')}
b.addEventListener('click',function(e){e.stopPropagation();set(!n.classList.contains('open'))});
n.querySelectorAll('li a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
document.addEventListener('click',function(e){if(!n.contains(e.target))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
})();
