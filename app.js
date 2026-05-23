// SurvAI - Survey Management System Application Logic

const NON_ACADEMIC_DEPARTMENTS = [
  // Batch 1 / General Services
  'Admissions, Marketing & Strategic Communications',
  'University Registrar',
  'Basic Education Registrar',
  'Scholarship & Student Financial Assistance',
  'Security Office',
  'Treasury Office',
  'Dean for Student and Alumni Affairs',
  'Office of Student Affairs',
  'Library',
  // Batch 2
  'VP for Auxiliary and Administrative Affairs',
  'Campus Ministry Office',
  'Information & Communications Technology',
  'Planning & Quality Management',
  // Batch 3
  'Property Office',
  'Purchasing Office',
  'Sports Development Office',
  'University Health Center',
  'University Museum',
  // Batch 4
  'VP for Research, Extension, & Linkages',
  'Chief Finance Officer',
  'Accounting Office',
  'Budget Office',
  'Resources Office',
  'University Research Center',
  'Guidance Center',
  'SILIP',
  'CALL',
  'Technology Business Incubator',
  'VP for Academic Affairs (VPAA)'
];

const ACADEMIC_DEPARTMENTS = [
  'Elementary Department',
  'Junior High School Department (JHS)',
  'Senior High School Department (SHS)',
  'School of Computer and Information Sciences (SCIS)',
  'School of Law',
  'School of Social and Natural Sciences (SSNS)',
  'School of Business and Accountancy (SBA)',
  'School of Teacher Education (STED)',
  'School of Nursing and Allied Health Sciences (SNAHS)',
  'College of Criminal Justice Education (CCJE)',
  'College of Engineering and Architecture (CEA)',
  'College of Arts and Sciences (CAS)',
  'College of Education and Liberal Arts (CELA)',
  'College of Maritime Education (CME)',
  'College of Sports and Exercise Education (CSEE)',
  'College of Hospitality and Tourism Management (CHTM)',
  'Institute of Graduate Studies (IGS)'
];

