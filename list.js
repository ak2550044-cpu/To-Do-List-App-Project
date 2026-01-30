let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let inp=document.querySelector("input");
btn.addEventListener("click",function(e){
     let item=document.createElement("li");
     item.innerText=inp.value;
     let delbtn=document.createElement("button");
     delbtn.innerText="delete";
     delbtn.classList.add("delete");
     item.appendChild(delbtn);
     ul.appendChild(item);
     inp.value="";
     alert("item added");
});
/*let delbtns=document.querySelectorAll(".delete");
for(delbtn of delbtns){
    delbtn.addEventListener("click",function(e){
        let par=delbtn.parentElement;
        par.remove();
    })
}*/
ul.addEventListener("click",function(e){
    console.log(e.target.nodeName);
    if(e.target.nodeName==="BUTTON"){
        let listitem=e.target.parentElement;
        listitem.remove();
        alert("item deleted");
    }
});