(function(){
  var t=document.querySelector(".nav-toggle"),n=document.getElementById("sitenav");
  if(!t||!n)return;
  t.addEventListener("click",function(){
    var o=n.classList.toggle("open");
    t.setAttribute("aria-expanded",o?"true":"false");
    t.setAttribute("aria-label",o?"Close menu":"Open menu");
    document.documentElement.style.overflow=(o&&window.innerWidth<=900)?"hidden":"";
  });
  window.addEventListener("resize",function(){if(window.innerWidth>900){n.classList.remove("open");t.setAttribute("aria-expanded","false");document.documentElement.style.overflow="";}});
})();