function generateNonAcademicSurvey(dept) {
  const slug = dept.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return {
    id: `survey-csat-nonacademic-${slug}`,
    title: `CSAT/NPS/HI Survey | ${dept}`,
    description: `Semestral monitoring of satisfaction for ${dept}.`,
    status: 'active',
    createdDate: '2026-05-20',
    questions: [
      {
        id: 'csat-consent',
        type: 'consent',
        text: 'For our semestral monitoring of scores, may we request a few minutes of your time to assist the University Research Center in answering our Institutional CSAT/NPS/HI survey for the 2nd Semester S/Y 2025-2026.\n\nReminder: Please read carefully each section and item before answering.',
        page: 0
      },
      {
        id: 'csat-info',
        type: 'info-grid',
        text: 'Student Demographics',
        page: 0,
        fields: [
          { name: 'email', label: 'Email', required: true, type: 'email' },
          { name: 'role', label: 'I am a/an', required: true, type: 'select', options: ['Student', 'Faculty', 'Staff'] },
          { name: 'name', label: 'Name (Optional)', required: false, type: 'text', placeholder: 'e.g. John Doe' },
          { name: 'college', label: 'Department/College Affiliation', required: true, type: 'select', options: ACADEMIC_DEPARTMENTS },
          { name: 'yearLevel', label: 'Year Level', required: true, type: 'select', options: ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'] },
          { name: 'targetOffice', label: 'Office to Evaluate', required: true, type: 'select', options: [dept] }
        ]
      },
      {
        id: 'csat-matrix',
        type: 'likert-matrix',
        text: 'LEVEL OF SATISFACTION\nSelect from 1-5 your level of satisfaction in each aspect.\n\nFACILITIES - refers to the unit\'s office conduciveness/availability of tools, equipment, and other resources deemed important in the performance of a quality service/accessibility of office location.\nSERVICES - refers to the major function of the office as stated in its operations manual.\nATTITUDE OF STAFF - refers to the behavior of the staff in dealing with their customers.',
        page: 1,
        rows: [
          'Facilities',
          'Services',
          'Attitude of Staff'
        ],
        columns: [
          '1 - Extremely dissatisfied',
          '2 - Dissatisfied',
          '3 - Neutral',
          '4 - Satisfied',
          '5 - Very satisfied'
        ]
      },
      {
        id: 'csat-feedback-facilities',
        type: 'text',
        text: 'What do you recommend to improve customer satisfaction of the evaluated office in terms of Facilities?',
        page: 2
      },
      {
        id: 'csat-feedback-services',
        type: 'text',
        text: 'What do you recommend to improve customer satisfaction of the evaluated office in terms of Services?',
        page: 2
      },
      {
        id: 'csat-feedback-staff',
        type: 'text',
        text: 'What do you recommend to improve customer satisfaction of the evaluated office in terms of Attitude of Staff?',
        page: 2
      },
      {
        id: 'csat-feedback-overall',
        type: 'text',
        text: 'OVERALL Feedback',
        page: 2
      },
      {
        id: 'csat-nps-office',
        type: 'nps',
        text: 'NET PROMOTER SCORE: How likely are you to recommend the evaluated Office to your colleagues/others?',
        page: 3,
        scaleMin: 1,
        scaleMax: 10,
        labelMin: 'Least Likely',
        labelMax: 'Very Likely'
      },
      {
        id: 'csat-nps-unc',
        type: 'nps',
        text: 'How likely are you to recommend UNC to your family and friends?',
        page: 3,
        scaleMin: 1,
        scaleMax: 10,
        labelMin: 'Least Likely',
        labelMax: 'Very Likely'
      },
      {
        id: 'csat-nps-reason',
        type: 'text',
        text: 'Please state your reason why.',
        page: 3
      },
      {
        id: 'csat-hi-office',
        type: 'happiness',
        text: 'HAPPINESS INDEX: How happy are you with the services of the evaluated Office?',
        page: 4,
        scaleMin: 1,
        scaleMax: 10,
        labelMin: 'Unhappy',
        labelMax: 'Very Happy'
      },
      {
        id: 'csat-hi-unc',
        type: 'happiness',
        text: 'How happy are you in UNC as a whole?',
        page: 4,
        scaleMin: 1,
        scaleMax: 10,
        labelMin: 'Unhappy',
        labelMax: 'Very Happy'
      }
    ]
  };
}

const MOCK_NON_ACADEMIC_RESPONSES = {
  'Library': [
    {
      'csat-consent': true,
      'csat-info': { email: 'student.lib@unc.edu', role: 'Student', name: 'John Doe', college: 'School of Computer and Information Sciences (SCIS)', yearLevel: '3rd Year', targetOffice: 'Library' },
      'csat-matrix': { 'Facilities': 5, 'Services': 4, 'Attitude of Staff': 5 },
      'csat-feedback-facilities': 'Excellent study cubicles and ventilation.',
      'csat-feedback-services': 'Helpful online cataloging and book search.',
      'csat-feedback-staff': 'Librarians are extremely accommodating.',
      'csat-feedback-overall': 'Perfect environment for research.',
      'csat-nps-office': 9,
      'csat-nps-unc': 10,
      'csat-nps-reason': 'Amazing research resources and quiet space.',
      'csat-hi-office': 9,
      'csat-hi-unc': 10,
      date: '2026-05-20T08:15:00.000Z'
    }
  ],
  'Treasury Office': [
    {
      'csat-consent': true,
      'csat-info': { email: 'student.treas@unc.edu', role: 'Student', name: 'Jane Doe', college: 'School of Business and Accountancy (SBA)', yearLevel: '4th Year', targetOffice: 'Treasury Office' },
      'csat-matrix': { 'Facilities': 4, 'Services': 4, 'Attitude of Staff': 4 },
      'csat-feedback-facilities': 'Clean payment windows and queuing lanes.',
      'csat-feedback-services': 'Accurate student account billing.',
      'csat-feedback-staff': 'Cashiers are efficient.',
      'csat-feedback-overall': 'Tuition payment process was smooth.',
      'csat-nps-office': 8,
      'csat-nps-unc': 9,
      'csat-nps-reason': 'Very clear assessment guides and billing details.',
      'csat-hi-office': 8,
      'csat-hi-unc': 9,
      date: '2026-05-21T10:45:00.000Z'
    }
  ],
  'University Registrar': [
    {
      'csat-consent': true,
      'csat-info': { email: 'student.reg@unc.edu', role: 'Student', name: 'Carlos Ramos', college: 'College of Engineering and Architecture (CEA)', yearLevel: '2nd Year', targetOffice: 'University Registrar' },
      'csat-matrix': { 'Facilities': 4, 'Services': 3, 'Attitude of Staff': 4 },
      'csat-feedback-facilities': 'Waiting area can get crowded during enrollment.',
      'csat-feedback-services': 'Enrollment processing is stable.',
      'csat-feedback-staff': 'Responsive registrar clerks.',
      'csat-feedback-overall': 'Document requests are handled systematically.',
      'csat-nps-office': 7,
      'csat-nps-unc': 8,
      'csat-nps-reason': 'Stable digital portal, but queues could be shorter.',
      'csat-hi-office': 8,
      'csat-hi-unc': 8,
      date: '2026-05-20T09:00:00.000Z'
    }
  ],
  'University Health Center': [
    {
      'csat-consent': true,
      'csat-info': { email: 'student.health@unc.edu', role: 'Student', name: 'Maria Santos', college: 'School of Nursing and Allied Health Sciences (SNAHS)', yearLevel: '1st Year', targetOffice: 'University Health Center' },
      'csat-matrix': { 'Facilities': 3, 'Services': 3, 'Attitude of Staff': 5 },
      'csat-feedback-facilities': 'Needs more diagnostic tools and medical stock.',
      'csat-feedback-services': 'Consultation is thorough.',
      'csat-feedback-staff': 'Nurses are very caring.',
      'csat-feedback-overall': 'Reliable campus first-aid care.',
      'csat-nps-office': 8,
      'csat-nps-unc': 9,
      'csat-nps-reason': 'Quick response to emergencies.',
      'csat-hi-office': 8,
      'csat-hi-unc': 9,
      date: '2026-05-20T10:30:00.000Z'
    }
  ],
  'Information & Communications Technology': [
    {
      'csat-consent': true,
      'csat-info': { email: 'faculty.ict@unc.edu', role: 'Faculty', name: 'Alan Turing', college: 'School of Computer and Information Sciences (SCIS)', yearLevel: '4th Year', targetOffice: 'Information & Communications Technology' },
      'csat-matrix': { 'Facilities': 5, 'Services': 5, 'Attitude of Staff': 5 },
      'csat-feedback-facilities': 'Excellent campus server infrastructure.',
      'csat-feedback-services': 'Superb network support and accounts resolution.',
      'csat-feedback-staff': 'Support team is highly competent.',
      'csat-feedback-overall': 'Outstanding tech deployment across classrooms.',
      'csat-nps-office': 10,
      'csat-nps-unc': 10,
      'csat-nps-reason': 'Highly reliable high-speed campus WiFi.',
      'csat-hi-office': 10,
      'csat-hi-unc': 10,
      date: '2026-05-22T14:20:00.000Z'
    }
  ]
};

// // Initial Mock Data to populate the database on first load
const INITIAL_SURVEYS = [
  {
    id: 'survey-csat-academic',
    title: 'CSAT/NPS/HI Survey | Academic Departments',
    description: 'Semestral monitoring of satisfaction for academic departments.',
    status: 'active',
    createdDate: '2026-05-20',
    questions: [
      {
        id: 'csat-consent',
        type: 'consent',
        text: 'For our semestral monitoring of scores, may we request a few minutes of your time to assist the University Research Center in answering our Institutional CSAT/NPS/HI survey for the 2nd Semester S/Y 2025-2026.\n\nReminder: Please read carefully each section and item before answering.',
        page: 0
      },
      {
        id: 'csat-info',
        type: 'info-grid',
        text: 'Student Demographics',
        page: 0,
        fields: [
          { name: 'email', label: 'Email', required: true, type: 'email' },
          { name: 'role', label: 'I am a/an', required: true, type: 'select', options: ['Student', 'Faculty', 'Staff'] },
          { name: 'name', label: 'Name (Optional)', required: false, type: 'text', placeholder: 'e.g. John Doe' },
          { name: 'college', label: 'Department/College Affiliation', required: true, type: 'select', options: ACADEMIC_DEPARTMENTS },
          { name: 'yearLevel', label: 'Year Level', required: true, type: 'select', options: ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'] },
          { name: 'targetOffice', label: 'Department to Evaluate', required: true, type: 'select', options: ACADEMIC_DEPARTMENTS }
        ]
      },
      {
        id: 'csat-matrix',
        type: 'likert-matrix',
        text: 'LEVEL OF SATISFACTION\nSelect from 1-5 your level of satisfaction in each aspect.\n\nFACILITIES - refers to the unit\'s conduciveness/availability of tools, equipment, and other resources deemed important in the performance of a quality service/accessibility of location.\nSERVICES - refers to the major function of the department as stated in its operations manual.\nATTITUDE OF STAFF/FACULTY - refers to the behavior of the staff/faculty in dealing with their students.',
        page: 1,
        rows: [
          'Facilities',
          'Services',
          'Attitude of Staff/Faculty'
        ],
        columns: [
          '1 - Extremely dissatisfied',
          '2 - Dissatisfied',
          '3 - Neutral',
          '4 - Satisfied',
          '5 - Very satisfied'
        ]
      },
      {
        id: 'csat-feedback-facilities',
        type: 'text',
        text: 'What do you recommend to improve customer satisfaction of the selected department in terms of Facilities?',
        page: 2
      },
      {
        id: 'csat-feedback-services',
        type: 'text',
        text: 'What do you recommend to improve customer satisfaction of the selected department in terms of Services?',
        page: 2
      },
      {
        id: 'csat-feedback-staff',
        type: 'text',
        text: 'What do you recommend to improve customer satisfaction of the selected department in terms of Attitude of Staff/Faculty?',
        page: 2
      },
      {
        id: 'csat-feedback-overall',
        type: 'text',
        text: 'OVERALL Feedback',
        page: 2
      },
      {
        id: 'csat-nps-office',
        type: 'nps',
        text: 'NET PROMOTER SCORE: How likely are you to recommend the evaluated Department to your colleagues/others?',
        page: 3,
        scaleMin: 1,
        scaleMax: 10,
        labelMin: 'Least Likely',
        labelMax: 'Very Likely'
      },
      {
        id: 'csat-nps-unc',
        type: 'nps',
        text: 'How likely are you to recommend UNC to your family and friends?',
        page: 3,
        scaleMin: 1,
        scaleMax: 10,
        labelMin: 'Least Likely',
        labelMax: 'Very Likely'
      },
      {
        id: 'csat-nps-reason',
        type: 'text',
        text: 'Please state your reason why.',
        page: 3
      },
      {
        id: 'csat-hi-office',
        type: 'happiness',
        text: 'HAPPINESS INDEX: How happy are you with the services of the evaluated Department?',
        page: 4,
        scaleMin: 1,
        scaleMax: 10,
        labelMin: 'Unhappy',
        labelMax: 'Very Happy'
      },
      {
        id: 'csat-hi-unc',
        type: 'happiness',
        text: 'How happy are you in UNC as a whole?',
        page: 4,
        scaleMin: 1,
        scaleMax: 10,
        labelMin: 'Unhappy',
        labelMax: 'Very Happy'
      }
    ]
  }
].concat(NON_ACADEMIC_DEPARTMENTS.map(generateNonAcademicSurvey));

const INITIAL_RESPONSES = {
  'survey-csat-academic': [
    {
      'csat-consent': true,
      'csat-info': {
        email: 'student.cea@unc.edu',
        role: 'Student',
        name: 'Carlos Ruiz',
        college: 'College of Engineering and Architecture (CEA)',
        yearLevel: '4th Year',
        targetOffice: 'College of Engineering and Architecture (CEA)'
      },
      'csat-matrix': {
        'Facilities': 4,
        'Services': 5,
        'Attitude of Staff/Faculty': 5
      },
      'csat-feedback-facilities': 'Classroom drawing boards are well-maintained.',
      'csat-feedback-services': 'Dean office executes documents promptly.',
      'csat-feedback-staff': 'Admin staff were polite.',
      'csat-feedback-overall': 'Overall very happy with CEA instructional services.',
      'csat-nps-office': 9,
      'csat-nps-unc': 10,
      'csat-nps-reason': 'Approachable deans and solid board exam coaching.',
      'csat-hi-office': 9,
      'csat-hi-unc': 9,
      date: '2026-05-18T10:00:00.000Z'
    },
    {
      'csat-consent': true,
      'csat-info': {
        email: 'student.scis@unc.edu',
        role: 'Student',
        name: 'Angelica Ramos',
        college: 'School of Computer and Information Sciences (SCIS)',
        yearLevel: '3rd Year',
        targetOffice: 'School of Computer and Information Sciences (SCIS)'
      },
      'csat-matrix': {
        'Facilities': 5,
        'Services': 5,
        'Attitude of Staff/Faculty': 5
      },
      'csat-feedback-facilities': 'Computer laboratory specs are excellent!',
      'csat-feedback-services': 'Fast subject evaluation approvals.',
      'csat-feedback-staff': 'SCIS faculty are incredibly competent.',
      'csat-feedback-overall': 'Thriving and supportive academic culture.',
      'csat-nps-office': 10,
      'csat-nps-unc': 10,
      'csat-nps-reason': 'State of the art laboratory setups and friendly professors.',
      'csat-hi-office': 10,
      'csat-hi-unc': 10,
      date: '2026-05-19T14:30:00.000Z'
    }
  ]
};

// Add dynamically generated responses for non-academic surveys
NON_ACADEMIC_DEPARTMENTS.forEach(dept => {
  const slug = dept.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const surveyId = `survey-csat-nonacademic-${slug}`;
  INITIAL_RESPONSES[surveyId] = MOCK_NON_ACADEMIC_RESPONSES[dept] || [
    {
      'csat-consent': true,
      'csat-info': { email: 'student@unc.edu', role: 'Student', name: 'Anonymous Student', college: 'School of Computer and Information Sciences (SCIS)', yearLevel: '2nd Year', targetOffice: dept },
      'csat-matrix': { 'Facilities': 4, 'Services': 4, 'Attitude of Staff': 4 },
      'csat-feedback-facilities': 'Clean and well-ventilated office space.',
      'csat-feedback-services': 'Processes are fast and straightforward.',
      'csat-feedback-staff': 'Accommodating and polite staff.',
      'csat-feedback-overall': 'Very good experience overall.',
      'csat-nps-office': 8,
      'csat-nps-unc': 9,
      'csat-nps-reason': 'Helpful administration and clear guidance.',
      'csat-hi-office': 8,
      'csat-hi-unc': 9,
      date: new Date().toISOString()
    }
  ];
});

// Database Management Class utilizing LocalStorage
class SurvAIDatabase {
  constructor() {
    this.init();
  }

  init() {
    let surveys = null;
    try {
      surveys = JSON.parse(localStorage.getItem('survai_surveys'));
    } catch (e) {}

    // Check if new surveys are present or deprecated surveys exist, if so, force re-initialization
    const hasDeprecatedSurveys = surveys && surveys.some(s => ['survey-1', 'survey-3', 'survey-course-eval', 'survey-2'].includes(s.id));
    const hasNewSurveys = surveys && surveys.some(s => s.id === 'survey-csat-nonacademic-library');
    if (!surveys || !hasNewSurveys || hasDeprecatedSurveys) {
      localStorage.setItem('survai_surveys', JSON.stringify(INITIAL_SURVEYS));
      localStorage.setItem('survai_responses', JSON.stringify(INITIAL_RESPONSES));
      localStorage.setItem('survai_student_completed', JSON.stringify([]));
    }

    if (!localStorage.getItem('survai_surveys')) {
      localStorage.setItem('survai_surveys', JSON.stringify(INITIAL_SURVEYS));
    }
    if (!localStorage.getItem('survai_responses')) {
      localStorage.setItem('survai_responses', JSON.stringify(INITIAL_RESPONSES));
    }
    if (!localStorage.getItem('survai_student_completed')) {
      localStorage.setItem('survai_student_completed', JSON.stringify([]));
    }
  }

  getStudentCompleted() {
    if (!localStorage.getItem('survai_student_completed')) {
      localStorage.setItem('survai_student_completed', JSON.stringify([]));
    }
    return JSON.parse(localStorage.getItem('survai_student_completed')) || [];
  }

  addStudentCompleted(surveyId) {
    const completed = this.getStudentCompleted();
    if (!completed.includes(surveyId)) {
      completed.push(surveyId);
      localStorage.setItem('survai_student_completed', JSON.stringify(completed));
    }
  }

  getSurveys() {
    return JSON.parse(localStorage.getItem('survai_surveys')) || [];
  }

  getSurveyById(id) {
    const surveys = this.getSurveys();
    return surveys.find(s => s.id === id);
  }

  saveSurvey(survey) {
    const surveys = this.getSurveys();
    const index = surveys.findIndex(s => s.id === survey.id);
    if (index >= 0) {
      surveys[index] = survey;
    } else {
      surveys.push(survey);
    }
    localStorage.setItem('survai_surveys', JSON.stringify(surveys));
    return survey;
  }

  deleteSurvey(id) {
    let surveys = this.getSurveys();
    surveys = surveys.filter(s => s.id !== id);
    localStorage.setItem('survai_surveys', JSON.stringify(surveys));

    const responses = this.getAllResponses();
    delete responses[id];
    localStorage.setItem('survai_responses', JSON.stringify(responses));
  }

  getAllResponses() {
    return JSON.parse(localStorage.getItem('survai_responses')) || {};
  }

  getResponsesForSurvey(surveyId) {
    const responses = this.getAllResponses();
    if (surveyId === 'all') {
      let all = [];
      Object.values(responses).forEach(arr => {
        all = all.concat(arr);
      });
      return all;
    }
    return responses[surveyId] || [];
  }

  saveResponse(surveyId, responseData) {
    const responses = this.getAllResponses();
    if (!responses[surveyId]) {
      responses[surveyId] = [];
    }
    responseData.date = new Date().toISOString();
    responses[surveyId].push(responseData);
    localStorage.setItem('survai_responses', JSON.stringify(responses));
    
    // Add to logs or activity
    this.logActivity('response', `New response submitted for <strong>${this.getSurveyById(surveyId).title}</strong>`);
    return responseData;
  }

  getActivities() {
    return JSON.parse(localStorage.getItem('survai_activities')) || [];
  }

  logActivity(type, desc) {
    const activities = this.getActivities();
    activities.unshift({
      type,
      desc,
      time: 'Just now'
    });
    // Keep max 15 activities
    if (activities.length > 15) {
      activities.pop();
    }
    localStorage.setItem('survai_activities', JSON.stringify(activities));
  }

  resetDatabase() {
    localStorage.removeItem('survai_surveys');
    localStorage.removeItem('survai_responses');
    localStorage.removeItem('survai_activities');
    localStorage.removeItem('survai_student_completed');
    this.init();
  }
}

const db = new SurvAIDatabase();

// AI Template Prompt-Based Database (Simulated Generation Templates)
const AI_QUESTION_TEMPLATES = {
  faculty: {
    title: 'Student Evaluation of Faculty Performance',
    description: 'Gather feedback on instructional methods, learning pacing, assessment fairness, and instructor accessibility.',
    questions: [
      { id: 'aq1', type: 'rating', text: 'Overall instructional effectiveness of the faculty member.' },
      { id: 'aq2', type: 'scale', text: 'The instructor explained complex topics clearly and was available for consultations.', scaleMin: 1, scaleMax: 5, labelMin: 'Strongly Disagree', labelMax: 'Strongly Agree' },
      { id: 'aq3', type: 'yesno', text: 'Were lessons delivered in alignment with the university calendar and syllabus?' },
      { id: 'aq4', type: 'choice', text: 'Which teaching modality did you find most beneficial for this course?', choices: ['F2F Interactive Lectures', 'Laboratory & Practical Work', 'Blended Learning Canvas Activities', 'Independent Peer Study Groups'] },
      { id: 'aq5', type: 'text', text: "Provide any suggestions or comments to help improve the instructor's delivery." }
    ]
  },
  library: {
    title: 'UNC Library Resources & Services Evaluation',
    description: 'Assess print collections, digital database subscriptions, library personnel assistance, and learning spaces.',
    questions: [
      { id: 'aq1', type: 'rating', text: 'Rate the general helpfulness and approachability of library personnel.' },
      { id: 'aq2', type: 'scale', text: 'How would you rate the quietness and comfort of individual study cubicles?', scaleMin: 1, scaleMax: 10, labelMin: 'Inadequate', labelMax: 'Exceptional' },
      { id: 'aq3', type: 'yesno', text: 'Were you able to access critical reference materials online (e.g., IEEE, ProQuest)?' },
      { id: 'aq4', type: 'choice', text: 'What is your primary goal when visiting the campus library?', choices: ['Borrowing / Returning Books', 'Studying for Exams', 'Accessing E-Journals & Computers', 'Group Research & Collaboration'] },
      { id: 'aq5', type: 'text', text: 'List any textbooks, research databases, or facilities you wish to be added to the library.' }
    ]
  },
  exit: {
    title: 'UNC Graduate Exit Survey',
    description: 'Evaluate overall university experience, curriculum relevance, job-readiness, and admin office efficiency.',
    questions: [
      { id: 'aq1', type: 'rating', text: 'Overall evaluation of your academic journey and experience at UNC.' },
      { id: 'aq2', type: 'scale', text: 'How prepared do you feel for the board examinations or industry work?', scaleMin: 1, scaleMax: 5, labelMin: 'Unprepared', labelMax: 'Fully Prepared' },
      { id: 'aq3', type: 'yesno', text: 'Would you recommend the University of Nueva Caceres to future college students?' },
      { id: 'aq4', type: 'choice', text: 'What is your post-graduation career path?', choices: ['Employment in Private Sector', 'Government / Public Office', 'Entrepreneurship / Family Business', 'Graduate School / Advanced Studies', 'Reviewing for Licensing Board'] },
      { id: 'aq5', type: 'text', text: 'What was the most significant asset of your academic program, and what needs immediate improvement?' }
    ]
  },
  curriculum: {
    title: 'Academic Curriculum & Program Alignment Feedback',
    description: 'Assess curriculum relevance, sequence of subjects, course learning outcomes, and technical readiness.',
    questions: [
      { id: 'aq1', type: 'rating', text: 'Rate the relevance of elective subjects to modern industry trends.' },
      { id: 'aq2', type: 'scale', text: 'Rate the alignment of course prerequisites with advanced subject topics.', scaleMin: 1, scaleMax: 5, labelMin: 'Poorly Aligned', labelMax: 'Perfectly Aligned' },
      { id: 'aq3', type: 'yesno', text: 'Did the program provide adequate exposure to industry-standard tools and technologies?' },
      { id: 'aq4', type: 'choice', text: 'Which curriculum component did you find most valuable for your learning?', choices: ['Core Major Subjects', 'General Education Courses', 'On-the-Job Training / Internship', 'Thesis / Capstone Project'] },
      { id: 'aq5', type: 'text', text: 'What specific topics or tools should be added to the curriculum to enhance graduate competitiveness?' }
    ]
  },
  facilities: {
    title: 'UNC Campus Facilities & Infrastructure Review',
    description: 'Evaluate classroom ventilation, laboratory equipment, internet connectivity, and student lounge comfort.',
    questions: [
      { id: 'aq1', type: 'rating', text: 'Overall rating of laboratory facilities and PC/experimental equipment.' },
      { id: 'aq2', type: 'scale', text: 'Rate the cleanliness and maintenance of restrooms across campus.', scaleMin: 1, scaleMax: 5, labelMin: 'Very Dissatisfied', labelMax: 'Very Satisfied' },
      { id: 'aq3', type: 'yesno', text: 'Is the campus-wide student WiFi reliable for your learning needs in classrooms?' },
      { id: 'aq4', type: 'choice', text: 'Which campus area needs the most immediate maintenance or upgrading?', choices: ['Computer / Science Laboratories', 'Classroom Chairs & AC Units', 'Student Cafeteria & Restrooms', 'Athletic / Sports Complexes'] },
      { id: 'aq5', type: 'text', text: 'Describe any specific structural or maintenance issues you encountered on campus.' }
    ]
  }
};

// Global App State
const state = {
  currentView: 'dashboard', // dashboard, surveys, create-survey, analytics, settings, take-survey
  activeSurveyId: null,      // For analytics/take view
  activeFilters: 'all',      // all, active, draft, closed
  searchQuery: '',
  creatorQuestions: [],      // Array of questions in current creator session
  selectedAnswers: {},       // Temp storage for questionnaire answers: {qId: answer}
  isDarkMode: true
};

// SVG Chart Engine
class SVGChartEngine {
  static drawBarChart(containerId, data, colorOverride = null) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const width = container.clientWidth || 360;
    const height = 200;
    const padding = { top: 15, right: 20, bottom: 35, left: 110 };

    const labels = Object.keys(data);
    const values = Object.values(data);
    const maxValue = Math.max(...values, 1);

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'chart-svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const barHeight = 22;
    const barGap = 12;

    labels.forEach((label, i) => {
      const val = values[i];
      const y = padding.top + i * (barHeight + barGap);
      const labelTrunc = label.length > 16 ? label.substring(0, 14) + '..' : label;

      // Label text
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', padding.left - 10);
      text.setAttribute('y', y + barHeight / 2 + 4);
      text.setAttribute('text-anchor', 'end');
      text.setAttribute('class', 'chart-label-text');
      text.textContent = labelTrunc;
      
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = label;
      text.appendChild(title);
      svg.appendChild(text);

      // Background bar
      const bgBar = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      const maxBarWidth = width - padding.left - padding.right;
      bgBar.setAttribute('x', padding.left);
      bgBar.setAttribute('y', y);
      bgBar.setAttribute('width', maxBarWidth);
      bgBar.setAttribute('height', barHeight);
      bgBar.setAttribute('rx', 4);
      bgBar.setAttribute('class', 'chart-bar-bg');
      svg.appendChild(bgBar);

      // Active bar
      const barWidth = (val / maxValue) * maxBarWidth;
      const bar = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      bar.setAttribute('x', padding.left);
      bar.setAttribute('y', y);
      bar.setAttribute('width', 0); // Animate width in JS
      bar.setAttribute('height', barHeight);
      bar.setAttribute('rx', 4);
      bar.setAttribute('class', 'chart-bar');
      if (colorOverride) {
        bar.style.fill = colorOverride;
      }
      
      // Animate bar width
      setTimeout(() => {
        bar.setAttribute('width', barWidth);
      }, 50);

      // Value tooltip indicator on hover
      const barTitle = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      barTitle.textContent = `${val} responses (${Math.round((val / (values.reduce((a,b)=>a+b,0)||1)) * 100)}%)`;
      bar.appendChild(barTitle);

      svg.appendChild(bar);

      // Value label on bar
      const valText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      valText.setAttribute('x', padding.left + Math.max(barWidth - 25, 8));
      valText.setAttribute('y', y + barHeight / 2 + 4);
      valText.setAttribute('fill', barWidth > 25 ? '#ffffff' : 'var(--text-secondary)');
      valText.setAttribute('font-size', '10px');
      valText.setAttribute('font-weight', 'bold');
      valText.textContent = val;
      svg.appendChild(valText);
    });

    // Draw axis separator
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', padding.left - 2);
    line.setAttribute('y1', padding.top - 5);
    line.setAttribute('x2', padding.left - 2);
    line.setAttribute('y2', padding.top + labels.length * (barHeight + barGap) - 5);
    line.setAttribute('class', 'chart-axis-line');
    svg.appendChild(line);

    container.appendChild(svg);
  }

  static drawPieChart(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const width = container.clientWidth || 360;
    const height = 180;
    const radius = 65;
    const centerX = width / 3;
    const centerY = height / 2;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'chart-svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const keys = Object.keys(data);
    const values = Object.values(data);
    const total = values.reduce((a, b) => a + b, 0);

    if (total === 0) {
      container.innerHTML = '<div style="font-size:0.85rem; color:var(--text-muted);">No responses received yet</div>';
      return;
    }

    const colors = [
      'hsl(263, 90%, 62%)', // primary
      'hsl(180, 85%, 45%)', // secondary
      'hsl(38, 92%, 50%)',  // warning
      'hsl(346, 84%, 48%)', // danger
      'hsl(142, 72%, 43%)'  // success
    ];

    let startAngle = 0;
    const legendContainer = document.createElement('div');
    legendContainer.className = 'chart-legend';

    keys.forEach((key, i) => {
      const value = values[i];
      const slicePercentage = (value / total);
      const angle = slicePercentage * 360;

      // Draw Pie slice
      const x1 = centerX + radius * Math.cos((startAngle - 90) * Math.PI / 180);
      const y1 = centerY + radius * Math.sin((startAngle - 90) * Math.PI / 180);
      
      const endAngle = startAngle + angle;
      const x2 = centerX + radius * Math.cos((endAngle - 90) * Math.PI / 180);
      const y2 = centerY + radius * Math.sin((endAngle - 90) * Math.PI / 180);

      const largeArc = angle > 180 ? 1 : 0;
      
      // If it's 100%, draw complete circle
      let pathData;
      if (slicePercentage >= 0.999) {
        pathData = `
          M ${centerX} ${centerY - radius}
          A ${radius} ${radius} 0 1 1 ${centerX - 0.01} ${centerY - radius}
          Z
        `;
      } else {
        pathData = `
          M ${centerX} ${centerY}
          L ${x1} ${y1}
          A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
          Z
        `;
      }

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', pathData);
      path.setAttribute('fill', colors[i % colors.length]);
      path.setAttribute('class', 'chart-pie-slice');

      const tooltip = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      tooltip.textContent = `${key}: ${value} responses (${Math.round(slicePercentage * 100)}%)`;
      path.appendChild(tooltip);

      svg.appendChild(path);

      startAngle = endAngle;

      // Create legend item
      const leg = document.createElement('div');
      leg.className = 'legend-item';
      leg.innerHTML = `
        <span class="legend-color" style="background-color: ${colors[i % colors.length]}"></span>
        <span>${key} (${Math.round(slicePercentage * 100)}%)</span>
      `;
      legendContainer.appendChild(leg);
    });

    // Donut hole inside the pie to make it look modern
    const hole = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    hole.setAttribute('cx', centerX);
    hole.setAttribute('cy', centerY);
    hole.setAttribute('r', radius * 0.55);
    hole.setAttribute('fill', 'var(--bg-app)');
    svg.appendChild(hole);

    // Total counter in center
    const totalText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    totalText.setAttribute('x', centerX);
    totalText.setAttribute('y', centerY - 2);
    totalText.setAttribute('text-anchor', 'middle');
    totalText.setAttribute('fill', 'var(--text-primary)');
    totalText.setAttribute('font-weight', 'bold');
    totalText.setAttribute('font-size', '13px');
    totalText.textContent = total;
    svg.appendChild(totalText);

    const totalSub = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    totalSub.setAttribute('x', centerX);
    totalSub.setAttribute('y', centerY + 12);
    totalSub.setAttribute('text-anchor', 'middle');
    totalSub.setAttribute('fill', 'var(--text-muted)');
    totalSub.setAttribute('font-size', '8px');
    totalSub.setAttribute('letter-spacing', '0.5px');
    totalSub.textContent = 'TOTAL';
    svg.appendChild(totalSub);

    container.appendChild(svg);
    container.appendChild(legendContainer);
  }

  static drawTimelineChart(containerId, surveyId, satisfactionStatus = 'default') {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    // Choose dynamic colors
    let strokeColor = 'var(--accent-primary)';
    let glowColor = 'var(--accent-primary)';
    
    if (satisfactionStatus === 'poor') {
      strokeColor = 'hsl(346, 75%, 55%)'; // Soft red
      glowColor = 'hsl(346, 75%, 55%)';
    } else if (satisfactionStatus === 'neutral') {
      strokeColor = 'hsl(38, 85%, 50%)'; // Soft yellow
      glowColor = 'hsl(38, 85%, 50%)';
    } else if (satisfactionStatus === 'good') {
      strokeColor = 'hsl(142, 70%, 45%)'; // Soft green
      glowColor = 'hsl(142, 70%, 45%)';
    }

    const width = container.clientWidth || 360;
    const height = 180;
    const padding = { top: 15, right: 15, bottom: 25, left: 30 };

    const responses = db.getResponsesForSurvey(surveyId);
    
    // Group responses by date (last 7 days)
    const dates = [];
    const counts = [];
    const now = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      dates.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
      
      const count = responses.filter(r => r.date && r.date.split('T')[0] === dateStr).length;
      counts.push(count);
    }

    const totalWeeklyResponses = counts.reduce((sum, val) => sum + val, 0);
    const maxVal = Math.max(...counts, 2);

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'chart-svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;

    // Draw horizontal grid lines
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (graphHeight * i / 4);
      const grid = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      grid.setAttribute('x1', padding.left);
      grid.setAttribute('y1', y);
      grid.setAttribute('x2', width - padding.right);
      grid.setAttribute('y2', y);
      grid.setAttribute('class', 'chart-grid-line');
      svg.appendChild(grid);

      // Y axis labels
      const yVal = Math.round(maxVal - (maxVal * i / 4));
      const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      lbl.setAttribute('x', padding.left - 8);
      lbl.setAttribute('y', y + 3);
      lbl.setAttribute('text-anchor', 'end');
      lbl.setAttribute('class', 'chart-label-text');
      lbl.textContent = yVal;
      svg.appendChild(lbl);
    }

    // Build line path
    let points = [];
    dates.forEach((date, i) => {
      const x = padding.left + (graphWidth * i / (dates.length - 1));
      const y = padding.top + graphHeight - (graphHeight * counts[i] / maxVal);
      points.push({ x, y, val: counts[i], date });
    });

    const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    
    // Draw area under path with initial opacity 0 (will fade in)
    const areaData = `${pathData} L ${points[points.length - 1].x} ${padding.top + graphHeight} L ${points[0].x} ${padding.top + graphHeight} Z`;
    const area = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    area.setAttribute('d', areaData);
    area.setAttribute('fill', `url(#timelineGlow-${containerId})`);
    area.setAttribute('opacity', '0');
    area.style.transition = 'opacity 1s ease-in-out';
    svg.appendChild(area);

    // Draw line path
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('d', pathData);
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', strokeColor);
    line.setAttribute('stroke-width', '2.5');
    svg.appendChild(line);

    // Trigger animations after insertion
    setTimeout(() => {
      // Fade in the glow area
      area.setAttribute('opacity', '0.25');
      
      // Animate line path drawing from left to right
      try {
        const length = line.getTotalLength();
        line.style.transition = 'none';
        line.style.strokeDasharray = length + ' ' + length;
        line.style.strokeDashoffset = length;
        // Force reflow
        line.getBoundingClientRect();
        line.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
        line.style.strokeDashoffset = '0';
      } catch (err) {
        console.error('Error animating line path:', err);
      }
    }, 50);

    // Draw nodes/circles & X labels
    points.forEach((p, i) => {
      // Node circle
      const node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      node.setAttribute('cx', p.x);
      node.setAttribute('cy', p.y);
      node.setAttribute('r', '4');
      node.setAttribute('fill', 'var(--accent-secondary)');
      node.setAttribute('stroke', 'var(--bg-app)');
      node.setAttribute('stroke-width', '1.5');
      
      // Add hover interactions
      node.addEventListener('mouseenter', (e) => {
        let tooltip = document.getElementById('chart-tooltip-hover');
        if (!tooltip) {
          tooltip = document.createElement('div');
          tooltip.id = 'chart-tooltip-hover';
          tooltip.className = 'chart-hover-tooltip';
          document.body.appendChild(tooltip);
        }
        
        const pct = totalWeeklyResponses > 0 ? Math.round((p.val / totalWeeklyResponses) * 100) : 0;
        tooltip.innerHTML = `
          <div class="tooltip-date">${p.date}</div>
          <div class="tooltip-value" style="font-size: 0.9rem; font-weight: 600; margin-top: 4px; display: block; color: var(--text-primary);">Responses: <span style="font-family: var(--font-heading); font-size: 1.15rem; font-weight: 700;">${p.val}</span></div>
          <div class="tooltip-pct" style="font-size: 0.85rem; font-weight: 600; color: var(--color-success); margin-top: 2px; display: block;">Percentage: <span style="font-family: var(--font-heading); font-size: 1.05rem; font-weight: 700;">${pct}%</span></div>
        `;
        
        const containerRect = container.getBoundingClientRect();
        const rect = node.getBoundingClientRect();
        const tooltipWidth = 150; // Dynamic bounding clamp width
        const containerLeft = containerRect.left + window.scrollX;
        const containerRight = containerRect.right + window.scrollX;
        let left = rect.left + window.scrollX;
        const minLeft = containerLeft + tooltipWidth / 2;
        const maxLeft = containerRight - tooltipWidth / 2;
        left = Math.max(minLeft, Math.min(left, maxLeft));

        tooltip.style.left = left + 'px';
        tooltip.style.top = (rect.top + window.scrollY - 10) + 'px';
        tooltip.classList.add('active');
        
        node.setAttribute('r', '7');
        node.setAttribute('fill', strokeColor);
        node.setAttribute('stroke-width', '2.5');
        node.style.cursor = 'pointer';
      });
      
      node.addEventListener('mouseleave', () => {
        const tooltip = document.getElementById('chart-tooltip-hover');
        if (tooltip) {
          tooltip.classList.remove('active');
        }
        node.setAttribute('r', '4');
        node.setAttribute('fill', 'var(--accent-secondary)');
        node.setAttribute('stroke-width', '1.5');
      });

      svg.appendChild(node);

      // Label X text
      if (i % 2 === 0 || i === dates.length - 1) {
        const xLbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        xLbl.setAttribute('x', p.x);
        xLbl.setAttribute('y', height - 8);
        xLbl.setAttribute('text-anchor', 'middle');
        xLbl.setAttribute('class', 'chart-label-text');
        xLbl.textContent = p.date;
        svg.appendChild(xLbl);
      }
    });

    // Create defs for line gradients
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    grad.setAttribute('id', `timelineGlow-${containerId}`);
    grad.setAttribute('x1', '0');
    grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '0');
    grad.setAttribute('y2', '1');
    
    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', glowColor);
    
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', glowColor);
    stop2.setAttribute('stop-opacity', '0');
    
    grad.appendChild(stop1);
    grad.appendChild(stop2);
    defs.appendChild(grad);
    svg.appendChild(defs);

    container.appendChild(svg);
  }
}

