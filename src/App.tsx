import './App.css'

function App() {
  const studentName: String = "Maica Margarette L. Dela Cruz";
  const course: String = "BSIT - 3A";
  const isEnrolled: boolean = true;
  const subjects: String [] = ["Web Development", "Data Structures", "Networking"];
return(
  <>
    <h1>{studentName}</h1>
    <p>{course}</p>
    <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>
    <ul>
      {subjects.map((subject, index) =>(
        <li key={index}>{subject}</li>
      ))}
    </ul>
  </>
)   
  
}

export default App
