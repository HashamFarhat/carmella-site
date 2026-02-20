const axios = require('axios');

// 1. You'll need to get a FREE Google Maps API Key (I can help with this)
const API_KEY = 'YOUR_KEY_HERE'; 
const CITY = 'Orlando, FL';

async function findLeads() {
    try {
        const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=restaurants+in+${CITY}&key=${API_KEY}`;
        const response = await axios.get(url);
        
        const prospects = response.data.results.filter(p => p.rating >= 4.5);
        
        console.log(`--- Found ${prospects.length} High-Rated Prospects ---`);
        prospects.forEach(p => {
            console.log(`Name: ${p.name} | Rating: ${p.rating}`);
        });
    } catch (err) {
        console.error("Error fetching leads:", err.message);
    }
}

findLeads();