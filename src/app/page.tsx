import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Shield, 
  CheckCircle2, 
  Clock, 
  FileText, 
  AlertTriangle,
  ArrowRight,
  Building2,
  Lock,
  BarChart3,
  Users
} from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-emerald-500" />
            <span className="font-bold text-xl text-white">NIS2Ready</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#wat-is-nis2" className="text-slate-300 hover:text-white">
              Wat is NIS2
            </Link>
            <Link href="#features" className="text-slate-300 hover:text-white">
              Features
            </Link>
            <Link href="#prijzen" className="text-slate-300 hover:text-white">
              Prijzen
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-slate-300 hover:text-white" asChild>
              <Link href="/login">Inloggen</Link>
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/check">Gratis Check</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 mb-6">
            <Clock className="h-3 w-3 mr-1" />
            Deadline: Oktober 2026
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            NIS2 Compliant worden?{' '}
            <span className="text-emerald-400">Wij helpen je.</span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
            De nieuwe EU-cybersecuritywet treft 100.000+ Nederlandse bedrijven. 
            NIS2Ready helpt MKB'ers stap-voor-stap compliant te worden, 
            zonder dure consultants.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/check">
                Check of NIS2 voor jou geldt
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800" asChild>
              <Link href="#wat-is-nis2">
                Meer over NIS2
              </Link>
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Geen juridische kennis nodig</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Audit-ready rapportages</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Direct beginnen</span>
            </div>
          </div>
        </div>
      </section>

      {/* Warning Banner */}
      <section className="bg-amber-500/10 border-y border-amber-500/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3 text-amber-400">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-medium">
              Boetes tot €10 miljoen of 2% van de jaaromzet bij niet-naleving
            </span>
          </div>
        </div>
      </section>

      {/* What is NIS2 */}
      <section id="wat-is-nis2" className="bg-slate-800/50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Wat is NIS2?
            </h2>
            <p className="text-slate-300 text-lg">
              De Network and Information Security Directive 2 is nieuwe EU-wetgeving 
              die cybersecurity-eisen stelt aan bedrijven in kritieke sectoren.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <Building2 className="h-10 w-10 text-emerald-500 mb-4" />
                <h3 className="font-semibold text-white text-lg mb-2">Wie moet compliant zijn?</h3>
                <p className="text-slate-400 text-sm">
                  Bedrijven in 18 sectoren: energie, transport, gezondheid, digitale infra, 
                  financiën, water, voedsel, en meer. Zowel groot als MKB.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <FileText className="h-10 w-10 text-emerald-500 mb-4" />
                <h3 className="font-semibold text-white text-lg mb-2">Wat moet je regelen?</h3>
                <p className="text-slate-400 text-sm">
                  Risicobeheer, incidentmelding, supply chain security, business continuity, 
                  en meer. Plus documentatie en audits.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <Clock className="h-10 w-10 text-emerald-500 mb-4" />
                <h3 className="font-semibold text-white text-lg mb-2">Wanneer?</h3>
                <p className="text-slate-400 text-sm">
                  Deadline is <strong className="text-white">oktober 2026</strong>. 
                  Maar voorbereiding kost 6-12 maanden. Start nu om boetes te voorkomen.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Compliance zonder gedoe
            </h2>
            <p className="text-slate-300 text-lg">
              NIS2Ready is je persoonlijke compliance-assistent. 
              Geen dure consultants, geen juridische jargon.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-lg h-fit">
                <CheckCircle2 className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-2">NIS2 Assessment</h3>
                <p className="text-slate-400">
                  Beantwoord simpele vragen en ontdek binnen 5 minuten of NIS2 op jouw 
                  bedrijf van toepassing is, en zo ja, wat je moet doen.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-lg h-fit">
                <FileText className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-2">Compliance Checklist</h3>
                <p className="text-slate-400">
                  Alle vereisten vertaald naar concrete taken. Vink af wat je hebt geregeld, 
                  zie direct je voortgang.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-lg h-fit">
                <Lock className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-2">Evidence Vault</h3>
                <p className="text-slate-400">
                  Upload en bewaar alle bewijsstukken op één plek. Altijd audit-ready, 
                  zonder zoeken in mappen.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-lg h-fit">
                <BarChart3 className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-2">Rapportages</h3>
                <p className="text-slate-400">
                  Genereer compliance-rapporten voor management, auditors of toezichthouders. 
                  Met één klik.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-lg h-fit">
                <Users className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-2">Team Samenwerking</h3>
                <p className="text-slate-400">
                  Nodig collega's uit en wijs taken toe. IT, HR, management - 
                  iedereen werkt samen aan compliance.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-emerald-500/20 rounded-lg h-fit">
                <AlertTriangle className="h-6 w-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-lg mb-2">Incident Response</h3>
                <p className="text-slate-400">
                  Template voor incidentmelding bij de toezichthouder. 
                  NIS2 eist melding binnen 24 uur - wij helpen je voorbereid te zijn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="prijzen" className="bg-slate-800/50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Betaalbaar voor elk MKB
            </h2>
            <p className="text-slate-300 text-lg">
              Geen eenmalige consultant-factuur van €50.000. 
              Maandelijks opzegbaar, direct beginnen.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter */}
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <h3 className="font-semibold text-white text-lg mb-2">Starter</h3>
                  <div className="text-4xl font-bold text-white mb-1">€99</div>
                  <div className="text-slate-400 text-sm">per maand</div>
                </div>
                <ul className="space-y-3 mb-6">
                  {[
                    'NIS2 Assessment',
                    'Compliance checklist',
                    'Tot 3 gebruikers',
                    'Basis rapportages',
                    'Email support',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full border-slate-600 text-white hover:bg-slate-700" asChild>
                  <Link href="/signup?plan=starter">Start met Starter</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Professional */}
            <Card className="bg-slate-800 border-emerald-500 border-2 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                Meest gekozen
              </div>
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <h3 className="font-semibold text-white text-lg mb-2">Professional</h3>
                  <div className="text-4xl font-bold text-white mb-1">€249</div>
                  <div className="text-slate-400 text-sm">per maand</div>
                </div>
                <ul className="space-y-3 mb-6">
                  {[
                    'Alles van Starter, plus:',
                    'Evidence vault (5GB)',
                    'Tot 10 gebruikers',
                    'Incident response templates',
                    'Geavanceerde rapportages',
                    'Prioriteit support',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700" asChild>
                  <Link href="/signup?plan=professional">Start met Professional</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise */}
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <h3 className="font-semibold text-white text-lg mb-2">Enterprise</h3>
                  <div className="text-4xl font-bold text-white mb-1">€399</div>
                  <div className="text-slate-400 text-sm">per maand</div>
                </div>
                <ul className="space-y-3 mb-6">
                  {[
                    'Alles van Professional, plus:',
                    'Evidence vault (25GB)',
                    'Onbeperkt gebruikers',
                    'API toegang',
                    'SSO / SAML',
                    'Dedicated support',
                    'Custom rapportages',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full border-slate-600 text-white hover:bg-slate-700" asChild>
                  <Link href="/contact">Contact Sales</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          <p className="text-center text-slate-400 mt-8">
            Alle prijzen excl. BTW. Jaarlijks betalen = 2 maanden gratis.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Wacht niet tot het te laat is
            </h2>
            <p className="text-slate-300 mb-8">
              De deadline nadert. Start vandaag met je NIS2-voorbereiding en voorkom boetes.
            </p>
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" asChild>
              <Link href="/check">
                Gratis NIS2 Check
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-emerald-500" />
              <span className="font-semibold text-white">NIS2Ready</span>
            </div>
            <div className="flex gap-6 text-sm text-slate-400">
              <Link href="/privacy" className="hover:text-white">Privacy</Link>
              <Link href="/voorwaarden" className="hover:text-white">Voorwaarden</Link>
              <Link href="/contact" className="hover:text-white">Contact</Link>
            </div>
            <div className="text-sm text-slate-500">
              © {new Date().getFullYear()} NIS2Ready
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
