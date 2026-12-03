import AcademicYearController from './AcademicYearController'
import StudentController from './StudentController'
import ProjectAssignmentController from './ProjectAssignmentController'
const Admin = {
    AcademicYearController: Object.assign(AcademicYearController, AcademicYearController),
StudentController: Object.assign(StudentController, StudentController),
ProjectAssignmentController: Object.assign(ProjectAssignmentController, ProjectAssignmentController),
}

export default Admin