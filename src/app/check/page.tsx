'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Shield, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Building2,
  Users,
  Euro,
  Globe
} from 'lucide-react'

// NIS2 Sectoren
const sectors = [
  { id: 'energy', label: 'Energie', desc: 'Elektriciteit, olie, gas, waterstof', essential: true },
  { id: 'transport', label: 'Transport', desc: 'Lucht, spoor, water, weg', essential: true },
  { id: 'banking', label: 'Bankwezen', desc: 'Kredietinstellingen', essential: true },
  { id: 'financial', label: 'Financiële markten', desc: 'Handelsplatformen', essential: true },
  { id: 'health', label: 'Gezondheidszorg', desc: 'Ziekenhuizen, labs, farma', essential: true },
  { id: 'water', label: 'Drinkwater', desc: 'Waterleveranciers', essential: true },
  { id: 'wastewater', label: 'Afvalwater', desc: 'Afvalwaterverwerking', essential: true },
  { id: 'digital_infra', label: 'Digitale infrastructuur', desc: 'DNS, datacenters, cloud', essential: true },
  { id: 'ict_services', label: 'ICT-dienstverlening', desc: 'MSP\'s, security providers', essential: true },
  { id: 'public_admin', label: 'Overheid', desc: 'Centrale overheid', essential: true },
  { id: 'space', label: 'Ruimtevaart', desc: 'Satellieten, grondstations', essential: true },
  { id: 'postal', label: 'Post & koeriers', desc: 'Postdiensten', essential: false },
  { id: 'waste', label: 'Afvalbeheer', desc: 'Afvalinzameling', essential: false },
  { id: 'chemicals', label: 'Chemie', desc: 'Productie, distributie', essential: false },
  { id: 'food', label: 'Voedsel', desc: 'Productie, distributie, retail', essential: false },
  { id: 'manufacturing', label: 'Maakindustrie', desc: 'Medische apparatuur, machines, voertuigen', essential: false },
  { id: 'digital_providers', label: 'Digitale diensten', desc: 'Marktplaatsen, zoekmachines, social media', essential: false },
  { id: 'research', label: 'Onderzoek', desc: 'Onderzoeksinstellingen', essential: false },
  { id: 'none', label: 'Geen van bovenstaande', desc: 'Mijn sector staat er niet bij', essential: false },
]

type AssessmentResult = 'essential' | 'important' | 'not_applicable' | 'uncertain'

interface Answers {
  sector: string | null
  employees: 'micro' | 'small' | 'medium' | 'large' | null
  revenue: 'under_10m' | '10m_50m' | 'over_50m' | null
  services_eu: boolean | null
  critical_services: boolean | null
}

