import React, { useState } from 'react';
import FeedbackForm from './FeedbackForm';
import FeedbackList from './FeedbackList';

const App = () => {
    // State to store all feedback entries
    const [feedbacks, setFeedbacks] = useState([]);

    // Handle feedback submission from FeedbackForm
    const handleSubmitFeedback = (newFeedback) => {
        // Add new feedback to the list
        setFeedbacks((prevFeedbacks) => [newFeedback, ...prevFeedbacks]);
        alert('Feedback submitted successfully!');
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Student Feedback Application</h1>
                <p>Share your valuable feedback to help us improve</p>
            </header>

            <div className="app-content">
                {/* Feedback Form Component */}
                <FeedbackForm onSubmitFeedback={handleSubmitFeedback} />

                {/* Feedback List Component */}
                <FeedbackList feedbacks={feedbacks} />
            </div>

            <footer className="app-footer">
                <p>&copy; 2024 Student Feedback System. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default App;
