// タキシー公式サイト

document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade");

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  },{threshold:0.15});

  faders.forEach(el=>observer.observe(el));

  const topBtn=document.getElementById("pageTop");
  if(topBtn){
    window.addEventListener("scroll",()=>{
      if(window.scrollY>300){
        topBtn.classList.add("visible");
      }else{
        topBtn.classList.remove("visible");
      }
    });

    topBtn.addEventListener("click",()=>{
      window.scrollTo({top:0,behavior:"smooth"});
    });
  }
});
