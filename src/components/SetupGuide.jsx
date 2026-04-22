import React, { useState, useEffect } from 'react';
import { Settings, Database, ShieldCheck, AlertTriangle, Globe } from 'lucide-react';

const SetupGuide = () => {
  const [dbStatus, setDbStatus] = useState('checking');
  
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch('/api/health');
        const data = await res.json();
        setDbStatus(data.status);
      } catch (err) {
        setDbStatus('error');
      }
    };
    checkHealth();
  }, []);

  const firebaseMissing = !import.meta.env.VITE_FIREBASE_API_KEY || import.meta.env.VITE_FIREBASE_API_KEY === 'your_api_key';
  const showGuide = firebaseMissing || dbStatus === 'disconnected' || dbStatus === 'error';

  if (!showGuide) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-coffee-brown/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden p-8 space-y-8 animate-in fade-in zoom-in duration-300">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-coffee-brown">Connection Required</h2>
          <p className="text-gray-500 text-lg">Brew Haven needs to connect to your services to function properly.</p>
        </div>

        <div className="space-y-4">
          {firebaseMissing && (
            <div className="flex gap-4 p-4 bg-red-50 rounded-2xl border border-red-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                <ShieldCheck className="text-red-500 w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-red-800">1. Firebase Missing</h3>
                <p className="text-sm text-red-600/80">Add authentication keys to **Settings > Secrets**. Use the names from `.env.example`.</p>
              </div>
            </div>
          )}

          {dbStatus !== 'connected' && (
            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-orange-50 rounded-2xl border border-orange-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                  <Database className="text-orange-500 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-orange-800">2. MongoDB Not Connected</h3>
                  <p className="text-sm text-orange-600/80">Ensure `MONGODB_URI` is added to your AI Studio Secrets.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                  <Globe className="text-blue-500 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-blue-800">3. IP Whitelist (Important)</h3>
                  <p className="text-sm text-blue-600/80">If URI is correct, go to **MongoDB Atlas > Network Access** and add **0.0.0.0/0** (Access from anywhere) to allow the cloud server to connect.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-coffee-brown text-white p-6 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 font-bold italic underline">💡 Useful Links:</div>
          <ul className="list-disc list-inside space-y-1 text-sm opacity-90">
            <li>Firebase Console: [firebase.google.com](https://console.firebase.google.com)</li>
            <li>MongoDB Whitelist: [mongodb.com/docs/atlas/security-whitelist/](https://www.mongodb.com/docs/atlas/security-whitelist/)</li>
          </ul>
        </div>

        <div className="text-center pt-4">
          <button 
            onClick={() => window.location.reload()} 
            className="btn btn-primary rounded-full px-12 group"
          >
            I've Updated Settings
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetupGuide;
