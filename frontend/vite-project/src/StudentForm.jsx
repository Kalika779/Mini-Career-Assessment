import React from 'react'
import { useState , useEffect } from 'react'
import { add , update} from './api'
import "./StudentForm.css"

function StudentForm({goToDashboard,studentData}) {
    const isEdit = studentData!==null;
    const [student,setStudent] = useState({
        name:"",
        class_name:"",
        interests:"",
        aptitude_score:"",
    });


    useEffect(()=>{
        if(studentData){
            setStudent({
                name:studentData.name,
                class_name: studentData.class_name,
                interests : studentData.interests,
                aptitude_score: studentData.aptitude_score,
            })
        }
    },[studentData])

    const handleChange = (e)=>{
        const {name,value} = e.target;
        setStudent({
            ...student,
            [name]:value
        });
    };

    const handleSubmit = async(e)=>{
        e.preventDefault()
        try{
            if(isEdit){
                await update(studentData.id,student)
                alert("Student Record Updated Successfully")
            }
            else{
                await add(student)
                alert("Student Record Added Successfully.")
            }
            
            setStudent({
                name:"",
                class_name:"",
                interests:"",
                aptitude_score:"",
            });

            // goToDashboard()
        }
        catch(error){
            console.log(error);
            alert("Error while saving student")
        }
    };

    return(
        <div className="student-form-container">
            <div className="student-form">
            <h1>Student Assessment Form</h1>
            <form onSubmit={handleSubmit}>
                <label>Student Name</label>
                <input type="text" name='name' value={student.name} onChange={handleChange} placeholder='Enter Student Name' required/>
                <label>Class</label>
                <input type="text" name='class_name' value={student.class_name} onChange={handleChange} placeholder='Enter Class' required/>
                <label>Interests</label>
                <input type="text" name='interests' value={student.interests} onChange={handleChange} placeholder='Enter Interests Eg: AI,Maths etc.' required/>
                <label>Aptitude Score</label>
                <input type="number" name='aptitude_score' value={student.aptitude_score} onChange={handleChange} placeholder='Enter Aptitude Score(0-100)' required/>
                <button type='submit' className='submit-btn'>{isEdit ? "Update Student" : "Add Student"}</button>
                <button type='button' onClick={goToDashboard} className='back-btn'>Go to Dashboard</button>

            </form>
            </div>
        </div>
    );
}
export default StudentForm