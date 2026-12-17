
let myLead = [];
const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el");

const inputBtn = document.getElementById("input-btn");

inputBtn.addEventListener("click", function () {
    myLead.push(inputEl.value)
     rendeerLeads();
    inputEl.value = "";
   
    
})

//function rendeerLead() {
  //  let listItem = "<li>" + inputEl.value + " </li>";
    //ulEl.innerHTML += listItem;
    
//}



function rendeerLeads() {
    let listItems = "";
    for (let i = 0; i < myLead.length; i++) {
    //listItems += "<li><a target = '_blank' rel = 'noopener norefferer' href='"+myLead[i]+"'>" + myLead[i] + "</a> </li>";
    listItems += `
        <li>
            <a target = '_blank' rel = 'noopener norefferer' href='${myLead[i]}'>
                ${myLead[i]}
            </a> 
        </li>`;
    
}
ulEl.innerHTML = listItems;
    
}


