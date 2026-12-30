import fs from 'node:fs'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  const imgPath = path.join(process.cwd(), 'public', 'images', 'gpt-6-3-astra-skydive-vs-deepseek-v4-1-flash-og.jpg')
  const bgDataUri = `data:image/jpeg;base64,${fs.readFileSync(imgPath).toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#0F172A',
        }}
      >
        <img
          src={bgDataUri}
          alt=""
          width={1200}
          height={630}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '1200px',
            height: '630px',
            objectFit: 'cover',
          }}
        />

        {/* Top header bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '28px 48px 0',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255, 255, 255, 0.92)',
              padding: '8px 16px',
              borderRadius: '10px',
              border: '1px solid #E2E8F0',
            }}
          >
            <span style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '-0.03em', color: '#0F172A' }}>
              playthetech<span style={{ color: '#1B5FE8' }}>.</span>
            </span>
          </div>

          <div
            style={{
              padding: '8px 18px',
              borderRadius: '999px',
              background: '#0F172A',
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: '700',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            2026 Comparison
          </div>
        </div>

        {/* Center title card in open middle space */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.94)',
            border: '1px solid #CBD5E1',
            borderRadius: '18px',
            padding: '22px 30px',
            maxWidth: '470px',
            boxShadow: '0 12px 32px rgba(15, 23, 42, 0.12)',
            position: 'relative',
          }}
        >
          <div style={{ fontSize: '34px', fontWeight: '800', lineHeight: '1.12', letterSpacing: '-0.02em', color: '#0F172A' }}>
            GPT-6.3 Astra &amp; Skydive vs DeepSeek V4.1 Flash
          </div>
          <div style={{ fontSize: '20px', fontWeight: '600', color: '#334155', marginTop: '12px' }}>
            Agent cost, computer use and data
          </div>
        </div>

        {/* Bottom labels */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 48px 28px',
            position: 'relative',
          }}
        >
          <div
            style={{
              background: '#1E40AF',
              color: '#FFFFFF',
              padding: '8px 18px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '700',
            }}
          >
            DeepSeek V4.1 Flash · $0.30 / $1.20
          </div>
          <div
            style={{
              background: '#5B21B6',
              color: '#FFFFFF',
              padding: '8px 18px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '700',
            }}
          >
            GPT-6.3 Astra · $8 / $40
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
