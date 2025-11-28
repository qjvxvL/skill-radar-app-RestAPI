require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/database');
const app = express();
const PORT = process.env.PORT || 3000;

// Import Middleware
const logRequest = require('./middleware/logs');

// Middleware
app.use(cors());
app.use(express.json());
app.use(logRequest);

// Import Routes
const userRoutes = require('./routes/userRoute');
const learningPathRoutes = require('./routes/learningPathRoute');
const courseLevelRoutes = require('./routes/courseLevelRoute');
const courseRoutes = require('./routes/courseRoute');
const skillRoutes = require('./routes/skillRoute');
const courseSkillRoutes = require('./routes/courseSkillRoute');
const userCourseRoutes = require('./routes/userCourseRoute');
const skillRadarRoutes = require('./routes/skillRadarRoute');

// Use Routes
app.use('/api/users', userRoutes);
app.use('/api/learning-paths', learningPathRoutes);
app.use('/api/course-levels', courseLevelRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/course-skills', courseSkillRoutes);
app.use('/api/user-courses', userCourseRoutes);
app.use('/api/skill-radar', skillRadarRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Skill Radar API is running!',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      learningPaths: '/api/learning-paths',
      courseLevels: '/api/course-levels',
      courses: '/api/courses',
      skills: '/api/skills',
      courseSkills: '/api/course-skills',
      userCourses: '/api/user-courses',
      skillRadar: '/api/skill-radar/:userId'
    }
  });
});

// Middleware 404
app.use((req, res) => {
  res.status(404).json({ error: '404 Not Found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/`);
});