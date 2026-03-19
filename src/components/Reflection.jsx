import React from 'react';
import './Reflection.css';

const Reflection = () => {
  const reflections = [
    {
      title: 'Learning Journey',
      period: '2022 - Present',
      description: 'Embracing continuous learning in web development. Every project teaches something new about user experience, performance optimization, and clean code practices.'
    },
    {
      title: 'Growth Mindset',
      period: '2020 - 2022',
      description: 'Realizing that every challenge is an opportunity to grow. Learning from failures and celebrating small wins in the development process.'
    },
    {
      title: 'Passion for Code',
      period: '2019 - 2020',
      description: 'Discovering the joy of creating something from nothing. Understanding that coding is not just a skill, but a way of thinking and problem-solving.'
    }
  ];

  return (
    <section id="reflection" className="reflection">
      <div className="container">
        <h2>Reflection</h2>

        <div className="reflection-questions">
          <div className="reflection-card">
            <h3>1. What are the concepts you’ve learned in our discussion in Full-stack development and React.js Framework?</h3>
            <p>
              I learned component-based design, the use of React functional components and hooks like <code>useState</code> / <code>useEffect</code>, and client-side navigation using React Router. I also learned about responsive UI, CSS theming with dark mode and light mode, and how to organize a real-world web portfolio project.
            </p>
          </div>

          <div className="reflection-card">
            <h3>2. What are the concepts that you still want to learn further?</h3>
            <p>
              I want to learn state management with Context API / Redux, backend API creation with Node.js and Express, database integration, authentication, and deployment (Netlify, Vercel). I also aim to explore testing tools like Jest and React Testing Library.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reflection;