const inputBox=document.getElementById("input-box");
const listContainer=document.getElementById("list-container");

function addTask(){
  if(inputBox.value ===''){
    alert('you must write something to add task!')
  }
  else{
    let li=document.createElement("li")
    li.innerHTML=inputBox.value;
    listContainer.appendChild(li);
    let span=document.createElement("span");
    span.innerHTML="delete";
    li.appendChild(span);
  }
  inputBox.value="";

}

listContainer.addEventListener("click",function(e){
  if(e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
  }

},false);
