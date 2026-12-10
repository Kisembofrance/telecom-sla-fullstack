const API_URL = 'http://localhost:5000/api/tickets';

async function loadTickets() {
  const statusEl = document.getElementById('api-status');
  const tbody = document.getElementById('tickets-body');
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('API Error');
    const tickets = await res.json();
    statusEl.textContent = `● Live (${tickets.length} Tickets)`;

    tbody.innerHTML = tickets.map(t => `
      <tr>
        <td>#${t.ticket_id}</td>
        <td><strong>${t.site_id}</strong> (${t.site_name})</td>
        <td>${t.region}</td>
        <td>${t.link_type}</td>
        <td class="sev-${t.severity}">${t.severity}</td>
        <td>${t.status}</td>
        <td>${t.summary}</td>
      </tr>
    `).join('');
  } catch (err) {
    statusEl.textContent = '● API Offline';
    statusEl.style.background = '#ef4444';
  }
}

document.getElementById('ticket-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    site_id: document.getElementById('site_id').value,
    severity: document.getElementById('severity').value,
    summary: document.getElementById('summary').value
  };
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (res.ok) {
    document.getElementById('summary').value = '';
    loadTickets();
  }
});

loadTickets();
