 
 let saveEl = document.getElementById("save-el");
 console.log(saveEl)
 let count = 0;
 let countEl = document.getElementById("count-el");

  function increament(){
    count += 1;
    
    countEl.textContent= count;
 }
 let savedCount = 0;
 function save() {
   let countstr = count + " - "
   saveEl.textContent += countstr;
   countEl.textContent = 0;
   count = 0;
 }