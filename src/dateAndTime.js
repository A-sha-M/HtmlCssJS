// let date1=new Date()
/*
console.log(date1)
console.log("Date "+date1.getDate())
console.log("Month ",date1.getMonth()+1)
console.log("Year "+date1.getFullYear())
console.log("Hour "+date1.getHours())
console.log("Minute "+date1.getMinutes())
console.log("Seconds "+date1.getSeconds())
 */
/*
date1.setDate(15)
date1.setMonth(6)+1
date1.setFullYear(2027)
date1.setHours(7)
date1.setMinutes(30)
date1.setSeconds(33)
console.log(date1)
 */
/*
date1.setDate(15)
date1.setMonth(6)+1
date1.setFullYear(2027)
date1.setHours(7)
date1.setMinutes(30)
date1.setSeconds(33)
document.write(date1)
 */

let date1=new Date()
//document.getElementById("dt").innerText=date1
let a=date1.getDate()
let b=date1.getMonth()+1
let c=date1.getFullYear()
document.getElementById("dt").innerText=a+"/"+b+"/"+c