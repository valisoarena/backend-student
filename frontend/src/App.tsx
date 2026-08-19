import { useEffect, useState } from 'react';
import './App.css';

type Student = {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
};

function App() {
  const [students, setStudents] = useState<Student[]>([]);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');

  // ID of the student currently being edited
  const [editingId, setEditingId] = useState<number | null>(null);

  // Get all students
  useEffect(() => {
    async function getStudents() {
      try {
        const response = await fetch(
          'http://localhost:3000/studentList'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch students');
        }

        const data: Student[] = await response.json();

        setStudents(data);
      } catch (error) {
        console.error('Error:', error);
      }
    }

    getStudents();
  }, []);

  // Add or update a student
  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    try {
      const studentData = {
        firstName: firstName,
        lastName: lastName,
        age: Number(age),
      };

      let response: Response;

      if (editingId !== null) {
        // Update student
        response = await fetch(
          `http://localhost:3000/studentList/${editingId}`,
          {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(studentData),
          }
        );
      } else {
        // Create student
        response = await fetch(
          'http://localhost:3000/studentList',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(studentData),
          }
        );
      }

      if (!response.ok) {
        throw new Error('Request failed');
      }

      const savedStudent: Student = await response.json();

      if (editingId !== null) {
        // Replace the old student with the updated student
        setStudents((currentStudents) =>
          currentStudents.map((student) =>
            student.id === editingId
              ? savedStudent
              : student
          )
        );

        console.log('Student updated:', savedStudent);
      } else {
        // Add the new student to the list
        setStudents((currentStudents) => [
          ...currentStudents,
          savedStudent,
        ]);

        console.log('Student created:', savedStudent);
      }

      // Clear the form
      setFirstName('');
      setLastName('');
      setAge('');
      setEditingId(null);
    } catch (error) {
      console.error('Error:', error);
    }
  }

  // Load a student into the form
  function handleEdit(student: Student) {
    setEditingId(student.id);
    setFirstName(student.firstName);
    setLastName(student.lastName);
    setAge(String(student.age));
  }

  // Cancel editing
  function handleCancelEdit() {
    setEditingId(null);
    setFirstName('');
    setLastName('');
    setAge('');
  }

  async function handleDelete(id: number) {
    try {
      const response = await fetch(
        `http://localhost:3000/studentList/${id}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete student');
      }

      // Remove the student from the list
      setStudents((currentStudents) =>
        currentStudents.filter((student) => student.id !== id)
      );

      console.log('Student deleted:', id);
    } catch (error) {
      console.error('Error:', error);
    }
  }

  return (
    <main className="app">

      {/* Header */}
      <header className="header">
        <h1>My Students</h1>
        <p>Manage your students easily</p>
      </header>

      {/* Add / Edit Student Form */}
      <section className="student-form">

        <h2>
          {editingId !== null
            ? 'Edit Student'
            : 'Add Student'}
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="form-row">

            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(event) =>
                setFirstName(event.target.value)
              }
              required
            />

            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(event) =>
                setLastName(event.target.value)
              }
              required
            />

            <input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(event) =>
                setAge(event.target.value)
              }
              min="1"
              required
            />

          </div>

          <div className="form-buttons">
            <button type="submit">
              {editingId !== null
                ? 'Update Student'
                : 'Add Student'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            )}
          </div>

        </form>
      </section>

      {/* Student List */}
      <section className="student-list">

        <h2>Student List</h2>

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.id}>

                  <td>{student.id}</td>

                  <td>{student.firstName}</td>

                  <td>{student.lastName}</td>

                  <td>{student.age}</td>

                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

    </main>
  );
}

export default App;