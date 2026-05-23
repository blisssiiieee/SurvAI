const fs = require('fs');

const data = fs.readFileSync('app.js', 'utf8');
const lines = data.split('\n');

let newLines = [];
let inCsat = false;
let inMockCsat = false;

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line.includes("id: 'survey-csat',") && !inCsat) {
        inCsat = true;
        newLines.push(`    id: 'survey-csat-academic',
    title: 'CSAT/NPS/HI Survey | Academic Departments',
    description: 'Semestral monitoring of satisfaction for academic departments.',
    status: 'active',
    createdDate: '2026-05-20',
    questions: [
      {
        id: 'csat-consent',
        type: 'consent',
        text: 'For our semestral monitoring of scores, may we request a few minutes of your time to assist the University Research Center in answering our Institutional CSAT/NPS/HI survey for the 2nd Semester S/Y 2025-2026.\\n\\nReminder: Please read carefully each section and item before answering.',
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
          { name: 'college', label: 'Department/College Affiliation', required: true, type: 'select', options: ['Elementary', 'Junior High School', 'Senior High School', 'Social & Natural Sciences', 'Business & Accountancy', 'Computer & Information Sciences', 'Engineering & Architecture', 'Teacher Education', 'Nursing & Allied Health Sciences', 'Criminal Justice Education', 'School of Law'] },
          { name: 'yearLevel', label: 'Year Level', required: true, type: 'select', options: ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'] },
          { name: 'targetOffice', label: 'Department to Evaluate', required: true, type: 'select', options: ['Elementary', 'Junior High School', 'Senior High School', 'Social & Natural Sciences', 'Business & Accountancy', 'Computer & Information Sciences', 'Engineering & Architecture', 'Teacher Education', 'Nursing & Allied Health Sciences', 'Criminal Justice Education', 'School of Law'] }
        ]
      },
      {
        id: 'csat-matrix',
        type: 'likert-matrix',
        text: 'LEVEL OF SATISFACTION\\nSelect from 1-5 your level of satisfaction in each aspect.\\n\\nFACILITIES - refers to the unit\\'s conduciveness/availability of tools, equipment, and other resources deemed important in the performance of a quality service/accessibility of location.\\nSERVICES - refers to the major function of the department as stated in its operations manual.\\nATTITUDE OF STAFF/FACULTY - refers to the behavior of the staff/faculty in dealing with their students.',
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
  },
  {
    id: 'survey-csat-nonacademic',
    title: 'CSAT/NPS/HI Survey | Non-Academic Departments',
    description: 'Semestral monitoring of satisfaction for non-academic departments.',
    status: 'active',
    createdDate: '2026-05-20',
    questions: [
      {
        id: 'csat-consent',
        type: 'consent',
        text: 'For our semestral monitoring of scores, may we request a few minutes of your time to assist the University Research Center in answering our Institutional CSAT/NPS/HI survey for the 2nd Semester S/Y 2025-2026.\\n\\nReminder: Please read carefully each section and item before answering.',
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
          { name: 'college', label: 'Department/College Affiliation', required: true, type: 'select', options: ['Elementary', 'Junior High School', 'Senior High School', 'Social & Natural Sciences', 'Business & Accountancy', 'Computer & Information Sciences', 'Engineering & Architecture', 'Teacher Education', 'Nursing & Allied Health Sciences', 'Criminal Justice Education', 'School of Law'] },
          { name: 'yearLevel', label: 'Year Level', required: true, type: 'select', options: ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'] },
          { name: 'targetOffice', label: 'Office to Evaluate', required: true, type: 'select', options: ['Admissions, Marketing & Strategic Communications', 'University Registrar', 'Basic Education Registrar', 'Scholarship & Student Financial Assistance', 'Security Office', 'Treasury Office', 'Dean for Student and Alumni Affairs', 'Office of Student Affairs', 'Library', 'VP for Auxiliary and Administrative Affairs', 'Campus Ministry Office', 'Information & Communications Technology', 'Planning & Quality Management', 'Property Office', 'Purchasing Office', 'Sports Development Office', 'University Health Center', 'University Museum', 'VP for Research, Extension, & Linkages', 'Chief Finance Officer', 'Accounting Office', 'Budget Office', 'Resources Office', 'University Research Center', 'Guidance Center', 'SILIP', 'CALL', 'Technology Business Incubator', 'VP for Academic Affairs (VPAA)'] }
        ]
      },
      {
        id: 'csat-matrix',
        type: 'likert-matrix',
        text: 'LEVEL OF SATISFACTION\\nSelect from 1-5 your level of satisfaction in each aspect.\\n\\nFACILITIES - refers to the unit\\'s office conduciveness/availability of tools, equipment, and other resources deemed important in the performance of a quality service/accessibility of office location.\\nSERVICES - refers to the major function of the office as stated in its operations manual.\\nATTITUDE OF STAFF - refers to the behavior of the staff in dealing with their customers.',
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
        text: 'What do you recommend to improve customer satisfaction of the selected office in terms of Facilities?',
        page: 2
      },
      {
        id: 'csat-feedback-services',
        type: 'text',
        text: 'What do you recommend to improve customer satisfaction of the selected office in terms of Services?',
        page: 2
      },
      {
        id: 'csat-feedback-staff',
        type: 'text',
        text: 'What do you recommend to improve customer satisfaction of the selected office in terms of Attitude of Staff?',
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
    ]`);
        continue;
    }

    if (inCsat) {
        if (line.includes("];") && lines.slice(i, i+5).join(" ").includes("const INITIAL_RESPONSES")) {
            inCsat = false;
            newLines.push("  }");
            newLines.push(line);
        }
        continue;
    }

    if (line.includes("'survey-csat': [") && !inMockCsat) {
        inMockCsat = true;
        newLines.push(`  'survey-csat-academic': [
    { 'csat-consent': true, 'csat-info': { email: 'studentA@unc.edu', role: 'Student', college: 'Computer & Information Sciences', yearLevel: '3rd Year', targetOffice: 'Computer & Information Sciences' }, 'csat-matrix': { 'Facilities': 4, 'Services': 4, 'Attitude of Staff/Faculty': 5 }, 'csat-feedback-facilities': 'Needs better AC.', 'csat-feedback-services': 'Good curriculum.', 'csat-feedback-staff': 'Great professors.', 'csat-feedback-overall': 'Good experience.', 'csat-nps-office': 9, 'csat-nps-unc': 8, 'csat-nps-reason': 'Quality education.', 'csat-hi-office': 8, 'csat-hi-unc': 8, date: '2026-05-20T10:00:00Z' },
    { 'csat-consent': true, 'csat-info': { email: 'studentB@unc.edu', role: 'Student', college: 'Engineering & Architecture', yearLevel: '4th Year', targetOffice: 'Business & Accountancy' }, 'csat-matrix': { 'Facilities': 3, 'Services': 4, 'Attitude of Staff/Faculty': 4 }, 'csat-feedback-facilities': 'Laboratories need updates.', 'csat-feedback-services': 'Helpful staff.', 'csat-feedback-staff': 'Accommodating.', 'csat-feedback-overall': 'Satisfactory.', 'csat-nps-office': 7, 'csat-nps-unc': 7, 'csat-nps-reason': 'Can improve.', 'csat-hi-office': 7, 'csat-hi-unc': 7, date: '2026-05-21T11:00:00Z' }
  ],
  'survey-csat-nonacademic': [
    { 'csat-consent': true, 'csat-info': { email: 'student1@unc.edu', role: 'Student', college: 'Computer & Information Sciences', yearLevel: '3rd Year', targetOffice: 'University Registrar' }, 'csat-matrix': { 'Facilities': 4, 'Services': 3, 'Attitude of Staff': 5 }, 'csat-feedback-facilities': 'Add more chairs.', 'csat-feedback-services': 'Faster processing.', 'csat-feedback-staff': 'Very friendly.', 'csat-feedback-overall': 'Good experience overall.', 'csat-nps-office': 8, 'csat-nps-unc': 9, 'csat-nps-reason': 'UNC has good facilities.', 'csat-hi-office': 7, 'csat-hi-unc': 8, date: '2026-05-20T09:00:00Z' },
    { 'csat-consent': true, 'csat-info': { email: 'student2@unc.edu', role: 'Student', college: 'Engineering & Architecture', yearLevel: '4th Year', targetOffice: 'University Health Center' }, 'csat-matrix': { 'Facilities': 3, 'Services': 2, 'Attitude of Staff': 4 }, 'csat-feedback-facilities': 'Needs modern equipment', 'csat-feedback-services': 'More doctors needed.', 'csat-feedback-staff': 'Accommodating.', 'csat-feedback-overall': 'Could be better.', 'csat-nps-office': 6, 'csat-nps-unc': 6, 'csat-nps-reason': 'Room for improvement.', 'csat-hi-office': 5, 'csat-hi-unc': 6, date: '2026-05-20T10:30:00Z' },
    { 'csat-consent': true, 'csat-info': { email: 'student3@unc.edu', role: 'Student', college: 'Business & Accountancy', yearLevel: '2nd Year', targetOffice: 'Library' }, 'csat-matrix': { 'Facilities': 5, 'Services': 4, 'Attitude of Staff': 5 }, 'csat-feedback-facilities': 'Great environment.', 'csat-feedback-services': 'Good book availability.', 'csat-feedback-staff': 'Helpful librarians.', 'csat-feedback-overall': 'Perfect.', 'csat-nps-office': 10, 'csat-nps-unc': 9, 'csat-nps-reason': 'Supportive community.', 'csat-hi-office': 10, 'csat-hi-unc': 9, date: '2026-05-20T14:15:00Z' }`);
        continue;
    }

    if (inMockCsat) {
        if (line.includes("  ]")) {
            inMockCsat = false;
            newLines.push("  ]");
        }
        continue;
    }

    newLines.push(line);
}

fs.writeFileSync('app.js', newLines.join('\\n'), 'utf8');