// Mobile Sidebar Controls
function toggleMobileSidebar() {
  const sidebar = document.getElementById('app-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar && overlay) {
    sidebar.classList.toggle('mobile-open');
    overlay.classList.toggle('active');
  }
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('app-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (sidebar && overlay) {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
  }
}

// Router - Single Page Application View Management
function navigateTo(viewName, params = {}) {
  if (state.currentView !== viewName) {
    state.previousView = state.currentView;
  }
  state.currentView = viewName;
  
  // Close mobile sidebar on navigation
  if (typeof closeMobileSidebar === 'function') {
    closeMobileSidebar();
  }
  
  // Update sidebar active menu styling
  document.querySelectorAll('.nav-menu li').forEach(item => {
    item.classList.remove('active');
    const navLink = item.querySelector('a');
    if (navLink && navLink.dataset.target === viewName) {
      item.classList.add('active');
    }
  });

  // Toggle page active classes
  document.querySelectorAll('.page-panel').forEach(panel => {
    panel.classList.remove('active-panel');
  });

  const activePanel = document.getElementById(`${viewName}-panel`);
  if (activePanel) {
    activePanel.classList.add('active-panel');
  }

  // Handle specific view rendering setup
  if (viewName === 'dashboard') {
    renderDashboard();
  } else if (viewName === 'surveys') {
    renderSurveyManager();
  } else if (viewName === 'create-survey') {
    setupSurveyCreator();
  } else if (viewName === 'analytics') {
    if (params.id) {
      state.activeSurveyId = params.id;
    } else {
      // Pick first active survey as default if none selected
      const activeSurveys = db.getSurveys().filter(s => s.status === 'active');
      state.activeSurveyId = activeSurveys.length > 0 ? activeSurveys[0].id : null;
    }
    renderAnalytics();
  } else if (viewName === 'take-survey') {
    if (params.id) {
      state.activeSurveyId = params.id;
      renderTakeSurvey(params.id);
    }
  } else if (viewName === 'responses') {
    renderResponses();
  } else if (viewName === 'settings') {
    renderSettings();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Render Dashboard Panel
function renderDashboard() {
  const surveys = db.getSurveys();
  const allResponses = db.getAllResponses();
  const activities = db.getActivities();

  // Aggregate stats
  const activeSurveys = surveys.filter(s => s.status === 'active');
  const draftSurveys = surveys.filter(s => s.status === 'draft');
  
  let totalResponses = 0;
  Object.values(allResponses).forEach(arr => totalResponses += arr.length);

  // Set card contents
  document.getElementById('stat-total-surveys').textContent = surveys.length;
  document.getElementById('stat-active-surveys').textContent = activeSurveys.length;
  document.getElementById('stat-total-responses').textContent = totalResponses;
  
  // Calculate simulated completion rate
  const completionRate = totalResponses > 0 ? '92.4%' : '0%';
  document.getElementById('stat-completion-rate').textContent = completionRate;

  // Render recent activities
  const activityList = document.getElementById('recent-activity-list');
  activityList.innerHTML = '';
  
  if (activities.length === 0) {
    activityList.innerHTML = '<div style="font-size:0.85rem; color:var(--text-muted);">No activity recorded yet</div>';
  } else {
    activities.forEach(act => {
      const item = document.createElement('div');
      item.className = 'activity-item';
      
      let icon = 'ri-question-answer-line';
      if (act.type === 'create') icon = 'ri-add-circle-line';
      if (act.type === 'complete') icon = 'ri-checkbox-circle-line';

      item.innerHTML = `
        <div class="activity-badge ${act.type}">
          <i class="${icon}"></i>
        </div>
        <div>
          <p class="activity-desc">${act.desc}</p>
          <p class="activity-time">${act.time}</p>
        </div>
      `;
      activityList.appendChild(item);
    });
  }

  
  // Department Leaderboard Logic
  const leaderboardList = document.getElementById('department-leaderboard-list');
  if (leaderboardList) {
    leaderboardList.innerHTML = '';
    
    // Departments setup (targetOffice values)
    const departments = {};
    const csatAcademic = db.getResponsesForSurvey('survey-csat-academic');
    const allSurveys = db.getSurveys();
    const nonAcadSurveys = allSurveys.filter(s => s.id.startsWith('survey-csat-nonacademic'));
    let csatNonAcademic = [];
    nonAcadSurveys.forEach(s => {
      csatNonAcademic = csatNonAcademic.concat(db.getResponsesForSurvey(s.id));
    });
    const allCsatResponses = [...csatAcademic, ...csatNonAcademic];
    
    // Group responses by targetOffice
    allCsatResponses.forEach(r => {
      if (r['csat-info'] && r['csat-info'].targetOffice) {
        const dept = r['csat-info'].targetOffice;
        if (!departments[dept]) {
          departments[dept] = { name: dept, count: 0, npsTotal: 0 };
        }
        departments[dept].count++;
        if (r['csat-nps-office']) {
           departments[dept].npsTotal += parseInt(r['csat-nps-office']) || 0;
        }
      }
    });
    
    const targetPopulation = 50; // Mock target per dept for response rate
    const rankedDepts = Object.values(departments).map(d => {
       d.rate = Math.min((d.count / targetPopulation) * 100, 100);
       return d;
    }).sort((a, b) => b.rate - a.rate).slice(0, 5); // Top 5
    
    if (rankedDepts.length === 0) {
      leaderboardList.innerHTML = '<div style="font-size:0.85rem; color:var(--text-muted); text-align:center; padding: 1rem 0;">No department data available.</div>';
    } else {
      rankedDepts.forEach((dept, index) => {
        const item = document.createElement('div');
        item.className = `ranking-item rank-${index + 1}`;
        
        let rankContent = index + 1;
        
        item.innerHTML = `
          <div class="ranking-number">${rankContent}</div>
          <div class="ranking-info">
            <div class="ranking-name" title="${dept.name}">${dept.name}</div>
            <div class="ranking-bar-bg">
              <div class="ranking-bar-fill" style="width: ${dept.rate}%;"></div>
            </div>
          </div>
          <div class="ranking-stats">
            <div class="ranking-val">${dept.count} Responses</div>
            <div class="ranking-pct">${Math.round(dept.rate)}% Rate</div>
          </div>
        `;
        leaderboardList.appendChild(item);
      });
    }
  }


  // Draw response timeline graph for the overall application
  // Let's create an overall timeline of responses
  SVGChartEngine.drawTimelineChart('dashboard-timeline-container', 'all');
  
  // Populate Quick Select Surveys inside Dashboard
  const listBody = document.getElementById('dashboard-surveys-body');
  listBody.innerHTML = '';

  if (activeSurveys.length === 0) {
    listBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">No active surveys</td></tr>';
  } else {
    activeSurveys.slice(0, 3).forEach(sv => {
      const respCount = db.getResponsesForSurvey(sv.id).length;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="survey-info">
            <span class="survey-title">${sv.title}</span>
            <span class="survey-meta">${sv.questions.length} questions</span>
          </div>
        </td>
        <td><span class="status-badge active"><i class="ri-checkbox-blank-circle-fill" style="font-size:6px"></i> Active</span></td>
        <td style="font-weight:600">${respCount}</td>
        <td>
          <div class="actions-cell">
            <button class="btn btn-secondary btn-icon" onclick="navigateTo('analytics', {id: '${sv.id}'})" title="Analytics"><i class="ri-bar-chart-fill"></i></button>
            <button class="btn btn-primary btn-icon" onclick="openShareModal('${sv.id}')" title="Share Survey"><i class="ri-share-line"></i></button>
          </div>
        </td>
      `;
      listBody.appendChild(tr);
    });
  }
}

// Render Survey Manager Page
function renderSurveyManager() {
  const surveys = db.getSurveys();
  const searchInput = document.getElementById('survey-search-input');
  state.searchQuery = searchInput ? searchInput.value.toLowerCase() : '';

  const tableBody = document.getElementById('survey-list-table-body');
  tableBody.innerHTML = '';

  // Filter & Search logic
  const filtered = surveys.filter(sv => {
    const matchesSearch = sv.title.toLowerCase().includes(state.searchQuery) || sv.description.toLowerCase().includes(state.searchQuery);
    const matchesFilter = state.activeFilters === 'all' || sv.status === state.activeFilters;
    return matchesSearch && matchesFilter;
  });

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center; padding: 3rem; color:var(--text-muted);">
          <i class="ri-folder-open-line" style="font-size:2.5rem; display:block; margin-bottom:0.75rem;"></i>
          No surveys found matching the filter criteria.
        </td>
      </tr>
    `;
    return;
  }

  filtered.forEach(sv => {
    const respCount = db.getResponsesForSurvey(sv.id).length;
    const tr = document.createElement('tr');
    
    let statusClass = 'draft';
    if (sv.status === 'active') statusClass = 'active';
    if (sv.status === 'closed') statusClass = 'closed';

    tr.innerHTML = `
      <td>
        <div class="survey-info">
          <span class="survey-title">${sv.title}</span>
          <span class="survey-meta">Created ${sv.createdDate} &bull; ${sv.questions.length} questions</span>
        </div>
      </td>
      <td>
        <span class="status-badge ${statusClass}">
          <i class="ri-checkbox-blank-circle-fill" style="font-size:6px"></i> 
          ${sv.status.charAt(0).toUpperCase() + sv.status.slice(1)}
        </span>
      </td>
      <td style="font-weight:600">${respCount}</td>
      <td>
        <div class="actions-cell">
          ${sv.status === 'active' ? `
            <button class="btn btn-secondary btn-icon" onclick="navigateTo('take-survey', {id: '${sv.id}'})" title="Fill Survey"><i class="ri-edit-box-line"></i></button>
            <button class="btn btn-secondary btn-icon" onclick="openShareModal('${sv.id}')" title="Share Link"><i class="ri-share-line"></i></button>
          ` : ''}
          <button class="btn btn-secondary btn-icon" onclick="navigateTo('analytics', {id: '${sv.id}'})" title="Analytics"><i class="ri-bar-chart-fill"></i></button>
          <button class="btn btn-secondary btn-icon" onclick="deleteSurveyConfirm('${sv.id}')" title="Delete Survey" style="color:var(--color-danger)"><i class="ri-delete-bin-line"></i></button>
        </div>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// Setup Survey Creator Workspace
function setupSurveyCreator() {
  state.creatorQuestions = [];
  renderCreatorQuestions();
  document.getElementById('creator-title').value = '';
  document.getElementById('creator-desc').value = '';
}

function renderCreatorQuestions() {
  const qListContainer = document.getElementById('creator-questions-list');
  qListContainer.innerHTML = '';

  if (state.creatorQuestions.length === 0) {
    qListContainer.innerHTML = `
      <div class="builder-empty-state">
        <i class="ri-compass-3-line" style="color:var(--text-muted)"></i>
        <h3>Design your Questions</h3>
        <p>Type a prompt in the AI Generator panel to compile questions instantly, or click "Add Custom Question" below to add manually.</p>
      </div>
    `;
    return;
  }

  state.creatorQuestions.forEach((q, index) => {
    const div = document.createElement('div');
    div.className = 'question-item';
    div.dataset.index = index;

    let optionsMarkup = '';
    if ((q.type === 'choice' || q.type === 'checkbox' || q.type === 'dropdown') && q.choices) {
      optionsMarkup = `<div class="question-options-list">` +
        q.choices.map(c => `<span class="question-option-badge">${c}</span>`).join('') +
        `</div>`;
    } else if (q.type === 'scale' || q.type === 'linear') {
      optionsMarkup = `<div class="question-options-list"><span class="question-option-badge">Scale: ${q.scaleMin} to ${q.scaleMax} (${q.labelMin} - ${q.labelMax})</span></div>`;
    } else if (q.type === 'likert') {
      optionsMarkup = `<div class="question-options-list"><span class="question-option-badge">Likert Rating Scale (1-5)</span></div>`;
    }

    div.innerHTML = `
      <div class="question-drag-handle"><i class="ri-drag-move-fill"></i></div>
      <div class="question-content-wrap">
        <div class="question-header">
          <span class="question-title">${index + 1}. ${q.text}</span>
          <span class="question-type-tag">${q.type}</span>
        </div>
        ${optionsMarkup}
        <div class="question-actions">
          <button class="btn btn-secondary" onclick="editCreatorQuestion(${index})" style="padding:0.35rem 0.65rem; font-size:0.75rem"><i class="ri-pencil-line"></i> Edit</button>
          <button class="btn btn-secondary" onclick="deleteCreatorQuestion(${index})" style="padding:0.35rem 0.65rem; font-size:0.75rem; color:var(--color-danger)"><i class="ri-delete-bin-line"></i> Delete</button>
        </div>
      </div>
    `;
    qListContainer.appendChild(div);
  });
}

// Add Custom Question manually in Creator
function openAddQuestionModal() {
  document.getElementById('question-modal-title').textContent = 'Add Custom Question';
  document.getElementById('modal-question-text').value = '';
  document.getElementById('modal-question-type').value = 'rating';
  
  // Set first card selected in type grid
  document.querySelectorAll('.type-picker-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.type === 'rating');
  });

  document.getElementById('scale-config-fields').style.display = 'none';
  document.getElementById('choices-config-fields').style.display = 'none';
  document.getElementById('question-editing-index').value = '-1';
  
  openModal('question-modal');
  renderQuestionPreview();
}

function handleQuestionTypeChange() {
  const type = document.getElementById('modal-question-type').value;
  const scaleFields = document.getElementById('scale-config-fields');
  const choicesFields = document.getElementById('choices-config-fields');
  
  if (scaleFields) {
    scaleFields.style.display = (type === 'scale' || type === 'linear') ? 'block' : 'none';
  }
  if (choicesFields) {
    choicesFields.style.display = (type === 'choice' || type === 'checkbox' || type === 'dropdown') ? 'block' : 'none';
  }
  
  // Re-bind change listeners inside config fields to trigger preview
  const inputs = ['modal-scale-min', 'modal-scale-max', 'modal-label-min', 'modal-label-max', 'modal-choices'];
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.removeEventListener('input', renderQuestionPreview);
      el.addEventListener('input', renderQuestionPreview);
    }
  });
}

function saveQuestionModal() {
  const text = document.getElementById('modal-question-text').value.trim();
  const type = document.getElementById('modal-question-type').value;
  const editIndex = parseInt(document.getElementById('question-editing-index').value);

  if (!text) {
    showToast('Validation Error', 'Question prompt cannot be empty.', 'danger');
    return;
  }

  const question = {
    id: editIndex >= 0 ? state.creatorQuestions[editIndex].id : 'q-' + Date.now(),
    type,
    text
  };

  if (type === 'scale' || type === 'linear') {
    question.scaleMin = parseInt(document.getElementById('modal-scale-min').value) || 1;
    question.scaleMax = parseInt(document.getElementById('modal-scale-max').value) || 5;
    question.labelMin = document.getElementById('modal-label-min').value || 'Min';
    question.labelMax = document.getElementById('modal-label-max').value || 'Max';
  } else if (type === 'choice' || type === 'checkbox' || type === 'dropdown') {
    const rawChoices = document.getElementById('modal-choices').value;
    const choices = rawChoices.split(',').map(c => c.trim()).filter(c => c.length > 0);
    if (choices.length < 2) {
      showToast('Validation Error', 'Please input at least 2 comma-separated options.', 'danger');
      return;
    }
    question.choices = choices;
  } else if (type === 'likert') {
    question.choices = ['1 (Strongly Disagree)', '2 (Disagree)', '3 (Neutral)', '4 (Agree)', '5 (Strongly Agree)'];
  }

  if (editIndex >= 0) {
    state.creatorQuestions[editIndex] = question;
    showToast('Question Saved', 'Question updated successfully.', 'success');
  } else {
    state.creatorQuestions.push(question);
    showToast('Question Added', 'New question added to checklist.', 'success');
  }

  closeModal('question-modal');
  renderCreatorQuestions();
}

function editCreatorQuestion(index) {
  const q = state.creatorQuestions[index];
  document.getElementById('question-modal-title').textContent = 'Edit Question';
  document.getElementById('modal-question-text').value = q.text;
  document.getElementById('modal-question-type').value = q.type;
  document.getElementById('question-editing-index').value = index;

  // Visual card selected class toggle
  document.querySelectorAll('.type-picker-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.type === q.type);
  });

  handleQuestionTypeChange();

  if (q.type === 'scale' || q.type === 'linear') {
    document.getElementById('modal-scale-min').value = q.scaleMin;
    document.getElementById('modal-scale-max').value = q.scaleMax;
    document.getElementById('modal-label-min').value = q.labelMin;
    document.getElementById('modal-label-max').value = q.labelMax;
  } else if ((q.type === 'choice' || q.type === 'checkbox' || q.type === 'dropdown') && q.choices) {
    document.getElementById('modal-choices').value = q.choices.join(', ');
  }

  openModal('question-modal');
  renderQuestionPreview();
}

function deleteCreatorQuestion(index) {
  state.creatorQuestions.splice(index, 1);
  renderCreatorQuestions();
  showToast('Question Deleted', 'Removed question from list.', 'info');
}

// Simulated AI Prompt Generation Streamer
function generateAIQuestions() {
  const promptInput = document.getElementById('ai-prompt-input');
  const prompt = promptInput.value.trim().toLowerCase();

  if (!prompt) {
    showToast('Empty Prompt', 'Please explain what your survey is about.', 'warning');
    return;
  }

  const aiPanel = document.querySelector('.ai-generator-panel');
  const progressBar = document.getElementById('ai-generation-progress');
  
  aiPanel.classList.add('generating');
  progressBar.style.display = 'block';

  // Toggle generating texts
  const steps = [
    { id: 'step-1', text: 'Analyzing course learning outcomes...' },
    { id: 'step-2', text: 'Validating CHED curriculum standards...' },
    { id: 'step-3', text: 'Optimizing academic metric scales...' },
    { id: 'step-4', text: 'Compiling institutional assessment template...' }
  ];

  let currentStep = 0;
  
  // Set all steps to inactive
  document.querySelectorAll('.ai-step').forEach((s, idx) => {
    s.className = 'ai-step';
    s.querySelector('i').className = 'ri-checkbox-blank-circle-line';
  });

  function processStep() {
    if (currentStep < steps.length) {
      const stepEl = document.getElementById(steps[currentStep].id);
      stepEl.className = 'ai-step active';
      stepEl.querySelector('i').className = 'ri-loader-4-line';
      
      if (currentStep > 0) {
        const prevEl = document.getElementById(steps[currentStep - 1].id);
        prevEl.className = 'ai-step completed';
        prevEl.querySelector('i').className = 'ri-checkbox-circle-fill';
      }

      currentStep++;
      setTimeout(processStep, 1000);
    } else {
      // Completed last step
      const lastEl = document.getElementById(steps[steps.length - 1].id);
      lastEl.className = 'ai-step completed';
      lastEl.querySelector('i').className = 'ri-checkbox-circle-fill';

      // Load matching AI template or general fallback
      let matchedTemplate = AI_QUESTION_TEMPLATES.faculty; // Default
      
      if (prompt.includes('library') || prompt.includes('book') || prompt.includes('textbook') || prompt.includes('journal') || prompt.includes('database') || prompt.includes('reference')) {
        matchedTemplate = AI_QUESTION_TEMPLATES.library;
      } else if (prompt.includes('exit') || prompt.includes('graduate') || prompt.includes('alumni') || prompt.includes('career') || prompt.includes('employment')) {
        matchedTemplate = AI_QUESTION_TEMPLATES.exit;
      } else if (prompt.includes('curriculum') || prompt.includes('syllabus') || prompt.includes('outcome') || prompt.includes('course') || prompt.includes('program') || prompt.includes('major')) {
        matchedTemplate = AI_QUESTION_TEMPLATES.curriculum;
      } else if (prompt.includes('facility') || prompt.includes('facilities') || prompt.includes('classroom') || prompt.includes('laboratory') || prompt.includes('lab') || prompt.includes('campus') || prompt.includes('restroom') || prompt.includes('building')) {
        matchedTemplate = AI_QUESTION_TEMPLATES.facilities;
      } else if (prompt.includes('faculty') || prompt.includes('instructor') || prompt.includes('teacher') || prompt.includes('teach') || prompt.includes('professor') || prompt.includes('lecture')) {
        matchedTemplate = AI_QUESTION_TEMPLATES.faculty;
      }

      // Fill in form templates
      document.getElementById('creator-title').value = matchedTemplate.title;
      document.getElementById('creator-desc').value = matchedTemplate.description;
      
      // Inject questions deep-copied to state
      state.creatorQuestions = JSON.parse(JSON.stringify(matchedTemplate.questions));

      // Reset UI elements
      aiPanel.classList.remove('generating');
      progressBar.style.display = 'none';
      promptInput.value = '';

      renderCreatorQuestions();
      showToast('AI Generation Complete', 'Compiled 5 optimized questions based on details.', 'success');
    }
  }

  processStep();
}

// Save complete Survey created
function saveCompleteSurvey() {
  const title = document.getElementById('creator-title').value.trim();
  const desc = document.getElementById('creator-desc').value.trim();

  if (!title) {
    showToast('Missing Title', 'Please set a survey title.', 'warning');
    return;
  }

  if (state.creatorQuestions.length === 0) {
    showToast('Empty Survey', 'Add at least one question before saving.', 'warning');
    return;
  }

  const newSurvey = {
    id: 'survey-' + Date.now(),
    title,
    description: desc,
    status: 'active',
    createdDate: new Date().toISOString().split('T')[0],
    questions: state.creatorQuestions
  };

  db.saveSurvey(newSurvey);
  db.logActivity('create', `Created new active survey: <strong>${title}</strong>`);

  showToast('Survey Created', `"${title}" has been published.`, 'success');
  navigateTo('surveys');
}

// Delete Survey Handler
function deleteSurveyConfirm(id) {
  const sv = db.getSurveyById(id);
  if (confirm(`Are you sure you want to delete the survey "${sv.title}" and all its responses?`)) {
    db.deleteSurvey(id);
    showToast('Survey Deleted', `Deleted "${sv.title}".`, 'info');
    renderSurveyManager();
  }
}

// Helper to determine satisfaction level
function getSurveySatisfactionStatus(responses, survey) {
  if (!responses || responses.length === 0) return 'good';
  
  let totalScore = 0;
  let totalCount = 0;
  
  survey.questions.forEach(q => {
    if (q.type === 'likert-matrix') {
      responses.forEach(r => {
        if (r[q.id]) {
          Object.values(r[q.id]).forEach(val => {
            const num = parseInt(val);
            if (!isNaN(num)) {
              totalScore += (num / 5); // 0 to 1
              totalCount++;
            }
          });
        }
      });
    } else if (q.type === 'likert' || q.type === 'likert-scale' || q.type === 'rating') {
      responses.forEach(r => {
        const val = parseInt(r[q.id]);
        if (!isNaN(val)) {
          totalScore += (val / 5); // 0 to 1
          totalCount++;
        }
      });
    } else if (q.type === 'scale' || q.type === 'linear') {
      const min = q.scaleMin || 1;
      const max = q.scaleMax || 10;
      const range = max - min || 1;
      responses.forEach(r => {
        const val = parseInt(r[q.id]);
        if (!isNaN(val)) {
          totalScore += ((val - min) / range);
          totalCount++;
        }
      });
    } else if (q.type === 'nps' || q.type === 'happiness') {
      responses.forEach(r => {
        const val = parseInt(r[q.id]);
        if (!isNaN(val)) {
          totalScore += (val / 10);
          totalCount++;
        }
      });
    }
  });
  
  if (totalCount === 0) return 'good';
  const avg = totalScore / totalCount; // 0 to 1
  
  if (avg < 0.6) return 'poor';
  if (avg < 0.8) return 'neutral';
  return 'good';
}

// Render Analytics View
function renderAnalytics() {
  const surveys = db.getSurveys();
  const selectEl = document.getElementById('analytics-survey-select');
  
  // Populate dropdown selection
  selectEl.innerHTML = '';
  surveys.forEach(sv => {
    const opt = document.createElement('option');
    opt.value = sv.id;
    opt.textContent = sv.title;
    if (sv.id === state.activeSurveyId) {
      opt.selected = true;
    }
    selectEl.appendChild(opt);
  });

  const surveyId = selectEl.value;
  if (!surveyId) {
    document.getElementById('analytics-no-data').style.display = 'block';
    document.getElementById('analytics-content-wrap').style.display = 'none';
    return;
  }

  document.getElementById('analytics-no-data').style.display = 'none';
  document.getElementById('analytics-content-wrap').style.display = 'block';

  const survey = db.getSurveyById(surveyId);
  const responses = db.getResponsesForSurvey(surveyId);

  // Set titles
  document.getElementById('analytics-title').textContent = survey.title;
  document.getElementById('analytics-desc').textContent = survey.description;
  document.getElementById('analytics-count').textContent = responses.length;

  // Render question breakdown list
  const container = document.getElementById('analytics-questions-breakdown');
  container.innerHTML = '';

  if (responses.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:3rem; color:var(--text-muted)">
        <i class="ri-pie-chart-line" style="font-size:2.5rem; display:block; margin-bottom:0.75rem;"></i>
        Waiting for responses. Share your survey to gather data!
      </div>
    `;
    // Hide insights tab content if empty
    document.getElementById('ai-insights-tab').style.display = 'none';
    return;
  }

  document.getElementById('ai-insights-tab').style.display = 'block';

  survey.questions.forEach((q, i) => {
    // Skip administrative questions
    if (q.type === 'consent' || q.type === 'info-grid') return;

    // Check if it is a special question
    const isSpecial = q.type === 'likert-matrix' || q.type === 'likert' || q.type === 'likert-scale' || q.type === 'nps' || q.type === 'happiness';

    if (isSpecial) {
      // Split title and description
      let titleText = q.text;
      let descriptionText = '';
      
      if (q.type === 'likert-matrix' || q.type === 'likert' || q.type === 'likert-scale') {
        const parts = q.text.split('\n');
        titleText = parts[0];
        descriptionText = parts.slice(1).join('<br>').replace(/<br>\s*<br>/g, '<br>');
      } else if (q.type === 'nps') {
        titleText = 'Net Promoter Score (NPS)';
        descriptionText = q.text.replace('NET PROMOTER SCORE:', '').trim();
      } else if (q.type === 'happiness') {
        titleText = 'Happiness Index';
        descriptionText = q.text.replace('HAPPINESS INDEX:', '').trim();
      }

      // Create section header outside the glass-card
      const headerDiv = document.createElement('div');
      headerDiv.className = 'analytics-section-header';
      headerDiv.innerHTML = `
        <h3>
          ${i + 1}. ${titleText}
          <span class="status-badge draft" style="font-size: 0.7rem; padding: 0.15rem 0.5rem; margin-left: auto; text-transform: uppercase;">${q.type}</span>
        </h3>
        ${descriptionText ? `<p>${descriptionText}</p>` : ''}
      `;
      container.appendChild(headerDiv);

      // Now create the card container without the title inside it
      const qDiv = document.createElement('div');
      qDiv.className = 'glass-card';
      qDiv.style.marginBottom = '2.5rem';
      qDiv.innerHTML = `
        <div id="chart-container-${q.id}" class="chart-wrapper"></div>
      `;
      container.appendChild(qDiv);
    } else {
      // Standard rendering for other questions
      const qDiv = document.createElement('div');
      qDiv.className = 'glass-card';
      qDiv.style.marginBottom = '2.5rem';
      qDiv.innerHTML = `
        <div class="chart-header">
          <h4 class="chart-title">${i + 1}. ${q.text}</h4>
          <span class="status-badge draft">${q.type}</span>
        </div>
        <div id="chart-container-${q.id}" class="chart-wrapper"></div>
      `;
      container.appendChild(qDiv);
    }

    const wrapper = document.getElementById(`chart-container-${q.id}`);

    // Calculate colorOverride for satisfaction-related bar charts
    let colorOverride = null;
    if (q.type === 'likert' || q.type === 'likert-scale' || q.type === 'rating' || q.type === 'scale' || q.type === 'linear') {
      const vals = responses.map(r => parseInt(r[q.id])).filter(v => !isNaN(v));
      if (vals.length > 0) {
        const sum = vals.reduce((a, b) => a + b, 0);
        const avg = sum / vals.length;
        
        let normAvg = 0;
        if (q.type === 'likert' || q.type === 'likert-scale' || q.type === 'rating') {
          normAvg = avg / 5;
        } else {
          const min = q.scaleMin || 1;
          const max = q.scaleMax || 10;
          normAvg = (avg - min) / (max - min || 1);
        }
        
        if (normAvg < 0.6) {
          colorOverride = 'hsl(346, 75%, 55%)'; // Soft red
        } else if (normAvg < 0.8) {
          colorOverride = 'hsl(38, 85%, 50%)'; // Soft yellow/amber
        } else {
          colorOverride = 'hsl(142, 70%, 45%)'; // Soft green
        }
      }
    }

    // Compute metrics and draw charts depending on question type
    if (q.type === 'rating') {
      const counts = { '1 Star': 0, '2 Stars': 0, '3 Stars': 0, '4 Stars': 0, '5 Stars': 0 };
      responses.forEach(r => {
        const val = r[q.id];
        if (val) counts[`${val} Star${val > 1 ? 's' : ''}`]++;
      });
      SVGChartEngine.drawBarChart(`chart-container-${q.id}`, counts, colorOverride);
    } 
    else if (q.type === 'scale') {
      const counts = {};
      for (let s = q.scaleMin; s <= q.scaleMax; s++) {
        counts[`Scale ${s}`] = 0;
      }
      responses.forEach(r => {
        const val = r[q.id];
        if (val !== undefined && counts[`Scale ${val}`] !== undefined) {
          counts[`Scale ${val}`]++;
        }
      });
      SVGChartEngine.drawBarChart(`chart-container-${q.id}`, counts, colorOverride);
    } 
    else if (q.type === 'yesno') {
      const counts = { 'Yes': 0, 'No': 0 };
      responses.forEach(r => {
        const val = r[q.id];
        if (val === 'yes') counts['Yes']++;
        if (val === 'no') counts['No']++;
      });
      SVGChartEngine.drawPieChart(`chart-container-${q.id}`, counts);
    } 
    else if (q.type === 'choice') {
      const counts = {};
      q.choices.forEach(c => counts[c] = 0);
      responses.forEach(r => {
        const val = r[q.id];
        if (val && counts[val] !== undefined) {
          counts[val]++;
        }
      });
      SVGChartEngine.drawPieChart(`chart-container-${q.id}`, counts);
    } 
    else if (q.type === 'checkbox') {
      const counts = {};
      q.choices.forEach(c => counts[c] = 0);
      responses.forEach(r => {
        const val = r[q.id];
        if (val && Array.isArray(val)) {
          val.forEach(ch => {
            if (counts[ch] !== undefined) counts[ch]++;
          });
        }
      });
      SVGChartEngine.drawBarChart(`chart-container-${q.id}`, counts);
    }
    else if (q.type === 'dropdown') {
      const counts = {};
      q.choices.forEach(c => counts[c] = 0);
      responses.forEach(r => {
        const val = r[q.id];
        if (val && counts[val] !== undefined) {
          counts[val]++;
        }
      });
      SVGChartEngine.drawPieChart(`chart-container-${q.id}`, counts);
    }
    else if (q.type === 'linear') {
      const counts = {};
      for (let s = q.scaleMin; s <= q.scaleMax; s++) {
        counts[`Scale ${s}`] = 0;
      }
      responses.forEach(r => {
        const val = r[q.id];
        if (val !== undefined && counts[`Scale ${val}`] !== undefined) {
          counts[`Scale ${val}`]++;
        }
      });
      SVGChartEngine.drawBarChart(`chart-container-${q.id}`, counts, colorOverride);
    }
    else if (q.type === 'likert') {
      const counts = {};
      const choices = q.choices || ['1 (Strongly Disagree)', '2 (Disagree)', '3 (Neutral)', '4 (Agree)', '5 (Strongly Agree)'];
      choices.forEach(c => counts[c] = 0);
      responses.forEach(r => {
        const val = r[q.id];
        if (val && choices[val - 1]) {
          counts[choices[val - 1]]++;
        }
      });
      SVGChartEngine.drawBarChart(`chart-container-${q.id}`, counts, colorOverride);
    }
    else if (q.type === 'text' || q.type === 'paragraph') {
      wrapper.style.height = 'auto';
      wrapper.style.display = 'block';
      
      const responsesList = responses.map(r => r[q.id]).filter(txt => txt && txt.trim().length > 0);
      
      if (responsesList.length === 0) {
        wrapper.innerHTML = '<div style="font-size:0.85rem; color:var(--text-muted); padding:1rem 0;">No text responses provided</div>';
      } else {
        wrapper.innerHTML = `
          <div style="max-height: 200px; overflow-y: auto; display:flex; flex-direction:column; gap:0.5rem; padding:0.25rem;">
            ${responsesList.map(txt => `
              <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); padding:0.75rem; border-radius:var(--radius-sm); font-size:0.85rem; line-height:1.4;">
                ${txt}
              </div>
            `).join('')}
          </div>
        `;
      }
    }
    else if (q.type === 'likert-scale') {
      const counts = {
        '1 (Strongly Disagree)': 0,
        '2 (Disagree)': 0,
        '3 (Neutral)': 0,
        '4 (Agree)': 0,
        '5 (Strongly Agree)': 0
      };
      const labelMap = {
        1: '1 (Strongly Disagree)',
        2: '2 (Disagree)',
        3: '3 (Neutral)',
        4: '4 (Agree)',
        5: '5 (Strongly Agree)'
      };
      responses.forEach(r => {
        const val = r[q.id];
        if (val && labelMap[val]) {
          counts[labelMap[val]]++;
        }
      });
      SVGChartEngine.drawBarChart(`chart-container-${q.id}`, counts, colorOverride);
    }
    else if (q.type === 'likert-matrix') {
      wrapper.style.height = 'auto';
      wrapper.style.display = 'block';
      
      let rowsHTML = '';
      q.rows.forEach(row => {
        const rowResponses = responses.map(r => r[q.id] ? r[q.id][row] : null).filter(val => val !== null && val !== undefined);
        const sum = rowResponses.reduce((a, b) => a + b, 0);
        const avg = rowResponses.length > 0 ? (sum / rowResponses.length).toFixed(1) : '0.0';
        
        const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        rowResponses.forEach(val => {
          if (counts[val] !== undefined) counts[val]++;
        });

        // Dynamic color/gradient based on satisfaction average score
        const numericAvg = parseFloat(avg);
        let rowColor = 'var(--accent-primary)';
        let rowGradient = 'var(--grad-primary)';
        
        if (numericAvg < 3.0) {
          rowColor = 'hsl(346, 75%, 55%)';
          rowGradient = 'linear-gradient(90deg, hsl(346, 75%, 65%) 0%, hsl(346, 80%, 50%) 100%)';
        } else if (numericAvg < 4.0) {
          rowColor = 'hsl(38, 85%, 50%)';
          rowGradient = 'linear-gradient(90deg, hsl(38, 85%, 60%) 0%, hsl(38, 90%, 48%) 100%)';
        } else {
          rowColor = 'hsl(142, 70%, 45%)';
          rowGradient = 'linear-gradient(90deg, hsl(142, 60%, 55%) 0%, hsl(142, 70%, 45%) 100%)';
        }

        rowsHTML += `
          <div style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <span style="font-weight: 600; color: var(--text-primary); font-size: 0.95rem;">${row}</span>
              <span style="font-weight: 700; color: ${rowColor}; font-size: 1rem;">${avg} / 5.0</span>
            </div>
            <div style="width: 100%; height: 8px; background: var(--bg-secondary); border-radius: var(--radius-full); overflow: hidden; margin-bottom: 0.5rem; border: 1px solid var(--border-color);">
              <div style="height: 100%; width: ${(avg / 5) * 100}%; background: ${rowGradient}; border-radius: var(--radius-full);"></div>
            </div>
            <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; font-size: 0.75rem; color: var(--text-secondary);">
              ${[1, 2, 3, 4, 5].map(star => {
                const count = counts[star];
                const percent = rowResponses.length > 0 ? Math.round((count / rowResponses.length) * 100) : 0;
                return `
                  <div style="display: flex; align-items: center; gap: 0.25rem; background: var(--bg-secondary); padding: 0.25rem 0.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color);">
                    <span>${star}★</span>
                    <span style="font-weight: 600; color: var(--text-primary);">${count} (${percent}%)</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      });
      wrapper.innerHTML = rowsHTML;
    }
    else if (q.type === 'nps') {
      wrapper.style.height = 'auto';
      wrapper.style.display = 'block';
      
      const npsResponses = responses.map(r => r[q.id]).filter(val => val !== undefined && val !== null);
      const totalNPS = npsResponses.length;
      let promoters = 0;
      let passives = 0;
      let detractors = 0;
      const counts = {};
      for (let s = 0; s <= 10; s++) counts[s] = 0;

      npsResponses.forEach(val => {
        counts[val]++;
        if (val >= 9) promoters++;
        else if (val >= 7) passives++;
        else detractors++;
      });

      const pctPromoters = totalNPS > 0 ? (promoters / totalNPS) * 100 : 0;
      const pctPassives = totalNPS > 0 ? (passives / totalNPS) * 100 : 0;
      const pctDetractors = totalNPS > 0 ? (detractors / totalNPS) * 100 : 0;
      const npsScore = Math.round(pctPromoters - pctDetractors);

      const gaugeColor = npsScore >= 50 ? 'var(--color-success)' : npsScore >= 0 ? 'var(--color-warning)' : 'var(--color-danger)';
      const gaugeBg = npsScore >= 50 ? 'hsla(142, 72%, 43%, 0.05)' : npsScore >= 0 ? 'hsla(38, 92%, 50%, 0.05)' : 'hsla(346, 84%, 48%, 0.05)';
      const gaugeStatus = npsScore >= 50 ? 'Excellent Customer Loyalty' : npsScore >= 0 ? 'Good / Healthy Standing' : 'Needs Immediate Action';

      wrapper.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
          <div style="text-align: center; padding: 1.5rem; display: flex; flex-direction: column; justify-content: center; align-items: center; border: 1.5px solid ${gaugeColor}; background: ${gaugeBg}; border-radius: var(--radius-md);">
            <div style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: var(--text-secondary); letter-spacing: 0.05em; margin-bottom: 0.5rem;">Net Promoter Score</div>
            <div style="font-size: 3rem; font-weight: 800; font-family: var(--font-heading); color: ${gaugeColor}; margin-bottom: 0.25rem;">
              ${npsScore > 0 ? '+' : ''}${npsScore}
            </div>
            <div style="font-size: 0.85rem; font-weight: 600; color: var(--text-primary);">${gaugeStatus}</div>
          </div>
          <div style="display: flex; flex-direction: column; justify-content: center; gap: 1rem;">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.25rem;">
                <span style="color: var(--color-success);"><i class="ri-emotion-happy-line"></i> Promoters (9-10)</span>
                <span>${promoters} (${Math.round(pctPromoters)}%)</span>
              </div>
              <div style="width: 100%; height: 8px; background: var(--bg-secondary); border-radius: var(--radius-full); overflow: hidden; border: 1px solid var(--border-color);">
                <div style="height: 100%; width: ${pctPromoters}%; background: var(--color-success); border-radius: var(--radius-full);"></div>
              </div>
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.25rem;">
                <span style="color: var(--color-warning);"><i class="ri-emotion-normal-line"></i> Passives (7-8)</span>
                <span>${passives} (${Math.round(pctPassives)}%)</span>
              </div>
              <div style="width: 100%; height: 8px; background: var(--bg-secondary); border-radius: var(--radius-full); overflow: hidden; border: 1px solid var(--border-color);">
                <div style="height: 100%; width: ${pctPassives}%; background: var(--color-warning); border-radius: var(--radius-full);"></div>
              </div>
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.25rem;">
                <span style="color: var(--color-danger);"><i class="ri-emotion-sad-line"></i> Detractors (0-6)</span>
                <span>${detractors} (${Math.round(pctDetractors)}%)</span>
              </div>
              <div style="width: 100%; height: 8px; background: var(--bg-secondary); border-radius: var(--radius-full); overflow: hidden; border: 1px solid var(--border-color);">
                <div style="height: 100%; width: ${pctDetractors}%; background: var(--color-danger); border-radius: var(--radius-full);"></div>
              </div>
            </div>
          </div>
        </div>
        <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em; border-top: 1px solid var(--border-color); padding-top: 1rem;">Response Distribution</div>
        <div id="nps-dist-chart-${q.id}" class="chart-wrapper"></div>
      `;
      
      const chartCounts = {};
      for (let s = 0; s <= 10; s++) {
        chartCounts[`Score ${s}`] = counts[s];
      }
      SVGChartEngine.drawBarChart(`nps-dist-chart-${q.id}`, chartCounts);
    }
    else if (q.type === 'happiness') {
      wrapper.style.height = 'auto';
      wrapper.style.display = 'block';
      
      const hapResponses = responses.map(r => r[q.id]).filter(val => val !== undefined && val !== null);
      const totalHap = hapResponses.length;
      const sumHap = hapResponses.reduce((a, b) => a + b, 0);
      const avgHap = totalHap > 0 ? (sumHap / totalHap).toFixed(1) : '0.0';
      
      const counts = {};
      for (let s = 1; s <= 10; s++) counts[s] = 0;
      hapResponses.forEach(val => {
        if (counts[val] !== undefined) counts[val]++;
      });

      let happinessLevel = '';
      let happinessColor = '';
      let happinessBg = '';
      if (parseFloat(avgHap) >= 8.0) {
        happinessLevel = 'Exceptional (Thriving)';
        happinessColor = 'var(--color-success)';
        happinessBg = 'hsla(142, 72%, 43%, 0.05)';
      } else if (parseFloat(avgHap) >= 5.0) {
        happinessLevel = 'Satisfactory (Neutral)';
        happinessColor = 'var(--color-warning)';
        happinessBg = 'hsla(38, 92%, 50%, 0.05)';
      } else {
        happinessLevel = 'Low Happiness (Needs Care)';
        happinessColor = 'var(--color-danger)';
        happinessBg = 'hsla(346, 84%, 48%, 0.05)';
      }

      wrapper.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 1.5rem;">
          <div style="text-align: center; padding: 1.5rem; display: flex; flex-direction: column; justify-content: center; align-items: center; border: 1.5px solid ${happinessColor}; background: ${happinessBg}; border-radius: var(--radius-md);">
            <div style="font-size: 0.8rem; text-transform: uppercase; font-weight: 700; color: var(--text-secondary); letter-spacing: 0.05em; margin-bottom: 0.5rem;">Happiness Index</div>
            <div style="font-size: 3rem; font-weight: 800; font-family: var(--font-heading); color: ${happinessColor}; margin-bottom: 0.25rem;">
              ${avgHap} <span style="font-size: 1.5rem; font-weight: 500; color: var(--text-secondary);">/ 10</span>
            </div>
            <div style="font-size: 0.85rem; font-weight: 600; color: var(--text-primary);">${happinessLevel}</div>
          </div>
          <div style="display: flex; flex-direction: column; justify-content: center; gap: 0.75rem;">
            <div style="font-size: 0.85rem; line-height: 1.5; color: var(--text-secondary);">
              This index represents the overall self-reported student wellbeing and satisfaction with campus life. High scores correlate with increased engagement and academic persistence.
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 600; margin-bottom: 0.25rem;">
                <span>Average Student Experience Score</span>
                <span style="color: ${happinessColor}; font-weight: 700;">${Math.round(avgHap * 10)}%</span>
              </div>
              <div style="width: 100%; height: 8px; background: var(--bg-secondary); border-radius: var(--radius-full); overflow: hidden; border: 1px solid var(--border-color);">
                <div style="height: 100%; width: ${avgHap * 10}%; background: ${happinessColor}; border-radius: var(--radius-full);"></div>
              </div>
            </div>
          </div>
        </div>
        <div style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em; border-top: 1px solid var(--border-color); padding-top: 1rem;">Response Distribution</div>
        <div id="happiness-dist-chart-${q.id}" class="chart-wrapper"></div>
      `;
      
      const chartCounts = {};
      for (let s = 1; s <= 10; s++) {
        chartCounts[`Score ${s}`] = counts[s];
      }
      SVGChartEngine.drawBarChart(`happiness-dist-chart-${q.id}`, chartCounts);
    }
  });

  // Calculate dynamic survey status and draw trend line chart
  const surveyStatus = getSurveySatisfactionStatus(responses, survey);
  SVGChartEngine.drawTimelineChart('analytics-timeline-container', surveyId, surveyStatus);

  // Compute AI insights summary
  renderAIInsights(surveyId, responses);
}

// Generate Sentiment Analysis and AI Insights on responses
function renderAIInsights(surveyId, responses) {
  // Pre-configured insights or computed summary based on database responses
  const insightsBody = document.getElementById('ai-insights-body');
  
  // Show skeletal pulse loader first to feel real-time
  insightsBody.innerHTML = `
    <div style="padding: 2rem; display:flex; flex-direction:column; gap:1rem;">
      <div style="height: 12px; width: 60%; background:var(--border-color); border-radius:3px; animation: textPulse 1s infinite"></div>
      <div style="height: 12px; width: 85%; background:var(--border-color); border-radius:3px; animation: textPulse 1.2s infinite"></div>
      <div style="height: 12px; width: 45%; background:var(--border-color); border-radius:3px; animation: textPulse 1.4s infinite"></div>
    </div>
  `;

  setTimeout(() => {
    // Generate text summaries depending on surveyId
    let summaryHTML = '';

    // Dynamic fallback compilation based on responses length
    summaryHTML = `
      <div class="insight-metrics-grid">
        <div class="insight-metric-card">
          <div class="insight-metric-val">${responses.length}</div>
          <div class="insight-metric-lbl">Responses Analyzed</div>
        </div>
      </div>
      <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.4;">
        <strong>AI Insights:</strong> Analyzing responses... insufficient text datasets to compile advanced sentiment profiles. Standard distribution metrics displayed in main dashboard.
      </p>
    `;

    insightsBody.innerHTML = summaryHTML;
  }, 1000);
}

// Render Questionnaire to take survey
function renderTakeSurvey(surveyId) {
  const survey = db.getSurveyById(surveyId);
  const container = document.getElementById('take-survey-container');
  container.innerHTML = '';

  if (!survey) {
    container.innerHTML = '<h2>Survey not found</h2>';
    return;
  }

  // Initialize pagination state if starting new survey
  if (state.currentSurveyId !== surveyId) {
    state.currentSurveyId = surveyId;
    state.currentSurveyPage = 0;
    state.selectedAnswers = {};
  }

  // Header Card
  const headerCard = document.createElement('div');
  headerCard.className = 'glass-card survey-header-card';
  headerCard.innerHTML = `
    <h2>${survey.title}</h2>
    <p>${survey.description}</p>
  `;
  container.appendChild(headerCard);

  const allQuestions = survey.questions;
  const maxPage = Math.max(...allQuestions.map(q => q.page || 0), 0);
  const currentQuestions = allQuestions.filter(q => (q.page || 0) === state.currentSurveyPage);

  // Progress Bar for multi-page surveys
  const progressContainer = document.createElement('div');
  progressContainer.className = 'survey-progress-bar';
  const percent = maxPage > 0 ? ((state.currentSurveyPage + 1) / (maxPage + 1)) * 100 : 100;
  progressContainer.innerHTML = `<div class="survey-progress-fill" style="width: ${percent}%"></div>`;
  container.appendChild(progressContainer);

  // Compile Questions for current page
  currentQuestions.forEach((q) => {
    const idx = allQuestions.indexOf(q);
    const qCard = document.createElement('div');
    qCard.className = 'glass-card survey-question-card';
    qCard.id = `take-card-${q.id}`;

    qCard.innerHTML = `
      <div class="survey-question-num">Question ${idx + 1}</div>
      <div class="survey-question-text">${q.text}</div>
      <div class="question-render-area" id="render-area-${q.id}"></div>
    `;
    container.appendChild(qCard);

    const renderArea = document.getElementById(`render-area-${q.id}`);

    // Render respective type
    if (q.type === 'rating') {
      const currentVal = state.selectedAnswers[q.id] || 0;
      let starsMarkup = '';
      for (let s = 1; s <= 5; s++) {
        const isFilled = s <= currentVal;
        starsMarkup += `<i class="${isFilled ? 'ri-star-fill active' : 'ri-star-line'} star-icon-btn" data-val="${s}"></i>`;
      }
      renderArea.innerHTML = `
        <div class="stars-rating-container" data-qid="${q.id}">
          ${starsMarkup}
        </div>
      `;

      renderArea.querySelectorAll('.star-icon-btn').forEach(star => {
        star.addEventListener('click', function() {
          const val = parseInt(this.dataset.val);
          state.selectedAnswers[q.id] = val;
          
          const stars = renderArea.querySelectorAll('.star-icon-btn');
          stars.forEach((s, sIdx) => {
            if (sIdx < val) {
              s.className = 'ri-star-fill star-icon-btn active';
            } else {
              s.className = 'ri-star-line star-icon-btn';
            }
          });
        });
      });
    } 
    else if (q.type === 'scale') {
      const min = q.scaleMin || 1;
      const max = q.scaleMax || 10;
      const currentVal = state.selectedAnswers[q.id];
      
      let blocks = '';
      for (let s = min; s <= max; s++) {
        const isSelected = currentVal === s;
        blocks += `<div class="rating-block ${isSelected ? 'selected' : ''}" data-val="${s}">${s}</div>`;
      }

      renderArea.innerHTML = `
        <div class="rating-scale-container" data-qid="${q.id}">
          ${blocks}
        </div>
        <div class="rating-labels">
          <span>${q.labelMin || 'Low'}</span>
          <span>${q.labelMax || 'High'}</span>
        </div>
      `;

      renderArea.querySelectorAll('.rating-block').forEach(blk => {
        blk.addEventListener('click', function() {
          const val = parseInt(this.dataset.val);
          state.selectedAnswers[q.id] = val;

          renderArea.querySelectorAll('.rating-block').forEach(b => b.classList.remove('selected'));
          this.classList.add('selected');
        });
      });
    } 
    else if (q.type === 'yesno') {
      const currentVal = state.selectedAnswers[q.id];
      renderArea.innerHTML = `
        <div class="yes-no-container" data-qid="${q.id}">
          <div class="yes-no-button yes-btn ${currentVal === 'yes' ? 'selected-yes' : ''}" data-val="yes">Yes</div>
          <div class="yes-no-button no-btn ${currentVal === 'no' ? 'selected-no' : ''}" data-val="no">No</div>
        </div>
      `;

      const yesBtn = renderArea.querySelector('.yes-btn');
      const noBtn = renderArea.querySelector('.no-btn');

      yesBtn.addEventListener('click', function() {
        state.selectedAnswers[q.id] = 'yes';
        noBtn.className = 'yes-no-button no-btn';
        this.className = 'yes-no-button yes-btn selected-yes';
      });

      noBtn.addEventListener('click', function() {
        state.selectedAnswers[q.id] = 'no';
        yesBtn.className = 'yes-no-button yes-btn';
        this.className = 'yes-no-button no-btn selected-no';
      });
    } 
    else if (q.type === 'choice') {
      const currentVal = state.selectedAnswers[q.id];
      let optionsMarkup = '';
      q.choices.forEach(ch => {
        const isSelected = currentVal === ch;
        optionsMarkup += `
          <button class="option-select-button ${isSelected ? 'selected' : ''}" data-val="${ch}">
            <span>${ch}</span>
            <div class="option-check-circle"><i class="ri-check-line"></i></div>
          </button>
        `;
      });

      renderArea.innerHTML = `
        <div class="option-select-grid" data-qid="${q.id}">
          ${optionsMarkup}
        </div>
      `;

      renderArea.querySelectorAll('.option-select-button').forEach(btn => {
        btn.addEventListener('click', function() {
          const val = this.dataset.val;
          state.selectedAnswers[q.id] = val;

          renderArea.querySelectorAll('.option-select-button').forEach(b => b.classList.remove('selected'));
          this.classList.add('selected');
        });
      });
    } 
    else if (q.type === 'checkbox') {
      const currentVal = state.selectedAnswers[q.id] || [];
      let optionsMarkup = '';
      q.choices.forEach(ch => {
        const isSelected = currentVal.includes(ch);
        optionsMarkup += `
          <button type="button" class="checkbox-option-item ${isSelected ? 'selected' : ''}" data-val="${ch}">
            <span>${ch}</span>
            <div class="checkbox-check-box"><i class="ri-check-line"></i></div>
          </button>
        `;
      });

      renderArea.innerHTML = `
        <div class="checkbox-select-grid" data-qid="${q.id}" style="display:flex; flex-direction:column; gap:0.5rem;">
          ${optionsMarkup}
        </div>
      `;

      renderArea.querySelectorAll('.checkbox-option-item').forEach(btn => {
        btn.addEventListener('click', function() {
          const val = this.dataset.val;
          let answers = state.selectedAnswers[q.id] || [];
          if (answers.includes(val)) {
            answers = answers.filter(a => a !== val);
          } else {
            answers.push(val);
          }
          state.selectedAnswers[q.id] = answers;
          this.classList.toggle('selected');
        });
      });
    }
    else if (q.type === 'dropdown') {
      const currentVal = state.selectedAnswers[q.id] || '';
      renderArea.innerHTML = `
        <select class="form-control dropdown-select" data-qid="${q.id}">
          <option value="">-- Choose an option --</option>
          ${q.choices.map(ch => `<option value="${ch}" ${currentVal === ch ? 'selected' : ''}>${ch}</option>`).join('')}
        </select>
      `;

      renderArea.querySelector('select').addEventListener('change', function() {
        state.selectedAnswers[q.id] = this.value;
      });
    }
    else if (q.type === 'text') {
      const currentVal = state.selectedAnswers[q.id] || '';
      renderArea.innerHTML = `
        <input type="text" class="form-control" placeholder="Write your response here..." data-qid="${q.id}" value="${currentVal}">
      `;

      renderArea.querySelector('input').addEventListener('input', function() {
        state.selectedAnswers[q.id] = this.value;
      });
    }
    else if (q.type === 'paragraph') {
      const currentVal = state.selectedAnswers[q.id] || '';
      renderArea.innerHTML = `
        <textarea class="form-control" placeholder="Write your response here..." data-qid="${q.id}" rows="6">${currentVal}</textarea>
      `;

      renderArea.querySelector('textarea').addEventListener('input', function() {
        state.selectedAnswers[q.id] = this.value;
      });
    }
    else if (q.type === 'linear') {
      const min = q.scaleMin || 1;
      const max = q.scaleMax || 5;
      const currentVal = state.selectedAnswers[q.id];
      
      let dotsMarkup = '';
      for (let s = min; s <= max; s++) {
        const isSelected = currentVal === s;
        dotsMarkup += `
          <div style="display:flex; flex-direction:column; align-items:center; gap:0.5rem; cursor:pointer;" class="linear-radio-wrapper" data-val="${s}">
            <span style="font-weight:700; font-size:0.9rem; color:${isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)'}">${s}</span>
            <div class="likert-radio ${isSelected ? 'selected' : ''}"></div>
          </div>
        `;
      }
      
      renderArea.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:1rem 0;" data-qid="${q.id}">
          <span style="font-size:0.85rem; color:var(--text-muted); font-weight:600; width:100px;">${q.labelMin || 'Low'}</span>
          <div style="display:flex; gap:1.25rem; justify-content:center; flex:1;">
            ${dotsMarkup}
          </div>
          <span style="font-size:0.85rem; color:var(--text-muted); font-weight:600; width:100px; text-align:right;">${q.labelMax || 'High'}</span>
        </div>
      `;
      
      renderArea.querySelectorAll('.linear-radio-wrapper').forEach(item => {
        item.addEventListener('click', function() {
          const val = parseInt(this.dataset.val);
          state.selectedAnswers[q.id] = val;
          
          renderArea.querySelectorAll('.linear-radio-wrapper').forEach(w => {
            w.querySelector('.likert-radio').classList.remove('selected');
            w.querySelector('span').style.color = 'var(--text-secondary)';
          });
          
          this.querySelector('.likert-radio').classList.add('selected');
          this.querySelector('span').style.color = 'var(--accent-primary)';
        });
      });
    }
    else if (q.type === 'likert') {
      const currentVal = state.selectedAnswers[q.id];
      const choices = q.choices || ['1 (Strongly Disagree)', '2 (Disagree)', '3 (Neutral)', '4 (Agree)', '5 (Strongly Agree)'];
      renderArea.innerHTML = `
        <div class="likert-options-row" data-qid="${q.id}">
          ${choices.map((ch, cIdx) => {
            const val = cIdx + 1;
            const isSelected = currentVal === val;
            return `<button type="button" class="likert-option-btn ${isSelected ? 'selected' : ''}" data-val="${val}">${ch}</button>`;
          }).join('')}
        </div>
      `;
      
      renderArea.querySelectorAll('.likert-option-btn').forEach(btn => {
        btn.addEventListener('click', function() {
          const val = parseInt(this.dataset.val);
          state.selectedAnswers[q.id] = val;
          renderArea.querySelectorAll('.likert-option-btn').forEach(b => b.classList.remove('selected'));
          this.classList.add('selected');
        });
      });
    }
    else if (q.type === 'consent') {
      const isChecked = state.selectedAnswers[q.id] === true;
      renderArea.innerHTML = `
        <div class="consent-card" style="padding: 1.25rem; border-left: 4px solid var(--accent-primary); background: var(--bg-secondary); border-radius: var(--radius-md);">
          <div class="consent-text" style="font-size: 0.85rem; line-height: 1.7; color: var(--text-secondary); margin-bottom: 1.5rem;">
            ${q.text}
          </div>
          <label style="display: flex; align-items: center; gap: 0.75rem; font-weight: 600; cursor: pointer; user-select: none;">
            <input type="checkbox" id="consent-check-${q.id}" style="width: 18px; height: 18px; accent-color: var(--accent-primary);" ${isChecked ? 'checked' : ''}>
            <span>I agree to the Data Privacy Consent Policy</span>
          </label>
        </div>
      `;

      const chk = document.getElementById(`consent-check-${q.id}`);
      chk.addEventListener('change', function() {
        state.selectedAnswers[q.id] = this.checked;
      });
    }
    else if (q.type === 'info-grid') {
      if (!state.selectedAnswers[q.id]) {
        state.selectedAnswers[q.id] = {};
      }
      
      // Auto-preselect dropdown options if there's only 1 option
      q.fields.forEach(f => {
        if (f.type === 'select' && f.options.length === 1) {
          state.selectedAnswers[q.id][f.name] = f.options[0];
        }
      });
      
      renderArea.innerHTML = `
        <div class="info-fields-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem;">
          ${q.fields.map(f => {
            const currentVal = state.selectedAnswers[q.id][f.name] || '';
            if (f.type === 'select') {
              return `
                <div class="form-group" style="margin-bottom: 0">
                  <label for="info-field-${q.id}-${f.name}" style="font-weight: 500; font-size: 0.85rem; display: block; margin-bottom: 0.35rem;">
                    ${f.label}${f.required ? ' <span style="color:var(--color-danger)">*</span>' : ''}
                  </label>
                  <select id="info-field-${q.id}-${f.name}" class="form-control dropdown-select" data-field="${f.name}">
                    <option value="">-- Select Option --</option>
                    ${f.options.map(opt => `<option value="${opt}" ${currentVal === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                  </select>
                </div>
              `;
            } else {
              return `
                <div class="form-group" style="margin-bottom: 0">
                  <label for="info-field-${q.id}-${f.name}" style="font-weight: 500; font-size: 0.85rem; display: block; margin-bottom: 0.35rem;">
                    ${f.label}${f.required ? ' <span style="color:var(--color-danger)">*</span>' : ''}
                  </label>
                  <input type="${f.type}" id="info-field-${q.id}-${f.name}" class="form-control" placeholder="${f.placeholder || ''}" value="${currentVal}" data-field="${f.name}">
                </div>
              `;
            }
          }).join('')}
        </div>
      `;

      q.fields.forEach(f => {
        const el = document.getElementById(`info-field-${q.id}-${f.name}`);
        if (el) {
          const updateFn = function() {
            state.selectedAnswers[q.id][f.name] = this.value;
          };
          el.addEventListener('input', updateFn);
          el.addEventListener('change', updateFn);
        }
      });
    }
    else if (q.type === 'likert-scale') {
      const currentVal = state.selectedAnswers[q.id];
      renderArea.innerHTML = `
        <div class="likert-options-row">
          ${[
            { val: 1, label: '1 (Strongly Disagree)' },
            { val: 2, label: '2 (Disagree)' },
            { val: 3, label: '3 (Neutral)' },
            { val: 4, label: '4 (Agree)' },
            { val: 5, label: '5 (Strongly Agree)' }
          ].map(item => {
            const isSelected = currentVal === item.val;
            return `<button type="button" class="likert-option-btn ${isSelected ? 'selected' : ''}" data-val="${item.val}">${item.label}</button>`;
          }).join('')}
        </div>
      `;

      renderArea.querySelectorAll('.likert-option-btn').forEach(btn => {
        btn.addEventListener('click', function() {
          const val = parseInt(this.dataset.val);
          state.selectedAnswers[q.id] = val;
          renderArea.querySelectorAll('.likert-option-btn').forEach(b => b.classList.remove('selected'));
          this.classList.add('selected');
        });
      });
    }
    else if (q.type === 'likert-matrix') {
      if (!state.selectedAnswers[q.id]) {
        state.selectedAnswers[q.id] = {};
      }
      
      renderArea.innerHTML = `
        <div class="table-responsive">
          <table class="likert-grid-table">
            <thead>
              <tr>
                <th>Office / Service</th>
                ${q.columns.map(col => `<th>${col}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${q.rows.map((rowName) => {
                const currentVal = state.selectedAnswers[q.id][rowName] || '';
                return `
                  <tr>
                    <td>${rowName}</td>
                    ${q.columns.map((col, cIdx) => {
                      const val = cIdx + 1;
                      const isSelected = currentVal === val;
                      return `
                        <td>
                          <div class="likert-radio-cell">
                            <button type="button" class="likert-radio ${isSelected ? 'selected' : ''}" data-row="${rowName}" data-val="${val}" aria-label="Rate ${val} for ${rowName}"></button>
                          </div>
                        </td>
                      `;
                    }).join('')}
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;

      renderArea.querySelectorAll('.likert-radio').forEach(radio => {
        radio.addEventListener('click', function() {
          const row = this.dataset.row;
          const val = parseInt(this.dataset.val);
          state.selectedAnswers[q.id][row] = val;

          const rowEl = this.closest('tr');
          rowEl.querySelectorAll('.likert-radio').forEach(r => r.classList.remove('selected'));
          this.classList.add('selected');
        });
      });
    }
    else if (q.type === 'nps' || q.type === 'happiness') {
      const min = q.scaleMin !== undefined ? q.scaleMin : 1;
      const max = q.scaleMax !== undefined ? q.scaleMax : 10;
      const currentVal = state.selectedAnswers[q.id];

      renderArea.innerHTML = `
        <div class="nps-scale-container">
          ${Array.from({ length: (max - min + 1) }, (_, i) => {
            const val = min + i;
            const isSelected = currentVal === val;
            return `<div class="nps-block ${isSelected ? 'selected' : ''}" data-val="${val}">${val}</div>`;
          }).join('')}
        </div>
        <div class="nps-labels">
          <span>${q.labelMin || 'Low'}</span>
          <span>${q.labelMax || 'High'}</span>
        </div>
      `;

      renderArea.querySelectorAll('.nps-block').forEach(block => {
        block.addEventListener('click', function() {
          const val = parseInt(this.dataset.val);
          state.selectedAnswers[q.id] = val;
          renderArea.querySelectorAll('.nps-block').forEach(b => b.classList.remove('selected'));
          this.classList.add('selected');
        });
      });
    }
  });

  // Footer Actions inside taking view
  const footer = document.createElement('div');
  footer.style.display = 'flex';
  footer.style.justify = 'space-between';
  footer.style.alignItems = 'center';
  footer.style.marginTop = '2rem';
  footer.style.gap = '1rem';

  footer.innerHTML = `
    <button class="btn btn-secondary" id="survey-prev-btn" style="min-width: 120px; ${state.currentSurveyPage === 0 ? 'visibility: hidden;' : ''}">
      <i class="ri-arrow-left-line"></i> Previous
    </button>
    
    ${state.currentSurveyPage === maxPage ? `
      <button class="btn btn-primary btn-lg" id="submit-survey-btn" style="padding: 0.9rem 2.5rem; font-size: 1.05rem;">
        <i class="ri-checkbox-circle-line"></i> Submit Survey
      </button>
    ` : `
      <button class="btn btn-primary" id="survey-next-btn" style="min-width: 120px;">
        Next <i class="ri-arrow-right-line"></i>
      </button>
    `}
  `;
  container.appendChild(footer);

  // Buttons Event Listeners
  const prevBtn = document.getElementById('survey-prev-btn');
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      if (state.currentSurveyPage > 0) {
        state.currentSurveyPage--;
        renderTakeSurvey(surveyId);
      }
    });
  }

  const nextBtn = document.getElementById('survey-next-btn');
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      if (validatePage(currentQuestions)) {
        state.currentSurveyPage++;
        renderTakeSurvey(surveyId);
      }
    });
  }

  const submitBtn = document.getElementById('submit-survey-btn');
  if (submitBtn) {
    submitBtn.addEventListener('click', function() {
      if (validatePage(currentQuestions)) {
        // Save response
        db.saveResponse(surveyId, state.selectedAnswers);
        db.addStudentCompleted(surveyId);
        showToast('Survey Submitted', 'Thank you for your valuable feedback!', 'success');
        
        // Reset take survey state
        state.currentSurveyId = null;
        state.currentSurveyPage = 0;

        // Redirect based on routing state
        if (state.previousView === 'responses') {
          navigateTo('responses');
        } else {
          navigateTo('surveys');
        }
      }
    });
  }
}

// Page Validation Helper
function validatePage(questions) {
  let isValid = true;
  let firstFailedCard = null;

  questions.forEach(q => {
    const card = document.getElementById(`take-card-${q.id}`);
    if (card) {
      card.style.border = ''; // Clear previous error styling
      const errorMsg = card.querySelector('.validation-error-msg');
      if (errorMsg) errorMsg.remove();
    }

    let qValid = true;
    let reason = '';

    if (q.type === 'consent') {
      if (state.selectedAnswers[q.id] !== true) {
        qValid = false;
        reason = 'You must agree to the Data Privacy Consent Policy to proceed.';
      }
    } else if (q.type === 'info-grid') {
      const answers = state.selectedAnswers[q.id] || {};
      for (const field of q.fields) {
        if (field.required) {
          const val = answers[field.name];
          if (!val || val.toString().trim() === '') {
            qValid = false;
            reason = `Please fill out all required fields (missing ${field.label}).`;
            break;
          }
        }
      }
    } else if (q.type === 'likert-scale' || q.type === 'rating' || q.type === 'scale' || q.type === 'yesno' || q.type === 'choice' || q.type === 'dropdown' || q.type === 'linear' || q.type === 'likert') {
      const ans = state.selectedAnswers[q.id];
      if (ans === undefined || ans === null || ans === '') {
        qValid = false;
        reason = 'Please select an option to answer this question.';
      }
    } else if (q.type === 'checkbox') {
      const ans = state.selectedAnswers[q.id];
      if (ans === undefined || ans === null || !Array.isArray(ans) || ans.length === 0) {
        qValid = false;
        reason = 'Please select at least one option.';
      }
    } else if (q.type === 'paragraph') {
      const ans = state.selectedAnswers[q.id];
      if (ans === undefined || ans === null || ans.trim() === '') {
        qValid = false;
        reason = 'Please provide a comment in the text box.';
      }
    } else if (q.type === 'likert-matrix') {
      const answers = state.selectedAnswers[q.id] || {};
      for (const row of q.rows) {
        const val = answers[row];
        if (val === undefined || val === null || val === '') {
          qValid = false;
          reason = `Please provide a rating for all services (missing: ${row}).`;
          break;
        }
      }
    } else if (q.type === 'nps' || q.type === 'happiness') {
      const ans = state.selectedAnswers[q.id];
      if (ans === undefined || ans === null || ans === '') {
        qValid = false;
        reason = 'Please rate this item on the scale.';
      }
    }

    if (!qValid) {
      isValid = false;
      if (card) {
        card.style.border = '2px solid var(--color-danger)';
        card.style.boxShadow = '0 0 12px rgba(220, 38, 38, 0.15)';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'validation-error-msg';
        errorDiv.style.color = 'var(--color-danger)';
        errorDiv.style.fontSize = '0.8rem';
        errorDiv.style.fontWeight = '600';
        errorDiv.style.marginTop = '0.75rem';
        errorDiv.innerHTML = `<i class="ri-error-warning-line"></i> ${reason}`;
        card.appendChild(errorDiv);
        
        if (!firstFailedCard) {
          firstFailedCard = card;
        }
      }
    }
  });

  if (!isValid && firstFailedCard) {
    firstFailedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Validation Error', 'Please complete all required fields correctly.', 'danger');
  }

  return isValid;
}

// Render Response Management Student Checklist View
function renderResponses() {
  const surveys = db.getSurveys();
  const assignedSurveys = surveys.filter(s => s.status === 'active');
  const completedIds = db.getStudentCompleted();
  
  const completedSurveys = assignedSurveys.filter(s => completedIds.includes(s.id));
  const pendingSurveys = assignedSurveys.filter(s => !completedIds.includes(s.id));
  
  const completedCount = completedSurveys.length;
  const pendingCount = pendingSurveys.length;
  const completionRate = assignedSurveys.length > 0 ? Math.round((completedCount / assignedSurveys.length) * 100) : 0;

  // Set stats counters in responses panel
  document.getElementById('resp-stat-assigned').textContent = assignedSurveys.length;
  document.getElementById('resp-stat-completed').textContent = completedCount;
  document.getElementById('resp-stat-completion-rate').textContent = `${completionRate}% completion rate`;
  document.getElementById('resp-stat-pending').textContent = pendingCount;

  // Render surveys awaiting response checklist
  const pendingList = document.getElementById('pending-surveys-list');
  pendingList.innerHTML = '';
  if (pendingSurveys.length === 0) {
    pendingList.innerHTML = `
      <div style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
        <i class="ri-checkbox-circle-line" style="font-size: 2.5rem; display: block; margin-bottom: 0.75rem; color: var(--color-success)"></i>
        <h4 style="font-weight: 600; color: var(--text-primary);">All Caught Up!</h4>
        <p style="font-size: 0.85rem; margin-top: 0.25rem;">You have completed all assigned academic evaluations for this semester.</p>
      </div>
    `;
  } else {
    pendingSurveys.forEach(s => {
      const item = document.createElement('div');
      item.className = 'response-survey-item';
      item.innerHTML = `
        <div class="response-survey-icon pending">
          <i class="ri-time-line"></i>
        </div>
        <div class="response-survey-info">
          <h4>${s.title}</h4>
          <p>${s.description || 'No description provided.'}</p>
        </div>
        <div class="response-survey-action">
          <button class="btn btn-primary" onclick="navigateTo('take-survey', {id: '${s.id}'})">Fill Out</button>
        </div>
      `;
      pendingList.appendChild(item);
    });
  }

  // Render completed surveys list
  const completedList = document.getElementById('completed-surveys-list');
  completedList.innerHTML = '';
  if (completedSurveys.length === 0) {
    completedList.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.85rem;">
        You haven't completed any academic evaluations yet.
      </div>
    `;
  } else {
    completedSurveys.forEach(s => {
      const item = document.createElement('div');
      item.className = 'response-survey-item';
      item.innerHTML = `
        <div class="response-survey-icon completed">
          <i class="ri-checkbox-circle-fill"></i>
        </div>
        <div class="response-survey-info">
          <h4>${s.title}</h4>
          <p>${s.description || 'No description provided.'}</p>
        </div>
        <div class="response-survey-action">
          <span class="response-done-badge"><i class="ri-checkbox-circle-line"></i> Done</span>
        </div>
      `;
      completedList.appendChild(item);
    });
  }
}

// Modals Management
function openModal(modalId) {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('active');
  
  // Hide all modals internally
  document.querySelectorAll('.modal-overlay .modal-container').forEach(m => {
    m.style.display = 'none';
  });
  
  const target = document.getElementById(modalId);
  if (target) {
    target.style.display = 'block';
  }
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('active');
}

// Share Modal Config
function openShareModal(surveyId) {
  const survey = db.getSurveyById(surveyId);
  if (!survey) return;

  const takeUrl = `${window.location.origin}${window.location.pathname}#/take/${surveyId}`;
  document.getElementById('share-survey-title').textContent = survey.title;
  
  const linkInput = document.getElementById('share-survey-link');
  linkInput.value = takeUrl;

  openModal('share-modal');
}

function copyShareLink() {
  const linkInput = document.getElementById('share-survey-link');
  linkInput.select();
  linkInput.setSelectionRange(0, 99999); // For mobile devices

  navigator.clipboard.writeText(linkInput.value)
    .then(() => {
      showToast('Copied Link', 'URL copied to keyboard clipboard!', 'success');
    })
    .catch(() => {
      showToast('Clipboard Error', 'Please select and copy manually.', 'warning');
    });
}

// Theme management
function toggleTheme() {
  state.isDarkMode = !state.isDarkMode;
  const theme = state.isDarkMode ? 'dark' : 'light';
  setPortalTheme(theme, true);
}

// ==========================================================================
// PORTAL AUTHENTICATION & LOGIN LIFECYCLE MANAGEMENT
// ==========================================================================
function checkAuth() {
  const loggedIn = localStorage.getItem('survai_logged_in') === 'true';
  const loginContainer = document.getElementById('login-container');
  const appContainer = document.querySelector('.app-container');
  const ambientLights = document.querySelectorAll('.bg-ambient-light');

  if (loggedIn) {
    if (loginContainer) loginContainer.style.display = 'none';
    if (appContainer) appContainer.style.display = 'flex';
    ambientLights.forEach(l => l.style.display = 'block');
    
    // Load dynamic user settings
    loadSystemSettings();
  } else {
    if (loginContainer) loginContainer.style.display = 'flex';
    if (appContainer) appContainer.style.display = 'none';
    ambientLights.forEach(l => l.style.display = 'none');
  }
}

function handleLogin() {
  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const errorAlert = document.getElementById('login-error-alert');
  const errorMsg = document.getElementById('login-error-msg');

  if (!emailInput || !passwordInput) return;

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Reset error state
  if (errorAlert) errorAlert.style.display = 'none';
  emailInput.classList.remove('has-error');
  passwordInput.classList.remove('has-error');

  // Validate fields
  if (!email || !password) {
    if (errorAlert && errorMsg) {
      errorMsg.textContent = 'Please fill in your email and password.';
      errorAlert.style.display = 'flex';
    }
    if (!email) emailInput.classList.add('has-error');
    if (!password) passwordInput.classList.add('has-error');
    return;
  }

  // Persist session then reload — parseHashRoute will route to dashboard
  localStorage.setItem('survai_logged_in', 'true');
  localStorage.setItem('survai_session_email', email);
  window.location.reload();
}

function toggleLoginPassword() {
  const pwInput = document.getElementById('login-password');
  const pwIcon = document.getElementById('login-pw-icon');
  if (!pwInput || !pwIcon) return;

  if (pwInput.type === 'password') {
    pwInput.type = 'text';
    pwIcon.className = 'ri-eye-off-line';
  } else {
    pwInput.type = 'password';
    pwIcon.className = 'ri-eye-line';
  }
}

function handleLogout() {
  openModal('logout-modal');
}

function confirmLogout() {
  localStorage.removeItem('survai_logged_in');
  localStorage.removeItem('survai_session_email');
  closeModal();
  showToast('Logged Out', 'Your session was securely closed.', 'info');
  checkAuth();
}

// ==========================================================================
// SYSTEM SETTINGS PERSISTENCE & LAYOUT RENDERER
// ==========================================================================
const DEFAULT_SETTINGS = {
  fullName: 'Bless Diaz',
  role: 'UNC Dean of Instruction',
  institution: 'University of Nueva Caceres',
  email: 'bless.diaz@unc.edu',
  avatar: 'BD',
  notifEmail: true,
  notifInApp: true,
  notifWeekly: true,
  accentColor: 'crimson',
  theme: 'dark',
  fontSize: 'small'
};

function loadSystemSettings() {
  let settings = null;
  try {
    settings = JSON.parse(localStorage.getItem('survai_settings'));
  } catch (e) {}
  
  if (!settings) {
    settings = DEFAULT_SETTINGS;
    localStorage.setItem('survai_settings', JSON.stringify(settings));
  }
  
  // Profile elements sync
  const fullnameInput = document.getElementById('settings-fullname');
  const roleInput = document.getElementById('settings-role');
  const instInput = document.getElementById('settings-institution');
  const emailInput = document.getElementById('settings-email');
  const avatarPreview = document.getElementById('settings-avatar-preview');
  
  if (fullnameInput) fullnameInput.value = settings.fullName;
  if (roleInput) roleInput.value = settings.role;
  if (instInput) instInput.value = settings.institution;
  if (emailInput) emailInput.value = settings.email;
  if (avatarPreview) avatarPreview.textContent = settings.avatar;

  // Sidebar widget updates
  const sidebarAvatar = document.getElementById('sidebar-user-avatar');
  const sidebarName = document.getElementById('sidebar-user-name');
  const sidebarRole = document.getElementById('sidebar-user-role');
  
  if (sidebarAvatar) sidebarAvatar.textContent = settings.avatar;
  if (sidebarName) sidebarName.textContent = settings.fullName;
  if (sidebarRole) sidebarRole.textContent = settings.role;

  // Notification toggles check
  const notifEmail = document.getElementById('settings-notif-email');
  const notifInApp = document.getElementById('settings-notif-inapp');
  const notifWeekly = document.getElementById('settings-notif-weekly');
  
  if (notifEmail) notifEmail.checked = settings.notifEmail;
  if (notifInApp) notifInApp.checked = settings.notifInApp;
  if (notifWeekly) notifWeekly.checked = settings.notifWeekly;

  // Visual appearance styles
  setPortalTheme(settings.theme, false);
  setAccentColor(settings.accentColor, false);
  setFontSizeScale(settings.fontSize, false);
  
  const fontSizeSelect = document.getElementById('settings-font-size');
  if (fontSizeSelect) fontSizeSelect.value = settings.fontSize;
}

function saveProfileSettings() {
  const fullnameInput = document.getElementById('settings-fullname');
  const roleInput = document.getElementById('settings-role');
  const emailInput = document.getElementById('settings-email');
  
  if (!fullnameInput || !roleInput || !emailInput) return;
  
  const settings = JSON.parse(localStorage.getItem('survai_settings')) || DEFAULT_SETTINGS;
  settings.fullName = fullnameInput.value.trim();
  settings.role = roleInput.value.trim();
  settings.email = emailInput.value.trim();
  
  // Auto initials calculator
  const parts = settings.fullName.split(' ');
  settings.avatar = parts.map(p => p[0]).join('').substring(0, 2).toUpperCase() || 'BD';
  
  const avatarPreview = document.getElementById('settings-avatar-preview');
  if (avatarPreview) avatarPreview.textContent = settings.avatar;

  localStorage.setItem('survai_settings', JSON.stringify(settings));
  
  // Sync sidebar widgets
  const sidebarAvatar = document.getElementById('sidebar-user-avatar');
  const sidebarName = document.getElementById('sidebar-user-name');
  const sidebarRole = document.getElementById('sidebar-user-role');
  
  if (sidebarAvatar) sidebarAvatar.textContent = settings.avatar;
  if (sidebarName) sidebarName.textContent = settings.fullName;
  if (sidebarRole) sidebarRole.textContent = settings.role;

  showToast('Profile Saved', 'Your profile details have been updated.', 'success');
}

function changeAvatarInitials() {
  const newInitials = prompt('Enter new avatar initials (Max 2 chars):');
  if (newInitials && newInitials.trim().length > 0) {
    const initials = newInitials.trim().substring(0, 2).toUpperCase();
    const settings = JSON.parse(localStorage.getItem('survai_settings')) || DEFAULT_SETTINGS;
    settings.avatar = initials;
    localStorage.setItem('survai_settings', JSON.stringify(settings));
    
    const avatarPreview = document.getElementById('settings-avatar-preview');
    if (avatarPreview) avatarPreview.textContent = initials;
    const sidebarAvatar = document.getElementById('sidebar-user-avatar');
    if (sidebarAvatar) sidebarAvatar.textContent = initials;
    
    showToast('Initials Updated', `Avatar updated to "${initials}".`, 'success');
  }
}

function saveNotificationSettings() {
  const notifEmail = document.getElementById('settings-notif-email');
  const notifInApp = document.getElementById('settings-notif-inapp');
  const notifWeekly = document.getElementById('settings-notif-weekly');
  
  const settings = JSON.parse(localStorage.getItem('survai_settings')) || DEFAULT_SETTINGS;
  if (notifEmail) settings.notifEmail = notifEmail.checked;
  if (notifInApp) settings.notifInApp = notifInApp.checked;
  if (notifWeekly) settings.notifWeekly = notifWeekly.checked;
  
  localStorage.setItem('survai_settings', JSON.stringify(settings));
  showToast('Preferences Saved', 'Notification alerts settings updated successfully.', 'success');
}

function setPortalTheme(theme, save = true) {
  state.isDarkMode = theme === 'dark';
  document.body.setAttribute('data-theme', theme);
  
  const themeIcon = document.getElementById('theme-toggle-btn').querySelector('i');
  if (themeIcon) {
    themeIcon.className = state.isDarkMode ? 'ri-sun-line' : 'ri-moon-line';
  }

  const btnLight = document.getElementById('theme-btn-light');
  const btnDark = document.getElementById('theme-btn-dark');
  if (btnLight) btnLight.classList.toggle('selected', theme === 'light');
  if (btnDark) btnDark.classList.toggle('selected', theme === 'dark');

  if (save) {
    const settings = JSON.parse(localStorage.getItem('survai_settings')) || DEFAULT_SETTINGS;
    settings.theme = theme;
    localStorage.setItem('survai_settings', JSON.stringify(settings));
    
    if (state.currentView === 'analytics') {
      renderAnalytics();
    } else if (state.currentView === 'dashboard') {
      renderDashboard();
    }
  }
}

function setAccentColor(color, save = true) {
  let hue = 348;
  if (color === 'blue') hue = 209;
  if (color === 'emerald') hue = 142;
  if (color === 'violet') hue = 263;

  document.documentElement.style.setProperty('--accent-primary', `hsl(${hue}, 83%, 40%)`);
  document.documentElement.style.setProperty('--accent-glow', `hsla(${hue}, 83%, 47%, 0.15)`);
  document.documentElement.style.setProperty('--bg-active', `hsla(${hue}, 83%, 47%, 0.08)`);

  document.querySelectorAll('.color-picker-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.color === color);
  });

  if (save) {
    const settings = JSON.parse(localStorage.getItem('survai_settings')) || DEFAULT_SETTINGS;
    settings.accentColor = color;
    localStorage.setItem('survai_settings', JSON.stringify(settings));
    showToast('Accent Color Updated', `Color palette shifted to ${color.toUpperCase()}.`, 'success');
  }
}

function setFontSizeScale(scale, save = true) {
  document.body.classList.remove('font-size-small', 'font-size-medium', 'font-size-large');
  document.body.classList.add(`font-size-${scale}`);

  if (save) {
    const settings = JSON.parse(localStorage.getItem('survai_settings')) || DEFAULT_SETTINGS;
    settings.fontSize = scale;
    localStorage.setItem('survai_settings', JSON.stringify(settings));
    showToast('Typography Updated', `Font size set to ${scale.toUpperCase()}.`, 'success');
  }
}

function saveAppearanceSettings() {
  showToast('Theme Settings Saved', 'Appearance modifications persistent to browser storage.', 'success');
}

function saveSecuritySettings() {
  const currentPass = document.getElementById('settings-pass-current');
  const newPass = document.getElementById('settings-pass-new');
  const confirmPass = document.getElementById('settings-pass-confirm');
  
  if (!currentPass || !newPass || !confirmPass) return;
  
  if (newPass.value.length < 8) {
    showToast('Security Error', 'New password must be at least 8 characters long.', 'danger');
    return;
  }
  
  if (newPass.value !== confirmPass.value) {
    showToast('Security Error', 'Confirm password does not match new password.', 'danger');
    return;
  }

  showToast('Password Updated', 'Your security password has been changed successfully.', 'success');
  currentPass.value = '';
  newPass.value = '';
  confirmPass.value = '';
}

function renderSettings() {
  const tabs = document.querySelectorAll('.settings-tab-item');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      const tabName = this.dataset.tab;
      document.querySelectorAll('.settings-tab-content').forEach(content => {
        content.classList.toggle('active', content.id === `settings-tab-${tabName}`);
      });
    });
  });

  loadSystemSettings();
}

// ==========================================================================
// VISUAL QUESTION LAYOUT CARD PICKER & LIVE PREVIEWER
// ==========================================================================
function initBuilderTypePicker() {
  const cards = document.querySelectorAll('.type-picker-card');
  cards.forEach(card => {
    card.addEventListener('click', function() {
      cards.forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
      
      const type = this.dataset.type;
      document.getElementById('modal-question-type').value = type;
      
      handleQuestionTypeChange();
      renderQuestionPreview();
    });
  });

  const promptInput = document.getElementById('modal-question-text');
  if (promptInput) {
    promptInput.addEventListener('input', renderQuestionPreview);
  }
}

function renderQuestionPreview() {
  const previewBox = document.getElementById('modal-question-preview');
  if (!previewBox) return;
  
  const text = document.getElementById('modal-question-text').value.trim() || 'Untitled Question Prompt';
  const type = document.getElementById('modal-question-type').value;
  
  let content = `<h4 style="font-weight: 600; margin-bottom: 0.75rem;">${text}</h4>`;
  
  if (type === 'rating') {
    content += `
      <div class="stars-rating-container" style="font-size: 1.5rem; display: flex; gap: 0.35rem; color: var(--text-muted);">
        <i class="ri-star-line"></i>
        <i class="ri-star-line"></i>
        <i class="ri-star-line"></i>
        <i class="ri-star-line"></i>
        <i class="ri-star-line"></i>
      </div>
    `;
  } else if (type === 'scale') {
    const min = parseInt(document.getElementById('modal-scale-min').value) || 1;
    const max = parseInt(document.getElementById('modal-scale-max').value) || 5;
    const minLbl = document.getElementById('modal-label-min').value || 'Disagree';
    const maxLbl = document.getElementById('modal-label-max').value || 'Agree';
    
    let blocks = '';
    for (let i = min; i <= Math.min(max, 10); i++) {
      blocks += `<div class="rating-block" style="flex:1; aspect-ratio:1; padding:0.25rem; max-width:40px; display:flex; align-items:center; justify-content:center; background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-sm); font-weight:700; font-size:0.85rem;">${i}</div>`;
    }
    
    content += `
      <div style="display:flex; gap:0.35rem; margin-bottom:0.25rem;">${blocks}</div>
      <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-muted); font-weight:600;">
        <span>${minLbl}</span>
        <span>${maxLbl}</span>
      </div>
    `;
  } else if (type === 'yesno') {
    content += `
      <div style="display:flex; gap:0.75rem;">
        <button class="yes-no-button" style="flex:1; padding:0.5rem; background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-md); font-weight:600; text-align:center;">Yes</button>
        <button class="yes-no-button" style="flex:1; padding:0.5rem; background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-md); font-weight:600; text-align:center;">No</button>
      </div>
    `;
  } else if (type === 'choice') {
    const raw = document.getElementById('modal-choices').value;
    const list = raw.split(',').map(c => c.trim()).filter(c => c.length > 0);
    const options = list.length > 0 ? list : ['Option A', 'Option B'];
    
    content += `
      <div style="display:flex; flex-direction:column; gap:0.45rem;">
        ${options.map(opt => `
          <div style="display:flex; align-items:center; justify-content:space-between; padding:0.6rem 0.85rem; background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-sm); font-size:0.85rem;">
            <span>${opt}</span>
            <div style="width:14px; height:14px; border-radius:50%; border:1.5px solid var(--text-muted);"></div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (type === 'checkbox') {
    const raw = document.getElementById('modal-choices').value;
    const list = raw.split(',').map(c => c.trim()).filter(c => c.length > 0);
    const options = list.length > 0 ? list : ['Multi-choice A', 'Multi-choice B'];
    
    content += `
      <div style="display:flex; flex-direction:column; gap:0.45rem;">
        ${options.map(opt => `
          <div style="display:flex; align-items:center; justify-content:space-between; padding:0.6rem 0.85rem; background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-sm); font-size:0.85rem;">
            <span>${opt}</span>
            <div style="width:14px; height:14px; border:1.5px solid var(--text-muted); border-radius:3px;"></div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (type === 'dropdown') {
    const raw = document.getElementById('modal-choices').value;
    const list = raw.split(',').map(c => c.trim()).filter(c => c.length > 0);
    const options = list.length > 0 ? list : ['Select choice A', 'Select choice B'];
    
    content += `
      <select class="form-control dropdown-select" style="font-size:0.85rem; padding:0.6rem 0.85rem;">
        <option value="">-- Click to Expand Selection --</option>
        ${options.map(opt => `<option>${opt}</option>`).join('')}
      </select>
    `;
  } else if (type === 'text') {
    content += `
      <input type="text" class="form-control" style="font-size:0.85rem; padding:0.6rem 0.85rem;" placeholder="Placeholder short answer textbox..." disabled>
    `;
  } else if (type === 'paragraph') {
    content += `
      <textarea class="form-control" style="font-size:0.85rem; padding:0.6rem 0.85rem;" rows="2" placeholder="Placeholder paragraph comment textbox..." disabled></textarea>
    `;
  } else if (type === 'linear') {
    const min = parseInt(document.getElementById('modal-scale-min').value) || 1;
    const max = parseInt(document.getElementById('modal-scale-max').value) || 5;
    const minLbl = document.getElementById('modal-label-min').value || 'Low';
    const maxLbl = document.getElementById('modal-label-max').value || 'High';
    
    let dots = '';
    for (let i = min; i <= Math.min(max, 10); i++) {
      dots += `
        <div style="display:flex; flex-direction:column; align-items:center; gap:0.25rem;">
          <span style="font-size:0.75rem; font-weight:700;">${i}</span>
          <div style="width:16px; height:16px; border-radius:50%; border:2px solid var(--border-color); background:var(--bg-app);"></div>
        </div>
      `;
    }
    
    content += `
      <div style="display:flex; justify-content:space-between; align-items:center; margin:0.5rem 0;">
        <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">${minLbl}</span>
        <div style="display:flex; gap:0.75rem; justify-content:center; flex:1;">${dots}</div>
        <span style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">${maxLbl}</span>
      </div>
    `;
  } else if (type === 'likert') {
    content += `
      <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
        <span class="question-option-badge">Strongly Disagree</span>
        <span class="question-option-badge">Disagree</span>
        <span class="question-option-badge">Neutral</span>
        <span class="question-option-badge">Agree</span>
        <span class="question-option-badge">Strongly Agree</span>
      </div>
    `;
  }
  
  previewBox.innerHTML = content;
}

function handleResetDatabase() {
  if (confirm('Are you sure you want to reset the database to its default state? This will clear all custom surveys and responses.')) {
    db.resetDatabase();
    showToast('Database Reset', 'The database has been reset to its default state.', 'success');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }
}

// Setup Event Handlers on Startup
document.addEventListener('DOMContentLoaded', () => {
  // Authentication session check first
  checkAuth();

  // Navigation items binding
  document.querySelectorAll('.nav-menu li a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.dataset.target;
      if (target) navigateTo(target);
    });
  });

  // Filter Pills binding in Surveys list
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', function() {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      state.activeFilters = this.dataset.filter;
      renderSurveyManager();
    });
  });

  // Search input binding
  const searchInput = document.getElementById('survey-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderSurveyManager();
    });
  }

  // Analytics Dropdown change binding
  const analyticsSelect = document.getElementById('analytics-survey-select');
  if (analyticsSelect) {
    analyticsSelect.addEventListener('change', function() {
      state.activeSurveyId = this.value;
      renderAnalytics();
    });
  }

  // Initial routing and grid picker binding
  initBuilderTypePicker();

  // Initial Routing parser
  const parseHashRoute = () => {
    const hash = window.location.hash;
    
    // Check if session is logged in, if not override routing to landing
    const loggedIn = localStorage.getItem('survai_logged_in') === 'true';
    if (!loggedIn) {
      checkAuth();
      return;
    }

    if (hash.startsWith('#/take/')) {
      const id = hash.replace('#/take/', '');
      navigateTo('take-survey', { id });
    } else if (hash === '#/responses') {
      navigateTo('responses');
    } else if (hash === '#/surveys') {
      navigateTo('surveys');
    } else if (hash === '#/create-survey') {
      navigateTo('create-survey');
    } else if (hash.startsWith('#/analytics/')) {
      const id = hash.replace('#/analytics/', '');
      navigateTo('analytics', { id });
    } else if (hash === '#/analytics') {
      navigateTo('analytics');
    } else if (hash === '#/settings') {
      navigateTo('settings');
    } else {
      navigateTo('dashboard');
    }
  };

  window.addEventListener('hashchange', parseHashRoute);
  
  // Resize listener to redraw SVG charts responsively
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (state.currentView === 'dashboard') {
        renderDashboard();
      } else if (state.currentView === 'analytics') {
        renderAnalytics();
      }
    }, 250);
  });
  
  // Run routing parsing
  parseHashRoute();
});
