let card=document.getElementById("card1")


function opencard() {
    //1st method
//card.style.display="none"
  card.classList.add("open-card")

}
function closecard(){
    //1st method
   // card.style.display="flex"
   card.classList.remove("open-card")
}