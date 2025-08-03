let div=document.querySelector("div");
div.onmouseover=()=>{
    console.log("you are inside div");
}

//Dta Overwrite example
/*
let btn1= document.querySelector("#btn1");

btn1.onclick=()=>{
    console.log("hi")
    let k=2
    k++
    }

    similarly
    btn1.onclick=()=>{
        console.log("Bye");
        }
        */
       let btn1= document.querySelector("button");

btn1.onclick=(evt)=>{
   console.log(evt);
   console.log(evt.type);
   console.log(evt.target);
   console.log(evt.clientX,evt.clientY);
    }