let stars = document.getElementById('stars')
let moon  = document.getElementById('moon')
let mountains3 = document.getElementById('mountains3')
let mountains4 = document.getElementById('mountains4')
let river5 = document.getElementById('river5')
let boat = document.getElementById('boat')
let Mohamed = document.querySelector('.Mohamed')

window.onscroll = function(){
    let value =  scrollY;
    stars.style.left = value + "px"
    moon.style.top = value*3 + "px"
    mountains3.style.top = value*1.5 + "px"
    mountains4.style.top = value*1.2 + "px"
    river5.style.top = value*1.2 + "px"
    boat.style.top = value + "px"
    boat.style.left = value*3 + "px"
    Mohamed.style.fontSize = value + "px"

    if (scrollY >= 100)
    {
       Mohamed.style.fontSize = 100 + "px"
       Mohamed.style.position = "fixed"
    }
    if (scrollY >= 555){
        Mohamed.style.display = "none"
    }else{
        Mohamed.style.display = "block"
    }
    if (scrollY >= 108){
        document.querySelector('.main') .style.background = 'linear-gradient(#200016, #61c5f5)'

    }else{
        document.querySelector('.main') .style.background = 'linear-gradient(#200016 , #10001f)'
    }
}