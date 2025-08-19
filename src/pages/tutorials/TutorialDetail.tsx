import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, Loader2Icon, MapPinIcon } from 'lucide-react';
import { supabase } from '../../utils/supabase';

// Interface for tutorial step data from Supabase
interface TutorialStep {
  id: number;
  tutorial_id: number;
  step_number: number;
  step_title: string;
  step_description: string;
  step_image_url: string;
}

// Interface for tutorial data from Supabase
interface Tutorial {
  id: number;
  title: string;
  description: string;
  country: string;
  main_url: string;
  steps?: TutorialStep[];
}

export function TutorialDetail() {
  const { tutorialId } = useParams();
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch tutorial and its steps from Supabase
  useEffect(() => {
    const fetchTutorial = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!tutorialId) return;

        // Fetch tutorial details
        const { data: tutorialData, error: tutorialError } = await supabase
          .from('tutorials')
          .select('id, title, description, main_url, country')
          .eq('id', tutorialId)
          .single();

        if (tutorialError) {
          console.error('Supabase error:', tutorialError);
          throw new Error(tutorialError.message);
        }

        if (!tutorialData) {
          throw new Error('Tutorial not found');
        }

                 // Fetch tutorial steps from tutorial_steps table
         console.log('Fetching steps for tutorial ID:', tutorialId);
         const { data: stepsData, error: stepsError } = await supabase
           .from('tutorial_steps')
           .select('id, tutorial_id, step_number, step_title, step_description, step_image_url')
           .eq('tutorial_id', tutorialId)
           .order('step_number', { ascending: true });

         if (stepsError) {
           console.error('Error fetching steps:', stepsError);
         } else {
           console.log('Steps fetched successfully:', stepsData);
         }

        const tutorialWithSteps: Tutorial = {
          ...tutorialData,
          steps: stepsData || []
        };

        setTutorial(tutorialWithSteps);
      } catch (err) {
        console.error('Error fetching tutorial:', err);
        setError('Failed to load tutorial. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchTutorial();
  }, [tutorialId]);

  const nextStep = () => {
    if (tutorial?.steps && currentStep < tutorial.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepIndex: number) => {
    if (tutorial?.steps && stepIndex >= 0 && stepIndex < tutorial.steps.length) {
      setCurrentStep(stepIndex);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1B1537] to-[#0F0B1F]">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Loader2Icon className="h-12 w-12 text-[#EA3A70] animate-spin mx-auto mb-4" />
            <p className="text-gray-300 text-lg">Loading tutorial...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error state
  if (error || !tutorial) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1B1537] to-[#0F0B1F]">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center max-w-md mx-auto px-4">
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-6">
              <p className="text-red-400 text-lg mb-4">Error Loading Tutorial</p>
              <p className="text-gray-300 text-sm mb-4">{error || 'Tutorial not found'}</p>
              <Link 
                to="/tutorials/new-tutorial"
                className="inline-block px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors"
              >
                Back to Tutorials
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const currentStepData = tutorial.steps?.[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F0B1F] via-[#1B1537] to-[#0F0B1F]">
      <Header />
      
      {/* Tutorial Header */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B1537] to-[#0F0B1F]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center mb-6">
            <Link 
              to="/tutorials/new-tutorial"
              className="inline-flex items-center text-[#EA3A70] hover:text-[#EA3A70]/80 transition-colors mr-4"
            >
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Back to Tutorials
            </Link>
          </div>
          
          <div className="max-w-4xl">
            <div className="flex items-center mb-4">
              <div className="flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#EA3A70]/20 text-[#EA3A70] mr-4">
                <MapPinIcon className="h-4 w-4 mr-2" />
                {tutorial.country}
              </div>
              <span className="text-gray-400 text-sm">
                {tutorial.steps ? `${tutorial.steps.length} steps` : 'No steps available'}
              </span>
            </div>
            
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-4 text-white">
              {tutorial.title}
            </h1>
            
            <p className="text-xl text-gray-300 mb-8">
              {tutorial.description}
            </p>
          </div>
        </div>
      </section>

      {/* Progress Bar */}
      {tutorial.steps && tutorial.steps.length > 0 && (
        <section className="py-8 border-b border-[#2D2755]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-300 text-sm">
                Step {currentStep + 1} of {tutorial.steps.length}
              </span>
              <span className="text-gray-400 text-sm">
                {Math.round(((currentStep + 1) / tutorial.steps.length) * 100)}% Complete
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-[#2D2755] rounded-full h-2">
              <div 
                className="bg-[#EA3A70] h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / tutorial.steps.length) * 100}%` }}
              ></div>
            </div>

            {/* Step Navigation */}
            <div className="flex flex-wrap gap-2 mt-4">
              {tutorial.steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => goToStep(index)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    index === currentStep
                      ? 'bg-[#EA3A70] text-white'
                      : index < currentStep
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-[#2D2755]/50 text-gray-400 border border-[#2D2755]'
                  }`}
                >
                  {index < currentStep ? (
                    <CheckIcon className="h-3 w-3 inline mr-1" />
                  ) : null}
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Current Step Content */}
      {currentStepData ? (
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#1B1537]/80 backdrop-blur-sm rounded-xl overflow-hidden border border-[#2D2755] shadow-lg shadow-[#0F0B1F]/50">
              {/* Step Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={currentStepData.step_image_url} 
                  alt={currentStepData.step_title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B1F] to-transparent opacity-60"></div>
                
                {/* Step Number Badge */}
                <div className="absolute top-4 left-4 flex items-center justify-center w-12 h-12 rounded-full bg-[#EA3A70] text-white text-lg font-bold">
                  {currentStepData.step_number}
                </div>
              </div>

              {/* Step Content */}
              <div className="p-8">
                <h2 className="text-3xl font-bold text-white mb-6">
                  {currentStepData.step_title}
                </h2>
                
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {currentStepData.step_description}
                  </p>
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-12">
                  <button
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className={`inline-flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                      currentStep === 0
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : 'bg-[#2D2755] text-white hover:bg-[#2D2755]/80'
                    }`}
                  >
                    <ArrowLeftIcon className="h-5 w-5 mr-2" />
                    Previous Step
                  </button>

                  <button
                    onClick={nextStep}
                    disabled={!tutorial.steps || currentStep === tutorial.steps.length - 1}
                    className={`inline-flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                      !tutorial.steps || currentStep === tutorial.steps.length - 1
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : 'bg-[#EA3A70] text-white hover:bg-[#EA3A70]/90'
                    }`}
                  >
                    Next Step
                    <ArrowRightIcon className="h-5 w-5 ml-2" />
                  </button>
                </div>

                {/* Completion Message */}
                {tutorial.steps && currentStep === tutorial.steps.length - 1 && (
                  <div className="mt-8 p-6 bg-green-500/20 border border-green-500/30 rounded-lg text-center">
                    <CheckIcon className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-green-400 mb-2">Tutorial Complete!</h3>
                    <p className="text-green-300 mb-4">
                      Congratulations! You've completed "{tutorial.title}".
                    </p>
                    <Link 
                      to="/tutorials/new-tutorial"
                      className="inline-flex items-center px-6 py-3 bg-green-500 text-white font-medium rounded-lg hover:bg-green-500/90 transition-colors"
                    >
                      Explore More Tutorials
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-[#1B1537]/80 backdrop-blur-sm rounded-xl border border-[#2D2755] p-12">
              <h2 className="text-2xl font-semibold text-gray-300 mb-4">No Steps Available</h2>
              <p className="text-gray-500 mb-8">
                This tutorial doesn't have any steps yet. Please check back later or contact support.
              </p>
              <Link 
                to="/tutorials/new-tutorial"
                className="inline-flex items-center px-6 py-3 bg-[#EA3A70] text-white font-medium rounded-lg hover:bg-[#EA3A70]/90 transition-colors"
              >
                Back to Tutorials
              </Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
