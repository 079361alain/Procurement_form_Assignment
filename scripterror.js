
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
    saleprice:document.getElementById("saleprice).value, 
        // double quotes missing syntax error  for saleprice
};

if(procurement.cost<procurement.saleprice){
     console.log("we have made loss");// logic error
}

}
// it should be the following: 
// if(procurement.saleprice<procument.cost){
//     console.log("we have made loss")
// }
// else {
//     console.log("we have made profit")
//}