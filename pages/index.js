import { useState, useEffect } from 'react'
import Image from 'next/image'

const formatBRL = (value) => {
  if (!value || isNaN(value)) return 'R$ 0,00'
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

const parseValue = (str) => {
  const cleaned = str.replace(/[^\d,]/g, '').replace(',', '.')
  return parseFloat(cleaned) || 0
}

const GradientText = ({ children, style }) => (
  <span style={{
    background: 'linear-gradient(90deg, #a855f7, #ec4899, #f97316)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    ...style
  }}>
    {children}
  </span>
)

const PhotoCollage = () => (
  <div style={{ position: 'relative', width: '480px', height: '320px', flexShrink: 0 }}>
    <div style={{
      position: 'absolute', top: 0, left: '80px', width: '220px', height: '150px',
      borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      transform: 'rotate(-1deg)', zIndex: 2
    }}>
      <Image src="/images/car.png" alt="Casal no carro" fill style={{ objectFit: 'cover' }} />
    </div>
    <div style={{
      position: 'absolute', top: '10px', right: 0, width: '170px', height: '140px',
      borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      transform: 'rotate(1deg)', zIndex: 3
    }}>
      <Image src="/images/family.png" alt="Família no parque" fill style={{ objectFit: 'cover' }} />
    </div>
    <div style={{
      position: 'absolute', bottom: 0, left: 0, width: '180px', height: '150px',
      borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      transform: 'rotate(-0.5deg)', zIndex: 2
    }}>
      <Image src="/images/dinner.png" alt="Família no jantar" fill style={{ objectFit: 'cover' }} />
    </div>
    <div style={{
      position: 'absolute', bottom: '10px', left: '160px', width: '170px', height: '170px',
      borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      transform: 'rotate(1deg)', zIndex: 4
    }}>
      <Image src="/images/tennis.png" alt="Jogador de tênis" fill style={{ objectFit: 'cover' }} />
    </div>
  </div>
)

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1)
  const [field1, setField1] = useState('')
  const [field2, setField2] = useState('')
  const [field3, setField3] = useState('')
  const [mentoriaValue, setMentoriaValue] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('proposta-data')
    if (saved) {
      const data = JSON.parse(saved)
      setField1(data.field1 || '')
      setField2(data.field2 || '')
      setField3(data.field3 || '')
      setMentoriaValue(data.mentoriaValue || '')
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('proposta-data', JSON.stringify({ field1, field2, field3, mentoriaValue }))
  }, [field1, field2, field3, mentoriaValue])

  const totalPages = 10
  const numValue = parseValue(mentoriaValue)

  const pageStyle = {
    minHeight: '100vh',
    backgroundColor: '#f0eff5',
    display: 'flex',
    flexDirection: 'column',
  }

  const contentStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 64px',
  }

  const footerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '24px',
    padding: '24px',
    borderTop: '1px solid #e2e0ec',
    backgroundColor: '#f0eff5',
  }

  const btnStyle = (disabled) => ({
    padding: '12px 32px',
    borderRadius: '8px',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    backgroundColor: disabled ? '#c5c3d4' : '#2d2557',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.2s',
  })

  const inputStyle = {
    border: 'none',
    borderBottom: '2px solid #2d2557',
    backgroundColor: 'transparent',
    fontSize: '18px',
    color: '#2d2557',
    padding: '4px 8px',
    outline: 'none',
    minWidth: '200px',
    fontFamily: 'inherit',
  }

  const titleStyle = {
    fontSize: '36px',
    fontWeight: '700',
    color: '#2d2557',
    textAlign: 'center',
    lineHeight: 1.3,
  }

  const renderPage = () => {
    switch (currentPage) {
      case 1:
        return (
          <div style={contentStyle}>
            <h1 style={titleStyle}>Você quer faturar 100 mil em 30 dias?</h1>
          </div>
        )

      case 2:
        return (
          <div style={{ ...pageStyle, borderTop: '4px solid transparent', borderImage: 'linear-gradient(90deg, #a855f7, #ec4899, #f97316) 1' }}>
            <div style={contentStyle}>
              <h1 style={titleStyle}>Você quer faturar 100 mil em 30 dias?</h1>
            </div>
          </div>
        )

      case 3:
        return (
          <div style={contentStyle}>
            <h1 style={{ ...titleStyle, textAlign: 'center', marginBottom: '40px', fontSize: '30px' }}>
              Como seria sua vida, daqui a 6 meses,{' '}
              <GradientText>faturando</GradientText>
              {' '}<span style={{ color: '#7c3aed', fontWeight: '700' }}>100 mil por mês?</span>
            </h1>
            <PhotoCollage />
          </div>
        )

      case 4:
        return (
          <div style={contentStyle}>
            <h1 style={{ ...titleStyle, textAlign: 'center', marginBottom: '40px', fontSize: '30px' }}>
              Como seria sua vida, daqui a 6 meses,{' '}
              <GradientText>faturando</GradientText>
              {' '}<span style={{ color: '#7c3aed', fontWeight: '700' }}>100 mil por mês?</span>
            </h1>
            <div style={{ display: 'flex', gap: '48px', alignItems: 'center', width: '100%', maxWidth: '900px' }}>
              <PhotoCollage />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '20px', fontWeight: '700', color: '#2d2557', textAlign: 'center', marginBottom: '24px' }}>
                  Quais coisas novas<br />você faria?
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {[
                    { num: 1, val: field1, set: setField1 },
                    { num: 2, val: field2, set: setField2 },
                    { num: 3, val: field3, set: setField3 },
                  ].map(({ num, val, set }) => (
                    <div key={num} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '18px', fontWeight: '700', color: '#2d2557', minWidth: '24px' }}>{num} -</span>
                      <input
                        style={inputStyle}
                        value={val}
                        onChange={(e) => set(e.target.value)}
                        placeholder={`Campo ${num}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 5:
        return (
          <div style={contentStyle}>
            <h1 style={titleStyle}>Apresenta o método</h1>
          </div>
        )

      case 6:
        return (
          <div style={contentStyle}>
            <div style={{ textAlign: 'center', maxWidth: '700px' }}>
              <h1 style={{ ...titleStyle, fontSize: '32px', marginBottom: '24px' }}>
                Com o resultado que seu cliente pode<br />ter com seu método
              </h1>
              <p style={{ fontSize: '20px', color: '#4a4570', marginBottom: '40px', lineHeight: 1.6 }}>
                e com seu acompanhamento, por qual valor você<br />venderia da sua mentoria?
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <span style={{ fontSize: '22px', fontWeight: '600', color: '#2d2557' }}>R$</span>
                <input
                  style={{ ...inputStyle, fontSize: '22px', minWidth: '250px' }}
                  value={mentoriaValue}
                  onChange={(e) => setMentoriaValue(e.target.value)}
                  placeholder="0,00"
                  type="text"
                />
              </div>
            </div>
          </div>
        )

      case 7: {
        const row1Mensal = numValue * 8
        const row1Anual = numValue * 12
        const row2Mensal = numValue * 10
        const row2Anual = numValue * 120

        const thStyle = {
          padding: '12px 16px',
          textAlign: 'center',
          fontSize: '15px',
          fontWeight: '600',
          color: '#2d2557',
          borderBottom: '2px solid #2d2557',
        }
        const tdStyle = {
          padding: '12px 16px',
          textAlign: 'center',
          fontSize: '15px',
          color: '#4a4570',
          borderBottom: '1px solid #d1cfe8',
        }
        const tdLeftStyle = {
          ...tdStyle,
          textAlign: 'left',
          fontWeight: '600',
          color: '#6b7280',
        }

        return (
          <div style={contentStyle}>
            <h1 style={{ ...titleStyle, marginBottom: '40px' }}>
              Cenário{' '}
              <GradientText>Detalhado</GradientText>
            </h1>
            <table style={{ borderCollapse: 'collapse', width: '100%', maxWidth: '900px' }}>
              <thead>
                <tr>
                  <th style={{ ...thStyle, textAlign: 'left' }}>Reuniões de Apresentação<br />de Propostas</th>
                  <th style={thStyle}>Valor de Venda<br />da Mentoria</th>
                  <th style={thStyle}>Dia</th>
                  <th style={thStyle}>Mês.</th>
                  <th style={thStyle}>Fat Mensal</th>
                  <th style={thStyle}>Fat Anual</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdLeftStyle}></td>
                  <td style={tdStyle}>{formatBRL(numValue)}</td>
                  <td style={tdStyle}>1</td>
                  <td style={tdStyle}>20</td>
                  <td style={tdStyle}>{formatBRL(row1Mensal)}</td>
                  <td style={tdStyle}>{formatBRL(row1Anual)}</td>
                </tr>
                <tr>
                  <td style={tdLeftStyle}></td>
                  <td style={tdStyle}>{formatBRL(numValue)}</td>
                  <td style={tdStyle}>2</td>
                  <td style={tdStyle}>25</td>
                  <td style={tdStyle}>{formatBRL(row2Mensal)}</td>
                  <td style={tdStyle}>{formatBRL(row2Anual)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )
      }

      case 8:
        return (
          <div style={contentStyle}>
            <div style={{ textAlign: 'center', maxWidth: '700px' }}>
              <h1 style={{ ...titleStyle, fontSize: '34px', marginBottom: '24px' }}>
                Você acredita que seria possível{' '}
                <GradientText>realizar</GradientText>
              </h1>
              <p style={{ fontSize: '22px', color: '#9ca3af', lineHeight: 1.6 }}>
                1 Reunião de Apresentação de Propostas<br />por dia, dedicando 1 hora apenas?
              </p>
            </div>
          </div>
        )

      case 9:
        return (
          <div style={contentStyle}>
            <h1 style={{ ...titleStyle, textAlign: 'center', marginBottom: '40px', fontSize: '30px' }}>
              Então é fato! Você pode{' '}
              <GradientText>faturar 100 mil por mês</GradientText>
            </h1>
            <div style={{ display: 'flex', gap: '48px', alignItems: 'center', width: '100%', maxWidth: '900px' }}>
              <PhotoCollage />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '20px', fontWeight: '700', color: '#2d2557', textAlign: 'center', marginBottom: '24px' }}>
                  E finalmente viver<br />a vida que você<br />quer com....
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { num: 1, val: field1 },
                    { num: 2, val: field2 },
                    { num: 3, val: field3 },
                  ].map(({ num, val }) => (
                    <div key={num} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '18px', fontWeight: '700', color: '#2d2557' }}>{num} -</span>
                      <span style={{ fontSize: '18px', color: '#2d2557', fontWeight: '600' }}>{val || '...'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 10:
        return (
          <div style={contentStyle}>
            <div style={{ textAlign: 'center', maxWidth: '750px' }}>
              <h1 style={{ ...titleStyle, fontSize: '34px', marginBottom: '24px' }}>
                E se eu pegar na sua mão, caminhar ao seu lado,<br />
                até você atingir 100 mil de faturamento
              </h1>
              <p style={{ fontSize: '22px', color: '#4a4570' }}>
                Você acredita ser possível?
              </p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const isPage2 = currentPage === 2

  return (
    <div style={pageStyle}>
      {isPage2 && (
        <div style={{
          height: '4px',
          background: 'linear-gradient(90deg, #a855f7, #ec4899, #f97316)',
        }} />
      )}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {renderPage()}
      </div>
      <footer style={footerStyle}>
        <span style={{ color: '#9ca3af', fontSize: '14px', minWidth: '80px', textAlign: 'right' }}>
          {currentPage} / {totalPages}
        </span>
        <button
          style={btnStyle(currentPage === 1)}
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => p - 1)}
        >
          ← Anterior
        </button>
        <button
          style={btnStyle(currentPage === totalPages)}
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => p + 1)}
        >
          Próximo →
        </button>
      </footer>
    </div>
  )
}
