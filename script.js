  
  function validate(e) {
    e.preventDefault();
    const m = document.getElementById("email").value
    const p = document.getElementById("password").value
    const a = document.getElementById("age").value
    const mbox = document.getElementById("msg").value
}

let msg1 = " ";
if (m === "") {
    msg1 = "Enter email";
} else if (p === "") {
    msg1 = "Enter 8 char password";
} else if (a === "") {
    msg1 = "Enter age in 10-100";
}
else { mag1 = "submitted successfully" };
mbox.innerHTML = msg1
   }