 let token = localStorage.getItem('token');

let loginBtn = document.querySelector('.login-btn');
let registerBtn = document.querySelector('.register-btn');
let logoutBtn = document.getElementById('logoutBtn');

if (token) {
    loginBtn.style.display = 'none';
    registerBtn.style.display = 'none';
    logoutBtn.style.display = 'inline-block';
} else {
    loginBtn.style.display = 'inline-block';
    registerBtn.style.display = 'inline-block';
    logoutBtn.style.display = 'none';
}

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = '../../authentication/login.html';
});
const form=document.getElementById('form')
form.addEventListener('submit',async (event)=>{
    event.preventDefault();
    let type=document.getElementById('type').value 
    let name=document.getElementById('name').value 
    let description=document.getElementById('description').value 
    let location=document.getElementById('location').value 
    let date=document.getElementById('date').value 
    let contact=document.getElementById('contact').value 
    let img=document.getElementById('image-upload').files[0]
    let formdata=new FormData()
    formdata.append('type',type)
    formdata.append('name',name)
    formdata.append('description',description)
    formdata.append('location',location)
    formdata.append('date',date)
    formdata.append('contact',contact)
    formdata.append('image',img)
    let token=localStorage.getItem('token')
    if(!token){
        alert('Login first')
        window.location.href='/frontend/authentication/login.html'
        return
    }
    const response=await fetch('http://localhost:3000/add_item',{
        method:'POST' ,
        headers:{
            authorization:`Bearer ${token}`
        },
        body:formdata
    }
    )
    if(response.ok){
        alert(await response.text())
        form.reset()
    }
    else{
        alert(await response.text())
        return
    }
    

})