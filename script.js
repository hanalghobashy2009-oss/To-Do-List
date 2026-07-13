var input = document.getElementById("input");
var count = document.getElementById("count");
var message =document.getElementById("message");
var add = document.getElementById("add");
var list = document.getElementById("list");
var taskNum = document.getElementById("taskNum");
let num = 0 ;
add.addEventListener("click",function(){
  var task = input.value ;
  if (task===""){
    message.textContent = "Please enter a task";
    return;
  }
var li = document.createElement("li");
  var taskSpan = document.createElement("span");
  taskSpan.textContent = task ;
  var note =document.createElement("input");
  note.type ="text";
  note.placeholder ="Add note";
  var deleteBtn = document.createElement("button");
  deleteBtn.textContent="Delete";
  li.appendChild(taskSpan);
  li.appendChild(note);
  li.appendChild(deleteBtn);
  list.appendChild(li);
  num++;
  taskNum.textContent=num;
  message.textContent ="Task added";
  input.value ="";
  deleteBtn.addEventListener("click",function(){
      li.remove();
    num--;
    taskNum.textContent=num;
    message.textContent = "task deleted";
  })
  })
                     