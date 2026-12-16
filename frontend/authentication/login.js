const form=document.getElementById("login-form");
form.addEventListener("submit",async (event)=>{
    event.preventDefault();
    const username=document.getElementById("username").value;
    const password=document.getElementById("password").value;
    console.log("Username:",username);
    console.log("Password:",password);
    const response= await fetch("http://localhost:3000/login",{
        method:"POST",
        headers:{
            "Content-Type": "application/json"
        },
        body:JSON.stringify({
            username: username,
            password: password
        })
    });
    if(!response.ok){
        alert("Invalid username or password");
        return;
    }
    const data=await response.json();
        const token=data.token;
        
        localStorage.setItem('token',token);
    form.reset();

  window.location.href = '../pages/dashboard/dashboard.html';

    
});