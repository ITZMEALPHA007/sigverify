import React, { useState, useEffect } from 'react';
import { Clock, TrendingUp } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import Navbar from '../components/Navbar';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HistoryPage = () => {
  const [verifications, setVerifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API}/verifications`);
      setVerifications(response.data);
    } catch (error) {
      console.error('Error fetching history:', error);
      toast.error('Failed to load verification history');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getConfidenceClass = (confidence) => {
    const confidenceLower = confidence.toLowerCase().replace(' ', '-');
    return `confidence-${confidenceLower}`;
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Verification <span className="gradient-text">History</span>
            </h1>
            <p className="text-lg text-gray-400">
              Review your past signature verification results
            </p>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00D9FF]"></div>
              <p className="mt-4 text-gray-400">Loading history...</p>
            </div>
          ) : verifications.length === 0 ? (
            <div className="text-center py-20">
              <TrendingUp size={64} className="mx-auto mb-4 text-gray-600" />
              <p className="text-xl text-gray-400 mb-6">No verifications yet</p>
              <button
                onClick={() => window.location.href = '/verify'}
                className="btn-primary"
              >
                Start Verifying
              </button>
            </div>
          ) : (
            <div className="grid gap-6" data-testid="verification-history">
              {verifications.map((verification) => (
                <div key={verification.id} className="glass-card p-6" data-testid="verification-item">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Clock size={18} className="text-gray-500" />
                        <span className="text-sm text-gray-400">
                          {formatDate(verification.timestamp)}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Similarity Score</p>
                          <p className="text-3xl font-bold gradient-text">
                            {verification.similarity_score}%
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Confidence</p>
                          <span className={`confidence-badge ${getConfidenceClass(verification.confidence_level)}`}>
                            {verification.confidence_level}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className="px-4 py-2 rounded-full text-sm font-medium" style={{
                        background: 'rgba(34, 197, 94, 0.1)',
                        color: '#22c55e',
                        border: '1px solid rgba(34, 197, 94, 0.3)'
                      }}>
                        {verification.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;