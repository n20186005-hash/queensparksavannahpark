import { getTranslations } from 'next-intl/server';

const officialForecast = 'https://www.metoffice.gov.tt/forecast';

export default async function WeatherSection() {
  const t = await getTranslations('weather');

  return (
    <section data-weather-source="official" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-3 text-center"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('sectionTitle')}
        </h2>
        <p className="text-center mb-10 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
          {t('sectionSubtitle')}
        </p>
        <div className="w-12 h-0.5 mb-12 mx-auto" style={{ background: 'var(--accent)' }} />

        <div
          className="rounded-xl p-8 text-center"
          style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
        >
          <a
            href={officialForecast}
            className="inline-block px-5 py-2 rounded-full text-sm font-medium"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            {t('officialForecast')}
          </a>
        </div>
      </div>
    </section>
  );
}
