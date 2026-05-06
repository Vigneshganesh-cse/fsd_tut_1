import React, { useState } from 'react';

const FeedbackForm = ({ onSubmitFeedback }) => {
    const [formData, setFormData] = useState({
        studentName: '',
        email: '',
        contactNo: '',
        feedbackMessage: ''
    });

    // Handle input changes for controlled form
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate form fields
        if (!formData.studentName || !formData.email || !formData.contactNo || !formData.feedbackMessage) {
            alert('Please fill in all fields');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Validate contact number (basic validation for 10 digits)
        const contactRegex = /^\d{10}$/;
        if (!contactRegex.test(formData.contactNo.replace(/\D/g, ''))) {
            alert('Please enter a valid 10-digit contact number');
            return;
        }

        // Pass feedback to parent component
        onSubmitFeedback(formData);

        // Clear form fields
        setFormData({
            studentName: '',
            email: '',
            contactNo: '',
            feedbackMessage: ''
        });
    };

    return (
        <div className="form-container">
            <h2>Submit Your Feedback</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="studentName">Student Name:</label>
                    <input
                        type="text"
                        id="studentName"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email ID:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email address"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="contactNo">Contact No.:</label>
                    <input
                        type="tel"
                        id="contactNo"
                        name="contactNo"
                        value={formData.contactNo}
                        onChange={handleInputChange}
                        placeholder="Enter your 10-digit contact number"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="feedbackMessage">Feedback Message:</label>
                    <textarea
                        id="feedbackMessage"
                        name="feedbackMessage"
                        value={formData.feedbackMessage}
                        onChange={handleInputChange}
                        placeholder="Enter your feedback..."
                        rows="5"
                        required
                    ></textarea>
                </div>

                <button type="submit" className="submit-btn">Submit Feedback</button>
            </form>
        </div>
    );
};

export default FeedbackForm;
