let C = document.querySelector('#celsius')
let F = document.querySelector('#fahrenheit')
let K = document.querySelector('#kelvin')
let banner = document.querySelector('#banner')
let emoji = document.querySelector('.emoji')
let stare = document.querySelector('.stare')
C.addEventListener('input', function(){
    let fah = (parseFloat(C.value) * 9/5) + 32
    let kel = parseFloat(C.value) + 273.15
    F.value=fah.toFixed(2)
    K.value=kel.toFixed(2)
    banner.style.display='flex'
    if(!C.value){
        banner.style.display='none'
    }
    if(parseFloat(C.value) <= 0){
        banner.style.background='linear-gradient(to right,#60A5FA,#2563EB )'
        emoji.textContent='🥶'
        stare.textContent='Inghet'
    }
    else if(parseFloat(C.value)>35){
        banner.style.background='linear-gradient(to right,#F97316,#DC2626 )'
        emoji.textContent='🔥'
        stare.textContent='Foarte cald'
    }
    else if(parseFloat(C.value)>25){
        banner.style.background='linear-gradient(to right,#FACC15,#F97316 )'
        emoji.textContent='☀️'
        stare.textContent='Cald'
    }
    else if(parseFloat(C.value)>15){
        banner.style.background='linear-gradient(to right,#4ADE80,#16A34A )'
        emoji.textContent='😊'
        stare.textContent='Placut'
    }
    else if(parseFloat(C.value)>0){
        banner.style.background='linear-gradient(to right,#22D3EE,#3B82F6 )'
        emoji.textContent='❄️'
        stare.textContent='Rece'
    }
})
F.addEventListener('input', function(){
    let cel = (parseFloat(F.value) - 32) * 5/9
    let kel = cel + 273.15
    C.value=cel.toFixed(2)
    K.value=kel.toFixed(2)
    banner.style.display='flex'
    if(!C.value){
        banner.style.display='none'
    }
    if(parseFloat(C.value) <= 0){
        banner.style.background='linear-gradient(to right,#60A5FA,#2563EB )'
        emoji.textContent='🥶'
        stare.textContent='Inghet'
    }
    else if(parseFloat(C.value)>35){
        banner.style.background='linear-gradient(to right,#F97316,#DC2626 )'
        emoji.textContent='🔥'
        stare.textContent='Foarte cald'
    }
    else if(parseFloat(C.value)>25){
        banner.style.background='linear-gradient(to right,#FACC15,#F97316 )'
        emoji.textContent='☀️'
        stare.textContent='Cald'
    }
    else if(parseFloat(C.value)>15){
        banner.style.background='linear-gradient(to right,#4ADE80,#16A34A )'
        emoji.textContent='😊'
        stare.textContent='Placut'
    }
    else if(parseFloat(C.value)>0){
        banner.style.background='linear-gradient(to right,#22D3EE,#3B82F6 )'
        emoji.textContent='❄️'
        stare.textContent='Rece'
    }
})
K.addEventListener('input',function(){
    let cel = (parseFloat(K.value) - 273.15)
    let fah = cel * 9/5 + 32
    C.value=cel.toFixed(2)
    F.value=fah.toFixed(2)
    banner.style.display='flex'
    if(!C.value){
        banner.style.display='none'
    }
    if(cel <= 0){
        banner.style.background='linear-gradient(to right,#60A5FA,#2563EB )'
        emoji.textContent='🥶'
        stare.textContent='Inghet'
    }
    else if(cel>35){
        banner.style.background='linear-gradient(to right,#F97316,#DC2626 )'
        emoji.textContent='🔥'
        stare.textContent='Foarte cald'
    }
    else if(cel>25){
        banner.style.background='linear-gradient(to right,#FACC15,#F97316 )'
        emoji.textContent='☀️'
        stare.textContent='Cald'
    }
    else if(cel>15){
        banner.style.background='linear-gradient(to right,#4ADE80,#16A34A )'
        emoji.textContent='😊'
        stare.textContent='Placut'
    }
    else if(cel>0){
        banner.style.background='linear-gradient(to right,#22D3EE,#3B82F6 )'
        emoji.textContent='❄️'
        stare.textContent='Rece'
    }
})