import { useState, useRef } from 'react';
import { Camera, Upload, RefreshCw, Check, AlertCircle, Zap, X, Image as ImageIcon, Sparkles } from 'lucide-react';

type CaptureMode = 'camera' | 'upload';

interface WoundCaptureCardProps {
  onImageCaptured: (image: string | null) => void;
  capturedImage: string | null;
}

export default function WoundCaptureCard({ onImageCaptured, capturedImage }: WoundCaptureCardProps) {
  const [mode, setMode] = useState<CaptureMode>('camera');
  const [isCapturing, setIsCapturing] = useState(false);
  const [showQuality, setShowQuality] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleCapture = () => {
    setIsCapturing(true);
    setTimeout(() => {
      // Simulate captured image - in production this would be from camera stream
      setIsCapturing(false);
      setShowQuality(true);
      onImageCaptured('captured');
    }, 900);
  };

  const handleRetake = () => {
    onImageCaptured(null);
    setShowQuality(false);
    setUploadedFileName(null);
  };

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageCaptured(e.target?.result as string);
      setShowQuality(true);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-medical-500 to-medical-600 flex items-center justify-center shadow-sm">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-gray-900">Wound Image Capture</h3>
              <p className="text-[13px] text-gray-400 mt-0.5">Clear, well-lit photo for AI analysis</p>
            </div>
          </div>
          <span className="hidden sm:inline-flex text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-red-50 text-red-600 border border-red-100">
            Required
          </span>
        </div>

        {/* Mode toggle */}
        <div className="flex items-center bg-gray-50 p-1 rounded-xl w-fit mt-5">
          <button
            onClick={() => setMode('camera')}
            className={`flex items-center gap-2 px-4 py-2 text-[13px] font-semibold rounded-lg transition-all ${
              mode === 'camera'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Camera className="w-4 h-4" />
            Camera
          </button>
          <button
            onClick={() => setMode('upload')}
            className={`flex items-center gap-2 px-4 py-2 text-[13px] font-semibold rounded-lg transition-all ${
              mode === 'upload'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Upload className="w-4 h-4" />
            Upload
          </button>
        </div>
      </div>

      <div className="p-6">
        {mode === 'camera' ? (
          <>
            {/* Camera Viewfinder */}
            <div className="relative rounded-[20px] overflow-hidden bg-[#faf6f1] aspect-[4/3] border border-gray-100">
              {!capturedImage ? (
                <>
                  {/* Live camera mock */}
                  <div className="absolute inset-0">
                    {/* Skin texture */}
                    <div
                      className="absolute inset-0 opacity-40"
                      style={{
                        background: `
                          radial-gradient(ellipse at 50% 50%, rgba(220,180,150,0.3) 0%, transparent 70%),
                          linear-gradient(135deg, #f5e6d3 0%, #ebdbc6 40%, #e0c9b0 100%)
                        `,
                      }}
                    />
                    <div
                      className="absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #b8997a 1px, transparent 0)`,
                        backgroundSize: '10px 10px',
                      }}
                    />
                  </div>

                  {/* Foot outline guide */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      {/* Foot outline SVG */}
                      <svg width="220" height="280" viewBox="0 0 220 280" className="opacity-[0.18]">
                        <path
                          d="M110 20 C 85 20, 60 35, 55 65 C 50 90, 45 120, 48 150 C 50 180, 55 210, 70 235 C 85 260, 110 270, 135 260 C 160 250, 175 220, 172 185 C 168 150, 165 110, 160 85 C 155 55, 135 20, 110 20Z"
                          fill="none"
                          stroke="#8b6f4e"
                          strokeWidth="2.5"
                          strokeDasharray="8 6"
                        />
                      </svg>
                      {/* Wound target box */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="w-[88px] h-[72px] rounded-2xl border-2 border-medical-500 border-dashed flex items-center justify-center bg-medical-500/5">
                          <div className="w-2 h-2 rounded-full bg-medical-500 animate-pulse" />
                        </div>
                        <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-medical-600 whitespace-nowrap bg-white px-2 py-1 rounded-full shadow-sm">
                          Align wound here
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Top bar */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-medium">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      Live
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors">
                        <Zap className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors">
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Bottom hint */}
                  <div className="absolute bottom-20 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-white text-[12px] font-medium flex items-center gap-2 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    Ensure good lighting and keep foot steady
                  </div>
                </>
              ) : capturedImage === 'captured' ? (
                <>
                  {/* Captured result mock */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `
                        radial-gradient(ellipse at 55% 50%, rgba(200,60,60,0.22) 0%, transparent 50%),
                        radial-gradient(ellipse at 45% 48%, rgba(220,80,70,0.15) 0%, transparent 40%),
                        linear-gradient(135deg, #f0e6d8 0%, #e8d5c4 30%, #dcc8b5 60%, #d4bfac 100%)
                      `,
                    }}
                  />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-[92px] h-[76px] rounded-full border-2 border-red-400 border-dashed flex items-center justify-center bg-red-400/10">
                      <div className="w-full h-full rounded-full bg-red-400/20" />
                    </div>
                  </div>
                  {/* AI grid overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="h-full w-full" style={{
                      backgroundImage: `linear-gradient(rgba(37,99,235,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.15) 1px, transparent 1px)`,
                      backgroundSize: '24px 24px',
                    }} />
                  </div>
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-medical-600 text-white text-[11px] font-semibold">
                    Right plantar • 2.1 cm ulcer
                  </div>
                </>
              ) : (
                // Real uploaded image
                <img src={capturedImage} alt="Captured wound" className="w-full h-full object-cover" />
              )}

              {/* Shutter / Retake */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
                {!capturedImage ? (
                  <>
                    <button
                      onClick={handleCapture}
                      disabled={isCapturing}
                      className="group relative w-[68px] h-[68px] rounded-full bg-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
                    >
                      <div className="w-[56px] h-[56px] rounded-full bg-gradient-to-br from-medical-500 to-medical-600 group-active:scale-90 transition-transform flex items-center justify-center">
                        {isCapturing ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Camera className="w-6 h-6 text-white" />
                        )}
                      </div>
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleRetake}
                      className="px-5 py-2.5 rounded-xl bg-black/50 backdrop-blur-md text-white text-[13px] font-semibold hover:bg-black/60 transition-colors flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Retake
                    </button>
                    <button
                      onClick={() => setShowQuality(true)}
                      className="px-5 py-2.5 rounded-xl bg-white text-gray-900 text-[13px] font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                    >
                      <Check className="w-4 h-4 text-emerald-600" />
                      Use Photo
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Image quality checks */}
            {showQuality && capturedImage && (
              <div className="mt-4 grid grid-cols-3 gap-3 animate-fade-in">
                {[
                  { label: 'Focus', status: 'good', icon: Check },
                  { label: 'Lighting', status: 'good', icon: Check },
                  { label: 'Framing', status: 'good', icon: Check },
                ].map((q) => (
                  <div key={q.label} className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                    <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-emerald-800">{q.label}</p>
                      <p className="text-[10px] text-emerald-600">Good</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          // Upload mode
          <div>
            {!capturedImage ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`relative rounded-[20px] border-2 border-dashed p-10 text-center transition-all ${
                  dragOver
                    ? 'border-medical-400 bg-medical-50'
                    : 'border-gray-200 bg-gray-50/50 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileSelect(file);
                  }}
                />

                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-medical-500 to-medical-600 flex items-center justify-center shadow-md mb-4">
                  <ImageIcon className="w-7 h-7 text-white" />
                </div>

                <h4 className="text-[16px] font-bold text-gray-900 mb-1">Upload wound image</h4>
                <p className="text-[13px] text-gray-500 mb-5 max-w-sm mx-auto leading-relaxed">
                  Drag and drop a clear photo of the foot, or click to browse. JPG, PNG up to 10MB.
                </p>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-medical-700 bg-medical-50 border border-medical-100 rounded-xl hover:bg-medical-100 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Choose Photo
                </button>

                <p className="text-[11px] text-gray-400 mt-4">AI works best with images taken in good lighting, 20cm distance</p>
              </div>
            ) : (
              <div className="relative rounded-[20px] overflow-hidden border border-gray-100 bg-gray-50 aspect-[4/3]">
                {capturedImage.startsWith('data:') ? (
                  <img src={capturedImage} alt="Uploaded" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <span className="text-[13px] text-gray-500">{uploadedFileName}</span>
                  </div>
                )}
                <button
                  onClick={handleRetake}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/60 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-white/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <Check className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-gray-900">Image ready for analysis</p>
                      <p className="text-[11px] text-gray-500 truncate max-w-[200px]">{uploadedFileName || 'Captured image'}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tips */}
        <div className="mt-5 p-4 rounded-2xl bg-medical-50/50 border border-medical-100/50">
          <p className="text-[12px] font-semibold text-medical-800 mb-2 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            Photography Tips
          </p>
          <ul className="space-y-1">
            {[
              'Clean wound gently before photographing',
              'Use natural light, avoid flash shadows',
              'Keep camera 20-25cm from wound',
              'Include healthy skin around wound',
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-[12px] text-medical-700/80">
                <span className="w-1 h-1 rounded-full bg-medical-400 mt-1.5 flex-shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
