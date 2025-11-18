//header start
var th = gsap.timeline()

th.from("#navbar h1",{
    y: -30,
    duration: 0.5,
    delay: 0.5,
    opacity: 0
})

th.from("#navbarPart2 h4",{
    y: -30,
    duration: 0.5,
    opacity: 0,
    stagger: 0.2
})

//hero section start

th.from("#heroRight div",{
    scale: 0.5,
    duration: 1,
    opacity:0
})

th.from(".contantCommonClass",{
   y: 30,
   duration: 1,
   opacity: 0,
   stagger: 0.5
})

//Experties section start

gsap.from("#ExpertiesHeading h2",{
    opacity: 0,
    y: 50,
    duration: 0.5,
    scrollTrigger:{
        trigger:"#ExpertiesHeading h2",
        scroller: "body",
        start: "top 90%"
    }

})

gsap.from("#topLeftBox",{
    opacity: 0,
    x: -500,
    duration: 1,
    scrollTrigger:{
        trigger:"#topLeftBox",
        scroller: "body",
        start: "top 80%",
        end: "top 60%",
        scrub: 2
    }

})

gsap.from("#topRightBox",{
    opacity: 0,
    x: 500,
    duration: 1,
    scrollTrigger:{
        trigger:"#topRightBox",
        scroller: "body",
        start: "top 80%",
        end: "top 60%",
        scrub: 2
    }

})

gsap.from("#bottomLeftBox",{
    opacity: 0,
    x: -500,
    duration: 1,
    scrollTrigger:{
        trigger:"#bottomLeftBox",
        scroller: "body",
        start: "top 80%",
        end: "top 60%",
        scrub: 2
    }

})

gsap.from("#bottomRightBox",{
    opacity: 0,
    x: 500,
    duration: 1,
    scrollTrigger:{
        trigger:"#bottomRightBox",
        scroller: "body",
        start: "top 80%",
        end: "top 60%",
        scrub: 2
    }

})


// works section start

gsap.from("#worksHeading h2",{
    opacity: 0,
    y: 80,
    duration: 0.8,
    scrollTrigger:{
        trigger:"#worksHeading h2",
        scroller: "body",
        start: "top 90%"
    }

})

gsap.from("#topLeftCart",{
    opacity: 0,
    x: -500,
    duration: 1,
    scrollTrigger:{
        trigger:"#topLeftCart",
        scroller: "body",
        start: "top 70%",
        end: "top 50%",
        scrub: 2
    }

})

gsap.from("#topRightCart",{
    opacity: 0,
    x: 500,
    duration: 1,
    scrollTrigger:{
        trigger:"#topRightCart",
        scroller: "body",
        start: "top 70%",
        end: "top 50%",
        scrub: 2
    }

})

gsap.from("#bottomLeftCart",{
    opacity: 0,
    x: -500,
    duration: 1,
    scrollTrigger:{
        trigger:"#bottomLeftCart",
        scroller: "body",
        start: "top 70%",
        end: "top 50%",
        scrub: 2
    }

})

gsap.from("#bottomRightCart",{
    opacity: 0,
    x: 500,
    duration: 1,
    scrollTrigger:{
        trigger:"#bottomRightCart",
        scroller: "body",
        start: "top 70%",
        end: "top 50%",
        scrub: 2
    }

})
