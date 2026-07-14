// ==========================================
// Day 24: JavaScript API Fetching with fetch() & async/await
// Student: Aryan Khadke
// ==========================================

async function fetchRemoteUsers() {
    console.log("🌐 Sending API request to JSONPlaceholder...");
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        
        if (!response.ok) {
            throw new Error(`HTTP error status: ${response.status}`);
        }

        const usersData = await response.json();
        console.log(`✔ Successfully fetched ${usersData.length} remote users!`);
        
        // Print first 3 users as preview
        usersData.slice(0, 3).forEach(user => {
            console.log(`- [User #${user.id}] ${user.name} (${user.email}) | City: ${user.address.city}`);
        });

        return usersData;
    } catch (error) {
        console.error("✖ API Fetch Error:", error.message);
    }
}

// Execute function
fetchRemoteUsers();
