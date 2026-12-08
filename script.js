const courseCards = document.querySelectorAll(".course-card");
const viewButtons = document.querySelectorAll(".view-button");

const courseMessage = document.getElementById("courseMessage");

const registrationForm = document.getElementById("registrationForm");
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const selectedCourse = document.getElementById("selectedCourse");

const registrationMessage = document.getElementById("registrationMessage");

// event propagation
courseCards.forEach(function(card) {
card.addEventListener("click",(event) => {
    console.log("target:",event.target);
  console.log("currentTarget:", event.currentTarget);

   courseMessage.textContent = `You selected ${event.currentTarget.dataset.course}`

})  
})
// add event listener for different view course button
 viewButtons.forEach(function (button) {
    
    button.addEventListener("click",(event) => {
        console.log("target:", event.target);
      console.log("currentTarget:", event.currentTarget);
      event.stopPropagation();
      courseMessage.textContent = `course details are being reviewed ${event.currentTarget.dataset.course}`;

    })
 })

 // prevent default form submission 
 

