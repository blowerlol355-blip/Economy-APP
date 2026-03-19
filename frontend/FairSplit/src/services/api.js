export async function apiPost(path, data, token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`http://localhost:5000/api/${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(data)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Request failed');
  return json;
}

export async function apiGet(path, token) {
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`http://localhost:5000/api/${path}`, {
    method: 'GET',
    headers
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Request failed');
  return json;
}
