import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [designs, setDesigns] = useState(null);

  useEffect(() => {
    fetch('/api/designs')
      .then(r => r.json())
      .then(d => setDesigns(d))
      .catch(() => setDesigns([]));
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>متجر التصاميم</h1>
      <p>شعارات، فيديوهات، قوالب ... (نسخة تجريبية)</p>

      {!designs && <div>جارٍ التحميل...</div>}

      {designs && designs.length === 0 && <div>لا توجد تصاميم حالياً.</div>}

      <div style={{ display: 'grid', gap: 12, marginTop: 16 }}>
        {designs && designs.map(d => (
          <div key={d.id} style={{ border: '1px solid #eee', padding: 12, borderRadius: 6 }}>
            <h3>{d.title}</h3>
            <p style={{ color: '#555' }}>{d.description}</p>
            <p>السعر: ${(d.priceCents / 100).toFixed(2)}</p>
            <Link href={`/design/${d.id}`}><a>عرض المنتج</a></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
