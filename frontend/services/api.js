const BASE = 'http://localhost:4000/api'; // if running on device change to your machine IP
export async function post(path, body, token){
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'x-auth-token': token } : {})
    },
    body: JSON.stringify(body)
  });
  return res.json();
}
export async function get(path, token){
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json', ...(token ? { 'x-auth-token': token } : {}) }
  });
  return res.json();
}
export async function del(path, token){
  const res = await fetch(BASE + path, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...(token ? { 'x-auth-token': token } : {}) }
  });
  return res.json();
}
