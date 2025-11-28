import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'John Doe',
    age: '72',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    medicalConditions: 'Hypertension, Arthritis (Right Knee), Mild Asthma',
    emergencyContactName: 'Jane Doe',
    emergencyContactPhone: '+1 (555) 987-6543',
    emergencyContact2Name: '',
    emergencyContact2Phone: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Logic to save data would go here
    setIsEditing(false);
  };

  // Helper to render a phone input with a call button
  const renderPhoneInput = (label: string, name: string, value: string, placeholder: string) => (
    <div className="space-y-2 relative">
      <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">{label}</label>
      <div className="relative">
        <input 
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          name={name}
          value={value}
          onChange={handleInputChange}
          disabled={!isEditing}
          placeholder={placeholder}
          className={`w-full bg-white dark:bg-background-dark border rounded-2xl text-slate-900 dark:text-white h-14 pl-5 pr-14 focus:ring-2 focus:ring-danger-red/50 transition-all outline-none font-medium ${isEditing ? 'border-slate-300 dark:border-white/20 focus:border-danger-red placeholder:text-slate-400 dark:placeholder:text-slate-500' : 'border-transparent placeholder:text-transparent'}`}
        />
        {!isEditing && value && (
          <a 
            href={`tel:${value}`}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-safe-green rounded-xl flex items-center justify-center text-white shadow-lg active:scale-95 transition-transform hover:bg-green-500 z-10"
            title="Call Contact"
          >
            <span className="material-symbols-outlined filled">call</span>
          </a>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-8 animate-fade-in-up transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6 sticky top-0 bg-white/95 dark:bg-background-dark/95 backdrop-blur-md z-20 border-b border-slate-200 dark:border-white/5">
        <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-component-dark text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/10 active:scale-95 transition-all">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">My Profile</h1>
        <button 
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          className={`flex h-10 px-5 items-center justify-center rounded-full text-sm font-bold transition-all active:scale-95 shadow-lg ${isEditing ? 'bg-safe-green text-white shadow-safe-green/20' : 'bg-primary text-white shadow-primary/20'}`}
        >
          {isEditing ? 'Save' : 'Edit'}
        </button>
      </div>

      <div className="flex flex-col items-center mt-6 mb-8">
        <div className="relative group cursor-pointer">
            <div className="size-28 rounded-full bg-white dark:bg-component-dark border-4 border-white dark:border-component-dark ring-2 ring-slate-200 dark:ring-white/10 flex items-center justify-center shadow-2xl overflow-hidden">
                <span className="material-symbols-outlined text-6xl text-slate-400 dark:text-slate-500">person</span>
            </div>
            <div className="absolute bottom-0 right-0 size-9 rounded-full bg-primary text-white flex items-center justify-center border-4 border-background-light dark:border-background-dark shadow-lg transition-transform group-hover:scale-110">
                <span className="material-symbols-outlined text-sm">photo_camera</span>
            </div>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{formData.name}</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">ID: #839201</p>
      </div>

      <div className="px-6 space-y-8">
        {/* Personal Info Section */}
        <section className="space-y-4">
            <h3 className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-base">person</span>
                Personal Information
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                    <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">Full Name</label>
                    <input 
                        type="text" 
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={`w-full bg-white dark:bg-component-dark border rounded-2xl text-slate-900 dark:text-white h-14 px-5 focus:ring-2 focus:ring-primary/50 transition-all outline-none font-medium ${isEditing ? 'border-slate-300 dark:border-white/20 focus:border-primary' : 'border-transparent'}`}
                    />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">Age</label>
                        <input 
                            type="number" 
                            name="age"
                            value={formData.age}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            className={`w-full bg-white dark:bg-component-dark border rounded-2xl text-slate-900 dark:text-white h-14 px-5 focus:ring-2 focus:ring-primary/50 transition-all outline-none font-medium ${isEditing ? 'border-slate-300 dark:border-white/20 focus:border-primary' : 'border-transparent'}`}
                        />
                    </div>
                     <div className="space-y-2">
                        <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">Blood Type</label>
                         <div className="w-full bg-white dark:bg-component-dark border border-transparent rounded-2xl text-slate-400 dark:text-slate-400 h-14 px-5 flex items-center opacity-60 font-medium cursor-not-allowed">
                             O+
                         </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">Email</label>
                    <input 
                        type="email" 
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={`w-full bg-white dark:bg-component-dark border rounded-2xl text-slate-900 dark:text-white h-14 px-5 focus:ring-2 focus:ring-primary/50 transition-all outline-none font-medium ${isEditing ? 'border-slate-300 dark:border-white/20 focus:border-primary' : 'border-transparent'}`}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">Phone</label>
                    <input 
                        type="tel" 
                        name="phone"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={`w-full bg-white dark:bg-component-dark border rounded-2xl text-slate-900 dark:text-white h-14 px-5 focus:ring-2 focus:ring-primary/50 transition-all outline-none font-medium ${isEditing ? 'border-slate-300 dark:border-white/20 focus:border-primary' : 'border-transparent'}`}
                    />
                </div>
            </div>
        </section>

        {/* Medical Info Section */}
        <section className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-safe-green uppercase tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-base">medical_services</span>
                Medical Details
            </h3>
            
            <div className="space-y-2">
                <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">Conditions & Allergies</label>
                <textarea 
                    name="medicalConditions"
                    value={formData.medicalConditions}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    rows={4}
                    className={`w-full bg-white dark:bg-component-dark border rounded-2xl text-slate-900 dark:text-white p-5 focus:ring-2 focus:ring-safe-green/50 transition-all resize-none outline-none font-medium leading-relaxed ${isEditing ? 'border-slate-300 dark:border-white/20 focus:border-safe-green' : 'border-transparent'}`}
                />
            </div>
        </section>

        {/* Emergency Contact Section */}
        <section className="space-y-4 pt-2">
             <h3 className="text-xs font-bold text-danger-red uppercase tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-base">emergency</span>
                Emergency Contacts
             </h3>
             
             {/* Primary Contact */}
             <div className={`p-5 rounded-3xl bg-danger-red/5 border ${isEditing ? 'border-danger-red/30 shadow-[0_0_15px_rgba(255,59,48,0.1)]' : 'border-danger-red/10'} space-y-4 transition-all duration-300`}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="size-2 rounded-full bg-danger-red"></div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">Primary Contact</span>
                </div>
                <div className="space-y-2">
                    <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">Name</label>
                    <input 
                        type="text" 
                        name="emergencyContactName"
                        autoComplete="name"
                        value={formData.emergencyContactName}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        placeholder="E.g. Jane Doe"
                        className={`w-full bg-white dark:bg-background-dark border rounded-2xl text-slate-900 dark:text-white h-14 px-5 focus:ring-2 focus:ring-danger-red/50 transition-all outline-none font-medium ${isEditing ? 'border-slate-300 dark:border-white/20 focus:border-danger-red placeholder:text-slate-400 dark:placeholder:text-slate-500' : 'border-transparent placeholder:text-transparent'}`}
                    />
                </div>
                {renderPhoneInput("Phone", "emergencyContactPhone", formData.emergencyContactPhone, "E.g. +1 (555) 987-6543")}
             </div>

             {/* Secondary Contact */}
             <div className={`p-5 rounded-3xl bg-danger-red/5 border ${isEditing ? 'border-danger-red/30 shadow-[0_0_15px_rgba(255,59,48,0.1)]' : 'border-danger-red/10'} space-y-4 transition-all duration-300`}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="size-2 rounded-full bg-danger-red/50"></div>
                  <span className="text-sm font-bold text-slate-700 dark:text-white/80">Secondary Contact</span>
                </div>
                <div className="space-y-2">
                    <label className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wide ml-1">Name</label>
                    <input 
                        type="text" 
                        name="emergencyContact2Name"
                        autoComplete="name"
                        value={formData.emergencyContact2Name}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        placeholder="Optional"
                        className={`w-full bg-white dark:bg-background-dark border rounded-2xl text-slate-900 dark:text-white h-14 px-5 focus:ring-2 focus:ring-danger-red/50 transition-all outline-none font-medium ${isEditing ? 'border-slate-300 dark:border-white/20 focus:border-danger-red placeholder:text-slate-400 dark:placeholder:text-slate-500' : 'border-transparent placeholder:text-transparent'}`}
                    />
                </div>
                {renderPhoneInput("Phone", "emergencyContact2Phone", formData.emergencyContact2Phone, "Optional")}
             </div>
        </section>

         <div className="h-6"></div>
      </div>
    </div>
  );
};