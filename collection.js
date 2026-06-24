var productcontainer = document.querySelector(".products")
var search = document.getElementById("search")  // FIXED
var productlist = productcontainer.querySelectorAll(".product-box") // FIXED

search.addEventListener("keyup", function(event){
    var enteredvalue = event.target.value.toUpperCase()

    for(var i = 0; i < productlist.length; i++){
        var productname = productlist[i].querySelector("h5").textContent

        if(productname.toUpperCase().indexOf(enteredvalue) < 0){
            productlist[i].style.display = "none"   // FIXED
        }
        else{
            productlist[i].style.display = "block"  // FIXED
        }
    }
})