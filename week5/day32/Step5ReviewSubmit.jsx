import React, { useState } from 'react';

export default function Step5ReviewSubmit({ data, onPrev, onSubmit, onJumpToStep, onReset }) {
    const [showConfirmReset, setShowConfirmReset] = useState(false);

    const handleResetClick = () => {
        setShowConfirmReset(true);
    };

    const confirmReset = () => {
        setShowConfirmReset(false);
        onReset();
    };

    return (
        <div className="step-form-layout-inner review-step-layout">
            <div className="step-header-card">
                <div className="icon-badge-user">🔍</div>
                <div>
                    <h3>Review & Submit Your Application</h3>
                    <p>Double check all information before final submission.</p>
                </div>
            </div>

            {/* Section 1: Personal Info */}
            <div className="review-section-card">
                <div className="section-card-header">
                    <h4>1. Personal Information</h4>
                    <button type="button" onClick={() => onJumpToStep(1)} className="btn-edit-step">Edit Section</button>
                </div>
                <div className="review-grid-data">
                    <div className="review-row"><span className="label-txt">Full Name:</span><span className="val-txt">{data.fullName}</span></div>
                    <div className="review-row"><span className="label-txt">Username:</span><span className="val-txt">{data.username}</span></div>
                    <div className="review-row"><span className="label-txt">Email:</span><span className="val-txt">{data.email}</span></div>
                    <div className="review-row"><span className="label-txt">Date of Birth:</span><span className="val-txt">{data.dob}</span></div>
                    <div className="review-row"><span className="label-txt">Gender:</span><span className="val-txt">{data.gender}</span></div>
                    <div className="review-row"><span className="label-txt">Blood Group:</span><span className="val-txt">{data.bloodGroup}</span></div>
                    <div className="review-row"><span className="label-txt">Mobile Number:</span><span className="val-txt">+91 {data.mobileNumber}</span></div>
                    <div className="review-row"><span className="label-txt">Alternate Number:</span><span className="val-txt">{data.alternateNumber ? `+91 ${data.alternateNumber}` : 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Aadhar Number:</span><span className="val-txt">{data.aadharNumber}</span></div>
                    <div className="review-row"><span className="label-txt">PAN Number:</span><span className="val-txt" style={{ textTransform: 'uppercase' }}>{data.panNumber}</span></div>
                    <div className="review-row"><span className="label-txt">Nationality:</span><span className="val-txt">{data.nationality}</span></div>
                    <div className="review-row"><span className="label-txt">Marital Status:</span><span className="val-txt">{data.maritalStatus}</span></div>
                    <div className="review-row"><span className="label-txt">Favorite Color:</span><span className="val-txt color-val-flex"><span className="color-dot-swatch" style={{ background: data.favoriteColor }} /> {data.favoriteColor}</span></div>
                    <div className="review-row"><span className="label-txt">Website:</span><span className="val-txt">{data.website || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">LinkedIn:</span><span className="val-txt">{data.linkedinProfile || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Profile Photo:</span><span className="val-txt">{data.profilePhotoInfo ? data.profilePhotoInfo.name : 'Not Uploaded'}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Short Bio:</span><span className="val-txt">{data.bio}</span></div>
                </div>
            </div>

            {/* Section 2: Address & Contact */}
            <div className="review-section-card">
                <div className="section-card-header">
                    <h4>2. Address & Contact Info</h4>
                    <button type="button" onClick={() => onJumpToStep(2)} className="btn-edit-step">Edit Section</button>
                </div>
                <div className="review-grid-data">
                    <div className="review-row"><span className="label-txt">Address Line 1:</span><span className="val-txt">{data.address1}</span></div>
                    <div className="review-row"><span className="label-txt">Address Line 2:</span><span className="val-txt">{data.address2 || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">City:</span><span className="val-txt">{data.city}</span></div>
                    <div className="review-row"><span className="label-txt">State:</span><span className="val-txt">{data.state}</span></div>
                    <div className="review-row"><span className="label-txt">Country:</span><span className="val-txt">{data.country}</span></div>
                    <div className="review-row"><span className="label-txt">Pincode:</span><span className="val-txt">{data.pincode}</span></div>
                    <div className="review-row"><span className="label-txt">Emergency Contact:</span><span className="val-txt">{data.emergencyName} ({data.relationship})</span></div>
                    <div className="review-row"><span className="label-txt">Emergency Phone:</span><span className="val-txt">{data.emergencyPhone}</span></div>
                    <div className="review-row"><span className="label-txt">Landmark:</span><span className="val-txt">{data.landmark || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Office Email:</span><span className="val-txt">{data.officeEmail || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Office Phone:</span><span className="val-txt">{data.officePhone || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Current Location:</span><span className="val-txt">{data.currentLocation}</span></div>
                    <div className="review-row"><span className="label-txt">Preferred Contact:</span><span className="val-txt">{data.preferredContact}</span></div>
                    <div className="review-row"><span className="label-txt">Preferred Contact Time:</span><span className="val-txt">{data.preferredTime}</span></div>
                    <div className="review-row"><span className="label-txt">WhatsApp Number:</span><span className="val-txt">{data.whatsappNumber}</span></div>
                    <div className="review-row"><span className="label-txt">Telegram Username:</span><span className="val-txt">{data.telegramUsername || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Twitter/X Profile:</span><span className="val-txt">{data.twitterProfile || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Instagram Profile:</span><span className="val-txt">{data.instagramProfile || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Notifications Subscribed:</span><span className="val-txt">{data.receiveNotifications ? 'Yes' : 'No'}</span></div>
                </div>
            </div>

            {/* Section 3: Education & Skills */}
            <div className="review-section-card">
                <div className="section-card-header">
                    <h4>3. Education & Skills</h4>
                    <button type="button" onClick={() => onJumpToStep(3)} className="btn-edit-step">Edit Section</button>
                </div>
                <div className="review-grid-data">
                    <div className="review-row"><span className="label-txt">Highest Qualification:</span><span className="val-txt">{data.highestQualification}</span></div>
                    <div className="review-row"><span className="label-txt">College Name:</span><span className="val-txt">{data.collegeName}</span></div>
                    <div className="review-row"><span className="label-txt">University/Board:</span><span className="val-txt">{data.universityName}</span></div>
                    <div className="review-row"><span className="label-txt">Branch:</span><span className="val-txt">{data.branch}</span></div>
                    <div className="review-row"><span className="label-txt">Current Semester:</span><span className="val-txt">{data.currentSemester}</span></div>
                    <div className="review-row"><span className="label-txt">Roll / Enrollment No:</span><span className="val-txt">{data.rollNumber} / {data.enrollmentNumber}</span></div>
                    <div className="review-row"><span className="label-txt">CGPA / Percentage:</span><span className="val-txt">{data.cgpa} / {data.percentage}%</span></div>
                    <div className="review-row"><span className="label-txt">Passing Year:</span><span className="val-txt">{data.passingYear}</span></div>
                    <div className="review-row"><span className="label-txt">Projects Completed:</span><span className="val-txt">{data.projectsCompleted}</span></div>
                    <div className="review-row"><span className="label-txt">GitHub Profile:</span><span className="val-txt">{data.githubProfile || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Portfolio:</span><span className="val-txt">{data.portfolio || 'None'}</span></div>
                    <div className="review-row"><span className="label-txt">Experience Level:</span><span className="val-txt">{data.experienceLevel}</span></div>
                    <div className="review-row"><span className="label-txt">Resume:</span><span className="val-txt">{data.resumeFileInfo ? data.resumeFileInfo.name : 'Not Uploaded'}</span></div>
                    <div className="review-row"><span className="label-txt">Certificates:</span><span className="val-txt">{data.certificatesInfo && data.certificatesInfo.length > 0 ? `${data.certificatesInfo.length} files` : 'None'}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Skills:</span><span className="val-txt tag-container-flex">{data.skills.map(s => <span key={s} className="tag-element">{s}</span>)}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Programming Languages:</span><span className="val-txt tag-container-flex">{data.programmingLanguages.map(l => <span key={l} className="tag-element lang-tag">{l}</span>)}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Frameworks:</span><span className="val-txt tag-container-flex">{data.frameworks.map(f => <span key={f} className="tag-element fw-tag">{f}</span>)}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Achievements:</span><span className="val-txt">{data.achievements || 'None'}</span></div>
                </div>
            </div>

            {/* Section 4: Preferences */}
            <div className="review-section-card">
                <div className="section-card-header">
                    <h4>4. Preferences & Additional Details</h4>
                    <button type="button" onClick={() => onJumpToStep(4)} className="btn-edit-step">Edit Section</button>
                </div>
                <div className="review-grid-data">
                    <div className="review-row"><span className="label-txt">Preferred Job Role:</span><span className="val-txt">{data.preferredJobRole}</span></div>
                    <div className="review-row"><span className="label-txt">Preferred Work Mode:</span><span className="val-txt">{data.preferredWorkMode}</span></div>
                    <div className="review-row"><span className="label-txt">Expected Salary:</span><span className="val-txt">₹{(data.expectedSalary / 100000).toFixed(1)} Lakhs</span></div>
                    <div className="review-row"><span className="label-txt">Available From:</span><span className="val-txt">{data.availableFrom}</span></div>
                    <div className="review-row"><span className="label-txt">Willing to Relocate:</span><span className="val-txt">{data.willingToRelocate}</span></div>
                    <div className="review-row"><span className="label-txt">Theme Preference:</span><span className="val-txt">{data.themePreference}</span></div>
                    <div className="review-row"><span className="label-txt">Reference Details:</span><span className="val-txt">{data.referenceName} ({data.referencePhone} / {data.referenceEmail})</span></div>
                    <div className="review-row"><span className="label-txt">Cover Image:</span><span className="val-txt">{data.coverImageInfo ? data.coverImageInfo.name : 'Not Uploaded'}</span></div>
                    <div className="review-row"><span className="label-txt">Digital Signature:</span><span className="val-txt cursive-font-output">{data.digitalSignature}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Known Languages:</span><span className="val-txt tag-container-flex">{data.knownLanguages.map(l => <span key={l} className="tag-element">{l}</span>)}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Hobbies:</span><span className="val-txt tag-container-flex">{data.hobbies.map(h => <span key={h} className="tag-element">{h}</span>)}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Interests:</span><span className="val-txt tag-container-flex">{data.interests.map(i => <span key={i} className="tag-element">{i}</span>)}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Notifications:</span><span className="val-txt tag-container-flex">{data.notificationPreference.map(n => <span key={n} className="tag-element">{n}</span>)}</span></div>
                    <div className="review-row full-width-review"><span className="label-txt">Feedback:</span><span className="val-txt">{data.feedback}</span></div>
                </div>
            </div>

            {/* Footer controls: Reset, Previous, Submit */}
            <div className="step-actions-footer review-actions-footer">
                <button type="button" onClick={handleResetClick} className="btn-reset-form">Reset Form</button>
                <div className="prev-submit-wrap">
                    <button type="button" onClick={onPrev} className="btn-cancel">← Previous</button>
                    <button type="button" onClick={onSubmit} className="btn-next final-submit-btn">Final Submit</button>
                </div>
            </div>

            {/* Reset confirmation modal */}
            {showConfirmReset && (
                <div className="modal-overlay-bg">
                    <div className="confirm-modal-box">
                        <h5>Reset Form Data?</h5>
                        <p>Are you sure you want to clear all form entries? This action cannot be undone.</p>
                        <div className="modal-actions-flex">
                            <button type="button" onClick={() => setShowConfirmReset(false)} className="btn-modal-cancel">Cancel</button>
                            <button type="button" onClick={confirmReset} className="btn-modal-confirm">Yes, Reset</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
