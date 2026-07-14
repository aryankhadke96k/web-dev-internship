import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Trash2 } from 'lucide-react';

const LANGUAGE_OPTIONS = ['English', 'Marathi', 'Hindi', 'Spanish', 'German', 'French'];
const HOBBIES_OPTIONS = ['Coding', 'Reading', 'Gaming', 'Music', 'Traveling', 'Photography', 'Sports'];
const INTERESTS_OPTIONS = ['Open Source', 'Web Development', 'Machine Learning', 'Cyber Security', 'DevOps', 'Mobile Apps'];
const NOTIF_OPTIONS = ['Email Alerts', 'SMS Notifications', 'WhatsApp Updates', 'Weekly Newsletter'];

export default function Step4Preferences({ data, onNext, onPrev }) {
    const [coverFile, setCoverFile] = useState(data.coverImageInfo || null);
    const [docFiles, setDocFiles] = useState(data.supportingDocsInfo || []);

    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        defaultValues: {
            ...data,
            knownLanguages: data.knownLanguages || [],
            hobbies: data.hobbies || [],
            interests: data.interests || [],
            notificationPreference: data.notificationPreference || [],
            expectedSalary: data.expectedSalary || 600000
        }
    });

    const salaryVal = watch('expectedSalary');
    const signatureVal = watch('digitalSignature');

    const handleCoverChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                alert('Only image files are allowed for cover image');
                return;
            }
            setCoverFile({ name: file.name, size: (file.size / 1024).toFixed(0) + ' KB' });
        }
    };

    const handleDocsChange = (e) => {
        const files = Array.from(e.target.files);
        const pdfFiles = [];
        for (const file of files) {
            if (file.type !== 'application/pdf') {
                alert(`${file.name} is not a PDF`);
                continue;
            }
            pdfFiles.push({ name: file.name, size: (file.size / 1024).toFixed(0) + ' KB' });
        }
        setDocFiles(prev => [...prev, ...pdfFiles]);
    };

    const removeDoc = (idx) => {
        setDocFiles(prev => prev.filter((_, i) => i !== idx));
    };

    const onSubmit = (formData) => {
        onNext({
            ...formData,
            coverImageInfo: coverFile,
            supportingDocsInfo: docFiles
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="step-form-layout-inner">
            <div className="step-header-card">
                <div className="icon-badge-user">⚙️</div>
                <div>
                    <h3>Preferences & Additional Info</h3>
                    <p>Configure your preferences, reference contacts, and declarations.</p>
                </div>
            </div>

            <div className="inputs-flex-grid">
                
                {/* 1. Preferred Job Role */}
                <div className="input-field-group">
                    <label className="input-label">Preferred Job Role <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.preferredJobRole ? 'ctrl-err' : ''}`}
                        {...register('preferredJobRole', { required: 'Preferred job role is required' })}
                    >
                        <option value="">Select role</option>
                        {['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'UI/UX Designer', 'DevOps Engineer', 'Mobile App Developer'].map(r => (
                            <option key={r} value={r}>{r}</option>
                        ))}
                    </select>
                    {errors.preferredJobRole && <span className="err-msg">{errors.preferredJobRole.message}</span>}
                </div>

                {/* 2. Preferred Work Mode */}
                <div className="input-field-group">
                    <label className="input-label">Preferred Work Mode <span className="req">*</span></label>
                    <div className="radio-group-flex">
                        {['Remote', 'Hybrid', 'Onsite'].map(mode => (
                            <label key={mode} className="radio-opt-lbl">
                                <input 
                                    type="radio" 
                                    value={mode} 
                                    {...register('preferredWorkMode', { required: 'Work mode is required' })}
                                />
                                <span className="radio-custom-txt">{mode}</span>
                            </label>
                        ))}
                    </div>
                    {errors.preferredWorkMode && <span className="err-msg">{errors.preferredWorkMode.message}</span>}
                </div>

                {/* 3. Expected Salary */}
                <div className="input-field-group">
                    <label className="input-label">Expected Salary (Annual): <strong>₹{(salaryVal / 100000).toFixed(1)} Lakhs</strong> <span className="req">*</span></label>
                    <input 
                        type="range" 
                        min="200000" 
                        max="2500000" 
                        step="50000"
                        className="range-slider-ctrl"
                        {...register('expectedSalary')}
                    />
                </div>

                {/* 4. Available From */}
                <div className="input-field-group">
                    <label className="input-label">Available From <span className="req">*</span></label>
                    <input 
                        type="date" 
                        className={`input-ctrl ${errors.availableFrom ? 'ctrl-err' : ''}`}
                        {...register('availableFrom', { required: 'Availability date is required' })}
                    />
                    {errors.availableFrom && <span className="err-msg">{errors.availableFrom.message}</span>}
                </div>

                {/* 5. Willing to Relocate */}
                <div className="input-field-group">
                    <label className="input-label">Willing to Relocate? <span className="req">*</span></label>
                    <div className="radio-group-flex">
                        {['Yes', 'No'].map(opt => (
                            <label key={opt} className="radio-opt-lbl">
                                <input 
                                    type="radio" 
                                    value={opt} 
                                    {...register('willingToRelocate', { required: 'Relocation preference is required' })}
                                />
                                <span className="radio-custom-txt">{opt}</span>
                            </label>
                        ))}
                    </div>
                    {errors.willingToRelocate && <span className="err-msg">{errors.willingToRelocate.message}</span>}
                </div>

                {/* 11. Theme Preference */}
                <div className="input-field-group">
                    <label className="input-label">Theme Preference <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.themePreference ? 'ctrl-err' : ''}`}
                        {...register('themePreference', { required: 'Theme preference is required' })}
                    >
                        <option value="">Select theme</option>
                        {['Light Mode', 'Dark Mode', 'System Default'].map(t => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                    {errors.themePreference && <span className="err-msg">{errors.themePreference.message}</span>}
                </div>

                {/* 9. Portfolio Cover Image */}
                <div className="input-field-group">
                    <label className="input-label">Portfolio Cover Image</label>
                    <div className="file-uploader-box">
                        <input 
                            type="file" 
                            id="cover-upload-ctrl"
                            accept="image/*"
                            onChange={handleCoverChange}
                            style={{ display: 'none' }}
                        />
                        <label htmlFor="cover-upload-ctrl" className="file-upload-trigger">
                            Upload Cover (Image only)
                        </label>
                        {coverFile && (
                            <div className="uploaded-file-row">
                                <span className="file-name-txt">{coverFile.name} ({coverFile.size})</span>
                                <button type="button" className="trash-btn" onClick={() => setCoverFile(null)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* 10. Supporting Documents */}
                <div className="input-field-group">
                    <label className="input-label">Supporting Documents</label>
                    <div className="file-uploader-box">
                        <input 
                            type="file" 
                            id="docs-upload-ctrl"
                            accept=".pdf"
                            multiple
                            onChange={handleDocsChange}
                            style={{ display: 'none' }}
                        />
                        <label htmlFor="docs-upload-ctrl" className="file-upload-trigger">
                            Upload PDFs (Multiple)
                        </label>
                        <div className="certificates-wrap-list">
                            {docFiles.map((doc, idx) => (
                                <div key={idx} className="uploaded-file-row small-row">
                                    <span className="file-name-txt">{doc.name} ({doc.size})</span>
                                    <button type="button" className="trash-btn" onClick={() => removeDoc(idx)}>
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 13. Reference Name */}
                <div className="input-field-group">
                    <label className="input-label">Reference Name <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter reference name"
                        className={`input-ctrl ${errors.referenceName ? 'ctrl-err' : ''}`}
                        {...register('referenceName', { required: 'Reference name is required' })}
                    />
                    {errors.referenceName && <span className="err-msg">{errors.referenceName.message}</span>}
                </div>

                {/* 14. Reference Contact */}
                <div className="input-field-group">
                    <label className="input-label">Reference Contact <span className="req">*</span></label>
                    <input 
                        type="tel" 
                        placeholder="Enter reference mobile number"
                        className={`input-ctrl ${errors.referencePhone ? 'ctrl-err' : ''}`}
                        {...register('referencePhone', { 
                            required: 'Reference phone is required',
                            pattern: { value: /^[6-9]\d{9}$/, message: 'Must be a 10 digit number' }
                        })}
                    />
                    {errors.referencePhone && <span className="err-msg">{errors.referencePhone.message}</span>}
                </div>

                {/* 15. Reference Email */}
                <div className="input-field-group">
                    <label className="input-label">Reference Email <span className="req">*</span></label>
                    <input 
                        type="email" 
                        placeholder="reference@example.com"
                        className={`input-ctrl ${errors.referenceEmail ? 'ctrl-err' : ''}`}
                        {...register('referenceEmail', { 
                            required: 'Reference email is required',
                            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' }
                        })}
                    />
                    {errors.referenceEmail && <span className="err-msg">{errors.referenceEmail.message}</span>}
                </div>

                {/* 20. Digital Signature (Text Signature in cursive font) */}
                <div className="input-field-group">
                    <label className="input-label">Digital Signature (Type your name) <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Type your name to sign"
                        className={`input-ctrl ${errors.digitalSignature ? 'ctrl-err' : ''}`}
                        {...register('digitalSignature', { required: 'Digital signature is required' })}
                    />
                    {signatureVal && (
                        <div className="signature-font-preview">
                            {signatureVal}
                        </div>
                    )}
                    {errors.digitalSignature && <span className="err-msg">{errors.digitalSignature.message}</span>}
                </div>

                {/* 6. Known Languages (Select Min 2) */}
                <div className="input-field-group full-width-field checklist-section">
                    <label className="input-label">Known Languages (Select Min 2) <span className="req">*</span></label>
                    <div className="checkbox-options-grid">
                        {LANGUAGE_OPTIONS.map(lang => (
                            <label key={lang} className="chk-option-lbl">
                                <input 
                                    type="checkbox" 
                                    value={lang}
                                    {...register('knownLanguages', {
                                        validate: arr => arr.length >= 2 || 'Select at least 2 languages'
                                    })}
                                />
                                <span>{lang}</span>
                            </label>
                        ))}
                    </div>
                    {errors.knownLanguages && <span className="err-msg">{errors.knownLanguages.message}</span>}
                </div>

                {/* 7. Hobbies (Select Min 2) */}
                <div className="input-field-group full-width-field checklist-section">
                    <label className="input-label">Hobbies (Select Min 2) <span className="req">*</span></label>
                    <div className="checkbox-options-grid">
                        {HOBBIES_OPTIONS.map(h => (
                            <label key={h} className="chk-option-lbl">
                                <input 
                                    type="checkbox" 
                                    value={h}
                                    {...register('hobbies', {
                                        validate: arr => arr.length >= 2 || 'Select at least 2 hobbies'
                                    })}
                                />
                                <span>{h}</span>
                            </label>
                        ))}
                    </div>
                    {errors.hobbies && <span className="err-msg">{errors.hobbies.message}</span>}
                </div>

                {/* 8. Interests (Select Min 3) */}
                <div className="input-field-group full-width-field checklist-section">
                    <label className="input-label">Interests (Select Min 3) <span className="req">*</span></label>
                    <div className="checkbox-options-grid">
                        {INTERESTS_OPTIONS.map(i => (
                            <label key={i} className="chk-option-lbl">
                                <input 
                                    type="checkbox" 
                                    value={i}
                                    {...register('interests', {
                                        validate: arr => arr.length >= 3 || 'Select at least 3 interests'
                                    })}
                                />
                                <span>{i}</span>
                            </label>
                        ))}
                    </div>
                    {errors.interests && <span className="err-msg">{errors.interests.message}</span>}
                </div>

                {/* 12. Notification Preference (Select Min 1) */}
                <div className="input-field-group full-width-field checklist-section">
                    <label className="input-label">Notification Channels (Select Min 1) <span className="req">*</span></label>
                    <div className="checkbox-options-grid">
                        {NOTIF_OPTIONS.map(ch => (
                            <label key={ch} className="chk-option-lbl">
                                <input 
                                    type="checkbox" 
                                    value={ch}
                                    {...register('notificationPreference', {
                                        validate: arr => arr.length >= 1 || 'Select at least 1 channel'
                                    })}
                                />
                                <span>{ch}</span>
                            </label>
                        ))}
                    </div>
                    {errors.notificationPreference && <span className="err-msg">{errors.notificationPreference.message}</span>}
                </div>

                {/* 16. Feedback */}
                <div className="input-field-group full-width-field">
                    <label className="input-label">Feedback <span className="req">*</span></label>
                    <textarea 
                        placeholder="Write your feedback here (20-300 characters)..."
                        rows={3}
                        className={`textarea-ctrl ${errors.feedback ? 'ctrl-err' : ''}`}
                        {...register('feedback', {
                            required: 'Feedback is required',
                            minLength: { value: 20, message: 'Minimum 20 characters' },
                            maxLength: { value: 300, message: 'Maximum 300 characters' }
                        })}
                    />
                    {errors.feedback && <span className="err-msg">{errors.feedback.message}</span>}
                </div>

            </div>

            {/* 17. Terms & Conditions and 18. Privacy Policy Checkboxes */}
            <div className="declaration-checkbox-group-wrapper">
                <div className="checkbox-row-container">
                    <label className="checkbox-wrap-lbl">
                        <input 
                            type="checkbox" 
                            className="checkbox-ctrl"
                            {...register('termsAccepted', { required: 'You must accept the terms & conditions' })}
                        />
                        <span className="checkbox-custom-txt">
                            I accept the Terms and Conditions of service. <span className="req">*</span>
                        </span>
                    </label>
                    {errors.termsAccepted && <span className="err-msg block-err">{errors.termsAccepted.message}</span>}
                </div>

                <div className="checkbox-row-container">
                    <label className="checkbox-wrap-lbl">
                        <input 
                            type="checkbox" 
                            className="checkbox-ctrl"
                            {...register('privacyAccepted', { required: 'You must accept the privacy policy' })}
                        />
                        <span className="checkbox-custom-txt">
                            I accept the Privacy Policy and consent to cookies. <span className="req">*</span>
                        </span>
                    </label>
                    {errors.privacyAccepted && <span className="err-msg block-err">{errors.privacyAccepted.message}</span>}
                </div>

                {/* 19. Subscribe Newsletter */}
                <div className="checkbox-row-container">
                    <label className="checkbox-wrap-lbl">
                        <input 
                            type="checkbox" 
                            className="checkbox-ctrl"
                            {...register('newsletterSubscribed')}
                        />
                        <span className="checkbox-custom-txt">
                            Subscribe to weekly tech updates and internship news. (Optional)
                        </span>
                    </label>
                </div>
            </div>

            <div className="step-actions-footer">
                <button type="button" onClick={onPrev} className="btn-cancel">← Previous</button>
                <button type="submit" className="btn-next">Next Step →</button>
            </div>
        </form>
    );
}
