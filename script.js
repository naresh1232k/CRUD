import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getDatabase, ref, push, onValue, remove, set } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";

const appsetting = {
  databaseURL: "https://js-crud-ea7d9-default-rtdb.firebaseio.com/"
};


const app = initializeApp(appsetting);
const database = getDatabase(app);
const usersListInDB = ref(database,"users");

const idEle = document.querySelector("#id");
console.log()
const nameEle = document.querySelector("#name");
const ageEle = document.querySelector("#age");
const cityEle = document.querySelector("#city");
const frm =document.querySelector("#frm");
const tbodyEle=document.querySelector("#tblBody");

frm.addEventListener("submit" , function(e){
e.preventDefault();
if(!nameEle.value.trim() || !ageEle.value.trim() || !cityEle.value.trim()){
alert("please fill all details");
return;
}
if(idEle.value){
    //update record
     set(ref(database,"users/" + idEle.value),{
        name:nameEle.value.trim(),
      age:ageEle.value.trim(),
      city:cityEle.value.trim(),
     });
    clearelements();
    return;
}

//Insert
const newUser={
    name:nameEle.value.trim(),
    age:ageEle.value.trim(),
    city:cityEle.value.trim(),
};
push(usersListInDB,newUser);
clearelements();
});
function clearelements(){
nameEle.value="";
ageEle.value="";
cityEle.value="";
idEle.value="";
}

onValue(usersListInDB,function(values){
if(values.exists()){
   let userArray= Object.entries(values.val());
   console.log(userArray);
   tbodyEle.innerHTML="";
   for(let i=0;i<userArray.length;i++){
     let currentUser=userArray[i];
     console.log(currentUser);
     let currentUserID = currentUser[0];
       let currentUserValue = currentUser[1];

       tbodyEle.innerHTML +=` 
        <tr>
            <td>${i+1}</td>
            <td>${currentUserValue.name}</td>
            <td>${currentUserValue.age}</td>
            <td>${currentUserValue.city}</td>
            <td>
            <button class="btn-edit" data-id="${currentUserID}">
            <ion-icon name="create-outline"></ion-icon>
            </button>
            </td>
            <td>
            <button class="btn-delete" data-id="${currentUserID}">
            <ion-icon name="trash-outline">
            </ion-icon></button>
            </td>
        </tr>
        `;
   }

}else{
    tbodyEle.innerHTML="<tr><td colspan='6'>No Record Found</td></tr>";
}
});

document.addEventListener("click",function(e){
 if(e.target.classList.contains("btn-edit")){
  const id = e.target.dataset.id;
 const tdelements= e.target.closest("tr").children;
    idEle.value=id;
   nameEle.value=tdelements[1].textContent;
   ageEle.value=tdelements[2].textContent;
   cityEle.value=tdelements[3].textContent;
 }else if(e.target.classList.contains("btn-delete")){
  if(confirm("are u sure u delete ?")){
        const id = e.target.dataset.id;
        let data= ref(database,`users/${id}`)
        remove(data);
  }
 }
});