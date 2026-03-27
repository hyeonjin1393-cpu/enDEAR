import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

export default function PetPage() {
  const router = useRouter();
  const { id } = router.query;
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!id) return;
    // API 통로에 데이터 요청
    fetch('/api/generate-moment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ petId: id })
    })
    .then(res => res.json())
    .then(result => setData(result))
    .catch(err => console.error(err));
  }, [id]);

  if (!data) return <div style={{padding:'50px', textAlign:'center'}}>🐾 로딩 중...</div>;

  return (
    <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#FDFCFB', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: '50px' }}>🐶</div>
      <h1 style={{ color: '#5D4037' }}>{data.petName}가 보내는 메시지</h1>
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '15px', border: '1px solid #EAE0D5', marginTop: '20px' }}>
        <p style={{ fontSize: '18px', color: '#3E2723' }}>"{data.aiMessage}"</p>
      </div>
      <p style={{ marginTop: '20px', color: '#A1887F' }}>📍 {data.locationName} | {data.temperature}°C</p>
    </div>
  );
}