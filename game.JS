let compScore =0;
let userScore =0;
let choisebtn=document.querySelectorAll(".choises button");
let message=document.querySelector("#msg");
let userpoint=document.querySelector("#user-score");
let comppoint=document.querySelector("#comp-score");


//  comp choise
const selectcomputer=()=>{
const option=["stone","paper","scissors"];

    const randomly=Math.floor(Math.random()*3);
    return option[randomly];
};



const user =(userselector)=>{
console.log("The button is ",userselector);
const compselector=selectcomputer();
console.log("computer select is",compselector);
if(userselector===compselector){
    console.log("both winner");
    message.innerText=("Draw!Play Again")
    message.style.backgroundColor="purple";
}
else{
    let selectwin=true;
if (userselector===stone){
    
selectwin=compselector==="paper" ? false:true;
}else if (userselector==="paper"){
    selectwin=compselector==="scissors" ? false:true;
}else{
  selectwin=compselector==="stone" ? false:true;
}

if(selectwin){
userScore++;
userpoint.innerText=userScore;

 message.innerText=(`You winner! ${userselector} beats ${compselector}`);
message.style.backgroundColor="green";


}

else{
    compScore++;
comppoint.innerText=compScore;
    console.log("you loss");
    message.innerText=(`You lose! ${compselector} beats ${userselector}`);
message.style.backgroundColor="red"; 

}
}
};


choisebtn.forEach((button) => {
    button.addEventListener("click",()=>{
const userselector = button.getAttribute("id");
user(userselector);


});
});
