import React, { useState } from 'react';
import Step1PersonalInfo from './components/Step1PersonalInfo';
import Step2AddressContact from './components/Step2AddressContact';
import Step3EducationSkills from './components/Step3EducationSkills';
import Step4Preferences from './components/Step4Preferences';
import Step5ReviewSubmit from './components/Step5ReviewSubmit';
import { ShieldCheck, HelpCircle, Check, Award, Layout, RefreshCw } from 'lucide-react';

const INITIAL_STATE = {
    // Step 1: Personal Info
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    dob: '',
    gender: '',
    bloodGroup: '',
    mobileNumber: '',
    alternateNumber: '',
    aadharNumber: '',
    panNumber: '',
    nationality: '',
    maritalStatus: '',
    bio: '',
    favoriteColor: '#6c63ff',
    website: '',
    linkedinProfile: '',
    declaration: false,
    profilePhotoInfo: null,

    // Step 2: Address & Contact
    address1: '',
    address2: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    emergencyName: '',
    relationship: '',
    emergencyPhone: '',
    landmark: '',
    officeEmail: '',
    officePhone: '',
    currentLocation: '',
    preferredContact: '',
    preferredTime: '',
    whatsappNumber: '',
    telegramUsername: '',
    twitterProfile: '',
    instagramProfile: '',
    receiveNotifications: false,

    // Step 3: Education & Skills
    highestQualification: '',
    collegeName: '',
    universityName: '',
    branch: '',
    currentSemester: '',
    rollNumber: '',
    enrollmentNumber: '',
    cgpa: '',
    percentage: '',
    passingYear: '',
    skills: [],
    programmingLanguages: [],
    frameworks: [],
    projectsCompleted: '',
    githubProfile: '',
    resumeFileInfo: null,
    certificatesInfo: [],
    portfolio: '',
    experienceLevel: '',
    achievements: '',

    // Step 4: Preferences & Signature
    preferredJobRole: '',
    preferredWorkMode: '',
    expectedSalary: 600000,
    availableFrom: '',
    willingToRelocate: '',
    knownLanguages: [],
    hobbies: [],
    interests: [],
    coverImageInfo: null,
    supportingDocsInfo: [],
    themePreference: '',
    notificationPreference: [],
    referenceName: '',
    referencePhone: '',
    referenceEmail: '',
    feedback: '',
    termsAccepted: false,
    privacyAccepted: false,
    newsletterSubscribed: false,
    digitalSignature: ''
};

