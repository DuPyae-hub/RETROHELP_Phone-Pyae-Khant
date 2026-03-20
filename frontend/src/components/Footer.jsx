import { useLocale } from '../i18n'

export default function Footer() {
  const { t } = useLocale()

  return (
    <footer className="bg-charcoal text-offwhite mt-14">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-semibold mb-3">{t.mission}</h3>
          <p className="text-sm text-offwhite/80 leading-relaxed">{t.missionText}</p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">{t.quickLinks}</h3>
          <ul className="text-sm text-offwhite/80 space-y-2">
            <li>{t.artCenters}</li>
            <li>{t.resources}</li>
            <li>{t.contact}</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">{t.legal}</h3>
          <ul className="text-sm text-offwhite/80 space-y-2">
            <li>{t.privacyPolicy}</li>
            <li>{t.terms}</li>
            <li>{t.gdpr}</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">{t.emergency}</h3>
          <p className="text-sm text-offwhite/80 leading-relaxed">{t.emergencyText}</p>
        </div>
      </div>

      <div className="border-t border-offwhite/5 py-4 text-center text-sm text-offwhite/60">
        © {new Date().getFullYear()} RetroHelp
      </div>
    </footer>
  )
}

