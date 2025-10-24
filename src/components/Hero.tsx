import { Button } from "./ui/button";
import { Play, Upload } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full mb-6">
              ✨ Transcription propulsée par l'IA
            </div>
            <h1 className="text-5xl lg:text-6xl mb-6">
              Transformez vos discussions en texte en quelques secondes
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              TranscriptPro utilise l'intelligence artificielle pour transcrire vos réunions, podcasts et interviews avec une précision exceptionnelle.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                <Upload className="w-4 h-4 mr-2" />
                Essayer gratuitement
              </Button>
              <Button size="lg" variant="outline">
                <Play className="w-4 h-4 mr-2" />
                Voir la démo
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-8 text-sm text-gray-600">
              <div>
                <div className="text-2xl text-gray-900">10M+</div>
                <div>Minutes transcrites</div>
              </div>
              <div>
                <div className="text-2xl text-gray-900">50k+</div>
                <div>Clients satisfaits</div>
              </div>
              <div>
                <div className="text-2xl text-gray-900">99.8%</div>
                <div>Précision</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-3xl transform rotate-6"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1606836559739-7b1d9fbf8a6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBkaXNjdXNzaW9ufGVufDF8fHx8MTc2MTIzNTA4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Business meeting"
              className="relative rounded-3xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
