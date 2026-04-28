const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

function firstPageAnim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: "-10",
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      ease: Expo.easeInOut,
      duration: 2,
      delay: -1,
      stagger: 0.2,
    })
    .from("#herofooter", {
      y: -10,
      opacity: 0,
      duration: 1.5,
      delay: -1,
      ease: Expo.easeInOut,
    });
}


function circlechaptakaro(){
  var xscale = 1;
  var yscale = 1;

  var xprev = 0;
  var yprev = 0;
  window.addEventListener("mousemove",function(dets){

    xscale=(gsap.utils.clamp(.8,1.2, dets.clientX-xprev));
    yscale=(gsap.utils.clamp(.8,1.2, dets.clientY-yprev));

    
    xprev = dets.clientX;
    yprev = dets.clientY;
    
    circlemousefollower(xscale,yscale);
  })
}


function circlemousefollower(xscale, yscale){
    window.addEventListener("mousemove", function(dets){
    document.querySelector("#minicircle").style.transform= `translate(${dets.clientX}px , ${dets.clientY}px)  scale(${xscale},${yscale})`

    })

}
document.querySelectorAll(".elem").forEach(function (elem){
  elem.addEventListener("mousemove" , function(details) {
    var img = elem.querySelector("img");
    var rect = elem.getBoundingClientRect();

    gsap.to(img,{
      opacity: 1,
      left: details.clientX - rect.left,
      top: details.clientY - rect.top,
      ease: "power1.out",

    });
  });

  elem.addEventListener("mouseleave", function () {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: "power1.out",
    });
  });
});



circlemousefollower();
circlechaptakaro();
firstPageAnim();
