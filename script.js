document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if(target){
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});
document.getElementById('form').addEventListener('submit', (e) => {
  const input = document.getElementById('email');
  if (!input.checkValidity()) {
    e.preventDefault();
    input.reportValidity(); 
  }
});

  
 