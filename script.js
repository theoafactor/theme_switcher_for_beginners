document.addEventListener("DOMContentLoaded", function(){
    let theme_option = localStorage.getItem("page-theme");

    if(theme_option == null || typeof theme_option == "undefined"){
        setTheme("light");
    }else{
        setTheme(theme_option);
    }

})


function setTheme(theme){
    
    if(theme === 'light'){

        document.querySelector("body").style.backgroundColor = "white";
        document.querySelector("body").style.color = "black";


    }

    if(theme === "dark"){
        document.querySelector("body").style.backgroundColor = "black";
        document.querySelector("body").style.color = "white";
    }

    if(theme === "fire"){
        document.querySelector("body").style.backgroundColor = "yellow";
        document.querySelector("body").style.color = "black";
    }


    localStorage.setItem("page-theme", theme);
}