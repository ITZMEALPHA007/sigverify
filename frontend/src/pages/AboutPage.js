import React from 'react';
import { Brain, Layers, Target, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              About <span className="gradient-text">Siamese Neural Networks</span>
            </h1>
            <p className="text-lg text-gray-400">
              Understanding the AI technology behind signature verification
            </p>
          </div>

          {/* What is SNN */}
          <section className="mb-16">
            <div className="glass-card p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{
                  background: 'rgba(0, 217, 255, 0.1)',
                  border: '1px solid rgba(0, 217, 255, 0.3)'
                }}>
                  <Brain size={24} className="text-[#00D9FF]" />
                </div>
                <h2 className="text-2xl font-bold">What is a Siamese Neural Network?</h2>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                A Siamese Neural Network (SNN) is a specialized deep learning architecture designed to learn similarity between inputs. Unlike traditional neural networks that classify inputs into predefined categories, SNNs are trained to determine how similar or different two inputs are.
              </p>
              <p className="text-gray-300 leading-relaxed">
                In signature verification, SNNs excel at comparing two signature images and determining if they were written by the same person, making them ideal for authentication and fraud detection.
              </p>
            </div>
          </section>

          {/* How it Works */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{
                  background: 'rgba(0, 217, 255, 0.1)',
                  border: '1px solid rgba(0, 217, 255, 0.3)'
                }}>
                  <Layers size={24} className="text-[#00D9FF]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">1. Feature Extraction</h3>
                <p className="text-gray-400">
                  The network extracts unique features from each signature image, including stroke patterns, pressure points, and writing style characteristics.
                </p>
              </div>

              <div className="glass-card p-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{
                  background: 'rgba(0, 217, 255, 0.1)',
                  border: '1px solid rgba(0, 217, 255, 0.3)'
                }}>
                  <Target size={24} className="text-[#00D9FF]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">2. Similarity Comparison</h3>
                <p className="text-gray-400">
                  The extracted features are compared using mathematical distance metrics to compute how similar the two signatures are.
                </p>
              </div>

              <div className="glass-card p-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{
                  background: 'rgba(0, 217, 255, 0.1)',
                  border: '1px solid rgba(0, 217, 255, 0.3)'
                }}>
                  <Zap size={24} className="text-[#00D9FF]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">3. Confidence Scoring</h3>
                <p className="text-gray-400">
                  The model outputs a similarity percentage and confidence level, indicating how certain it is about the match.
                </p>
              </div>

              <div className="glass-card p-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{
                  background: 'rgba(0, 217, 255, 0.1)',
                  border: '1px solid rgba(0, 217, 255, 0.3)'
                }}>
                  <Brain size={24} className="text-[#00D9FF]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">4. Deep Learning</h3>
                <p className="text-gray-400">
                  Through training on millions of signature pairs, the network learns to distinguish genuine signatures from forgeries with high accuracy.
                </p>
              </div>
            </div>
          </section>

          {/* Key Benefits */}
          <section className="mb-16">
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold mb-6">Key Benefits</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{
                    background: 'rgba(0, 217, 255, 0.2)'
                  }}>
                    <div className="w-2 h-2 rounded-full bg-[#00D9FF]"></div>
                  </div>
                  <p className="text-gray-300">
                    <strong className="text-white">High Accuracy:</strong> Trained on extensive datasets to achieve over 99% accuracy in signature matching
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{
                    background: 'rgba(0, 217, 255, 0.2)'
                  }}>
                    <div className="w-2 h-2 rounded-full bg-[#00D9FF]"></div>
                  </div>
                  <p className="text-gray-300">
                    <strong className="text-white">Fast Processing:</strong> Get results in under 2 seconds without compromising accuracy
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{
                    background: 'rgba(0, 217, 255, 0.2)'
                  }}>
                    <div className="w-2 h-2 rounded-full bg-[#00D9FF]"></div>
                  </div>
                  <p className="text-gray-300">
                    <strong className="text-white">Fraud Detection:</strong> Identify forged signatures with high confidence scores
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{
                    background: 'rgba(0, 217, 255, 0.2)'
                  }}>
                    <div className="w-2 h-2 rounded-full bg-[#00D9FF]"></div>
                  </div>
                  <p className="text-gray-300">
                    <strong className="text-white">Continuous Learning:</strong> The model improves over time as it processes more signatures
                  </p>
                </li>
              </ul>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Try It?</h2>
            <p className="text-gray-400 mb-6">Experience the power of AI-driven signature verification</p>
            <button
              onClick={() => window.location.href = '/verify'}
              className="btn-primary"
            >
              Start Verifying
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;