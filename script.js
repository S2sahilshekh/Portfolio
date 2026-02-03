var t1 = gsap.timeline()

t1.from(".first h2 ",{
    y:20,
    opacity:0,
    duration:.7,
    delay:1
})
t1.from(".second p ",{
    y:20,
    opacity:0,
    duration:.7,
    stagger:.3
})

gsap.from(".mid-image",{
    // opacity:0,
    // scale:0,
    // x:500,
    // duration:1,
    // delay:.3,
    // opacity:0,
    // rotate:150

})

gsap.from(".mid-left h1",{
    // opacity:0,
    scale:0,
    y:50,
    duration:1.3,
    delay:.3,
    opacity:0,
    // rotate:150

})