export default function App() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState(INITIAL_STATE);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleNext = (stepData) => {
        setFormData(prev => ({ ...prev, ...stepData }));
        setStep(prev => prev + 1);
    };

    const handlePrev = (stepData) => {
        if (stepData) {
            setFormData(prev => ({ ...prev, ...stepData }));
        }
        setStep(prev => prev - 1);
    };

    const handleJumpToStep = (targetStep) => {
        if (targetStep >= 1 && targetStep <= 5) {
            setStep(targetStep);
        }
    };

    const handleFinalSubmit = () => {
        setIsSubmitted(true);
    };

    const handleResetForm = () => {
        setFormData(INITIAL_STATE);
        setStep(1);
        setIsSubmitted(false);
    };

    const stepsList = [
        { num: 1, title: 'Personal Information', desc: 'Basic details about you' },
        { num: 2, title: 'Address & Contact', desc: 'Your address and contact' },
        { num: 3, title: 'Education & Skills', desc: 'Your academic background' },
        { num: 4, title: 'Preferences', desc: 'Job role & work mode' },
        { num: 5, title: 'Review & Submit', desc: 'Review and submit details' }
    ];

    const progressPercent = step * 20;

    return (
        <div className="layout-root-container">
            {/* Sidebar Left */}
            <aside className="app-sidebar-left">
                <div className="brand-header-flex">
                    <span className="brand-logo-badge">👤</span>
                    <h2>MyProfile</h2>
                </div>

                <nav className="sidebar-stepper">
                    {stepsList.map(s => {
                        const isActive = step === s.num;
                        const isCompleted = step > s.num;
                        return (
                            <div 
                                key={s.num} 
                                className={`stepper-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                                onClick={() => step > s.num && handleJumpToStep(s.num)}
                                style={{ cursor: isCompleted ? 'pointer' : 'default' }}
                            >
                                <div className="step-circle">
                                    {isCompleted ? <Check size={16} /> : s.num}
                                </div>
                                <div className="step-metadata">
                                    <span className="meta-title">{s.title}</span>
                                    <span className="meta-desc">{s.desc}</span>
                                </div>
                            </div>
                        );
                    })}
                </nav>

                <div className="sidebar-support-card">
                    <div className="support-icon">📞</div>
                    <h5>Need Help?</h5>
                    <p>If you face any issues, feel free to contact our support team.</p>
                    <a href="mailto:support@sairandive.dev" className="btn-support">Contact Support</a>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="app-main-panel">
                {!isSubmitted ? (
                    <>
                        {/* Title and Top Progress */}
                        <div className="main-header-row">
                            <div>
                                <h2>Create Your Account 👋</h2>
                                <p className="subtitle-txt">Complete all the steps to set up your profile</p>
                            </div>
                            <div className="top-progress-widget">
                                <div className="progress-labels">
                                    <span>Step {step} of 5</span>
                                    <span>{progressPercent}%</span>
                                </div>
                                <div className="progress-bar-track">
                                    <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
                                </div>
                            </div>
                        </div>

                        {/* Centered card and Right side widgets */}
                        <div className="main-body-cols-grid">
                            
                            {/* Card Content Form */}
                            <div className="form-card-container">
                                {step === 1 && (
                                    <Step1PersonalInfo 
                                        data={formData} 
                                        onNext={handleNext} 
                                        onCancel={handleResetForm} 
                                    />
                                )}
                                {step === 2 && (
                                    <Step2AddressContact 
                                        data={formData} 
                                        onNext={handleNext} 
                                        onPrev={handlePrev} 
                                    />
                                )}
                                {step === 3 && (
                                    <Step3EducationSkills 
                                        data={formData} 
                                        onNext={handleNext} 
                                        onPrev={handlePrev} 
                                    />
                                )}
                                {step === 4 && (
                                    <Step4Preferences 
                                        data={formData} 
                                        onNext={handleNext} 
                                        onPrev={handlePrev} 
                                    />
                                )}
                                {step === 5 && (
                                    <Step5ReviewSubmit 
                                        data={formData} 
                                        onPrev={handlePrev} 
                                        onSubmit={handleFinalSubmit}
                                        onJumpToStep={handleJumpToStep}
                                        onReset={handleResetForm}
                                    />
                                )}
                            </div>

                            {/* Right Side Widgets (Static/Guides) */}
                            <div className="right-widgets-stack">
                                {/* Safe Card */}
                                <div className="widget-card safe-card">
                                    <ShieldCheck size={28} className="shield-icon" />
                                    <h4>Your Data is Safe</h4>
                                    <p>We value your privacy. Your information is secure and will never be shared.</p>
                                </div>

                                {/* Tips Card */}
                                <div className="widget-card tips-card">
                                    <h4>Tips</h4>
                                    <ul>
                                        <li>Use a strong password</li>
                                        <li>Enter valid information</li>
                                        <li>All fields marked with <span className="req">*</span> are required</li>
                                    </ul>
                                    <div className="svg-illustration-mock">
                                        <div className="mock-graphic-lock">🔒</div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </>
                ) : (
                    /* Submission Success Screen */
                    <div className="success-submission-card">
                        <div className="success-badge-glow">🎉</div>
                        <h2>Application Submitted!</h2>
                        <p>Thank you, <strong>{formData.fullName}</strong>. Your profile setup is complete and all 80 fields have been validated and recorded.</p>
                        
                        <div className="state-inspect-container-success">
                            <h5>Form State Committed:</h5>
                            <pre>
                                <code>{JSON.stringify({
                                    personalInfo: {
                                        fullName: formData.fullName,
                                        username: formData.username,
                                        email: formData.email,
                                        dob: formData.dob,
                                        gender: formData.gender,
                                        aadharNumber: formData.aadharNumber,
                                        panNumber: formData.panNumber,
                                    },
                                    address: {
                                        city: formData.city,
                                        state: formData.state,
                                        pincode: formData.pincode
                                    },
                                    education: {
                                        highestQualification: formData.highestQualification,
                                        collegeName: formData.collegeName,
                                        cgpa: formData.cgpa,
                                        skillsSelected: formData.skills
                                    },
                                    preferences: {
                                        preferredJobRole: formData.preferredJobRole,
                                        expectedSalary: formData.expectedSalary,
                                        digitalSignature: formData.digitalSignature
                                    }
                                }, null, 2)}</code>
                            </pre>
                        </div>

                        <button onClick={handleResetForm} className="btn-reset-after-success">
                            <RefreshCw size={16} /> Register Another Account
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
