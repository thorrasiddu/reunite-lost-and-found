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
async function getRecentitems() {
   

    let response = await fetch(
        'http://localhost:3000/getRecentitems'
    )

    let items = await response.json()

    let container = document.getElementById('recent')

    container.innerHTML = '';

if (items.length === 0) {
    container.innerHTML = '<p class="no-items">No items lost or found</p>';
    return;
}

    items.forEach(item => {

        let card = document.createElement('div')

        card.className = 'item_card'

        let image = ''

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


        card.innerHTML = `

            ${image}

            <div class="item_content">

                <h3>${item.name}</h3>

                <span class="item_type">
                    ${item.type}
                </span>

                <p class="description">
                    <strong>Description:</strong> ${item.description}
                </p>

                <p>
                    <strong>Location:</strong>
                    ${item.location}
                </p>

                <p>
                    <strong>Date:</strong>
                    ${item.date}
                </p>

                <p>
                    <strong>Contact:</strong>
                    ${item.contact}
                </p>

                <button onclick="viewdetails('${item._id}')">
                    View Details
                </button>

            </div>
        `

        container.appendChild(card)

    })
}


/* ================= SEARCH ================= */

let searchbtn = document.getElementById('searchbtn')

let search = document.getElementById('search-input')


searchbtn.addEventListener('click', async () => {

    let value = search.value.trim()

    if (value === '') {

        getRecentitems()

        return
    }


    let response = await fetch(
        `http://localhost:3000/search?search=${encodeURIComponent(value)}`
    )

    let items = await response.json()

    let container = document.getElementById('recent')

    container.innerHTML = ''
 


    if (items.length === 0) {
    container.innerHTML = '<p class="no-items">No items lost or found</p>';
    return;
}


    items.forEach(item => {

        let card = document.createElement('div')

        card.className = 'item_card'

        let image = ''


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


        card.innerHTML = `

            ${image}

            <div class="item_content">

                <h3>${item.name}</h3>

                <span class="item_type">
                    ${item.type}
                </span>

                <p>
                    <strong>Description:</strong>
                    ${item.description}
                </p>

                <p>
                    <strong>Location:</strong>
                    ${item.location}
                </p>

                <p>
                    <strong>Date:</strong>
                    ${item.date}
                </p>

                <p>
                    <strong>Contact:</strong>
                    ${item.contact}
                </p>

                <button onclick="viewdetails('${item._id}')">
                    View Details
                </button>

            </div>
        `

        container.appendChild(card)

    })

})

async function lost_found() {
    let message = document.getElementById('statsMessage')

    try {
        message.innerText = 'Loading statistics...'
        message.classList.remove('error')

        let response = await fetch('http://localhost:3000/lost&found')

        if (!response.ok) {
            throw new Error('Failed to fetch statistics')
        }

        let count = await response.json()

        document.getElementById('lostCount').innerText = count.lost
        document.getElementById('foundCount').innerText = count.found
        document.getElementById('returnedCount').innerText = count.returned

        message.innerText = ''
    } catch (error) {
        message.innerText = 'Unable to load statistics. Please try again.'
        message.classList.add('error')
        console.error(error)
    }
}

lost_found()



/* ================= VIEW DETAILS ================= */

function viewdetails(id) {

    window.location.href =
        `../item details/item_details.html?id=${id}`

}


/* ================= LOAD RECENT ITEMS ================= */

getRecentitems()