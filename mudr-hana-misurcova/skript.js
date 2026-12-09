(function(){
  var b=document.querySelector('.burger'),n=document.querySelector('.navig');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('otevreno');b.setAttribute('aria-expanded',o?'true':'false');});}
  var d=new Date().getDay();
  document.querySelectorAll('.hodiny tr[data-den="'+d+'"]').forEach(function(r){r.classList.add('dnes');});
})();
