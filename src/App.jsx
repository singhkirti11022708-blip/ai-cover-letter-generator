import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [skills, setSkills] = useState("");
  const [letter, setLetter] = useState("");

  const generateLetter = () => {
    const coverLetter = `
Dear Hiring Manager,

My name is ${name}. I am applying for the ${role} position at ${company}.

My skills include ${skills}. I am excited to contribute to your company.

Thank you for your time and consideration.

Sincerely,
${name}
`;
    setLetter(coverLetter);
  };

  return (
    <div className="container">
      <h1>AI Cover Letter Generator</h1>

      <input
        type="text"
        placeholder="Candidate Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Job Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        type="text"
        placeholder="Target Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <textarea
        placeholder="Key Skills"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />

      <button onClick={generateLetter}>
        Generate Cover Letter
      </button>

      <textarea
        rows="12"
        value={letter}
        readOnly
      />
    </div>
  );
}

export default App;