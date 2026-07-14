import React from 'react';
import { useForm } from 'react-hook-form';

export default function Step2AddressContact({ data, onNext, onPrev }) {
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: data
    });

    const onSubmit = (formData) => {
        onNext(formData);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="step-form-layout-inner">
            <div className="step-header-card">
                <div className="icon-badge-user">📍</div>
                <div>
                    <h3>Address & Contact Info</h3>
                    <p>Provide your address and contact details.</p>
                </div>
            </div>

            <div className="inputs-flex-grid">
                
                {/* 1. Address Line 1 */}
                <div className="input-field-group">
                    <label className="input-label">Address Line 1 <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="House/Flat No., Building, Street"
                        className={`input-ctrl ${errors.address1 ? 'ctrl-err' : ''}`}
                        {...register('address1', { required: 'Address Line 1 is required' })}
                    />
                    {errors.address1 && <span className="err-msg">{errors.address1.message}</span>}
                </div>

                {/* 2. Address Line 2 */}
                <div className="input-field-group">
                    <label className="input-label">Address Line 2</label>
                    <input 
                        type="text" 
                        placeholder="Apartment, Colony, Locality"
                        className="input-ctrl"
                        {...register('address2')}
                    />
                </div>

                {/* 3. City */}
                <div className="input-field-group">
                    <label className="input-label">City <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter city name"
                        className={`input-ctrl ${errors.city ? 'ctrl-err' : ''}`}
                        {...register('city', { 
                            required: 'City is required',
                            pattern: { value: /^[A-Za-z ]+$/, message: 'Alphabets only' }
                        })}
                    />
                    {errors.city && <span className="err-msg">{errors.city.message}</span>}
                </div>

                {/* 4. State */}
                <div className="input-field-group">
                    <label className="input-label">State <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.state ? 'ctrl-err' : ''}`}
                        {...register('state', { required: 'State is required' })}
                    >
                        <option value="">Select state</option>
                        {['Maharashtra', 'Delhi', 'Karnataka', 'Gujarat', 'Tamil Nadu'].map(s => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                    {errors.state && <span className="err-msg">{errors.state.message}</span>}
                </div>

                {/* 5. Country */}
                <div className="input-field-group">
                    <label className="input-label">Country <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.country ? 'ctrl-err' : ''}`}
                        {...register('country', { required: 'Country is required' })}
                    >
                        <option value="">Select country</option>
                        {['India', 'United States', 'United Kingdom', 'Canada', 'Australia'].map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                    {errors.country && <span className="err-msg">{errors.country.message}</span>}
                </div>

                {/* 6. Pincode */}
                <div className="input-field-group">
                    <label className="input-label">Pincode <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter 6-digit pincode"
                        className={`input-ctrl ${errors.pincode ? 'ctrl-err' : ''}`}
                        {...register('pincode', { 
                            required: 'Pincode is required',
                            pattern: { value: /^[1-9]\d{5}$/, message: 'Must be a valid 6 digit pincode' }
                        })}
                    />
                    {errors.pincode && <span className="err-msg">{errors.pincode.message}</span>}
                </div>

                {/* 7. Emergency Contact Name */}
                <div className="input-field-group">
                    <label className="input-label">Emergency Contact Name <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Emergency contact name"
                        className={`input-ctrl ${errors.emergencyName ? 'ctrl-err' : ''}`}
                        {...register('emergencyName', { required: 'Emergency contact name is required' })}
                    />
                    {errors.emergencyName && <span className="err-msg">{errors.emergencyName.message}</span>}
                </div>

                {/* 8. Relationship */}
                <div className="input-field-group">
                    <label className="input-label">Relationship <span className="req">*</span></label>
                    <select 
                        className={`input-ctrl ${errors.relationship ? 'ctrl-err' : ''}`}
                        {...register('relationship', { required: 'Relationship is required' })}
                    >
                        <option value="">Select relationship</option>
                        {['Parent', 'Sibling', 'Spouse', 'Guardian', 'Friend'].map(r => (
                            <option key={r} value={r}>{r}</option>
                        ))}
                    </select>
                    {errors.relationship && <span className="err-msg">{errors.relationship.message}</span>}
                </div>

                {/* 9. Emergency Contact Number */}
                <div className="input-field-group">
                    <label className="input-label">Emergency Contact Number <span className="req">*</span></label>
                    <input 
                        type="tel" 
                        placeholder="Emergency mobile number"
                        className={`input-ctrl ${errors.emergencyPhone ? 'ctrl-err' : ''}`}
                        {...register('emergencyPhone', { 
                            required: 'Emergency number is required',
                            pattern: { value: /^[6-9]\d{9}$/, message: 'Must be 10 digits starting with 6-9' }
                        })}
                    />
                    {errors.emergencyPhone && <span className="err-msg">{errors.emergencyPhone.message}</span>}
                </div>

                {/* 10. Landmark */}
                <div className="input-field-group">
                    <label className="input-label">Landmark</label>
                    <input 
                        type="text" 
                        placeholder="Near Metro Station, temple, etc."
                        className="input-ctrl"
                        {...register('landmark')}
                    />
                </div>

                {/* 11. Office Email */}
                <div className="input-field-group">
                    <label className="input-label">Office Email</label>
                    <input 
                        type="email" 
                        placeholder="office@example.com"
                        className={`input-ctrl ${errors.officeEmail ? 'ctrl-err' : ''}`}
                        {...register('officeEmail', { 
                            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email format' }
                        })}
                    />
                    {errors.officeEmail && <span className="err-msg">{errors.officeEmail.message}</span>}
                </div>

                {/* 12. Office Phone */}
                <div className="input-field-group">
                    <label className="input-label">Office Phone</label>
                    <input 
                        type="tel" 
                        placeholder="Enter office phone number"
                        className={`input-ctrl ${errors.officePhone ? 'ctrl-err' : ''}`}
                        {...register('officePhone', { 
                            pattern: { value: /^\d{10}$/, message: 'Must be 10 digits' }
                        })}
                    />
                    {errors.officePhone && <span className="err-msg">{errors.officePhone.message}</span>}
                </div>

                {/* 13. Current Location */}
                <div className="input-field-group">
                    <label className="input-label">Current Location <span className="req">*</span></label>
                    <input 
                        type="text" 
                        placeholder="Enter current location"
                        className={`input-ctrl ${errors.currentLocation ? 'ctrl-err' : ''}`}
                        {...register('currentLocation', { required: 'Current location is required' })}
                    />
                    {errors.currentLocation && <span className="err-msg">{errors.currentLocation.message}</span>}
                </div>

                {/* 14. Preferred Contact Method */}
                <div className="input-field-group">
                    <label className="input-label">Preferred Contact <span className="req">*</span></label>
                    <div className="radio-group-flex">
                        {['Email', 'Phone', 'WhatsApp'].map(m => (
                            <label key={m} className="radio-opt-lbl">
                                <input 
                                    type="radio" 
                                    value={m} 
                                    {...register('preferredContact', { required: 'Please select preferred contact' })}
                                />
                                <span className="radio-custom-txt">{m}</span>
                            </label>
                        ))}
                    </div>
                    {errors.preferredContact && <span className="err-msg">{errors.preferredContact.message}</span>}
                </div>

                {/* 15. Preferred Contact Time */}
                <div className="input-field-group">
                    <label className="input-label">Preferred Contact Time <span className="req">*</span></label>
                    <input 
                        type="time" 
                        className={`input-ctrl ${errors.preferredTime ? 'ctrl-err' : ''}`}
                        {...register('preferredTime', { required: 'Contact time is required' })}
                    />
                    {errors.preferredTime && <span className="err-msg">{errors.preferredTime.message}</span>}
                </div>

                {/* 16. WhatsApp Number */}
                <div className="input-field-group">
                    <label className="input-label">WhatsApp Number <span className="req">*</span></label>
                    <input 
                        type="tel" 
                        placeholder="WhatsApp mobile number"
                        className={`input-ctrl ${errors.whatsappNumber ? 'ctrl-err' : ''}`}
                        {...register('whatsappNumber', { 
                            required: 'WhatsApp number is required',
                            pattern: { value: /^[6-9]\d{9}$/, message: 'Must start with 6-9 and have 10 digits' }
                        })}
                    />
                    {errors.whatsappNumber && <span className="err-msg">{errors.whatsappNumber.message}</span>}
                </div>

                {/* 17. Telegram Username */}
                <div className="input-field-group">
                    <label className="input-label">Telegram Username</label>
                    <input 
                        type="text" 
                        placeholder="Enter Telegram username"
                        className="input-ctrl"
                        {...register('telegramUsername')}
                    />
                </div>

                {/* 18. Twitter/X Profile */}
                <div className="input-field-group">
                    <label className="input-label">Twitter/X Profile</label>
                    <input 
                        type="url" 
                        placeholder="https://x.com/username"
                        className={`input-ctrl ${errors.twitterProfile ? 'ctrl-err' : ''}`}
                        {...register('twitterProfile', { 
                            pattern: { value: /^https?:\/\/(www\.)?(twitter|x)\.com\/\S+$/, message: 'Invalid X.com URL' }
                        })}
                    />
                    {errors.twitterProfile && <span className="err-msg">{errors.twitterProfile.message}</span>}
                </div>

                {/* 19. Instagram Profile */}
                <div className="input-field-group">
                    <label className="input-label">Instagram Profile</label>
                    <input 
                        type="url" 
                        placeholder="https://instagram.com/username"
                        className={`input-ctrl ${errors.instagramProfile ? 'ctrl-err' : ''}`}
                        {...register('instagramProfile', { 
                            pattern: { value: /^https?:\/\/(www\.)?instagram\.com\/\S+$/, message: 'Invalid Instagram URL' }
                        })}
                    />
                    {errors.instagramProfile && <span className="err-msg">{errors.instagramProfile.message}</span>}
                </div>

            </div>

            {/* 20. Receive Notifications Switch */}
            <div className="checkbox-row-container">
                <label className="checkbox-wrap-lbl">
                    <input 
                        type="checkbox" 
                        className="checkbox-ctrl"
                        {...register('receiveNotifications')}
                    />
                    <span className="checkbox-custom-txt">
                        I agree to receive updates via SMS and WhatsApp.
                    </span>
                </label>
            </div>

            <div className="step-actions-footer">
                <button type="button" onClick={onPrev} className="btn-cancel">← Previous</button>
                <button type="submit" className="btn-next">Next Step →</button>
            </div>
        </form>
    );
}
