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
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = studentName.value.trim();
    const email = studentEmail.value.trim();
    const course = selectedCourse.value.trim();
//check user validation
    if (name === "" || email === "" || course === "") {
    registrationMessage.textContent = "Please fill in all fields";
 } else {
    registrationMessage.textContent = "Checking course availability...";
 }

});

// use a call back 
function checkStudentDetails(name, email, callback) {
    const student = {
          name: name,
         email: email
    }
    callback(student);

}
checkStudentDetails("justin", "justin@gmail.com", function (student){
    console.log(student);

})

//call back hell
function checkCourseAvailability(callback) {
    setTimeout(function() {

        console.log("Course availability checked");

        callback();

    }, 1000);
}
function registerStudent(callback) {
  setTimeout(function() {
      console.log("student registered");

        callback();
  },1000)
   
}

function sendConfirmation(callback) {

 setTimeout(function() {
      console.log(" confirmation sent");

        callback();
  },1000)

}
// nest them
checkCourseAvailability(function() {

    registerStudent(function() {

        sendConfirmation(function() {

            console.log("Registration process completed");

        });

    });

});
// convert callback to promise
 



