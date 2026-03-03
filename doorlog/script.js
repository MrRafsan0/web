/**
 * Unified JavaScript for all DoorLog functionalities
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ADD NEW LOCATION (index.html)
    const locationForm = document.getElementById('locationForm');
    if (locationForm) {
        locationForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const address = document.getElementById('address').value;
            const door_code = document.getElementById('doorCode').value;

            try {
                const response = await fetch('api.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ address, door_code })
                });

                if (response.ok) {
                    locationForm.reset();
                    const msg = document.getElementById('successMsg');
                    msg.style.display = 'block';
                    setTimeout(() => { msg.style.display = 'none'; }, 3000);
                }
            } catch (err) {
                console.error("Save failed:", err);
            }
        });
    }

    // 2. ADMIN LOGIN (login.html)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            try {
                const response = await fetch('auth.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                if (response.ok) {
                    window.location.href = 'search.html';
                } else {
                    document.getElementById('errorMsg').innerText = "Incorrect credentials.";
                }
            } catch (err) {
                console.error("Auth failed:", err);
            }
        });
    }

    // 3. ADMIN SEARCH (search.html)
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        const resultsDiv = document.getElementById('searchResults');

        const fetchLogs = async (searchTerm = '') => {
            resultsDiv.innerHTML = '<p style="text-align:center;">Loading data...</p>';
            const url = searchTerm ? `api.php?search=${encodeURIComponent(searchTerm)}` : 'api.php';
            
            const response = await fetch(url);
            
            // Redirect if not logged in
            if (response.status === 401) {
                alert("Session expired. Please log in.");
                window.location.href = 'login.html';
                return;
            }

            const data = await response.json();
            resultsDiv.innerHTML = ''; 
            
            if (data.length === 0) {
                resultsDiv.innerHTML = '<p style="text-align:center; color:#64748b;">No matching entries found.</p>';
                return;
            }

            data.forEach(item => {
                const entry = document.createElement('div');
                entry.className = 'log-entry';
                entry.innerHTML = `
                    <strong>Address:</strong> ${item.address} <br>
                    <strong>Door Code:</strong> ${item.door_code}
                `;
                resultsDiv.appendChild(entry);
            });
        };

        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            fetchLogs(document.getElementById('searchInput').value);
        });

        fetchLogs(); // Initial load
    }
});

// Global Logout function
async function handleLogout() {
    await fetch('logout.php');
    window.location.href = 'login.html';
}