# React Quiz App

A dynamic movie quiz application built with React.

## Features

- **Interactive Quiz**: Answer questions with a dynamic timer.
- **Dynamic Shuffling**: Answers are randomized for each question to provide a challenging experience.
- **Timer System**: Each question has a limited time to answer, with specific countdowns for selection and confirmation phases.
- **Summary Dashboard**: View your performance at the end of the quiz, including skipped, correct, and wrong answers.
- **Restart Functionality**: Easily restart the quiz at any time.

## Technologies Used

- **React**: Frontend library for building the user interface.
- **CSS3**: Custom styling for a modern, responsive design.
- **JavaScript (ES6+)**: Logic and state management.
- **Vite**: Build tool for fast development and bundling.

## Project Structure

- `src/components/`: Contains all reusable React components (Quiz, Question, Summary, etc.).
- `src/questions.js`: Centralized data file containing the movie trivia questions.
- `src/assets/`: Static assets like images and logos.

## How to Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Questions Data Format

Questions are stored in `src/questions.js` using the following structure:
```javascript
{
    id: 'unique-id',
    text: 'Question text here?',
    answers: [
        'Correct Answer', // The first answer must ALWAYS be the correct one
        'Wrong Answer 1',
        'Wrong Answer 2',
        'Wrong Answer 3'
    ]
}
```
The application logic automatically shuffles these answers when displaying them to the user.
