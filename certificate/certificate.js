function openCertificate(img){
    document.getElementById("certificateModal").style.display = "flex";
    document.getElementById("certificateImg").src = img;
}

function closeCertificate(){
    document.getElementById("certificateModal")
    .style.display = "none";
}

window.addEventListener("click", function(e){
    const modal =
    document.getElementById("certificateModal");

    if(e.target === modal){
        closeCertificate();
    }
});

document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){
        closeCertificate();
    }
});