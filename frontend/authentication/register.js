const form=document.getElementById("register-form");
console.log(form)
form.addEventListener("submit",async (event)=>{
    event.preventDefault();
    const username=document.getElementById("username").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    const confirmPassword=document.getElementById("confirm-password").value;
    if(!username|| !email || !password || !confirmPassword){
        alert("All fields are required");
        return ;
    }
    if(password.length<6){
        alert("password length should be more than 6");
        return ;
    }
    if(password!==confirmPassword){
        alert("Passwords do not match");
        return;
    }
    try{
  const response=await fetch("http://localhost:3000/register",{
        method:"POST",
        headers:{
            "Content-Type": "application/json"
        },
        body:JSON.stringify({
            username: username,
            email: email,
            password: password
        })
    });

    const msg=await response.text();
        if(response.ok){
            alert(msg);
            form.reset();
            window.location.href="login.html";
        }
        else{
            alert(msg);
        }
    }
    catch(error){
        console.error("Error:",error);
    }
    
    });