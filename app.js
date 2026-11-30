// menu mobilne
var bg=document.querySelector('.burger'),mn=document.getElementById('menu');
bg.addEventListener('click',function(){var o=mn.classList.toggle('otw');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
mn.addEventListener('click',function(e){if(e.target.closest('a')){mn.classList.remove('otw');bg.setAttribute('aria-expanded','false');document.body.style.overflow=''}});
// galeria: strzalki i przeciaganie myszą
var g=document.querySelector('.gal');
document.querySelectorAll('.strz button').forEach(function(b){b.addEventListener('click',function(){var f=g.querySelector('figure');g.scrollBy({left:(f?f.offsetWidth+18:400)*b.dataset.k,behavior:'smooth'})})});
var x0,s0,ruch=false;
g.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;x0=e.clientX;s0=g.scrollLeft;ruch=true;g.classList.add('drag')});
window.addEventListener('pointermove',function(e){if(!ruch)return;g.scrollLeft=s0-(e.clientX-x0)});
window.addEventListener('pointerup',function(){if(!ruch)return;ruch=false;g.classList.remove('drag')});
g.addEventListener('dragstart',function(e){e.preventDefault()});
