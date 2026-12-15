import { Shield, CheckCircle2, Clock, Award } from "lucide-react"

export default function TrustSignals() {
  const signals = [
    {
      icon: Shield,
      title: "Entrepreneurs licenciés",
      description: "Vérifications d'antécédents effectuées",
    },
    {
      icon: CheckCircle2,
      title: "Service clé en main",
      description: "Installation complète garantie",
    },
    {
      icon: Clock,
      title: "Réponse rapide",
      description: "Contacté sous 24h en moyenne",
    },
    {
      icon: Award,
      title: "Qualité assurée",
      description: "Travail professionnel à prix juste",
    },
  ]

  return (
    <div className="grid sm:grid-cols-2 gap-4 pt-4">
      {signals.map((signal, index) => {
        const Icon = signal.icon
        return (
          <div key={index} className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div>
              <div className="font-medium text-sm">{signal.title}</div>
              <div className="text-xs text-muted-foreground leading-relaxed">{signal.description}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
