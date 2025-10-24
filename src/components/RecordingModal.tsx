import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Mic, Square, Upload, Loader2, AlertCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";

interface RecordingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RecordingModal({ open, onOpenChange }: RecordingModalProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [microphoneError, setMicrophoneError] = useState<string | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (mediaRecorderRef.current && isRecording) {
        mediaRecorderRef.current.stop();
      }
    };
  }, [isRecording]);

  const startRecording = async () => {
    setMicrophoneError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Erreur d'accès au microphone:", error);
      if (error instanceof Error) {
        if (error.name === "NotAllowedError") {
          setMicrophoneError("Accès au microphone refusé. Veuillez autoriser l'accès dans les paramètres de votre navigateur.");
        } else if (error.name === "NotFoundError") {
          setMicrophoneError("Aucun microphone détecté. Veuillez connecter un microphone.");
        } else {
          setMicrophoneError("Impossible d'accéder au microphone. Veuillez vérifier vos paramètres.");
        }
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setAudioBlob(null);
    }
  };

  const handleSubmit = async () => {
    if (!audioBlob && !selectedFile) return;

    setIsProcessing(true);
    
    // Simulation du traitement
    setTimeout(() => {
      setIsProcessing(false);
      onOpenChange(false);
      // Réinitialiser
      setAudioBlob(null);
      setSelectedFile(null);
      setRecordingTime(0);
    }, 2000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleClose = () => {
    if (isRecording) {
      stopRecording();
    }
    setAudioBlob(null);
    setSelectedFile(null);
    setRecordingTime(0);
    setMicrophoneError(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Nouvelle transcription</DialogTitle>
          <DialogDescription>
            Enregistrez directement avec votre microphone ou importez un fichier audio/vidéo
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="record" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="record">
              <Mic className="w-4 h-4 mr-2" />
              Enregistrer
            </TabsTrigger>
            <TabsTrigger value="upload">
              <Upload className="w-4 h-4 mr-2" />
              Importer un fichier
            </TabsTrigger>
          </TabsList>

          <TabsContent value="record" className="space-y-6">
            {microphoneError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{microphoneError}</AlertDescription>
              </Alert>
            )}
            
            <div className="flex flex-col items-center justify-center py-12">
              {!isRecording && !audioBlob && (
                <>
                  <div className="bg-gradient-to-br from-indigo-100 to-purple-100 w-32 h-32 rounded-full flex items-center justify-center mb-6">
                    <Mic className="w-16 h-16 text-indigo-600" />
                  </div>
                  <p className="text-gray-600 mb-6 text-center">
                    Cliquez sur le bouton ci-dessous pour commencer l'enregistrement
                  </p>
                  <Button
                    size="lg"
                    onClick={startRecording}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  >
                    <Mic className="w-5 h-5 mr-2" />
                    Commencer l'enregistrement
                  </Button>
                </>
              )}

              {isRecording && (
                <>
                  <div className="relative mb-6">
                    <div className="bg-gradient-to-br from-red-100 to-pink-100 w-32 h-32 rounded-full flex items-center justify-center animate-pulse">
                      <Mic className="w-16 h-16 text-red-600" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-red-500 w-6 h-6 rounded-full animate-pulse" />
                  </div>
                  <div className="text-4xl mb-2 font-mono">
                    {formatTime(recordingTime)}
                  </div>
                  <p className="text-gray-600 mb-6">Enregistrement en cours...</p>
                  <Button
                    size="lg"
                    variant="destructive"
                    onClick={stopRecording}
                  >
                    <Square className="w-5 h-5 mr-2" />
                    Arrêter l'enregistrement
                  </Button>
                </>
              )}

              {audioBlob && !isRecording && (
                <>
                  <div className="bg-gradient-to-br from-green-100 to-emerald-100 w-32 h-32 rounded-full flex items-center justify-center mb-6">
                    <Mic className="w-16 h-16 text-green-600" />
                  </div>
                  <div className="text-2xl mb-2">
                    Durée : {formatTime(recordingTime)}
                  </div>
                  <p className="text-gray-600 mb-6">Enregistrement terminé</p>
                  <audio
                    src={URL.createObjectURL(audioBlob)}
                    controls
                    className="mb-6 w-full max-w-md"
                  />
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setAudioBlob(null);
                        setRecordingTime(0);
                      }}
                    >
                      Réenregistrer
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={isProcessing}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Traitement...
                        </>
                      ) : (
                        "Transcrire"
                      )}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-indigo-400 transition-colors">
              {!selectedFile ? (
                <>
                  <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg mb-2">
                    Glissez-déposez votre fichier ici
                  </h3>
                  <p className="text-gray-600 mb-4">
                    ou cliquez pour parcourir vos fichiers
                  </p>
                  <Label htmlFor="file-upload">
                    <Button variant="outline" asChild>
                      <span>Choisir un fichier</span>
                    </Button>
                  </Label>
                  <Input
                    id="file-upload"
                    type="file"
                    accept="audio/*,video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <p className="text-sm text-gray-500 mt-4">
                    Formats supportés : MP3, WAV, M4A, MP4, WEBM
                  </p>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Upload className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium">{selectedFile.name}</p>
                        <p className="text-sm text-gray-600">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                    >
                      ✕
                    </Button>
                  </div>
                  <div className="flex gap-4 justify-center">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedFile(null)}
                    >
                      Changer de fichier
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={isProcessing}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Traitement...
                        </>
                      ) : (
                        "Transcrire"
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
