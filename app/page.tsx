export default function Home() {
  return (
    <main style={{ fontFamily: 'Georgia, serif', margin: 0, background: '#fff', color: '#222' }}>
      {/* TOP BAR */}
      <div style={{ background: '#0A1F44', color: 'white', padding: '10px 16px', textAlign: 'center', fontSize: '13px' }}>
        Km 2½ Kabba - Okene Bye-Pass, Kabba, Kogi State | ztmckabba@yahoo.com | +234-803-445-8205
      </div>

      {/* HEADER - LIKE A SCHOOL */}
      <div style={{ padding: '18px 16px', maxWidth: '900px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <img src="/logo.png" alt="ZMTC Logo" style={{ width: '70px', height: '70px', objectFit: 'contain', borderRadius: '8px', background: '#FFF8D6' }} onError={(e:any)=>{e.target.style.display='none'}} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '11px', letterSpacing: '2px', color: '#B8860B', fontWeight: 'bold' }}>ZION MISSIONARY</div>
          <h1 style={{ fontSize: '22px', margin: '2px 0', color: '#0A1F44', lineHeight: '1.2', fontFamily: 'Georgia, serif' }}>THEOLOGICAL COLLEGE</h1>
          <div style={{ fontSize: '12px', color: '#666' }}>KABBA, KOGI STATE, NIGERIA • EST. 12TH NOVEMBER 2004</div>
          <div style={{ fontSize: '12px', color: '#0A1F44', fontStyle: 'italic', marginTop: '4px', fontWeight: 'bold' }}>Come, Learn! Go, Teach!</div>
        </div>
        <a href="/admission" style={{ background: '#B8860B', color: 'white', padding: '10px 18px', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px', whiteSpace: 'nowrap' }}>Apply Now</a>
      </div>

      {/* MENU - ALL WORKING */}
      <div style={{ background: '#0A1F44', padding: '12px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', fontSize: '14px' }}>
        <a href="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Home</a>
        <a href="/programmes" style={{ color: 'white', textDecoration: 'none' }}>Programmes</a>
        <a href="/admission" style={{ color: 'white', textDecoration: 'none' }}>Admission</a>
        <a href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a>
      </div>

      {/* HERO - SCHOOL STYLE */}
      <div style={{ background: '#0A1F44', color: 'white', padding: '50px 20px', textAlign: 'center' }}>
        <p style={{ color: '#FFD700', letterSpacing: '2px', fontSize: '12px', fontWeight: 'bold' }}>ADMISSION OPEN FOR 2026 SESSION</p>
        <h2 style={{ fontSize: '32px', lineHeight: '1.25', margin: '14px 0' }}>Training Pastors, Evangelists<br />& Church Leaders for the Kingdom</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto', lineHeight: '1.7', opacity: 0.9, fontStyle: 'italic' }}>"But we will give ourselves continually to prayer and to the ministry of the word."<br />— Acts 6:4</p>
        <div style={{ marginTop: '28px', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/admission" style={{ background: '#FFD700', color: '#0A1F44', padding: '13px 26px', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none' }}>Apply for Admission</a>
          <a href="/programmes" style={{ background: 'transparent', color: 'white', padding: '13px 26px', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none', border: '1px solid white' }}>View Programmes</a>
        </div>
      </div>

      {/* ABOUT - FROM YOUR BROCHURE */}
      <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ color: '#0A1F44', borderBottom: '3px solid #FFD700', display: 'inline-block', paddingBottom: '6px' }}>About The College</h2>
        <p style={{ lineHeight: '1.8' }}>The vision for Zion Missionary Theological College, Kabba was received in the 1980s after intermittent prayer for divine direction in life and ministry. After over a decade, the Institute for Prayer and Missions was inaugurated on <b>1st May, 2000</b> and after about four years, the College took off with <b>10 pioneering students on the 12th November, 2004</b> with <b>Evang. Sam Arowosafe</b> as its pioneering Provost.</p>
        <h3 style={{ color: '#0A1F44' }}>Our Mission</h3>
        <p style={{ lineHeight: '1.8' }}>The College is a non-denominational, inter-ministerial Missionary/Evangelistic training institution for Pastors, Evangelists, Elders, Deacons, Bi-vocational Ministers and Civil Servants who desire to have a deeper and more solid relationship with the Lord.</p>
        <h3 style={{ color: '#0A1F44' }}>Our Vision</h3>
        <p style={{ lineHeight: '1.8' }}>A college for servicing church leaders and workers who desire to refill and renew their vision, rekindle their zeal for prayer and soul winning through practical evangelism training, crusades, and missionary outreaches.</p>
        <h3 style={{ color: '#0A1F44' }}>Our Focus</h3>
        <p style={{ lineHeight: '1.8' }}>Godly living and obedience to the Great Commission is the heartbeat of God that must be emphasized with prevailing prayer and preaching (Acts 6:4).</p>
      </div>

      {/* PROGRAMMES - REAL */}
      <div style={{ background: '#F5F3E8', padding: '40px 20px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ color: '#0A1F44', textAlign: 'center' }}>Our Programmes</h2>
          <div style={{ background: 'white', borderLeft: '5px solid #0A1F44', padding: '22px', borderRadius: '8px', marginBottom: '14px' }}>
            <h3 style={{ margin: '0 0 6px', color: '#0A1F44' }}>Diploma in Theology / Religious Studies</h3>
            <p style={{ margin: '0 0 6px', color: '#555' }}>2 Year Course • Minimum 72 units • 5 Credits in WASC/GCE/SSCE/NECO including English</p>
            <a href="/programmes" style={{ color: '#B8860B', fontWeight: 'bold', textDecoration: 'none' }}>See Full Course List →</a>
          </div>
          <div style={{ background: 'white', borderLeft: '5px solid #B8860B', padding: '22px', borderRadius: '8px' }}>
            <h3 style={{ margin: '0 0 6px', color: '#0A1F44' }}>Certificate in Theology and Missions</h3>
            <p style={{ margin: '0 0 6px', color: '#555' }}>1 Year Course • Minimum 34 units • For those with a proven Call of God, 25 years and above</p>
            <a href="/programmes" style={{ color: '#B8860B', fontWeight: 'bold', textDecoration: 'none' }}>See Full Course List →</a>
          </div>
        </div>
      </div>

      {/* WHAT WE BELIEVE */}
      <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ color: '#0A1F44', textAlign: 'center' }}>What We Believe & Teach</h2>
        <ul style={{ lineHeight: '1.9' }}>
          <li>The Divine Inspiration and Authority of the Holy Scripture (2 Tim. 3:16)</li>
          <li>The Unity of the God-head and the Trinity (1 John 5:7)</li>
          <li>The Virgin Birth, Sinless Life, Atoning Death and Bodily Resurrection of Jesus Christ</li>
          <li>Justification and Sanctification through the finished work of Christ</li>
          <li>The Baptism of the Holy Spirit for believers with signs following</li>
          <li>Church Government by Apostles, Prophets, Evangelists, Pastors, Teachers, Elders and Deacons</li>
        </ul>
        <div style={{ textAlign: 'center', marginTop: '28px' }}><a href="/admission" style={{ background: '#0A1F44', color: 'white', padding: '14px 30px', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', display: 'inline-block' }}>Start Application</a></div>
      </div>

      {/* FOOTER */}
      <div style={{ background: '#0A1F44', color: 'white', padding: '32px 20px', textAlign: 'center', lineHeight: '1.8', fontSize: '14px' }}>
        <b>ZION MISSIONARY THEOLOGICAL COLLEGE</b><br />
        Km 2½ Kabba - Okene Bye-Pass, Kabba, Kogi State, Nigeria.<br />
        P.O. Box 663, Kabba, Kogi State<br />
        ztmckabba@yahoo.com | +234-803-445-8205 | +234-909-694-0683 | +234-805-270-8491<br />
        <span style={{ fontSize: '12px', opacity: 0.6 }}>© 2026 ZMTC Kabba. Come, Learn! Go, Teach!</span>
      </div>
    </main>
  )
}