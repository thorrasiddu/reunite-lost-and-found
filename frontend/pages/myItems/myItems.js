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
async function myItems() {
    let container=document.getElementById('myItems')
    let token=localStorage.getItem('token')
    container.innerHTML=''
    
    if(!token){
        alert('login first')
        window.location.href='../../authentication/login.html'
        return
    }
    let response=await fetch('http://localhost:3000/myItems',{
        headers:{
            authorization:`Bearer ${token}`
        }
    }
    )
    
    if(!response.ok){
        if(response.status==401){
            alert('login first')
        window.location.href='../../authentication/login.html'
        return
        }
        alert(await response.text())
        return
    }
    let items=await response.json()
    if (items.length === 0) {
    container.innerHTML = '<p class="no-items">No items added by you</p>';
    return;
}
    items.forEach(item => {
        let card=document.createElement('div')
        card.className='item'
        let image=''
        if(item.image){
            image=`
            <img src='http://localhost:3000/image/${item._id}'>
            `
        }
        else{
            image=`
            <div class='no-image'>
               No Image Available
               </div>
            `
        }
        

        card.innerHTML = `
   
    ${image}
    <div class="item_content">

        <h3>${item.name}</h3>

        <span class="item_type">${item.type}</span>

        <p class="description">
                    <strong>Description:</strong> ${item.description}
                </p>

        <p>
            <strong>Location</strong>
            ${item.location}
        </p>

        <p>
            <strong>Date</strong>
            ${item.date}
        </p>

        <p>
            <strong>Contact</strong>
            ${item.contact}
        </p>
        <button onclick="viewdetails('${item._id}')">
                    View Details
                </button>

    </div>
        `
        container.appendChild(card)
    });
    
    
}
function viewdetails(id) {

    window.location.href =
        `../item details/item_details.html?id=${id}`

}
myItems()