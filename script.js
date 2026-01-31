let sun = document.getElementById('sun')
let moon = document.getElementById("moon")
let who = document.getElementById('who')
let blue = document.getElementById("blue")
let btn = document.getElementById('phbtn')
let photo = document.getElementById('photo')
let closer = document.getElementById('close')
let back = document.getElementById('back')
let card = document.getElementById('card')













// moon
moon.addEventListener('click', () =>{
moon.style.display="none"
sun.style.display="inline"
document.body.style.backgroundColor="#172740"
document.body.style.color="white"
blue.style.textShadow="0 0 30px rgb(10,39,117), 0 0 50px #012a8a"
who.style.textShadow="0 0 10px rgb(10,39,117), 0 0 50px rgb(10,39,117)"



})






// sun
sun.addEventListener('click', () =>{
  blue.style.textShadow="none"
who.style.textShadow="none"
    
    document.body.style.color="black"
sun.style.display="none"
moon.style.display="inline"
document.body.style.backgroundColor="#eee"


})

btn.addEventListener('click', () =>{
  photo.style.display="inline"
  document.body.style.backdropFilter="brightness(10%)"
  closer.style.display="inline"
})

closer.addEventListener('click', () =>{
  closer.style.display="none"
  photo.style.display="none"
  document.body.style.backdropFilter="brightness(100%)"
})



back.addEventListener('click', () =>{
card.style.height="400px"
back.style.transform="rotate(180deg)"
})



