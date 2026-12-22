(function(){
var n=document.body.dataset.audio,$=function(i){return document.getElementById(i)};
var t=(window.TITULOS||{})[n];
if(t){$('titulo').textContent=t;document.title=t}
var a=$('audio');
a.addEventListener('error',function(){a.hidden=true;$('aviso').hidden=false});
// El sello de tiempo evita que el celular repita una version vieja del audio.
a.src='../audios/'+n+'.mp3?v='+Math.floor(Date.now()/600000);
})();
