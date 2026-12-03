import DashboardController from './DashboardController'
import LearningPathController from './LearningPathController'
import ProgressController from './ProgressController'
import SandboxController from './SandboxController'
import LessonController from './LessonController'
import ProjectSubmissionController from './ProjectSubmissionController'
import QuizController from './QuizController'
import Admin from './Admin'
import ProfileController from './ProfileController'
import Auth from './Auth'
const Controllers = {
    DashboardController: Object.assign(DashboardController, DashboardController),
LearningPathController: Object.assign(LearningPathController, LearningPathController),
ProgressController: Object.assign(ProgressController, ProgressController),
SandboxController: Object.assign(SandboxController, SandboxController),
LessonController: Object.assign(LessonController, LessonController),
ProjectSubmissionController: Object.assign(ProjectSubmissionController, ProjectSubmissionController),
QuizController: Object.assign(QuizController, QuizController),
Admin: Object.assign(Admin, Admin),
ProfileController: Object.assign(ProfileController, ProfileController),
Auth: Object.assign(Auth, Auth),
}

export default Controllers