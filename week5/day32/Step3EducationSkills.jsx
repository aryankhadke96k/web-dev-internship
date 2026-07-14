import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Trash2 } from 'lucide-react';

const SKILLS_OPTIONS = ['React', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'Python', 'Java', 'SQL', 'Git'];
const LANG_OPTIONS = ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Golang', 'Ruby'];
const FRAMEWORK_OPTIONS = ['React', 'Express.js', 'Django', 'Spring Boot', 'Next.js', 'Vue.js'];

export default function Step3EducationSkills({ data, onNext, onPrev }) {
    const [resumeFile, setResumeFile] = useState(data.resumeFileInfo || null);
    const [certificateFiles, setCertificateFiles] = useState(data.certificatesInfo || []);

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            ...data,
            skills: data.skills || [],
            programmingLanguages: data.programmingLanguages || [],
            frameworks: data.frameworks || []
        }
    });

    const handleResumeChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('Resume exceeds 5MB limit');
                return;
            }
            if (file.type !== 'application/pdf') {
                alert('Only PDF files are allowed');
                return;
            }
            setResumeFile({ name: file.name, size: (file.size / (1024 * 1024)).toFixed(2) + ' MB' });
        }
    };

    const handleCertificatesChange = (e) => {
        const files = Array.from(e.target.files);
        const validFiles = [];
        for (const file of files) {
            if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
                alert(`File ${file.name} is not allowed (PDF/JPG/PNG only)`);
                continue;
            }
            validFiles.push({ name: file.name, size: (file.size / 1024).toFixed(0) + ' KB' });
        }
        setCertificateFiles(prev => [...prev, ...validFiles]);
    };

    const removeCertificate = (idx) => {
        setCertificateFiles(prev => prev.filter((_, i) => i !== idx));
    };

    const onSubmit = (formData) => {
        onNext({
            ...formData,
            resumeFileInfo: resumeFile,
            certificatesInfo: certificateFiles
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="step-form-layout-inner">
            <div className="step-header-card">
                <div className="icon-badge-user">🎓</div>
                <div>
                    <h3>Education & Skills</h3>
                    <p>Provide details of your educational background and tech skills.</p>
                </div>
            </div>

            <div className="inputs-flex-grid">
                
                {/* 1. Highest Qualification */}
                <div className="input-field-group">
                    <label className="input-label">Highest Qualification <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.highestQualification ? 'ctrl-err' : ''}`}
                        {...register('highestQualification', { required: 'Please select qualification' })}
                    >
                        <option value="">Select qualification</option>
                        {['10th Std', '12th Std', 'Diploma in Engineering', 'Bachelor of Technology (B.Tech)', 'Bachelor of Engineering (B.E)', 'Master of Technology (M.Tech)'].map(q => (
                            <option key={q} value={q}>{q}</option>
                        ))}
                    </select>
                    {errors.highestQualification && <span className="err-msg">{errors.highestQualification.message}</span>}
                </div>

                {/* 2. College Name */}
                <div className="input-field-group">
                    <label className="input-label">College Name <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter college name"
                        className={`input-ctrl ${errors.collegeName ? 'ctrl-err' : ''}`}
                        {...register('collegeName', { required: 'College name is required' })}
                    />
                    {errors.collegeName && <span className="err-msg">{errors.collegeName.message}</span>}
                </div>

                {/* 3. University Name */}
                <div className="input-field-group">
                    <label className="input-label">University Board/Name <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter university or board name"
                        className={`input-ctrl ${errors.universityName ? 'ctrl-err' : ''}`}
                        {...register('universityName', { required: 'University is required' })}
                    />
                    {errors.universityName && <span className="err-msg">{errors.universityName.message}</span>}
                </div>

                {/* 4. Branch */}
                <div className="input-field-group">
                    <label className="input-label">Branch <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter branch / specialization"
                        className={`input-ctrl ${errors.branch ? 'ctrl-err' : ''}`}
                        {...register('branch', { required: 'Branch is required' })}
                    />
                    {errors.branch && <span className="err-msg">{errors.branch.message}</span>}
                </div>

                {/* 5. Current Semester */}
                <div className="input-field-group">
                    <label className="input-label">Current Semester <span className="req">*</span></label>
                    <input 
                        type="number" 
                        placeholder="Semester (e.g. 6)"
                        className={`input-ctrl ${errors.currentSemester ? 'ctrl-err' : ''}`}
                        {...register('currentSemester', { 
                            required: 'Current semester required',
                            min: { value: 1, message: 'Semester must be 1-8' },
                            max: { value: 8, message: 'Semester must be 1-8' }
                        })}
                    />
                    {errors.currentSemester && <span className="err-msg">{errors.currentSemester.message}</span>}
                </div>

                {/* 6. Roll Number */}
                <div className="input-field-group">
                    <label className="input-label">Roll Number <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter roll number"
                        className={`input-ctrl ${errors.rollNumber ? 'ctrl-err' : ''}`}
                        {...register('rollNumber', { required: 'Roll number is required' })}
                    />
                    {errors.rollNumber && <span className="err-msg">{errors.rollNumber.message}</span>}
                </div>

                {/* 7. Enrollment Number */}
                <div className="input-field-group">
                    <label className="input-label">Enrollment Number <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter enrollment number"
                        className={`input-ctrl ${errors.enrollmentNumber ? 'ctrl-err' : ''}`}
                        {...register('enrollmentNumber', { required: 'Enrollment number is required' })}
                    />
                    {errors.enrollmentNumber && <span className="err-msg">{errors.enrollmentNumber.message}</span>}
                </div>

                {/* 8. CGPA */}
                <div className="input-field-group">
                    <label className="input-label">CGPA <span className="req">*</span></label>
                    <input 
                        type="number" 
                        step="0.01"
                        placeholder="CGPA (e.g. 9.20)"
                        className={`input-ctrl ${errors.cgpa ? 'ctrl-err' : ''}`}
                        {...register('cgpa', { 
                            required: 'CGPA is required',
                            min: { value: 0, message: 'CGPA must be 0-10' },
                            max: { value: 10, message: 'CGPA must be 0-10' }
                        })}
                    />
                    {errors.cgpa && <span className="err-msg">{errors.cgpa.message}</span>}
                </div>

                {/* 9. Percentage */}
                <div className="input-field-group">
                    <label className="input-label">Percentage <span className="req">*</span></label>
                    <input 
                        type="number" 
                        step="0.01"
                        placeholder="Percentage (e.g. 90.5)"
                        className={`input-ctrl ${errors.percentage ? 'ctrl-err' : ''}`}
                        {...register('percentage', { 
                            required: 'Percentage is required',
                            min: { value: 0, message: 'Must be 0-100' },
                            max: { value: 100, message: 'Must be 0-100' }
                        })}
                    />
                    {errors.percentage && <span className="err-msg">{errors.percentage.message}</span>}
                </div>

                {/* 10. Passing Year */}
                <div className="input-field-group">
                    <label className="input-label">Passing Year <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.passingYear ? 'ctrl-err' : ''}`}
                        {...register('passingYear', { required: 'Passing year required' })}
                    >
                        <option value="">Select passing year</option>
                        {['2022', '2023', '2024', '2025', '2026', '2027', '2028'].map(y => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                    {errors.passingYear && <span className="err-msg">{errors.passingYear.message}</span>}
                </div>

                {/* 14. Projects Completed */}
                <div className="input-field-group">
                    <label className="input-label">Projects Completed <span className="req">*</span></label>
                    <input 
                        type="number" 
                        placeholder="Number of completed projects"
                        className={`input-ctrl ${errors.projectsCompleted ? 'ctrl-err' : ''}`}
                        {...register('projectsCompleted', { 
                            required: 'Project count is required',
                            min: { value: 0, message: 'Must be positive' }
                        })}
                    />
                    {errors.projectsCompleted && <span className="err-msg">{errors.projectsCompleted.message}</span>}
                </div>

                {/* 15. GitHub Profile */}
                <div className="input-field-group">
                    <label className="input-label">GitHub Profile</label>
                    <input 
                        type="url" 
                        placeholder="https://github.com/username"
                        className={`input-ctrl ${errors.githubProfile ? 'ctrl-err' : ''}`}
                        {...register('githubProfile', { 
                            pattern: { value: /^https?:\/\/(www\.)?github\.com\/\S+$/, message: 'Invalid GitHub URL' }
                        })}
                    />
                    {errors.githubProfile && <span className="err-msg">{errors.githubProfile.message}</span>}
                </div>

                {/* 18. Portfolio Website */}
                <div className="input-field-group">
                    <label className="input-label">Portfolio Website</label>
                    <input 
                        type="url" 
                        placeholder="https://portfolio-website.com"
                        className={`input-ctrl ${errors.portfolio ? 'ctrl-err' : ''}`}
                        {...register('portfolio', { 
                            pattern: { value: /^https?:\/\S+\.\S+$/, message: 'Invalid URL format' }
                        })}
                    />
                    {errors.portfolio && <span className="err-msg">{errors.portfolio.message}</span>}
                </div>

                {/* 19. Experience Level */}
                <div className="input-field-group">
                    <label className="input-label">Experience Level <span className="req">*</span></label>
                    <div className="radio-group-flex">
                        {['Fresher', 'Intermediate', 'Experienced'].map(exp => (
                            <label key={exp} className="radio-opt-lbl">
                                <input 
                                    type="radio" 
                                    value={exp} 
                                    {...register('experienceLevel', { required: 'Please select experience level' })}
                                />
                                <span className="radio-custom-txt">{exp}</span>
                            </label>
                        ))}
                    </div>
                    {errors.experienceLevel && <span className="err-msg">{errors.experienceLevel.message}</span>}
                </div>

                {/* 16. Resume Upload */}
                <div className="input-field-group">
                    <label className="input-label">Resume Upload <span className="req">*</span></label>
                    <div className="file-uploader-box">
                        <input 
                            type="file" 
                            id="resume-upload-ctrl"
                            accept=".pdf"
                            onChange={handleResumeChange}
                            style={{ display: 'none' }}
                        />
                        <label htmlFor="resume-upload-ctrl" className="file-upload-trigger">
                            Choose Resume (PDF only, Max 5MB)
                        </label>
                        {resumeFile && (
                            <div className="uploaded-file-row">
                                <span className="file-name-txt">{resumeFile.name} ({resumeFile.size})</span>
                                <button type="button" className="trash-btn" onClick={() => setResumeFile(null)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* 17. Certificates Upload */}
                <div className="input-field-group">
                    <label className="input-label">Certificates Upload</label>
                    <div className="file-uploader-box">
                        <input 
                            type="file" 
                            id="cert-upload-ctrl"
                            accept=".pdf,.jpg,.jpeg,.png"
                            multiple
                            onChange={handleCertificatesChange}
                            style={{ display: 'none' }}
                        />
                        <label htmlFor="cert-upload-ctrl" className="file-upload-trigger">
                            Add Certificates (PDF/Images)
                        </label>
                        <div className="certificates-wrap-list">
                            {certificateFiles.map((cFile, idx) => (
                                <div key={idx} className="uploaded-file-row small-row">
                                    <span className="file-name-txt">{cFile.name} ({cFile.size})</span>
                                    <button type="button" className="trash-btn" onClick={() => removeCertificate(idx)}>
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 11. Skills (Checkbox Group - Min 3) */}
                <div className="input-field-group full-width-field checklist-section">
                    <label className="input-label">Technical Skills (Select Min 3) <span className="req">*</span></label>
                    <div className="checkbox-options-grid">
                        {SKILLS_OPTIONS.map(s => (
                            <label key={s} className="chk-option-lbl">
                                <input 
                                    type="checkbox" 
                                    value={s}
                                    {...register('skills', {
                                        validate: arr => arr.length >= 3 || 'Select at least 3 skills'
                                    })}
                                />
                                <span>{s}</span>
                            </label>
                        ))}
                    </div>
                    {errors.skills && <span className="err-msg">{errors.skills.message}</span>}
                </div>

                {/* 12. Programming Languages (Select Min 2) */}
                <div className="input-field-group full-width-field checklist-section">
                    <label className="input-label">Programming Languages (Select Min 2) <span className="req">*</span></label>
                    <div className="checkbox-options-grid">
                        {LANG_OPTIONS.map(l => (
                            <label key={l} className="chk-option-lbl">
                                <input 
                                    type="checkbox" 
                                    value={l}
                                    {...register('programmingLanguages', {
                                        validate: arr => arr.length >= 2 || 'Select at least 2 languages'
                                    })}
                                />
                                <span>{l}</span>
                            </label>
                        ))}
                    </div>
                    {errors.programmingLanguages && <span className="err-msg">{errors.programmingLanguages.message}</span>}
                </div>

                {/* 13. Frameworks (Select Min 1) */}
                <div className="input-field-group full-width-field checklist-section">
                    <label className="input-label">Frameworks (Select Min 1) <span className="req">*</span></label>
                    <div className="checkbox-options-grid">
                        {FRAMEWORK_OPTIONS.map(f => (
                            <label key={f} className="chk-option-lbl">
                                <input 
                                    type="checkbox" 
                                    value={f}
                                    {...register('frameworks', {
                                        validate: arr => arr.length >= 1 || 'Select at least 1 framework'
                                    })}
                                />
                                <span>{f}</span>
                            </label>
                        ))}
                    </div>
                    {errors.frameworks && <span className="err-msg">{errors.frameworks.message}</span>}
                </div>

                {/* 20. Achievements Textarea */}
                <div className="input-field-group full-width-field">
                    <label className="input-label">Achievements / Extracurriculars</label>
                    <textarea 
                        placeholder="List certifications, hackathons won, etc. (Max 300 characters)"
                        rows={3}
                        className={`textarea-ctrl ${errors.achievements ? 'ctrl-err' : ''}`}
                        {...register('achievements', {
                            maxLength: { value: 300, message: 'Maximum 300 characters' }
                        })}
                    />
                    {errors.achievements && <span className="err-msg">{errors.achievements.message}</span>}
                </div>

            </div>

            <div className="step-actions-footer">
                <button type="button" onClick={onPrev} className="btn-cancel">← Previous</button>
                <button type="submit" className="btn-next">Next Step →</button>
            </div>
        </form>
    );
}
