function addImage(){

    const imageInput =document.getElementById("imgInput").value;

    
if(imageInput){
    const gallery=document.getElementById("Gallery");


//gallery item

const galleryItem= document.createElement("div");
   galleryItem.classList.add("gallery-item");

// Create an img element and set its src attribute
 const img=document.createElement("img");

 img.src=imageInput; 

 galleryItem.appendChild(img);

 gallery.appendChild(galleryItem);

 document.getElementById("imgInput").value="";
 


}else{
  alert("Please enter image url");

}
}

function removeButton (){
      const imageInput =document.getElementById("imgInput").value;
     const gallery= document.querySelector("#Gallery");
     const items = gallery.querySelectorAll(".gallery-item");

  for(let item of items){

    const img =item.querySelector("img");
        if (img.src.includes(imageInput)) {

            item.remove();
            document.getElementById("imgInput").value = "";
            return;
        }
    }alert("Plase enter something into gallery");
  
  
}


 document.getElementById("img").addEventListener("click", addImage);
 document.getElementById("imgOut").addEventListener("click", removeButton);