export default function CheckPage() {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState<Answers>({
    sector: null,
    employees: null,
    revenue: null,
    services_eu: null,
    critical_services: null,
  })
  const [result, setResult] = useState<AssessmentResult | null>(null)

  const totalSteps = 5
  const progress = (step / totalSteps) * 100

  const calculateResult = (): AssessmentResult => {
    // Als geen relevante sector: niet van toepassing
    if (answers.sector === 'none') {
      return 'not_applicable'
    }

    const selectedSector = sectors.find(s => s.id === answers.sector)
    const isEssentialSector = selectedSector?.essential ?? false

    // Micro-ondernemingen (<10 FTE, <€2M) zijn meestal uitgezonderd
    if (answers.employees === 'micro' && answers.revenue === 'under_10m') {
      // Tenzij ze kritieke diensten leveren
      if (answers.critical_services) {
        return isEssentialSector ? 'essential' : 'important'
      }
      return 'not_applicable'
    }

    // Grote ondernemingen (>250 FTE of >€50M) zijn vrijwel altijd NIS2-plichtig
    if (answers.employees === 'large' || answers.revenue === 'over_50m') {
      return isEssentialSector ? 'essential' : 'important'
    }

    // Middelgrote ondernemingen in relevante sectoren
    if (answers.employees === 'medium' || answers.revenue === '10m_50m') {
      return isEssentialSector ? 'essential' : 'important'
    }

    // Kleine ondernemingen - hangt af van kritieke diensten
    if (answers.employees === 'small') {
      if (answers.critical_services || answers.services_eu) {
        return isEssentialSector ? 'essential' : 'important'
      }
      return 'uncertain'
    }

    return 'uncertain'
  }

  const handleFinish = () => {
    const assessmentResult = calculateResult()
    setResult(assessmentResult)
    setStep(totalSteps + 1) // Go to result screen
  }

  const canProceed = () => {
    switch (step) {
      case 1: return answers.sector !== null
      case 2: return answers.employees !== null
      case 3: return answers.revenue !== null
      case 4: return answers.services_eu !== null
      case 5: return answers.critical_services !== null
      default: return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-emerald-500" />
            <span className="font-bold text-xl text-white">NIS2Ready</span>
          </Link>
        </div>
      </header>

      {/* Progress */}
      {step <= totalSteps && (
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-2 text-sm text-slate-400">
              <span>Vraag {step} van {totalSteps}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2 bg-slate-700" />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Step 1: Sector */}
          {step === 1 && (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    In welke sector is je bedrijf actief?
                  </h2>
                  <p className="text-slate-400">
                    NIS2 is van toepassing op specifieke sectoren. Kies de sector die het beste past.
                  </p>
                </div>

                <div className="grid gap-2 max-h-[400px] overflow-y-auto pr-2">
                  {sectors.map((sector) => (
                    <button
                      key={sector.id}
                      onClick={() => setAnswers({ ...answers, sector: sector.id })}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        answers.sector === sector.id
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-white">{sector.label}</div>
                          <div className="text-sm text-slate-400">{sector.desc}</div>
                        </div>
                        {sector.essential && sector.id !== 'none' && (
                          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">
                            Essentieel
                          </Badge>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Employees */}
          {step === 2 && (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="mb-6">
                  <div className="p-3 bg-slate-700/50 rounded-lg w-fit mb-4">
                    <Users className="h-8 w-8 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Hoeveel medewerkers heeft je bedrijf?
                  </h2>
                  <p className="text-slate-400">
                    De omvang van je bedrijf bepaalt mede of NIS2 van toepassing is.
                  </p>
                </div>

                <div className="grid gap-3">
                  {[
                    { value: 'micro', label: 'Micro', desc: 'Minder dan 10 medewerkers' },
                    { value: 'small', label: 'Klein', desc: '10 - 49 medewerkers' },
                    { value: 'medium', label: 'Middelgroot', desc: '50 - 249 medewerkers' },
                    { value: 'large', label: 'Groot', desc: '250 of meer medewerkers' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setAnswers({ ...answers, employees: option.value as any })}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        answers.employees === option.value
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      <div className="font-medium text-white">{option.label}</div>
                      <div className="text-sm text-slate-400">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Revenue */}
          {step === 3 && (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="mb-6">
                  <div className="p-3 bg-slate-700/50 rounded-lg w-fit mb-4">
                    <Euro className="h-8 w-8 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Wat is je jaarlijkse omzet?
                  </h2>
                  <p className="text-slate-400">
                    Of het balanstotaal, als dat hoger is.
                  </p>
                </div>

                <div className="grid gap-3">
                  {[
                    { value: 'under_10m', label: 'Minder dan €10 miljoen', desc: 'Micro/klein bedrijf' },
                    { value: '10m_50m', label: '€10 - €50 miljoen', desc: 'Middelgroot bedrijf' },
                    { value: 'over_50m', label: 'Meer dan €50 miljoen', desc: 'Groot bedrijf' },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setAnswers({ ...answers, revenue: option.value as any })}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        answers.revenue === option.value
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      <div className="font-medium text-white">{option.label}</div>
                      <div className="text-sm text-slate-400">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: EU Services */}
          {step === 4 && (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="mb-6">
                  <div className="p-3 bg-slate-700/50 rounded-lg w-fit mb-4">
                    <Globe className="h-8 w-8 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Lever je diensten in meerdere EU-landen?
                  </h2>
                  <p className="text-slate-400">
                    Bedrijven die grensoverschrijdend opereren vallen eerder onder NIS2.
                  </p>
                </div>

                <div className="grid gap-3">
                  {[
                    { value: true, label: 'Ja', desc: 'We leveren diensten in meerdere EU-lidstaten' },
                    { value: false, label: 'Nee', desc: 'We zijn alleen actief in Nederland' },
                  ].map((option) => (
                    <button
                      key={String(option.value)}
                      onClick={() => setAnswers({ ...answers, services_eu: option.value })}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        answers.services_eu === option.value
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      <div className="font-medium text-white">{option.label}</div>
                      <div className="text-sm text-slate-400">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 5: Critical Services */}
          {step === 5 && (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="mb-6">
                  <div className="p-3 bg-slate-700/50 rounded-lg w-fit mb-4">
                    <Building2 className="h-8 w-8 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Lever je kritieke diensten aan andere bedrijven?
                  </h2>
                  <p className="text-slate-400">
                    Bijvoorbeeld IT-diensten, hosting, beveiliging of andere diensten 
                    waar andere bedrijven van afhankelijk zijn.
                  </p>
                </div>

                <div className="grid gap-3">
                  {[
                    { value: true, label: 'Ja', desc: 'Andere bedrijven zijn afhankelijk van onze diensten' },
                    { value: false, label: 'Nee', desc: 'We leveren geen kritieke diensten aan andere bedrijven' },
                  ].map((option) => (
                    <button
                      key={String(option.value)}
                      onClick={() => setAnswers({ ...answers, critical_services: option.value })}
                      className={`p-4 rounded-lg border text-left transition-all ${
                        answers.critical_services === option.value
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      <div className="font-medium text-white">{option.label}</div>
                      <div className="text-sm text-slate-400">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Result */}
          {step > totalSteps && result && (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-8 pb-8">
                {result === 'essential' && (
                  <div className="text-center">
                    <div className="p-4 bg-red-500/20 rounded-full w-fit mx-auto mb-6">
                      <AlertTriangle className="h-12 w-12 text-red-500" />
                    </div>
                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30 mb-4">
                      Essentiële entiteit
                    </Badge>
                    <h2 className="text-2xl font-bold text-white mb-4">
                      NIS2 is op jouw bedrijf van toepassing
                    </h2>
                    <p className="text-slate-300 mb-6 max-w-md mx-auto">
                      Als essentiële entiteit moet je voldoen aan de strengste NIS2-eisen. 
                      Je valt onder direct toezicht van de toezichthouder.
                    </p>
                    <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" asChild>
                      <Link href="/signup">Start nu met compliance</Link>
                    </Button>
                  </div>
                )}

                {result === 'important' && (
                  <div className="text-center">
                    <div className="p-4 bg-amber-500/20 rounded-full w-fit mx-auto mb-6">
                      <AlertTriangle className="h-12 w-12 text-amber-500" />
                    </div>
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 mb-4">
                      Belangrijke entiteit
                    </Badge>
                    <h2 className="text-2xl font-bold text-white mb-4">
                      NIS2 is op jouw bedrijf van toepassing
                    </h2>
                    <p className="text-slate-300 mb-6 max-w-md mx-auto">
                      Als belangrijke entiteit moet je aan NIS2-eisen voldoen, 
                      maar met iets minder streng toezicht dan essentiële entiteiten.
                    </p>
                    <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" asChild>
                      <Link href="/signup">Start nu met compliance</Link>
                    </Button>
                  </div>
                )}

                {result === 'not_applicable' && (
                  <div className="text-center">
                    <div className="p-4 bg-emerald-500/20 rounded-full w-fit mx-auto mb-6">
                      <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                    </div>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 mb-4">
                      Waarschijnlijk niet van toepassing
                    </Badge>
                    <h2 className="text-2xl font-bold text-white mb-4">
                      NIS2 lijkt niet op jou van toepassing
                    </h2>
                    <p className="text-slate-300 mb-6 max-w-md mx-auto">
                      Op basis van je antwoorden lijkt NIS2 niet direct op jouw bedrijf van toepassing. 
                      Let op: dit is een indicatie, geen juridisch advies.
                    </p>
                    <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-700" asChild>
                      <Link href="/">Terug naar home</Link>
                    </Button>
                  </div>
                )}

                {result === 'uncertain' && (
                  <div className="text-center">
                    <div className="p-4 bg-blue-500/20 rounded-full w-fit mx-auto mb-6">
                      <XCircle className="h-12 w-12 text-blue-500" />
                    </div>
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 mb-4">
                      Nadere analyse nodig
                    </Badge>
                    <h2 className="text-2xl font-bold text-white mb-4">
                      We kunnen het niet met zekerheid zeggen
                    </h2>
                    <p className="text-slate-300 mb-6 max-w-md mx-auto">
                      Je bedrijf valt in een grijs gebied. We raden aan om een 
                      uitgebreidere analyse te doen of juridisch advies in te winnen.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700" asChild>
                        <Link href="/signup">Start uitgebreide analyse</Link>
                      </Button>
                      <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-700" asChild>
                        <Link href="/contact">Vraag advies aan</Link>
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          {step <= totalSteps && (
            <div className="flex justify-between mt-6">
              <Button
                variant="ghost"
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
                className="text-slate-400 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Vorige
              </Button>

              <Button
                onClick={() => step === totalSteps ? handleFinish() : setStep(step + 1)}
                disabled={!canProceed()}
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                {step === totalSteps ? 'Bekijk resultaat' : 'Volgende'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
