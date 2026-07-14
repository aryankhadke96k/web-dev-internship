import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Trash2 } from 'lucide-react';

export default function Step1PersonalInfo({ data, onNext, onCancel }) {
    const [showPassword, setShowPassword] = useState(false);
    const [profileFile, setProfileFile] = useState(data.profilePhotoInfo || null);

    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        defaultValues: data
    });

    const passwordVal = watch('password');

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert('File size exceeds 2MB limit');
                return;
            }
            if (!['image/jpeg', 'image/png'].includes(file.type)) {
                alert('Only JPG/PNG images are allowed');
                return;
            }
            setProfileFile({ name: file.name, size: (file.size / (1024 * 1024)).toFixed(2) + ' MB' });
        }
    };

    const onSubmit = (formData) => {
        onNext({ ...formData, profilePhotoInfo: profileFile });
    };

    // Password strength check
    const checkPasswordStrength = (pass) => {
        if (!pass) return { score: 0, text: 'None', color: '#cbd5e1' };
        let score = 0;
        if (pass.length >= 8) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[a-z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;
        
        if (score <= 2) return { score, text: 'Weak', color: '#ef4444' };
        if (score <= 4) return { score, text: 'Medium', color: '#f59e0b' };
        return { score, text: 'Strong', color: '#10b981' };
    };

    const strength = checkPasswordStrength(passwordVal);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="step-form-layout-inner">
            <div className="step-header-card">
                <div className="icon-badge-user">👤</div>
                <div>
                    <h3>Personal Information</h3>
                    <p>Please provide your basic personal details.</p>
                </div>
            </div>

            <div className="inputs-flex-grid">
                
                {/* 1. Full Name */}
                <div className="input-field-group">
                    <label className="input-label">Full Name <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter your full name"
                        className={`input-ctrl ${errors.fullName ? 'ctrl-err' : ''}`}
                        {...register('fullName', {
                            required: 'Full name is required',
                            minLength: { value: 3, message: 'Minimum 3 characters' },
                            maxLength: { value: 50, message: 'Maximum 50 characters' },
                            pattern: { value: /^[A-Za-z ]+$/, message: 'Letters and spaces only' }
                        })}
                    />
                    {errors.fullName && <span className="err-msg">{errors.fullName.message}</span>}
                </div>

                {/* 2. Username */}
                <div className="input-field-group">
                    <label className="input-label">Username <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter username"
                        className={`input-ctrl ${errors.username ? 'ctrl-err' : ''}`}
                        {...register('username', {
                            required: 'Username is required',
                            pattern: { value: /^[A-Za-z0-9_]{5,20}$/, message: '5-20 characters, no spaces, letters/digits/underscores only' }
                        })}
                    />
                    {errors.username && <span className="err-msg">{errors.username.message}</span>}
                </div>

                {/* 3. Email */}
                <div className="input-field-group">
                    <label className="input-label">Email <span className="req">*</span></label>
                    <input 
                        type="email" 
                        placeholder="yourname@example.com"
                        className={`input-ctrl ${errors.email ? 'ctrl-err' : ''}`}
                        {...register('email', {
                            required: 'Email is required',
                            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email format' }
                        })}
                    />
                    {errors.email && <span className="err-msg">{errors.email.message}</span>}
                </div>

                {/* 4. Password */}
                <div className="input-field-group">
                    <label className="input-label">Password <span className="req">*</span></label>
                    <div className="password-wrapper">
                        <input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="••••••••"
                            className={`input-ctrl ${errors.password ? 'ctrl-err' : ''}`}
                            {...register('password', {
                                required: 'Password is required',
                                minLength: { value: 8, message: 'Minimum 8 characters' },
                                validate: {
                                    hasUpper: v => /[A-Z]/.test(v) || 'Requires 1 uppercase letter',
                                    hasLower: v => /[a-z]/.test(v) || 'Requires 1 lowercase letter',
                                    hasNumber: v => /[0-9]/.test(v) || 'Requires 1 number',
                                    hasSpecial: v => /[^A-Za-z0-9]/.test(v) || 'Requires 1 special character'
                                }
                            })}
                        />
                        <button type="button" className="pw-toggle" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    {passwordVal && (
                        <div className="pw-strength-container">
                            <span style={{ color: strength.color, fontSize: '0.75rem', fontWeight: 'bold' }}>
                                Strength: {strength.text}
                            </span>
                            <div className="strength-dots">
                                {[1, 2, 3, 4, 5].map(idx => (
                                    <span 
                                        key={idx} 
                                        className="strength-dot"
                                        style={{ background: idx <= strength.score ? strength.color : 'rgba(255,255,255,0.1)' }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                    {errors.password && <span className="err-msg">{errors.password.message}</span>}
                </div>

                {/* 5. Confirm Password */}
                <div className="input-field-group">
                    <label className="input-label">Confirm Password <span className="req">*</span></label>
                    <input 
                        type="password" 
                        placeholder="••••••••"
                        className={`input-ctrl ${errors.confirmPassword ? 'ctrl-err' : ''}`}
                        {...register('confirmPassword', {
                            required: 'Confirm password is required',
                            validate: value => value === passwordVal || 'Passwords must match'
                        })}
                    />
                    {errors.confirmPassword && <span className="err-msg">{errors.confirmPassword.message}</span>}
                </div>

                {/* 6. Date of Birth */}
                <div className="input-field-group">
                    <label className="input-label">Date of Birth <span className="req">*</span></label>
                    <input 
                        type="date" 
                        className={`input-ctrl ${errors.dob ? 'ctrl-err' : ''}`}
                        {...register('dob', {
                            required: 'Date of birth is required',
                            validate: value => {
                                const diff = Date.now() - new Date(value).getTime();
                                const age = new Date(diff).getUTCFullYear() - 1970;
                                return age >= 18 || 'Must be 18+ years old'
                            }
                        })}
                    />
                    {errors.dob && <span className="err-msg">{errors.dob.message}</span>}
                </div>

                {/* 7. Gender */}
                <div className="input-field-group">
                    <label className="input-label">Gender <span className="req">*</span></label>
                    <div className="radio-group-flex">
                        {['Male', 'Female', 'Other'].map(g => (
                            <label key={g} className="radio-opt-lbl">
                                <input 
                                    type="radio" 
                                    value={g} 
                                    {...register('gender', { required: 'Gender selection is required' })}
                                />
                                <span className="radio-custom-txt">{g}</span>
                            </label>
                        ))}
                    </div>
                    {errors.gender && <span className="err-msg">{errors.gender.message}</span>}
                </div>

                {/* 8. Blood Group */}
                <div className="input-field-group">
                    <label className="input-label">Blood Group <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.bloodGroup ? 'ctrl-err' : ''}`}
                        {...register('bloodGroup', { required: 'Blood group is required' })}
                    >
                        <option value="">Select blood group</option>
                        {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                            <option key={bg} value={bg}>{bg}</option>
                        ))}
                    </select>
                    {errors.bloodGroup && <span className="err-msg">{errors.bloodGroup.message}</span>}
                </div>

                {/* 9. Mobile Number */}
                <div className="input-field-group">
                    <label className="input-label">Mobile Number <span className="req">*</span></label>
                    <div className="phone-input-layout">
                        <span className="phone-prefix">+91</span>
                        <input 
                            type="tel" 
                            placeholder="Enter 10-digit number"
                            className={`input-ctrl ${errors.mobileNumber ? 'ctrl-err' : ''}`}
                            {...register('mobileNumber', {
                                required: 'Mobile number is required',
                                pattern: { value: /^[6-9]\d{9}$/, message: 'Must start with 6-9 and have 10 digits' }
                            })}
                        />
                    </div>
                    {errors.mobileNumber && <span className="err-msg">{errors.mobileNumber.message}</span>}
                </div>

                {/* 10. Alternate Number */}
                <div className="input-field-group">
                    <label className="input-label">Alternate Number</label>
                    <div className="phone-input-layout">
                        <span className="phone-prefix">+91</span>
                        <input 
                            type="tel" 
                            placeholder="Enter alternate number"
                            className={`input-ctrl ${errors.alternateNumber ? 'ctrl-err' : ''}`}
                            {...register('alternateNumber', {
                                pattern: { value: /^\d{10}$/, message: 'Must be 10 digits' }
                            })}
                        />
                    </div>
                    {errors.alternateNumber && <span className="err-msg">{errors.alternateNumber.message}</span>}
                </div>

                {/* 11. Aadhar Number */}
                <div className="input-field-group">
                    <label className="input-label">Aadhar Number <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter 12-digit Aadhar"
                        className={`input-ctrl ${errors.aadharNumber ? 'ctrl-err' : ''}`}
                        {...register('aadharNumber', {
                            required: 'Aadhar number is required',
                            pattern: { value: /^\d{12}$/, message: 'Aadhar must be exactly 12 digits' }
                        })}
                    />
                    {errors.aadharNumber && <span className="err-msg">{errors.aadharNumber.message}</span>}
                </div>

                {/* 12. PAN Number */}
                <div className="input-field-group">
                    <label className="input-label">PAN Number <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter 10-digit PAN"
                        style={{ textTransform: 'uppercase' }}
                        className={`input-ctrl ${errors.panNumber ? 'ctrl-err' : ''}`}
                        {...register('panNumber', {
                            required: 'PAN number is required',
                            pattern: { value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i, message: 'Invalid PAN card format' }
                        })}
                    />
                    {errors.panNumber && <span className="err-msg">{errors.panNumber.message}</span>}
                </div>

                {/* 13. Nationality */}
                <div className="input-field-group">
                    <label className="input-label">Nationality <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.nationality ? 'ctrl-err' : ''}`}
                        {...register('nationality', { required: 'Nationality is required' })}
                    >
                        <option value="">Select nationality</option>
                        {['Indian', 'American', 'British', 'Canadian', 'Australian'].map(n => (
                            <option key={n} value={n}>{n}</option>
                        ))}
                    </select>
                    {errors.nationality && <span className="err-msg">{errors.nationality.message}</span>}
                </div>

                {/* 14. Marital Status */}
                <div className="input-field-group">
                    <label className="input-label">Marital Status <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.maritalStatus ? 'ctrl-err' : ''}`}
                        {...register('maritalStatus', { required: 'Marital status is required' })}
                    >
                        <option value="">Select marital status</option>
                        {['Single', 'Married', 'Divorced', 'Widowed'].map(ms => (
                            <option key={ms} value={ms}>{ms}</option>
                        ))}
                    </select>
                    {errors.maritalStatus && <span className="err-msg">{errors.maritalStatus.message}</span>}
                </div>

                {/* 15. Profile Photo */}
                <div className="input-field-group">
                    <label className="input-label">Profile Photo <span className="req">*</span></label>
                    <div className="file-uploader-box">
                        <input 
                            type="file" 
                            id="avatar-upload"
                            accept=".jpg,.jpeg,.png"
                            onChange={handleFileChange}
                            style={{ display: 'none' }}
                        />
                        <label htmlFor="avatar-upload" className="file-upload-trigger">
                            Choose Image (JPG/PNG, Max 2MB)
                        </label>
                        {profileFile && (
                            <div className="uploaded-file-row">
                                <span className="file-name-txt">{profileFile.name} ({profileFile.size})</span>
                                <button type="button" className="trash-btn" onClick={() => setProfileFile(null)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* 17. Favorite Color */}
                <div className="input-field-group">
                    <label className="input-label">Favorite Color <span className="req">*</span></label>
                    <div className="color-picker-box">
                        <input 
                            type="color" 
                            className="color-picker-ctrl"
                            {...register('favoriteColor', { required: 'Color picker required' })}
                        />
                        <span className="color-hex-val">Color Swatch</span>
                    </div>
                    {errors.favoriteColor && <span className="err-msg">{errors.favoriteColor.message}</span>}
                </div>

                {/* 18. Website */}
                <div className="input-field-group">
                    <label className="input-label">Website</label>
                    <input 
                        type="url" 
                        placeholder="https://yourwebsite.com"
                        className={`input-ctrl ${errors.website ? 'ctrl-err' : ''}`}
                        {...register('website', {
                            pattern: { value: /^https?:\/\/\S+\.\S+$/, message: 'Invalid URL format' }
                        })}
                    />
                    {errors.website && <span className="err-msg">{errors.website.message}</span>}
                </div>

                {/* 19. LinkedIn Profile */}
                <div className="input-field-group">
                    <label className="input-label">LinkedIn Profile</label>
                    <input 
                        type="url" 
                        placeholder="https://linkedin.com/in/username"
                        className={`input-ctrl ${errors.linkedinProfile ? 'ctrl-err' : ''}`}
                        {...register('linkedinProfile', {
                            pattern: { value: /^https?:\/\/(www\.)?linkedin\.com\/in\/\S+$/, message: 'Must be a valid LinkedIn URL' }
                        })}
                    />
                    {errors.linkedinProfile && <span className="err-msg">{errors.linkedinProfile.message}</span>}
                </div>

                {/* 16. Short Bio */}
                <div className="input-field-group full-width-field">
                    <label className="input-label">Short Bio <span className="req">*</span></label>
                    <textarea 
                        placeholder="Tell us about yourself..."
                        rows={3}
                        className={`textarea-ctrl ${errors.bio ? 'ctrl-err' : ''}`}
                        {...register('bio', {
                            required: 'Bio is required',
                            minLength: { value: 10, message: 'Minimum 10 characters' },
                            maxLength: { value: 200, message: 'Maximum 200 characters' }
                        })}
                    />
                    {errors.bio && <span className="err-msg">{errors.bio.message}</span>}
                </div>

            </div>

            {/* 20. Declaration */}
            <div className="checkbox-row-container">
                <label className="checkbox-wrap-lbl">
                    <input 
                        type="checkbox" 
                        className="checkbox-ctrl"
                        {...register('declaration', { required: 'You must confirm the information is correct' })}
                    />
                    <span className="checkbox-custom-txt">
                        I confirm that all the information provided above is correct. You must accept to continue.
                    </span>
                </label>
                {errors.declaration && <span className="err-msg block-err">{errors.declaration.message}</span>}
            </div>

            <div className="step-actions-footer">
                <button type="button" onClick={onCancel} className="btn-cancel">Cancel</button>
                <button type="submit" className="btn-next">Next Step →</button>
            </div>
        </form>
    );
}
