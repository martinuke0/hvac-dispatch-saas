export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <h1>HVAC Dispatch</h1>
      <p>Built for markets where AC repair demand outruns supply: New Brunswick NJ, Arizona, Texas, Florida.</p>
      <h2>Schedule Service</h2>
      <form style={{ display: 'grid', gap: 12 }}>
        <input placeholder="Name" required />
        <input placeholder="Phone" required />
        <input placeholder="Address" required />
        <select>
          <option>No cooling</option>
          <option>No heat</option>
          <option>Strange noise</option>
          <option>Maintenance</option>
        </select>
        <button type="submit" style={{ padding: 12, background: '#0a5', color: '#fff', border: 0 }}>Book Now</button>
      </form>
    </main>
  )
}