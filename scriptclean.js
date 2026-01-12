
function procurement(){
const procurementRecord={

    producename:document.getElementById("producename").value,
    type:document.getElementById("type").value,
    Date:document.getElementByI("date").value,
    tonnage:document.getElementById("tonnage").value,
    cost:document.getElementById("cost").value,
    dealername:document.getElementById("dealerName").value,
    branch:document.getElementById("branch").value,
    contact:document.getElementById("contact").value,
    saleprice:document.getElementById("saleprice").value, 
    
};

}

if(procurement.salepricet<procurement.cost){
   console.log("we have made loss")
}
else {
     console.log("we have made profit")
}