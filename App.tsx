import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { CameraFeed } from './components/CameraFeed';
import { AnalysisResultCard } from './components/AnalysisResultCard';
import { Spinner } from './components/Spinner';
import { ErrorAlert } from './components/ErrorAlert';
import { analyzeAppleImage } from './services/geminiService';
import type { AnalysisResult } from './types';
import { AppleIcon } from './components/icons';

const App: React.FC = () => {
  const [image, setImage] = useState<{ url: string; file: File } | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);

  const handleImageSelect = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage({ url: reader.result as string, file });
      setAnalysis(null);
      setError(null);
      setIsCameraActive(false); // Ensure camera is deactivated upon selection
    };
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    setImage(null);
    setAnalysis(null);
    setError(null);
    setIsCameraActive(false);
  };
  
  const showCamera = () => {
    setIsCameraActive(true);
    setImage(null);
    setAnalysis(null);
    setError(null);
  };

  const hideCamera = () => {
    setIsCameraActive(false);
  };

  const handleAnalyze = useCallback(async () => {
    if (!image) return;

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      // The Gemini service expects a base64 string without the data URL prefix
      const base64String = image.url.split(',')[1];
      const result = await analyzeAppleImage(base64String, image.file.type);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      setError('An error occurred during analysis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [image]);

  const renderContent = () => {
    if (image) {
      return (
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/2 flex-shrink-0">
            <img
              src={image.url}
              alt="Uploaded apple"
              className="rounded-lg w-full h-auto object-cover aspect-square shadow-md"
            />
            <div className="flex gap-4 mt-4">
              <button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-red-300 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <Spinner />
                ) : (
                  <>
                    <AppleIcon className="w-5 h-5 mr-2" />
                    Analyze Apple
                  </>
                )}
              </button>
              <button
                onClick={handleClearImage}
                className="px-4 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Clear
              </button>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            {error && <ErrorAlert message={error} />}
            {isLoading && (
               <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                <Spinner size="lg" />
                <p className="mt-4 text-lg font-medium">Analyzing your apple...</p>
                <p className="text-sm">This may take a moment.</p>
              </div>
            )}
            {analysis && <AnalysisResultCard result={analysis} />}
          </div>
        </div>
      );
    }

    if (isCameraActive) {
      return <CameraFeed onCapture={handleImageSelect} onCancel={hideCamera} />;
    }

    return <ImageUploader onImageSelect={handleImageSelect} onUseCamera={showCamera} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 text-gray-800 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8 max-w-4xl">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center py-4 text-sm text-gray-500">
        <p>Built with Gemini & React</p>
      </footer>
    </div>
  );
};

export default App;