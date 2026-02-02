
import React, { useState } from 'react';
import { useApp } from '../App';
import AdminLayout from '../components/AdminLayout';
import { db } from '../db';

const AdminCustomizer: React.FC = () => {
  const { settings, setSettings } = useApp();
  const [adminCreds, setAdminCreds] = useState(db.getAdminCreds());
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const handleUpdate = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value });
  };

  const handleCredUpdate = (key: string, value: string) => {
    const updated = { ...adminCreds, [key]: value };
    setAdminCreds(updated);
    db.saveAdminCreds(updated);
    setSaveStatus('Security settings updated!');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Settings Panel */}
        <div className="space-y-12">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Site Customizer</h1>
              <p className="text-gray-500">Modify global styles and brand identity.</p>
            </div>
            {saveStatus && (
              <div className="px-4 py-2 bg-green-500/10 text-green-500 text-xs font-bold rounded-lg border border-green-500/20 animate-pulse">
                {saveStatus}
              </div>
            )}
          </div>

          <section className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="material-symbols-outlined text-primary" style={{ color: settings.primaryColor }}>branding_watermark</span>
              Identity
            </h3>
            
            <div className="grid grid-cols-1 gap-6">
               <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Website Name</label>
                <input 
                  className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary"
                  value={settings.websiteName}
                  onChange={e => handleUpdate('websiteName', e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Favicon URL</label>
                <input 
                  className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary"
                  value={settings.favicon}
                  onChange={e => handleUpdate('favicon', e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="space-y-6">
             <h3 className="text-xl font-bold flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="material-symbols-outlined text-primary" style={{ color: settings.primaryColor }}>lock</span>
              Security (Admin Login)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Admin Username</label>
                <input 
                  className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary"
                  value={adminCreds.username}
                  onChange={e => handleCredUpdate('username', e.target.value)}
                />
              </div>
               <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Admin Password</label>
                <input 
                  type="password"
                  className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary"
                  value={adminCreds.password}
                  onChange={e => handleCredUpdate('password', e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="space-y-6">
             <h3 className="text-xl font-bold flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="material-symbols-outlined text-primary" style={{ color: settings.primaryColor }}>palette</span>
              Style Kit
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Primary Accent</label>
                <div className="flex gap-3">
                  <input 
                    type="color"
                    className="h-12 w-12 bg-transparent border-none outline-none cursor-pointer"
                    value={settings.primaryColor}
                    onChange={e => handleUpdate('primaryColor', e.target.value)}
                  />
                  <input 
                    className="flex-1 h-12 bg-white/5 border border-white/10 rounded-lg px-4 text-xs font-mono"
                    value={settings.primaryColor}
                    onChange={e => handleUpdate('primaryColor', e.target.value)}
                  />
                </div>
              </div>

               <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Typography</label>
                <select 
                  className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none"
                  value={settings.fontFamily}
                  onChange={e => handleUpdate('fontFamily', e.target.value)}
                >
                  <option value="Manrope">Manrope (Clean Modern)</option>
                  <option value="Inter">Inter (Strict / Geo)</option>
                  <option value="Playfair Display">Playfair Display (Luxury Serif)</option>
                </select>
              </div>
            </div>
          </section>

          <section className="space-y-6">
             <h3 className="text-xl font-bold flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="material-symbols-outlined text-primary" style={{ color: settings.primaryColor }}>edit_note</span>
              Content Manager
            </h3>

            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Hero Headline</label>
                <input 
                  className="h-12 bg-white/5 border border-white/10 rounded-lg px-4 outline-none focus:border-primary"
                  value={settings.heroTitle}
                  onChange={e => handleUpdate('heroTitle', e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Hero Subtitle</label>
                <textarea 
                  className="h-24 bg-white/5 border border-white/10 rounded-lg p-4 outline-none focus:border-primary resize-none"
                  value={settings.heroSubtitle}
                  onChange={e => handleUpdate('heroSubtitle', e.target.value)}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Live Preview Monitor */}
        <div className="hidden lg:flex flex-col gap-4">
          <div className="sticky top-12 p-1 bg-[#1a1a1a] rounded-3xl border border-white/10 shadow-2xl overflow-hidden aspect-[9/16] max-h-[85vh]">
            <div className="h-full w-full rounded-[20px] bg-black overflow-hidden relative border border-white/5">
              <iframe 
                src={`${window.location.origin}${window.location.pathname}#/`} 
                className="w-[300%] h-[300%] origin-top-left scale-[0.3333] border-none"
                title="Storefront Preview"
              />
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20"></div>
            </div>
          </div>
          <p className="text-center text-xs text-gray-600">Mobile Storefront Live Preview</p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminCustomizer;
