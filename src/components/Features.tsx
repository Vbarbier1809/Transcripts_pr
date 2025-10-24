import { Zap, Shield, Globe, Users, FileText, Clock } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const features = [
  {
    icon: Zap,
    title: "Transcription ultra-rapide",
    description: "Obtenez vos transcriptions en quelques minutes, quelle que soit la longueur de votre fichier audio.",
  },
  {
    icon: Shield,
    title: "Sécurité garantie",
    description: "Vos données sont chiffrées de bout en bout. Nous ne partageons jamais vos transcriptions.",
  },
  {
    icon: Globe,
    title: "Multi-langues",
    description: "Support de plus de 50 langues avec détection automatique et traduction intégrée.",
  },
  {
    icon: Users,
    title: "Identification des locuteurs",
    description: "Détection automatique des différents intervenants pour une lecture facilitée.",
  },
  {
    icon: FileText,
    title: "Export flexible",
    description: "Exportez vos transcriptions en PDF, DOCX, TXT ou sous-titres SRT.",
  },
  {
    icon: Clock,
    title: "Timestamps précis",
    description: "Chaque phrase est horodatée pour retrouver rapidement les moments clés.",
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white" id="features">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl mb-4">
            Tout ce dont vous avez besoin pour transcrire
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des fonctionnalités puissantes conçues pour les professionnels
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-2 hover:border-indigo-200 transition-all hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
