async function item_details() {

    let params = new URLSearchParams(window.location.search)

    let id = params.get('id')

    let response = await fetch(
        `http://localhost:3000/item_details/${id}`
    )

    let item = await response.json()

    let container = document.getElementById('item-details')

    let image = ''
    let token=localStorage.getItem('token')
    let curUserId=null
    if(token){
        curUserId=JSON.parse(atob(token.split('.')[1])).userId
    }
    let btn=''
    if(curUserId && curUserId===item.ReportedBy){
        if(item.status==='active'){
        btn=`
        <button class='btn' onClick="mark_returned('${item._id}')">Mark as returned</button>
        `}
        else{
        btn = `
            <button class="btn returned-btn" disabled>
                ✓ Returned
            </button>
        `
    } 
    }

    if (item.image) {

        image = `
            <img 
                src="http://localhost:3000/image/${item._id}" 
                alt="Item image"
            >
        `

    } else {

        image = `
            <div class="no-image">
                No Image Available
            </div>
        `
    }


    container.innerHTML = `

        <div class="details-card">

            <div class="image-section">
                ${image}
            </div>

            <div class="details-content">

                <div class="title-row">
                    <h1>${item.name}</h1>

                    <span class="item-type ${item.type.toLowerCase()}">
                        ${item.type}
                    </span>
                </div>

                <div class="detail">
                    <span class="label">Description</span>

                    <p id="description" class="description">
                        ${item.description}
                    </p>

                    <button
                        id="readMoreBtn"
                        class="read-more-btn"
                        onclick="toggleDescription()">
                        Read More
                    </button>
                </div>

                <div class="detail">

                    <span class="label">Location</span>
                    <p>📍 ${item.location}</p>

                </div>

                <div class="detail">

                    <span class="label">Date</span>
                    <p>📅 ${item.date}</p>

                </div>

                <div class="detail">

                    <span class="label">Contact</span>
                    <p>📧 ${item.contact}</p>

                </div>
                ${btn}

            </div>

        </div>

    `
}

item_details()
async function mark_returned(id){
    let token=localStorage.getItem('token')
    let response=await fetch(`http://localhost:3000/mark_returned/${id}`,
        {
            method:'PUT',
            headers:{
                authorization:`Bearer ${token}`
            }
        }
    )
    if(response.ok){
        alert(await response.text())
        location.reload()
    }
    else{
        alert(await response.text())
    }
}
function toggleDescription() {
    let description = document.getElementById('description')
    let button = document.getElementById('readMoreBtn')

    if (!description || !button) {
        return
    }

    description.classList.toggle('expanded')

    if (description.classList.contains('expanded')) {
        button.innerText = 'Read Less'
    } else {
        button.innerText = 'Read More'
    }
}