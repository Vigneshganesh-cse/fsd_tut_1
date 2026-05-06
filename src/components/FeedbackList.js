import React from 'react';

const FeedbackList = ({ feedbacks }) => {
    if (feedbacks.length === 0) {
        return (
            <div className="list-container">
                <h2>Submitted Feedback</h2>
                <p className="no-feedback">No feedback submitted yet.</p>
            </div>
        );
    }

    return (
        <div className="list-container">
            <h2>Submitted Feedback ({feedbacks.length})</h2>
            <div className="feedback-list">
                {feedbacks.map((feedback, index) => (
                    <div key={index} className="feedback-card">
                        <div className="feedback-header">
                            <h3>{feedback.studentName}</h3>
                            <span className="feedback-number">#{index + 1}</span>
                        </div>
                        <div className="feedback-details">
                            <p><strong>Email:</strong> {feedback.email}</p>
                            <p><strong>Contact:</strong> {feedback.contactNo}</p>
                        </div>
                        <div className="feedback-message">
                            <p><strong>Feedback:</strong></p>
                            <p className="message-text">{feedback.feedbackMessage}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeedbackList;
