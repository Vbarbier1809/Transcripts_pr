import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  ArrowLeft, 
  Download, 
  Copy, 
  Search,
  Play,
  Pause,
  Volume2,
  Users
} from "lucide-react";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";
import { Slider } from "./ui/slider";

interface TranscriptSegment {
  id: string;
  speaker: string;
  time: string;
  text: string;
  timestamp: number;
}

const mockTranscript: TranscriptSegment[] = [
  {
    id: "1",
    speaker: "Sarah Dupont",
    time: "00:00",
    text: "Bonjour à tous et bienvenue à cette réunion d'équipe du quatrième trimestre. Aujourd'hui, nous allons discuter des objectifs pour le prochain trimestre et faire le point sur les projets en cours.",
    timestamp: 0,
  },
  {
    id: "2",
    speaker: "Marc Laurent",
    time: "00:15",
    text: "Merci Sarah. Je voudrais commencer par présenter les résultats du projet Alpha. Nous avons réussi à augmenter l'engagement des utilisateurs de 35% ce mois-ci.",
    timestamp: 15,
  },
  {
    id: "3",
    speaker: "Julie Martin",
    time: "00:32",
    text: "C'est excellent Marc ! Comment avez-vous procédé pour obtenir ces résultats ?",
    timestamp: 32,
  },
  {
    id: "4",
    speaker: "Marc Laurent",
    time: "00:38",
    text: "Nous avons mis en place une nouvelle stratégie de contenu basée sur les retours utilisateurs. Nous avons également optimisé l'interface utilisateur pour rendre la navigation plus intuitive.",
    timestamp: 38,
  },
  {
    id: "5",
    speaker: "Sarah Dupont",
    time: "00:58",
    text: "Parfait. Julie, peux-tu nous faire un point sur le projet Beta ?",
    timestamp: 58,
  },
  {
    id: "6",
    speaker: "Julie Martin",
    time: "01:05",
    text: "Bien sûr. Le projet Beta avance bien. Nous sommes actuellement en phase de tests avec un groupe de beta testeurs. Les premiers retours sont très positifs, notamment sur la nouvelle fonctionnalité de recherche avancée.",
    timestamp: 65,
  },
  {
    id: "7",
    speaker: "Thomas Rousseau",
    time: "01:28",
    text: "J'aimerais ajouter quelque chose concernant l'infrastructure technique. Nous avons migré vers une nouvelle architecture cloud qui va nous permettre de scaler beaucoup plus facilement.",
    timestamp: 88,
  },
  {
    id: "8",
    speaker: "Sarah Dupont",
    time: "01:45",
    text: "Excellent travail tout le monde. Je pense que nous sommes sur la bonne voie pour atteindre nos objectifs du trimestre. Y a-t-il d'autres points à aborder ?",
    timestamp: 105,
  },
];

const speakers = ["Sarah Dupont", "Marc Laurent", "Julie Martin", "Thomas Rousseau"];
const speakerColors: { [key: string]: string } = {
  "Sarah Dupont": "bg-indigo-100 text-indigo-700",
  "Marc Laurent": "bg-purple-100 text-purple-700",
  "Julie Martin": "bg-pink-100 text-pink-700",
  "Thomas Rousseau": "bg-blue-100 text-blue-700",
};

export function TranscriptViewer({ onBack }: { onBack: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpeakers, setSelectedSpeakers] = useState<string[]>([]);

  const handleSpeakerToggle = (speaker: string) => {
    if (selectedSpeakers.includes(speaker)) {
      setSelectedSpeakers(selectedSpeakers.filter(s => s !== speaker));
    } else {
      setSelectedSpeakers([...selectedSpeakers, speaker]);
    }
  };

  const filteredTranscript = mockTranscript.filter(segment => {
    const matchesSearch = segment.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         segment.speaker.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpeaker = selectedSpeakers.length === 0 || selectedSpeakers.includes(segment.speaker);
    return matchesSearch && matchesSpeaker;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl">Réunion d'équipe Q4 2025</h1>
                <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                  <span>📅 22 Oct 2025</span>
                  <span>⏱️ 45:30</span>
                  <span>🌐 Français</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Copy className="w-4 h-4 mr-2" />
                Copier
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Exporter
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </Button>
                  <div className="flex-1">
                    <Slider
                      value={[currentTime]}
                      onValueChange={(value) => setCurrentTime(value[0])}
                      max={2730}
                      step={1}
                      className="cursor-pointer"
                    />
                    <div className="flex justify-between text-sm text-gray-600 mt-1">
                      <span>{Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}</span>
                      <span>45:30</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-gray-600" />
                    <Slider
                      defaultValue={[70]}
                      max={100}
                      step={1}
                      className="w-20"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Rechercher dans la transcription..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredTranscript.map((segment) => (
                    <div key={segment.id} className="group">
                      <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <span className="text-sm text-gray-500 min-w-[50px] pt-1">
                          {segment.time}
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className={speakerColors[segment.speaker]}>
                              {segment.speaker}
                            </Badge>
                          </div>
                          <p className="text-gray-900 leading-relaxed">
                            {segment.text}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => setCurrentTime(segment.timestamp)}
                        >
                          <Play className="w-4 h-4" />
                        </Button>
                      </div>
                      <Separator className="mt-4" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-gray-600" />
                  <h3 className="text-lg">Locuteurs ({speakers.length})</h3>
                </div>
                <div className="space-y-2">
                  {speakers.map((speaker) => (
                    <button
                      key={speaker}
                      onClick={() => handleSpeakerToggle(speaker)}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${
                        selectedSpeakers.includes(speaker)
                          ? "border-indigo-600 bg-indigo-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`${
                          selectedSpeakers.includes(speaker) ? "font-medium" : ""
                        }`}>
                          {speaker}
                        </span>
                        {selectedSpeakers.includes(speaker) && (
                          <div className="w-2 h-2 rounded-full bg-indigo-600" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={() => setSelectedSpeakers([])}
                  disabled={selectedSpeakers.length === 0}
                >
                  Réinitialiser les filtres
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg mb-4">Statistiques</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Mots totaux</span>
                      <span>1,247</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Segments</span>
                      <span>{mockTranscript.length}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Mots/minute</span>
                      <span>27</span>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Temps de parole</p>
                    {speakers.map((speaker, index) => (
                      <div key={speaker} className="mb-2">
                        <div className="flex justify-between text-sm mb-1">
                          <span>{speaker}</span>
                          <span>{25 + index * 5}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full"
                            style={{ width: `${25 + index * 5}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
