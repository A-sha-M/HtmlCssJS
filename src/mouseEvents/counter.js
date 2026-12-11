let num=document.getElementById("one")
let count=0

function increment(){
    count+=1
    num.innerText=count
}

function decrement(){
    if(count>0) {
        count--
        num.innerText = count
    }
}

function reset(){
    count=0
    num.innerText=count
}