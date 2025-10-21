// اهم الأكواد
  // const answer = document.querySelector('.answer');
  // const icon = document.querySelector('.icon');
  // const body = document.getElementById('body');
  const questions = document.querySelectorAll(".question");

  // كود يتنفذ على كل عنصر فيه question
  questions.forEach(q => {
    q.addEventListener("click", () => {
      q.addEventListener("keydown", (e) => {
        if (e.key .toggle === "Enter" || e.key .toggle === " ") {
          e.preventDefault(); // يمنع النزول بالصفحة عند الضغط على Space
          q.click(); // ينفذ نفس كود الكليك بالضبط
        }
      });
      
      const answer = q.nextElementSibling;
      const toggle = q.querySelector(".toggle");
      const toHo = q.querySelector(".toHo");
      const toHo2 = q.querySelector(".toHo2");

      questions.forEach(otherQ => {
        const otherAnswer = otherQ.nextElementSibling;
        const otherToggle = otherQ.querySelector(".toggle");
  
        // نقفلهم لو مش هو نفس السؤال الحالي
        if (otherQ !== q) {
          otherAnswer.style.display = "none";
          otherToggle.textContent = "+";
          otherToggle.style.backgroundColor = "#b33cff";
        }
      });

      // لو الإجابة ظاهرة، نخفيها
      if (answer.style.display === "block") {
        answer.style.display = "none";
        toggle.textContent = "+";
        toggle.style.backgroundColor = ("#b33cff");
      } 
      // لو مخفية، نظهرها
      else {
        answer.style.display = "block";
        toggle.textContent = "-";
        toggle.classList.toggle= "toHo2";
        toggle.style.backgroundColor = ("#2b0f2a");
      }
    });
  
    q.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault(); // يمنع النزول بالصفحة عند الضغط على Space
        q.click(); // ينفذ نفس كود الكليك بالضبط
      }
    });
  })
  
  

 
  
  
 