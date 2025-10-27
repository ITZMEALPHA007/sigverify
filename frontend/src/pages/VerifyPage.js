import React, { useState } from 'react';
import { Upload, X, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import Navbar from '../components/Navbar';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const VerifyPage = () => {
  const [signature1, setSignature1] = useState(null);
  const [signature2, setSignature2] = useState(null);
  const [preview1, setPreview1] = useState(null);
  const [preview2, setPreview2] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragOver1, setDragOver1] = useState(false);
  const [dragOver2, setDragOver2] = useState(false);

  const handleFileSelect = (file, setFile, setPreview) => {
    if (file && file.type.startsWith('image/')) {
      setFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      toast.error('Please select a valid image file');
    }
  };

  const handleDrop = (e, setFile, setPreview) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFileSelect(file, setFile, setPreview);
  };

  const handleVerify = async () => {
    if (!signature1 || !signature2) {
      toast.error('Please upload both signatures');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('signature1', signature1);
      formData.append('signature2', signature2);

      const response = await axios.post(`${API}/verify`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResult(response.data);
      toast.success('Verification complete!');
    } catch (error) {
      console.error('Verification error:', error);
      toast.error('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSignature1(null);
    setSignature2(null);
    setPreview1(null);
    setPreview2(null);
    setResult(null);
  };

  const getConfidenceClass = (confidence) => {
    const confidenceLower = confidence.toLowerCase().replace(' ', '-');
    return `confidence-${confidenceLower}`;
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Signature <span className="gradient-text">Verification</span>
            </h1>
            <p className="text-lg text-gray-400">
              Upload two signature images to compare and authenticate
            </p>
          </div>

          {!result ? (
            <>
              {/* Upload Section */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Signature 1 */}
                <div>
                  <label className="block text-sm font-medium mb-3 text-gray-300">
                    Signature 1
                  </label>
                  <div
                    data-testid="upload-zone-1"
                    className={`upload-zone p-8 ${dragOver1 ? 'drag-over' : ''}`}
                    onDragOver={(e) => { e.preventDefault(); setDragOver1(true); }}
                    onDragLeave={() => setDragOver1(false)}
                    onDrop={(e) => { setDragOver1(false); handleDrop(e, setSignature1, setPreview1); }}
                  >
                    {preview1 ? (
                      <div className="relative">
                        <img src={preview1} alt="Signature 1" className="signature-preview" />
                        <button
                          data-testid="remove-signature-1"
                          onClick={() => { setSignature1(null); setPreview1(null); }}
                          className="absolute top-2 right-2 p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 transition-colors"
                        >
                          <X size={20} className="text-red-400" />
                        </button>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload size={48} className="mx-auto mb-4 text-[#00D9FF] opacity-60" />
                        <p className="text-gray-400 mb-2">Drag & drop or click to upload</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileSelect(e.target.files[0], setSignature1, setPreview1)}
                          className="hidden"
                          id="file1"
                        />
                        <label htmlFor="file1" className="btn-secondary cursor-pointer inline-block mt-2">
                          Choose File
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                {/* Signature 2 */}
                <div>
                  <label className="block text-sm font-medium mb-3 text-gray-300">
                    Signature 2
                  </label>
                  <div
                    data-testid="upload-zone-2"
                    className={`upload-zone p-8 ${dragOver2 ? 'drag-over' : ''}`}
                    onDragOver={(e) => { e.preventDefault(); setDragOver2(true); }}
                    onDragLeave={() => setDragOver2(false)}
                    onDrop={(e) => { setDragOver2(false); handleDrop(e, setSignature2, setPreview2); }}
                  >
                    {preview2 ? (
                      <div className="relative">
                        <img src={preview2} alt="Signature 2" className="signature-preview" />
                        <button
                          data-testid="remove-signature-2"
                          onClick={() => { setSignature2(null); setPreview2(null); }}
                          className="absolute top-2 right-2 p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 transition-colors"
                        >
                          <X size={20} className="text-red-400" />
                        </button>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload size={48} className="mx-auto mb-4 text-[#00D9FF] opacity-60" />
                        <p className="text-gray-400 mb-2">Drag & drop or click to upload</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileSelect(e.target.files[0], setSignature2, setPreview2)}
                          className="hidden"
                          id="file2"
                        />
                        <label htmlFor="file2" className="btn-secondary cursor-pointer inline-block mt-2">
                          Choose File
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Verify Button */}
              <div className="text-center">
                <button
                  data-testid="verify-button"
                  onClick={handleVerify}
                  disabled={!signature1 || !signature2 || loading}
                  className="btn-primary flex items-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : 'Verify Signatures'}
                  {!loading && <ArrowRight size={20} />}
                </button>
              </div>
            </>
          ) : (
            /* Result Section */
            <div className="max-w-4xl mx-auto">
              <div className="glass-card p-12 text-center pulse-glow">
                <h2 className="text-2xl font-semibold mb-6">Verification Result</h2>
                
                <div className="mb-8">
                  <div className="similarity-score gradient-text mb-4" data-testid="similarity-score">
                    {result.similarity_score}%
                  </div>
                  <p className="text-gray-400 text-lg mb-4">Similarity Score</p>
                  <span className={`confidence-badge ${getConfidenceClass(result.confidence_level)}`} data-testid="confidence-badge">
                    Confidence: {result.confidence_level}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Signature 1</p>
                    <img src={preview1} alt="Signature 1" className="signature-preview" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Signature 2</p>
                    <img src={preview2} alt="Signature 2" className="signature-preview" />
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <button
                    data-testid="verify-another-btn"
                    onClick={handleReset}
                    className="btn-primary"
                  >
                    Verify Another
                  </button>
                  <button
                    data-testid="view-history-btn"
                    onClick={() => window.location.href = '/history'}
                    className="btn-secondary"
                  >
                    View History
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyPage;