const API = "http://localhost:3000";


export async function apiGet(endpoint) {
const token = localStorage.getItem("token");
const res = await fetch(API + endpoint, {
headers: { Authorization: `Bearer ${token}` }
});
return res.json();
}