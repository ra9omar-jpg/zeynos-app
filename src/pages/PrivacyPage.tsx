import React from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'

export default function PrivacyPage() {
  const { setPage } = useStore()

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', paddingBottom: 40, fontFamily: 'Poppins, sans-serif' }}>
      <TopBar title="Privatlivspolitik" showBack onBack={() => setPage('profile')} />

      <div style={{ padding: '24px 20px 0' }}>

        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 24, color: '#1A1A1A', marginBottom: 8, marginTop: 0 }}>
          Privatlivspolitik
        </h1>
        <p style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: '#B8A9A4', marginBottom: 28, marginTop: 0 }}>
          Sidst opdateret: maj 2026
        </p>

        <Section title="Hvem er vi">
          Zeynos Street Food er ansvarlig for behandlingen af dine personoplysninger i denne app. Kontakt os via e-mail: zeynos@zeynos.dk.
        </Section>

        <Section title="Hvilke oplysninger indsamler vi">
          Vi indsamler folgende oplysninger om dig:
          <ul style={{ marginTop: 8, paddingLeft: 20 }}>
            <li style={{ marginBottom: 6 }}>Navn – til identifikation og personalisering af din oplevelse.</li>
            <li style={{ marginBottom: 6 }}>Telefonnummer – til login og ordrebekraeftelse.</li>
            <li style={{ marginBottom: 6 }}>Ordrehistorik – til loyalitetsprogram og genbestilling.</li>
          </ul>
        </Section>

        <Section title="Hvorfor behandler vi dine oplysninger">
          Dine oplysninger bruges til:
          <ul style={{ marginTop: 8, paddingLeft: 20 }}>
            <li style={{ marginBottom: 6 }}>Behandling og bekraeftelse af dine ordrer.</li>
            <li style={{ marginBottom: 6 }}>Drift af vores loyalitetsprogram (stempler, niveauer og point).</li>
            <li style={{ marginBottom: 6 }}>Forbedring af din brugeroplevelse i appen.</li>
          </ul>
          Det juridiske grundlag for behandlingen er opfyldelse af en aftale (GDPR artikel 6, stk. 1, litra b) samt vores legitime interesse i at drive loyalitetsprogrammet.
        </Section>

        <Section title="Hvor laenge gemmer vi dine data">
          Vi opbevarer dine personoplysninger i op til 2 ar fra din seneste aktivitet i appen. Herefter slettes dine data automatisk, medmindre vi er forpligtet til at opbevare dem laengere af regnskabsmaessige arsager.
        </Section>

        <Section title="Deling med tredjeparter">
          Vi deler ikke dine personoplysninger med tredjeparter til markedsforingsformaal. Dine data deles kun med tekniske leverandorer, der er nodvendige for appens drift, og som er underlagt fortrolighed.
        </Section>

        <Section title="Dine rettigheder">
          Du har ret til at:
          <ul style={{ marginTop: 8, paddingLeft: 20 }}>
            <li style={{ marginBottom: 6 }}>Fa indsigt i de oplysninger, vi har om dig.</li>
            <li style={{ marginBottom: 6 }}>Fa fejlagtige oplysninger rettet.</li>
            <li style={{ marginBottom: 6 }}>Fa dine oplysninger slettet (ret til at blive gloemt).</li>
            <li style={{ marginBottom: 6 }}>Gore indsigelse mod behandlingen.</li>
          </ul>
        </Section>

        <Section title="Kontakt">
          Hvis du har sporgsmal om vores behandling af dine personoplysninger, eller oensker at udove dine rettigheder, kan du kontakte os pa:
          <div style={{ marginTop: 10, fontWeight: 600, color: '#D32F2F' }}>zeynos@zeynos.dk</div>
          <div style={{ marginTop: 4, color: '#6B5E58' }}>Du kan ogsa klage til Datatilsynet pa www.datatilsynet.dk.</div>
        </Section>

      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h2 style={{
        fontFamily: 'Poppins, sans-serif',
        fontWeight: 700,
        fontSize: 16,
        color: '#1A1A1A',
        marginBottom: 8,
        marginTop: 0,
      }}>
        {title}
      </h2>
      <div style={{
        fontFamily: 'Poppins, sans-serif',
        fontSize: 15,
        color: '#1A1A1A',
        lineHeight: 1.7,
      }}>
        {children}
      </div>
    </div>
  )
}
