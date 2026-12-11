// SUBMIT and RESET
/*
let form1=document.getElementById("form")
let fetchname1=document.getElementById("fetchname")
let fetchage1=document.getElementById("fetchage")
let display1=document.getElementById("display")

form1.addEventListener("submit",function(e){
    e.preventDefault()
    let name1=fetchname1.value
    let age=fetchage1.value
    display1.innerText=name1+" "+age
    //display1.innerHTML=name1+"<br> "+age
    form1.reset()
})
 */

// FOCUS and BLUR
let fetchname1=document.getElementById("fetchname")
let fetchage1=document.getElementById("fetchage")
fetchname1.addEventListener("focus",function(e){
    e.target.style.backgroundColor="orange"
})

fetchname1.addEventListener("blur",function(e){
    e.target.style.backgroundColor="white"
})
fetchage1.addEventListener("focus",function(e){
    e.target.style.backgroundColor="orange"
})

fetchage1.addEventListener("blur",function(e){
    e.target.style.backgroundColor="white"
})