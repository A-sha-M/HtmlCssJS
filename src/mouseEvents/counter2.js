let number=document.getElementById("one")
let plus1=document.getElementById("plus")
let minus1=document.getElementById("minus")
let rst1=document.getElementById(("rst"))
let count=0
function increment(){
    count++
    number.innerText=count
}
plus1.addEventListener("click",increment)

function decrement(){
    if(count>0) {
        count--
        number.innerText = count
    }
}
minus1.addEventListener("click",decrement)

function reset(){
    count=0
    number.innerText=count
}
rst1.addEventListener("click",reset)