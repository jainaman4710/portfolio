import { ImageResponse } from 'next/og'

export const alt = 'Aman Tater | Product, Analytics & Data Science'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 96px',
          background: '#FBEFF1',
          color: '#232A3B',
          borderLeft: '16px solid #1E4E9C',
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 600, lineHeight: 1.1 }}>Aman Tater</div>
        <div style={{ fontSize: 36, marginTop: 24, color: '#555B6E' }}>
          Product management, business analytics and data science
        </div>
        <div style={{ fontSize: 28, marginTop: 40, color: '#1E4E9C' }}>
          IIT Kharagpur
        </div>
      </div>
    ),
    { ...size },
  )
}
