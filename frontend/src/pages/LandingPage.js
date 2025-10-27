import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Zap, Brain, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <div className="mb-8 inline-block">
            <span className="px-4 py-2 rounded-full text-sm font-medium" style={{
              background: 'rgba(0, 217, 255, 0.1)',
              border: '1px solid rgba(0, 217, 255, 0.3)',
              color: '#00D9FF'
            }}>
              Powered by Siamese Neural Networks
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Verify Signatures
            <br />
            <span className="gradient-text">Instantly with AI Precision</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Advanced signature authentication powered by deep learning. 
            Detect forgeries and authenticate documents with unmatched accuracy and trust.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              data-testid="try-now-btn"
              className="btn-primary flex items-center gap-2"
              onClick={() => navigate('/verify')}
            >
              Try Now
              <ChevronRight size={20} />
            </button>
            <button 
              data-testid="learn-more-btn"
              className="btn-secondary"
              onClick={() => navigate('/about')}
            >
              Learn More
            </button>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-24">
            <div className="glass-card p-8 float-animation" style={{animationDelay: '0s'}}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{
                background: 'rgba(0, 217, 255, 0.1)',
                border: '1px solid rgba(0, 217, 255, 0.3)'
              }}>
                <Brain size={32} className="text-[#00D9FF]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI-Powered</h3>
              <p className="text-gray-400">
                Siamese Neural Networks trained on millions of signatures for precise authentication
              </p>
            </div>

            <div className="glass-card p-8 float-animation" style={{animationDelay: '0.2s'}}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{
                background: 'rgba(0, 217, 255, 0.1)',
                border: '1px solid rgba(0, 217, 255, 0.3)'
              }}>
                <Zap size={32} className="text-[#00D9FF]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Instant Results</h3>
              <p className="text-gray-400">
                Get verification results in seconds with detailed confidence scores and analysis
              </p>
            </div>

            <div className="glass-card p-8 float-animation" style={{animationDelay: '0.4s'}}>
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{
                background: 'rgba(0, 217, 255, 0.1)',
                border: '1px solid rgba(0, 217, 255, 0.3)'
              }}>
                <Shield size={32} className="text-[#00D9FF]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure & Private</h3>
              <p className="text-gray-400">
                Your signature data is processed securely and never shared with third parties
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">99.2%</div>
              <div className="text-gray-400">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">&lt;2s</div>
              <div className="text-gray-400">Processing Time</div>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">100K+</div>
              <div className="text-gray-400">Signatures Verified</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;