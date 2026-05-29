window.onload = () => {
    document.querySelector('button').onclick = getData;
}

async function getData() {
    const API_URI = 'https://jsonplaceholder.typicode.com/users';
    const response = await fetch(API_URI);
    const data = await response.json();
    console.log(data);
    let out = '<h2 class = "mt-3 mb-2 text-white">Data of Users</h2>'
    out += '<ul class="list-group">';

    data.forEach(user => {
        out += `
          
                <li class="list-group-item text-primary">Name : ${user.name}</li>
                <li class="list-group-item text-success">Email : ${user.email}</li>
                <li class="list-group-item text-link-like">website : ${user.website}</li>
                  <li class="list-group-item text-dark">Phone : ${user.phone}</li>
                    <li class="list-group-item text-info fw-semibold">Company : ${user.company.name}</li>
                <br>
        `;
    });
    out += '</ul>';
    document.querySelector('#result').innerHTML = out;
}

