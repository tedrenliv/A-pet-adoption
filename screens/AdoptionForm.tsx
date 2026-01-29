
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";
import { supabase } from '../lib/supabase';

const AdoptionForm: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [environment, setEnvironment] = useState('apartment');
  const [currentPets, setCurrentPets] = useState(false);
  const [experience, setExperience] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAIRefine = async () => {
    if (!experience || experience.length < 10) {
      setError("Please write a bit more first so I can help you improve it!");
      return;
    }

    setIsRefining(true);
    setError(null);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY;
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `I am applying to adopt a pet. Here is my current experience description: "${experience}". 
        Please rewrite this to be more professional, heartwarming, and detailed for an adoption application. 
        Focus on safety, love, and commitment. Keep it around 3-4 sentences. 
        Only return the rewritten text.`,
      });

      const refinedText = response.text;
      if (refinedText) {
        setExperience(refinedText.trim());
      }
    } catch (err) {
      console.error("AI Error:", err);
      setError("Sorry, I couldn't refine the text right now. Please try again.");
    } finally {
      setIsRefining(false);
    }
  };

  const submitApplication = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const { error: submitError } = await supabase
        .from('adoption_applications')
        .insert([
          {
            full_name: fullName,
            environment: environment,
            has_current_pets: currentPets,
            experience: experience,
            status: 'pending'
          }
        ]);

      if (submitError) throw submitError;

      setStep(3); // Success step
    } catch (err: any) {
      console.error('Submission Error:', err);
      setError(err.message || "Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (step === 1) {
      if (!fullName.trim()) {
        setError("Please enter your full name to proceed.");
        return;
      }
      setError(null);
      setStep(2);
    } else if (step === 2) {
      if (!experience.trim()) {
        setError("Please tell us a bit about your experience.");
        return;
      }
      setError(null);
      submitApplication();
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      setError(null);
    } else {
      navigate(-1);
    }
  };

  if (step === 3) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-screen bg-background-light dark:bg-background-dark px-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="size-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-6 shadow-xl shadow-green-500/10">
          <span className="material-symbols-outlined text-[48px] filled-icon">check_circle</span>
        </div>
        <h2 className="text-2xl font-bold text-[#1c140d] dark:text-white mb-2">Application Sent!</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-[280px]">
          Thank you, <span className="font-bold text-primary">{fullName}</span>! Our team will review your application for a new friend and get back to you within 48 hours.
        </p>
        <button
          onClick={() => navigate('/')}
          className="w-full max-w-[240px] h-14 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 active:scale-[0.98] transition-all"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark">
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={prevStep}
            className="flex items-center justify-center rounded-xl h-10 w-10 bg-white dark:bg-zinc-800 shadow-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            aria-label="Go back"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">arrow_back_ios_new</span>
          </button>
          <h1 className="text-[#1c140d] dark:text-white text-lg font-bold">Adoption Form</h1>
          <div className="w-10" aria-hidden="true"></div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <p className="text-[#9c7349] dark:text-primary font-bold text-sm tracking-tight">Step {step} of 2</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
              {step === 1 ? 'Personal Information' : 'Experience & Lifestyle'}
            </p>
          </div>
          <div
            className="h-2 w-full bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden"
            role="progressbar"
            aria-label="Application progress"
            aria-valuenow={step}
            aria-valuemin={1}
            aria-valuemax={2}
          >
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${(step / 2) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 pb-24 relative overflow-y-auto no-scrollbar">
        <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden px-6" aria-hidden="true">
          <span className="material-symbols-outlined absolute top-10 right-10 text-primary/10 text-6xl">pets</span>
          <span className="material-symbols-outlined absolute top-60 left-4 text-primary/10 text-4xl transform rotate-45">pets</span>
          <span className="material-symbols-outlined absolute bottom-40 right-4 text-primary/10 text-5xl transform -rotate-12">pets</span>
        </div>

        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label htmlFor="full-name" className="text-sm font-bold text-[#1c140d] dark:text-gray-200 ml-1">
                  Full Name
                </label>
                <input
                  id="full-name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                  className="w-full h-14 px-4 rounded-xl border-none bg-white dark:bg-zinc-800 shadow-sm focus:ring-2 focus:ring-primary text-[#1c140d] dark:text-white placeholder:text-gray-400 transition-all"
                  placeholder="e.g. Alex Johnson"
                  type="text"
                  required
                />
              </div>

              <div className="space-y-3" role="radiogroup" aria-labelledby="env-label">
                <label id="env-label" className="text-sm font-bold text-[#1c140d] dark:text-gray-200 ml-1">
                  Living Environment
                </label>
                <div className="flex flex-wrap gap-3">
                  {[
                    { id: 'apartment', label: 'Apartment', icon: 'apartment' },
                    { id: 'house', label: 'House', icon: 'home' },
                    { id: 'farm', label: 'Farm', icon: 'agriculture' },
                  ].map((env) => (
                    <label
                      key={env.id}
                      className={`flex-1 cursor-pointer focus-within:ring-2 focus-within:ring-primary rounded-2xl transition-all`}
                    >
                      <input
                        type="radio"
                        name="environment"
                        className="sr-only"
                        checked={environment === env.id}
                        onChange={() => setEnvironment(env.id)}
                      />
                      <div className={`flex flex-col items-center justify-center gap-2 py-4 rounded-2xl bg-white dark:bg-zinc-800 border-2 shadow-sm transition-all h-full ${environment === env.id ? 'border-primary bg-primary/5' : 'border-transparent'}`}>
                        <span className={`material-symbols-outlined ${environment === env.id ? 'text-primary' : 'text-gray-500'}`} aria-hidden="true">{env.icon}</span>
                        <span className={`text-sm font-semibold ${environment === env.id ? 'text-primary' : 'text-[#5d4a37] dark:text-gray-300'}`}>{env.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <div className="flex items-center justify-between ml-1">
                  <label htmlFor="experience" className="text-sm font-bold text-[#1c140d] dark:text-gray-200">
                    Experience with Pets
                  </label>
                  <button
                    type="button"
                    onClick={handleAIRefine}
                    disabled={isRefining}
                    className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors disabled:opacity-50"
                  >
                    <span className={`material-symbols-outlined text-[16px] ${isRefining ? 'animate-spin' : ''}`}>
                      {isRefining ? 'refresh' : 'auto_fix'}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      {isRefining ? 'Refining...' : 'AI Enhance'}
                    </span>
                  </button>
                </div>
                <textarea
                  id="experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full p-4 rounded-xl border-none bg-white dark:bg-zinc-800 shadow-sm focus:ring-2 focus:ring-primary text-[#1c140d] dark:text-white placeholder:text-gray-400 resize-none min-h-[160px] transition-all"
                  placeholder="Tell us about your previous experience raising animals..."
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-white dark:bg-zinc-800 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary" aria-hidden="true">
                    <span className="material-symbols-outlined">pets</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-bold text-[#1c140d] dark:text-white" id="current-pets-label">Current Pets</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">Do you already have pets?</span>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    className="sr-only peer"
                    type="checkbox"
                    checked={currentPets}
                    onChange={() => setCurrentPets(!currentPets)}
                    role="switch"
                    aria-checked={currentPets}
                    aria-labelledby="current-pets-label"
                  />
                  <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-semibold animate-in fade-in slide-in-from-top-1">
              <span className="material-symbols-outlined text-sm">error</span>
              {error}
            </div>
          )}
        </form>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/95 dark:via-background-dark/95 to-transparent z-20">
        <button
          onClick={nextStep}
          disabled={isSubmitting}
          className="w-full h-14 bg-primary hover:bg-[#c4ad82] text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-primary/40 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          aria-label={step === 2 ? "Submit application" : "Proceed to the next step"}
        >
          {isSubmitting ? (
            <span className="material-symbols-outlined animate-spin">sync</span>
          ) : (
            <>
              {step === 2 ? 'Submit Application' : 'Next Step'}
              <span className="material-symbols-outlined" aria-hidden="true">
                {step === 2 ? 'send' : 'arrow_forward'}
              </span>
            </>
          )}
        </button>
        <div className="h-1.5 w-32 bg-gray-300 dark:bg-zinc-700 rounded-full mx-auto mt-6" aria-hidden="true"></div>
      </div>
    </div>
  );
};

export default AdoptionForm;
