// let set1=document.getElementById("set")
/*
setInterval(demo,2000)
let a=0
function demo(){
    a++
    set1.style.fontSize=a+"rem"
    set1.style.color="blue"
}
 */
/*
setInterval(demo,1000)
let a=0
function demo(){
    a=a+1
    if(a>=5)
    {
        clearInterval(set1)
    }
    else {
        set1.style.fontSize = a + "rem"
        set1.style.color = "blue"
    }
}
 */

let set1=document.getElementById("set")
setTimeout(demo,4000)
function demo(){
    set1.style.color="blue"
}
function clr(){
    set1.style.color="red"
    clearTimeout(set1)
}