AOS.init({
    duration: 1000,
    once: true
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({
            behavior: "smooth"
        });

    });
});

function openProject(img,title,desc){
    document.getElementById("projectModal").style.display = "flex";
    document.getElementById("modalImg").src = img;
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDesc").innerText = desc;
}

function closeProject(){
    document.getElementById("projectModal").style.display = "none";
}

window.addEventListener("click", function(e){
    const modal =
    document.getElementById("projectModal");

    if(e.target === modal){
        closeProject();
    }
});

document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){
        closeProject();
    }
});