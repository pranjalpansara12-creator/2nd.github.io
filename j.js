let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let editIndex = -1;

function renderTasks(){

const list =
document.getElementById("taskList");

list.innerHTML = "";

tasks.forEach((task,index)=>{

list.innerHTML += `
<div class="task">

<span>${task}</span>

<div class="actions">

<button onclick="editTask(${index})">
Edit
</button>

<button onclick="deleteTask(${index})">
Delete
</button>

</div>

</div>
`;

});

}

function saveTask(){

let input =
document.getElementById("taskInput");

if(input.value==="")
return;

if(editIndex===-1){

tasks.push(input.value);

}
else{

tasks[editIndex]=input.value;

editIndex=-1;

}

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

input.value="";

renderTasks();

}

function editTask(index){

document.getElementById(
"taskInput"
).value=tasks[index];

editIndex=index;

}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

renderTasks();

}

renderTasks();