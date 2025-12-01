let weatherPanel = null;
let allUsers = [];
let currentUserCount = 0;

function updateWeather() {
    fetch('/weather')
        .then(response => response.json())
        .then(data => {
            if (weatherPanel) {
                weatherPanel.innerHTML = `<strong>City:</strong> ${data.city} <br> <strong>Temperature:</strong> ${data.temperature}°C`;
            }
        })
        .catch(err => console.error('Error fetching weather data:', err));
}

function updateUserCount() {
    const currentUsersElement = document.getElementById('currentUsers');
    currentUsersElement.innerText = `Current users: ${currentUserCount}`;
}

function getUsers() {
    fetchUsers().then(users => {
        allUsers = allUsers.concat(users);
        currentUserCount = allUsers.length;

        document.getElementById('currentUsers').innerText = `Current users: ${currentUserCount}`;

        const newUsersElement = document.getElementById('newUsers');
        const newUserList = users.slice(0, 5);
        newUsersElement.innerHTML = 'New users: ' + newUserList.map(user => user.firstname).join(', ');

        const table = document.createElement('table');
        const headerRow = document.createElement('tr');
        headerRow.innerHTML = `<th id="sortFirstName">Firstname</th><th id="sortByLastName">Lastname</th><th>Score</th>`;
        table.appendChild(headerRow);

        allUsers.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `<td>${user.firstname}</td><td>${user.lastname}</td><td>${user.score}</td>`;
            table.appendChild(row);
        });

        content.innerHTML = '';
        content.appendChild(table);

        const editCheckbox = document.createElement('input');
        editCheckbox.type = 'checkbox';
        editCheckbox.id = 'editCheckbox';
        const editLabel = document.createElement('label');
        editLabel.innerText = ' Edit table';
        rightPanel.appendChild(editCheckbox);
        rightPanel.appendChild(editLabel);

        editCheckbox.onchange = function() {
            const tableRows = table.rows;
            if (editCheckbox.checked) {
                const deleteHeaderCell = document.createElement('th');
                deleteHeaderCell.innerText = 'Delete';
                headerRow.appendChild(deleteHeaderCell);

                Array.from(tableRows).slice(1).forEach(row => {
                    const deleteButtonCell = document.createElement('td');
                    const deleteButton = document.createElement('button');
                    deleteButton.innerText = 'Delete';
                    deleteButton.onclick = function() {
                        row.remove();
                        updateTotalScore();
                    };
                    deleteButtonCell.appendChild(deleteButton);
                    row.appendChild(deleteButtonCell);
                });
            } else {
                Array.from(tableRows).forEach(row => {
                    if (row.cells.length > 3) {
                        row.deleteCell(3);
                    }
                });
                headerRow.deleteCell(3);
            }
        };

        const sortByLastName = document.getElementById('sortByLastName');
        sortByLastName.onclick = function() {
            const rows = Array.from(table.rows).slice(1);
            const sortedRows = rows.sort((rowA, rowB) => {
                const lastNameA = rowA.cells[1].innerText.toLowerCase();
                const lastNameB = rowB.cells[1].innerText.toLowerCase();
                return lastNameA.localeCompare(lastNameB);
            });
            sortedRows.forEach(row => table.appendChild(row));
        };

        const sortFirstName = document.getElementById('sortFirstName');
        sortFirstName.onclick = function() {
            const rows = Array.from(table.rows).slice(1);
            const sortedRows = rows.sort((rowA, rowB) => {
                const firstNameA = rowA.cells[0].innerText.toLowerCase();
                const firstNameB = rowB.cells[0].innerText.toLowerCase();
                return firstNameA.localeCompare(firstNameB);
            });
            sortedRows.forEach(row => table.appendChild(row));
        };

        setTimeout(() => {
            const sum = allUsers.slice(0, 10).reduce((total, user) => total + user.score, 0);
            const scoreDisplay = document.getElementById('totalScoreDisplay') || document.createElement('div');
            scoreDisplay.id = 'totalScoreDisplay';
            scoreDisplay.innerText = `Total score: ${sum}`;
            rightPanel.appendChild(scoreDisplay);
        },);
    });
}

