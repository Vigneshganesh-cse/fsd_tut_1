# Student Feedback Application

A simple React.js web application that enables students to submit feedback and view all submitted responses.

## Features

✅ **Controlled Form Component** - FeedbackForm collects Student Name, Email ID, Contact No., and Feedback Message
✅ **State Management** - Uses React hooks (useState) to manage feedback entries
✅ **Dynamic List Display** - FeedbackList renders all submitted feedback in real-time
✅ **Form Validation** - Validates email format and contact number (10 digits)
✅ **Auto Clear Fields** - Form fields are cleared after successful submission
✅ **Responsive Design** - Works on desktop, tablet, and mobile devices
✅ **Beautiful UI** - Modern gradient design with hover effects and smooth transitions

## Project Structure

```
├── index.html           # Main HTML file
├── App.js              # Main React component (state management)
├── FeedbackForm.js     # Controlled form component
├── FeedbackList.js     # Feedback display component
├── styles.css          # Application styling
└── README.md           # This file
```

## Components Overview

### App.js (Main Component)
- Manages the feedback state using `useState` hook
- Stores all feedback entries in an array
- Passes `onSubmitFeedback` callback to FeedbackForm
- Passes `feedbacks` array to FeedbackList

### FeedbackForm.js (Form Component)
- Controlled form using React state
- Collects: Student Name, Email ID, Contact No., Feedback Message
- Validates all inputs before submission
- Clears form fields after successful submission
- Calls parent component's callback with feedback data

### FeedbackList.js (List Component)
- Displays all submitted feedback entries
- Shows total count of submissions
- Displays each entry in a card format
- Shows message when no feedback is submitted

## How to Run

### Method 1: Direct Browser (CDN)
1. Open the `index.html` file in your web browser
2. The application will load and be ready to use
3. No build process or npm installation required

### Method 2: Local Server
1. Install a simple HTTP server (optional but recommended)
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (npx)
   npx http-server
   ```
2. Navigate to `http://localhost:8000` (or the specified port)
3. Open the application and start submitting feedback

## Usage

1. **Fill the Form**
   - Enter your full name
   - Enter your valid email address
   - Enter your 10-digit contact number
   - Type your feedback message

2. **Submit Feedback**
   - Click the "Submit Feedback" button
   - Form will validate all fields
   - You'll see a success message

3. **View Feedback**
   - All submitted feedback appears on the right side
   - Latest feedback appears at the top
   - Feedback count is updated dynamically

## Validation Rules

- **Student Name**: Required, non-empty text
- **Email ID**: Must be a valid email format (e.g., user@domain.com)
- **Contact No.**: Must be exactly 10 digits
- **Feedback Message**: Required, minimum message required

## Technologies Used

- **React 18** - UI library (via CDN)
- **Babel** - JavaScript transpiler (via CDN)
- **CSS3** - Styling with flexbox and grid
- **Vanilla JavaScript** - No additional dependencies

## Key Features Explanation

### Controlled Form
The FeedbackForm uses React's controlled component approach:
```javascript
const [formData, setFormData] = React.useState({
  studentName: '',
  email: '',
  contactNo: '',
  feedbackMessage: ''
});
```

### State Lifting
The feedback state is managed in the parent App component and passed down:
- `FeedbackForm` sends new feedback via callback
- `FeedbackList` receives and displays feedback

### Dynamic Update
When feedback is submitted:
1. Form data is validated
2. Callback is triggered in parent component
3. State is updated with new entry
4. FeedbackList automatically re-renders
5. Form fields are cleared

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Breakpoints

- **Desktop**: Full two-column layout (> 768px)
- **Tablet**: Stacked layout (481px - 768px)
- **Mobile**: Full-width layout (< 480px)

## Future Enhancements

- Add delete feedback functionality
- Add edit feedback functionality
- Local storage persistence
- Export feedback to CSV
- Star rating system
- Category selection for feedback
- Admin dashboard

## Notes

- Data is stored only in memory and will be lost on page refresh
- To persist data, integrate with a backend API or local storage
- Email and contact validation uses regex patterns for basic validation

---

**Created**: May 2026
**Purpose**: Educational - Full Stack Development Tutorial
