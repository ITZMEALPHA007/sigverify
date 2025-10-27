import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate('/')}
            data-testid="logo"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{
              background: 'linear-gradient(135deg, #00D9FF 0%, #00A3CC 100%)'
            }}>
              <Shield size={24} className="text-[#0a0a0f]" />
            </div>
            <span className="text-xl font-bold">SigVerify</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              data-testid="nav-verify"
              onClick={() => navigate('/verify')}
              className="text-gray-300 hover:text-[#00D9FF] transition-colors font-medium"
              style={{
                color: isActive('/verify') ? '#00D9FF' : undefined
              }}
            >
              Verify
            </button>
            <button
              data-testid="nav-history"
              onClick={() => navigate('/history')}
              className="text-gray-300 hover:text-[#00D9FF] transition-colors font-medium"
              style={{
                color: isActive('/history') ? '#00D9FF' : undefined
              }}
            >
              History
            </button>
            <button
              data-testid="nav-about"
              onClick={() => navigate('/about')}
              className="text-gray-300 hover:text-[#00D9FF] transition-colors font-medium"
              style={{
                color: isActive('/about') ? '#00D9FF' : undefined
              }}
            >
              About
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;