export default function Home() {
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 0, margin: 0 }}>
      <div style={{ background: '#0A1F44', color: 'white', padding: '60px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '32px' }}>ZION MISSIONARY THEOLOGICAL COLLEGE</h1>
        <p style={{ fontSize: '18px', marginTop: '10px' }}>KABBA, KOGI STATE, NIGERIA</p>
        <p style={{ fontStyle: 'italic', marginTop: '20px' }}>"But we will give ourselves continually to prayer and to the ministry of the word." - Acts 6:4</p>
        <div style={{ marginTop: '30px' }}>
          <a href="/admission" style={{ background: '#F5B301', color: 'black', padding: '12px 25px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', marginRight: '10px' }}>Apply Now</a>
          <a href="/programmes" style={{ background: 'white', color: '#0A1F44', padding: '12px 25px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>View Programmes</a>
        </div>
      </div>

      <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2>Welcome to Zion Missionary Theological College</h2>
        <p>A non-denominational, inter-ministerial Missionary / Evangelistic training institution for Pastors, Evangelists, Elders, Deacons, and all who desire a deeper relationship with the Lord.</p>
        <p>Founded on 12th November, 2004 at Km 2½ Kabba - Okene Bye-Pass, Kabba, Kogi State.</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', padding: '20px' }}>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px', width: '250px' }}>
          <h3>Diploma in Theology</h3>
          <p>2 Year Course</p>
          <a href="/programmes">Learn More</a>
        </div>
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px', width: '250px' }}>
          <h3>Certificate in Theology</h3>
          <p>1 Year Course</p>
          <a href="/programmes">Learn More</a>
        </div>
      </div>

      <div style={{ background: '#f5f5f5', padding: '30px 20px', textAlign: 'center' }}>
        <p>Km 2½ Kabba - Okene Bye-Pass, Kabba, Kogi State | ztmckabba@yahoo.com | +234-803-445-8205</p>
      </div>
    </main>
  )
}