function searchUsers() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    const tableRows = document.querySelectorAll('table tr');

    tableRows.forEach(row => {
        const firstName = row.cells[0]?.innerText.toLowerCase() || '';
        const lastName = row.cells[1]?.innerText.toLowerCase() || '';
        
        if (firstName.includes(searchText) || lastName.includes(searchText)) {
            row.style.backgroundColor = 'yellow';
        } else {
            row.style.backgroundColor = '';
        }
    });
}

function init() {
    const mainDiv = document.getElementById('main');
    
    const header = document.createElement('header');
    const mainContent = document.createElement('main');
    const footer = document.createElement('footer');
    
    mainDiv.appendChild(header);
    mainDiv.appendChild(mainContent);
    mainDiv.appendChild(footer);
    
    header.style.height = '100px';
    mainContent.style.height = '500px';
    footer.style.height = '100px';

    const leftPanel = document.createElement('div');
    const content = document.createElement('div');
    const rightPanel = document.createElement('div');
    
    leftPanel.id = 'leftPanel';
    content.id = 'content';
    rightPanel.id = 'rightPanel';

    leftPanel.style.width = '33%';
    content.style.width = '33%';
    rightPanel.style.width = '33%';

    mainContent.appendChild(leftPanel);
    mainContent.appendChild(content);
    mainContent.appendChild(rightPanel);

    leftPanel.style.backgroundColor = '#f2f2f2';
    content.style.backgroundColor = '#d9d9d9';
    rightPanel.style.backgroundColor = '#b3b3b3';

    [leftPanel, content, rightPanel].forEach(panel => {
        const loader = document.createElement('div');
        loader.classList.add('loader');
        panel.appendChild(loader);
    });

    const buttons = ['User Rating', 'News', 'Contacts', 'About', 'Gallery']; 
    buttons.forEach(buttonText => {
        const button = document.createElement('button');
        button.innerText = buttonText;
        button.onclick = function() {
            if (buttonText === 'Gallery') {
                showGallery();  
            } else {
                content.innerHTML = `<h2>${buttonText}</h2>`;
            }
        };
        header.appendChild(button);
    });

    const currentUsers = document.createElement('div');
    currentUsers.id = 'currentUsers';
    currentUsers.innerText = `Current users: ${currentUserCount}`;
    footer.appendChild(currentUsers);

    const newUsers = document.createElement('div');
    newUsers.id = 'newUsers';
    newUsers.innerText = 'New users: ';
    footer.appendChild(newUsers);

    const getUsersButton = document.createElement('button');
    getUsersButton.innerText = 'Get Users';
    getUsersButton.id = 'getUsersButton';
    getUsersButton.onclick = getUsers;
    content.appendChild(getUsersButton);

    setTimeout(() => {
        document.querySelectorAll('.loader').forEach(loader => {
            loader.style.display = 'none';
        });
        content.innerHTML = '<h2>No users</h2>';
        content.appendChild(getUsersButton);

        const searchInput = document.createElement('input');
        searchInput.id = 'searchInput';
        searchInput.type = 'text';
        searchInput.placeholder = 'Search users...';

        const searchButton = document.createElement('button');
        searchButton.innerText = 'Search';
        searchButton.onclick = searchUsers;

        leftPanel.appendChild(searchInput);
        leftPanel.appendChild(searchButton);
    }, 1000);

    weatherPanel = document.createElement('div');
    weatherPanel.id = 'weatherPanel';
    leftPanel.appendChild(weatherPanel);

    updateWeather();
    setInterval(updateWeather, 60000);  
}

function showGallery() {
    content.innerHTML = '';  

    fetch('/gallery')  
        .then(response => response.json())
        .then(images => {
            if (images.length === 0) {
                content.innerHTML = '<h3>No images found in the gallery.</h3>';
                return;
            }

            const gallery = document.createElement('div');
            gallery.classList.add('gallery');

            images.forEach(image => {
                const imgElement = document.createElement('img');
                imgElement.src = `/gallery/${image}`;  
                imgElement.alt = image;
                gallery.appendChild(imgElement);
            });

            content.appendChild(gallery);  
        })
        .catch(error => {
            console.error('Error fetching gallery images:', error);
            content.innerHTML = '<h3>Error loading gallery images.</h3>';
        });
}

window.onload = init;

