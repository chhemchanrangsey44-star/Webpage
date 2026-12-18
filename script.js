document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(".btn-primary, .btn-secondary");

    buttons.forEach(btn => {
        btn.addEventListener("mouseenter", () => {
            btn.style.transform = "scale(1.08)";
        });

        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "scale(1)";
        });
    });

});
window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 3000);

});
function checkAnswer(button, correct){

    const result = document.getElementById("quiz-result");

    if(correct){

        result.innerHTML="✅ Correct! Great Job!";
        result.style.color="#8CFF8C";

        button.style.background="#28a745";

    }else{

        result.innerHTML="❌ Wrong Answer. Try Again!";
        result.style.color="#ff8080";

        button.style.background="#dc3545";

    }

}