const display = document.querySelector("input")
const numbtn = document.querySelectorAll(".num")
const clear = document.querySelector(".clear")
const opbtn = document.querySelectorAll(".operator")
const reesult = document.querySelector(".result")

// let x = display.value

// console.log(x);
let calculated = false;

// numbtn.forEach(btn=>btn.addEventListener(
//     "click", function(){
//         const y = btn.textContent

    

//         display.value = display.value + y
//     }
// ))
numbtn.forEach(btn => btn.addEventListener("click", function () {
    const y = btn.textContent;

    if (calculated) {
        display.value = "";
        calculated = false;
    }

    display.value += y;
}));
clear.addEventListener("click", ()=>{
    display.value = ""
   
})

opbtn.forEach(btn=>btn.addEventListener(
    "click", function(){
        const y = btn.textContent
        
        calculated = false;
        display.value = display.value + y
    }
))

reesult.addEventListener("click", ()=>{
    // const value = Number(display.value)
calculated = true;
    display.value = eval(display.value)
    
    
    

})