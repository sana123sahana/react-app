function showProfile() {

  let name = document.getElementById("nameInput").value;
  let age = document.getElementById("age").value;
  let gender = document.getElementById("choice").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let bio = document.getElementById("bio").value;
  let city = document.getElementById("city").value;
  let country = document.getElementById("country").value;

  let photoInput = document.getElementById("photo");
  let photoURL = "";

  if (photoInput.files && photoInput.files[0]) {
    photoURL = URL.createObjectURL(photoInput.files[0]);
  }

  // Display result including image
  document.getElementById("result").innerHTML =
    `<h2>Your Profile</h2>
     <img src="${photoURL}" width="150" height="150" style="border-radius:10px;"><br><br>
     <b>Name:</b> ${name}<br>
     <b>Age:</b> ${age}<br>
     <b>Gender:</b> ${gender}<br>
     <b>Email:</b> ${email}<br>
     <b>Phone:</b> ${phone}<br>
     <b>City:</b> ${city}<br>
     <b>Country:</b> ${country}<br><br>
     <b>About You:</b><br>${bio}`;
}


// Allow only letters for name
document.getElementById("nameInput").addEventListener("input", function() {
  this.value = this.value.replace(/[^a-zA-Z ]/g, "");
});

// Allow only numbers for age
document.getElementById("age").addEventListener("input", function() {
  this.value = this.value.replace(/[^0-9]/g, "");
});
