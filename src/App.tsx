import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Dashboard } from "./components/Dashboard";
import { Button } from "./components/ui/button";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

export default function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  if (showDashboard) {
    return <Dashboard onNavigateHome={() => setShowDashboard(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onLogoClick={() => setShowDashboard(false)} />
      <Hero />
      <Features />
      
      {/* How it works section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Comment ça marche ?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trois étapes simples pour obtenir vos transcriptions
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl mb-2">Uploadez votre fichier</h3>
              <p className="text-gray-600">
                Glissez-déposez votre fichier audio ou vidéo. Tous les formats sont supportés.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl mb-2">Laissez l'IA travailler</h3>
              <p className="text-gray-600">
                Notre intelligence artificielle transcrit votre contenu avec une précision exceptionnelle.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl mb-2">Téléchargez le résultat</h3>
              <p className="text-gray-600">
                Exportez votre transcription dans le format de votre choix et utilisez-la directement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6">
                Rejoignez des milliers de professionnels
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Des journalistes, podcasters, chercheurs et entreprises font confiance à TranscriptPro pour leurs besoins de transcription.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-lg mb-1">Précision exceptionnelle</h3>
                    <p className="text-gray-600">
                      Notre IA atteint 99.8% de précision grâce à un apprentissage continu.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-lg mb-1">Support client réactif</h3>
                    <p className="text-gray-600">
                      Notre équipe est disponible 24/7 pour répondre à vos questions.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-pink-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-lg mb-1">Mises à jour régulières</h3>
                    <p className="text-gray-600">
                      Nouvelles fonctionnalités et améliorations chaque mois.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-3xl transform -rotate-6"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1716703742287-2b06c3c6d81a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NjEyMjI3ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl mb-6">
            Prêt à transformer vos discussions en texte ?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Commencez gratuitement dès aujourd'hui. Aucune carte bancaire requise.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-indigo-600 hover:bg-gray-100"
              onClick={() => setShowDashboard(true)}
            >
              Accéder au Dashboard
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10"
            >
              Voir les tarifs
            </Button>
          </div>
          <p className="mt-6 text-sm opacity-75">
            Essai gratuit de 14 jours · Sans engagement · Annulez à tout moment
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-white mb-4">TranscriptPro</h4>
              <p className="text-sm">
                La solution de transcription intelligente pour les professionnels.
              </p>
            </div>
            <div>
              <h4 className="text-white mb-4">Produit</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-white transition">Tarifs</a></li>
                <li><a href="#" className="hover:text-white transition">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-4">Entreprise</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">À propos</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Carrières</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Centre d'aide</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Confidentialité</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            <p>© 2025 TranscriptPro. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
