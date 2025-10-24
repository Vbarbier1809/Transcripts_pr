import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Upload, 
  FileAudio, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Download,
  Eye,
  Trash2,
  Search,
  Filter
} from "lucide-react";
import { Input } from "./ui/input";
import { Progress } from "./ui/progress";
import { TranscriptViewer } from "./TranscriptViewer";
import { RecordingModal } from "./RecordingModal";
import { Header } from "./Header";

interface Transcript {
  id: string;
  title: string;
  duration: string;
  date: string;
  status: "completed" | "processing" | "failed";
  language: string;
  speakers: number;
  progress?: number;
}

const mockTranscripts: Transcript[] = [
  {
    id: "1",
    title: "Réunion d'équipe Q4 2025",
    duration: "45:30",
    date: "22 Oct 2025",
    status: "completed",
    language: "Français",
    speakers: 5,
  },
  {
    id: "2",
    title: "Interview client - Projet Alpha",
    duration: "1:12:45",
    date: "20 Oct 2025",
    status: "completed",
    language: "Français",
    speakers: 2,
  },
  {
    id: "3",
    title: "Podcast Episode 42",
    duration: "35:20",
    date: "19 Oct 2025",
    status: "processing",
    language: "Anglais",
    speakers: 3,
    progress: 67,
  },
  {
    id: "4",
    title: "Formation interne - Marketing",
    duration: "2:05:15",
    date: "18 Oct 2025",
    status: "completed",
    language: "Français",
    speakers: 1,
  },
  {
    id: "5",
    title: "Conférence téléphonique",
    duration: "28:50",
    date: "17 Oct 2025",
    status: "failed",
    language: "Français",
    speakers: 0,
  },
];

interface DashboardProps {
  onNavigateHome?: () => void;
}

export function Dashboard({ onNavigateHome }: DashboardProps) {
  const [selectedTranscript, setSelectedTranscript] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isRecordingModalOpen, setIsRecordingModalOpen] = useState(false);

  const getStatusBadge = (status: Transcript["status"]) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Terminé
          </Badge>
        );
      case "processing":
        return (
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
            <Clock className="w-3 h-3 mr-1" />
            En cours
          </Badge>
        );
      case "failed":
        return (
          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
            <AlertCircle className="w-3 h-3 mr-1" />
            Échec
          </Badge>
        );
    }
  };

  if (selectedTranscript) {
    return <TranscriptViewer onBack={() => setSelectedTranscript(null)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onLogoClick={onNavigateHome} showNavigation={false} />
      
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl mb-2">Mes transcriptions</h1>
              <p className="text-gray-600">
                Gérez toutes vos transcriptions audio en un seul endroit
              </p>
            </div>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              onClick={() => setIsRecordingModalOpen(true)}
            >
              <Upload className="w-4 h-4 mr-2" />
              Nouvelle transcription
            </Button>
          </div>
        </div>
      </div>

      <RecordingModal 
        open={isRecordingModalOpen} 
        onOpenChange={setIsRecordingModalOpen} 
      />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total</p>
                  <p className="text-3xl">127</p>
                </div>
                <FileAudio className="w-8 h-8 text-indigo-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Ce mois</p>
                  <p className="text-3xl">23</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Minutes</p>
                  <p className="text-3xl">4.5k</p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">En cours</p>
                  <p className="text-3xl">1</p>
                </div>
                <AlertCircle className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <CardTitle>Historique des transcriptions</CardTitle>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Rechercher..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">Tous</TabsTrigger>
                <TabsTrigger value="completed">Terminés</TabsTrigger>
                <TabsTrigger value="processing">En cours</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {mockTranscripts.map((transcript) => (
                  <div
                    key={transcript.id}
                    className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileAudio className="w-6 h-6 text-indigo-600" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="text-lg">{transcript.title}</h3>
                          {getStatusBadge(transcript.status)}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <span>📅 {transcript.date}</span>
                          <span>⏱️ {transcript.duration}</span>
                          <span>🌐 {transcript.language}</span>
                          <span>👥 {transcript.speakers} locuteurs</span>
                        </div>
                        {transcript.status === "processing" && transcript.progress && (
                          <div className="mt-3">
                            <Progress value={transcript.progress} className="h-2" />
                            <p className="text-sm text-gray-600 mt-1">{transcript.progress}% complété</p>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 flex-shrink-0">
                        {transcript.status === "completed" && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedTranscript(transcript.id)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Voir
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="completed">
                <div className="text-center py-8 text-gray-600">
                  Filtrer les transcriptions terminées...
                </div>
              </TabsContent>

              <TabsContent value="processing">
                <div className="text-center py-8 text-gray-600">
                  Filtrer les transcriptions en cours...
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
