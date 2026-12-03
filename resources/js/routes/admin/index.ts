import academicYears from './academic-years'
import students from './students'
import projectAssignments from './project-assignments'
import projectSubmissions from './project-submissions'
const admin = {
    academicYears: Object.assign(academicYears, academicYears),
students: Object.assign(students, students),
projectAssignments: Object.assign(projectAssignments, projectAssignments),
projectSubmissions: Object.assign(projectSubmissions, projectSubmissions),
}

export default admin