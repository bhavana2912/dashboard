// Service User "Add" form definition.
// Source: original application screenshots (/serviceuser/create).
// Fields are laid out row-wise in two columns, exactly in the original order.
//
// Field keys:  k = key, l = label, t = type, req = required (*),
//              opts = options, src = master table used by search boxes,
//              when = [otherKey, value] -> required only when that radio has that value.
// Types: text | number | select | radio | date | search | checks | owner | age
//
// NOTE: dropdown options were not visible in the screenshots, so they are empty
// (only the placeholder "Choose your option" shows). Lines marked PENDING need
// a screenshot of the original page before they can be completed.

const YN = ['Yes', 'No']

export const SECTIONS = [
  {
    id: 'consent',
    title: 'INFORMED CONSENT',
    fields: [
      { k: 'consentBy', l: 'CONSENT BY', t: 'select', req: true, opts: [] },
      { k: 'contactNumber', l: 'CONTACT NUMBER', t: 'text' },
      { k: 'consentName', l: 'NAME OF PERSON GIVING CONSENT', t: 'text', req: true },
      { k: 'consentExplained', l: 'INFORMED CONSENT EXPLAINED AND REVIEWED', t: 'radio', req: true, opts: YN },
      { k: 'consentAbove18', l: 'IS PERSON GIVING CONSENT ABOVE AGE OF 18', t: 'radio', req: true, opts: YN },
      { k: 'consentAssessment', l: 'OBTAINED FOR ASSESSMENT AND INTERVENTION', t: 'radio', req: true, opts: YN },
      { k: 'consentGender', l: 'GENDER OF PERSON GIVING CONSENT', t: 'select', req: true, opts: [] },
      { k: 'consentPhoto', l: 'OBTAINED FOR PHOTOGRAPHY AND VIDEOGRAPHY', t: 'radio', req: true, opts: YN },
      { k: 'consentAddress', l: 'ADDRESSS', t: 'text', req: true },
      { k: 'consentSharing', l: 'OBTAINED FOR PHOTO AND VIDEO SHARING', t: 'radio', req: true, opts: YN },
    ],
  },
  {
    id: 'center',
    title: 'Center Name',
    fields: [
      { k: 'block', l: 'BLOCK', t: 'search', req: true, src: 'master/block' },
      { k: 'locationOfIntervention', l: 'LOCATION OF INTERVENTION', t: 'select', req: true, opts: [] },
      { k: 'panchayat', l: 'PANCHAYAT', t: 'search', req: true, src: 'master/panchayat' },
      { k: 'interventionCenter', l: 'INTERVENTION CENTER', t: 'select', req: true, opts: [] },
      { k: 'village', l: 'VILLAGE', t: 'search', req: true, src: 'master/village' },
      { k: 'homeInterventionCenter', l: 'HOME INTERVENTION CENTER', t: 'select', req: true, opts: [] },
      { k: 'program', l: 'PROGRAM', t: 'select', req: true, opts: [] },
    ],
  },
  {
    id: 'individual',
    title: 'Individual info',
    fields: [
      { k: 'id', l: 'ID', t: 'text' },
      { k: 'age', l: 'AGE', t: 'age' },
      { k: 'name', l: 'NAME', t: 'text', req: true },
      { k: 'sex', l: 'SEX', t: 'select', req: true, opts: [] },
      { k: 'patientNo', l: 'PATIENT NO', t: 'text' },
      { k: 'category', l: 'CATEGORY', t: 'select', req: true, opts: [] },
      { k: 'baselineNo', l: 'BASELINENO', t: 'text' },
      { k: 'owner', l: 'SERVICE USER OWNER', t: 'owner', req: true },
      { k: 'fatherName', l: 'FATHER NAME', t: 'text', req: true },
      { k: 'satyaIdNo', l: 'SATYA ID NO', t: 'text' },
      { k: 'motherName', l: 'MOTHER NAME', t: 'text', req: true },
      { k: 'religion', l: 'RELIGION', t: 'select', req: true, opts: [] },
      { k: 'otherGuardian', l: 'IS SOMEONE OTHER THAN MOTHER OR FATHER PRIMARY GUARDIAN?', t: 'radio', req: true, opts: YN },
      { k: 'caste', l: 'CASTE', t: 'select', req: true, opts: [] },
      { k: 'guardianName', l: 'PARENT/GUARDIAN NAME', t: 'text', req: true },
      { k: 'dateOfAdmission', l: 'DATE OF ADMISSION', t: 'date' },
      { k: 'dob', l: 'DATE OF BIRTH', t: 'date', req: true },
      { k: 'status', l: 'SERVICE USER STATUS', t: 'select', opts: ['Created'] },
      { k: 'actualAge', l: 'ACTUAL AGE', t: 'age' },
      { k: 'resultComment', l: 'SERVICE RESULT COMMENT', t: 'text' },
      // PENDING: check the original page for any field between "Service User Status" and "Actual Age".
    ],
  },
  {
    id: 'address',
    title: 'Address information',
    fields: [
      { k: 'address1', l: 'ADDRESS1', t: 'text', req: true },
      { k: 'country', l: 'COUNTRY', t: 'search', req: true, src: '' },
      { k: 'address2', l: 'ADDRESS (CONTINUED)', t: 'text', req: true },
      { k: 'state', l: 'STATE', t: 'search', req: true, src: '' },
      { k: 'city', l: 'VILLAGE/CITY', t: 'text', req: true },
      { k: 'postal', l: 'POSTAL CODE', t: 'text', req: true },
      { k: 'district', l: 'DISTRICT', t: 'select', opts: [] },
    ],
  },
  {
    id: 'family',
    title: 'FAMILY DETAILS',
    fields: [
      { k: 'siblings', l: 'NO. OF SIBLINGS', t: 'text', req: true },
      { k: 'motherEmpDetail', l: 'MOTHER EMPLOYMENT DETAIL', t: 'select', req: true, opts: [] },
      { k: 'motherEdu', l: 'MOTHER’S EDUCATION', t: 'select', req: true, opts: [] },
      { k: 'incomeFather', l: 'YEARLY INCOME OF FATHER', t: 'text', req: true },
      { k: 'fatherEdu', l: 'FATHER’S EDUCATION', t: 'select', req: true, opts: [] },
      { k: 'incomeMother', l: 'YEARLY INCOME OF MOTHER', t: 'text', req: true },
      { k: 'fatherEmployed', l: 'FATHER EMPLOYED', t: 'radio', req: true, opts: YN },
      { k: 'incomeOther', l: 'YEARLY INCOME FROM OTHER SOURCES', t: 'text' },
      { k: 'fatherEmpDetail', l: 'FATHER EMPLOYMENT DETAIL', t: 'select', req: true, opts: [] },
      { k: 'incomeTotal', l: 'YEARLY INCOME TOTAL', t: 'text' },
      { k: 'otherEmpDetails', l: 'OTHER EMPLOYMENT DETAILS', t: 'text' },
      { k: 'otherDisabilityFamily', l: 'OTHER DISABILITY IN FAMILY', t: 'radio', req: true, opts: YN },
      { k: 'motherEmployed', l: 'MOTHER EMPLOYED', t: 'radio', req: true, opts: YN },
      { k: 'otherDisabledDetail', l: 'OTHER DISABLED IN FAMILY DETAIL', t: 'text', req: true },
    ],
  },
  {
    id: 'childDocs',
    title: 'Child Documents Received',
    fields: [
      { k: 'cdPhotos', l: 'PHOTOS', t: 'radio', req: true, opts: YN },
      { k: 'cdIq', l: 'IQ PERCENTAGE', t: 'text', req: true },
      { k: 'cdPhotosCount', l: 'IF YES HOW MANY PHOTOS SUBMITTED', t: 'text' },
      { k: 'cdUdid', l: 'UDID', t: 'radio', req: true, opts: YN },
      { k: 'cdAadhaar', l: 'AADHAAR CARD', t: 'select', req: true, opts: [] },
      { k: 'cdUdidNo', l: 'IF YES MENTION UDID NUMBER', t: 'text', req: true, when: ['cdUdid', 'Yes'] },
      { k: 'cdAadhaarNo', l: 'AADHAAR NUMBER', t: 'text' },
      { k: 'cdType', l: 'TYPE', t: 'select', req: true, opts: [] },
      { k: 'cdRation', l: 'RATION CARD', t: 'radio', req: true, opts: YN },
      { k: 'cdTempValid', l: 'IF TEMPORARY VALID TILL', t: 'text', req: true },
      // PENDING: input type of "IF YES MENTION APL OR BPL" is cut off in the screenshots (shown as a dropdown here).
      { k: 'cdAplBpl', l: 'IF YES MENTION APL OR BPL', t: 'select', req: true, opts: [] },
      { k: 'cdVoter', l: 'VOTER ID', t: 'radio', req: true, opts: YN },
      { k: 'cdRationLinked', l: 'IS SERVICE USER NAME IS LINKED WITH RATION CARD?', t: 'select', req: true, opts: [] },
      { k: 'cdVoterNo', l: 'IF YES MENTION VOTER NUMBER', t: 'text', req: true, when: ['cdVoter', 'Yes'] },
      { k: 'cdDisCert', l: 'DISABILITY CERTIFICATE', t: 'radio', req: true, opts: YN },
      { k: 'cdNiramaya', l: 'NIRAMAYA SCHEME', t: 'radio', req: true, opts: YN },
      { k: 'cdDisCertType', l: 'IF YES, TYPE', t: 'select', req: true, opts: [] },
      { k: 'cdNiramayaId', l: 'IF YES ID NUMBER', t: 'text', req: true, when: ['cdNiramaya', 'Yes'] },
      { k: 'cdPension', l: 'RECEIVING PENSION', t: 'radio', req: true, opts: YN },
      { k: 'cdSchemeValid', l: 'IF YES SCHEME VALID TILL', t: 'text', req: true, when: ['cdNiramaya', 'Yes'] },
      { k: 'cdPensionAmt', l: 'IF YES MENTION THE AMOUNT OF PENSION', t: 'text', req: true, when: ['cdPension', 'Yes'] },
      { k: 'cdInsurance', l: 'OTHER INSURANCE', t: 'select', req: true, opts: [] },
      { k: 'cdBank', l: 'IF YES MENTION BANK ACCOUNT NUMBER, IFSC CODE, BRANCH', t: 'text', req: true, when: ['cdPension', 'Yes'] },
    ],
  },
  {
    id: 'parentDocs',
    title: 'Parents Document Received',
    fields: [
      { k: 'pdAadhar', l: 'AADHAR CARD', t: 'radio', req: true, opts: YN },
      { k: 'pdAccountNo', l: 'IF YES ACCOUNT NUMBER', t: 'text', req: true, when: ['pdBank', 'Yes'] },
      { k: 'pdFatherAadhar', l: 'FATHER AADHAR CARD NUMBER', t: 'text', req: true },
      { k: 'pdIfsc', l: 'BRANCH & IFSC CODE', t: 'text', req: true, when: ['pdBank', 'Yes'] },
      { k: 'pdMotherAadhar', l: 'MOTHER AADHAR CARD NUMBER', t: 'text', req: true },
      { k: 'pdVoter', l: 'VOTER ID', t: 'radio', req: true, opts: YN },
      { k: 'pdRation', l: 'RATION CARD', t: 'select', req: true, opts: [] },
      { k: 'pdMotherPhotos', l: '4 MOTHER PHOTOS', t: 'select', req: true, opts: [] },
      { k: 'pdCaste', l: 'CASTE AND COMMUNITY CERTIFICATE', t: 'select', req: true, opts: [] },
      { k: 'pdFatherPhotos', l: '4 FATHER PHOTOS', t: 'select', req: true, opts: [] },
      { k: 'pdSalary', l: 'PARENTS SALARY CERTIFICATE', t: 'select', req: true, opts: [] },
      { k: 'pdCareGiver', l: '2 CARE GIVER PHOTO', t: 'select', req: true, opts: [] },
      { k: 'pdBank', l: 'BANK ACCOUNT', t: 'radio', req: true, opts: YN },
    ],
  },
  {
    id: 'education',
    title: 'EDUCATION',
    fields: [
      { k: 'edEnrolled', l: 'IS THE SERVICE USER ENROLLED TO SCHOOL?', t: 'select', req: true, opts: [] },
      { k: 'edRegular', l: 'WHETHER THE SERVICE USER ATTENDING THE SCHOOL REGULARLY?', t: 'select', opts: [] },
      { k: 'edDetails', l: 'SERVICE USER SCHOOLING DETAILS', t: 'text' },
    ],
  },
  {
    id: 'history',
    title: 'Serviceuser History',
    fields: [{ k: 'suHistory', l: 'SERVICEUSER HISTORY', t: 'text' }],
  },
  {
    id: 'childSchemes',
    title: 'CHILD SCHEMES',
    fields: [
      { k: 'csIdCard', l: 'HAVE DISABLED PERSON ID CARD?', t: 'select', req: true, opts: [] },
      { k: 'csBusEscort', l: 'BUS ESCORT PASS', t: 'select', req: true, opts: [] },
      { k: 'csIdCardNo', l: 'ID CARD NUMBER', t: 'text' },
      { k: 'csMaintenance', l: 'MAINTENANCE GRANT –MG', t: 'select', req: true, opts: [] },
      { k: 'csRailway', l: 'RAILWAY CONCESSION', t: 'select', req: true, opts: [] },
      { k: 'csScholarship', l: 'EDUCATION SCHOLARSHIP', t: 'select', req: true, opts: [] },
      { k: 'csBusPass', l: 'BUS PASS', t: 'select', req: true, opts: [] },
    ],
  },
  {
    id: 'familySchemes',
    title: 'FAMILY SCHEMES',
    fields: [
      { k: 'fsBpl', l: 'BELOW POVERTY LINE', t: 'select', req: true, opts: [] },
      { k: 'fsSewing', l: 'FREE SEWING MACHINE', t: 'select', req: true, opts: [] },
      { k: 'fsBplNo', l: 'BPL NUMBER', t: 'text' },
      { k: 'fsGreenHouse', l: 'GREEN HOUSE SCHEME', t: 'select', opts: [] },
      { k: 'fsJobCard', l: '100 DAYS JOB CARD', t: 'select', req: true, opts: [] },
    ],
  },
  {
    id: 'conception',
    title: 'CONCEPTION HISTORY',
    fields: [
      { k: 'chIs', l: 'THE SERVICE USER IS', t: 'select', opts: [] },
      { k: 'chConception', l: 'CONCEPTION OF SERVICE USER', t: 'select', opts: [] },
      { k: 'chMotherAge', l: 'MOTHER’S AGE AT CONCEPTION', t: 'text' },
    ],
  },
  {
    id: 'antenatal',
    title: 'ANTENATAL HISTORY',
    fields: [
      { k: 'anCheckups', l: 'REGULAR ANTENATAL CHECK UPS', t: 'text' },
      { k: 'anNicotine', l: 'NICOTINE/ALCOHOL CONSUMPTION', t: 'text' },
      { k: 'anTt', l: 'TT INJECTION', t: 'text' },
      { k: 'anAmniotic', l: 'AMNIOTIC FLUID LEAKAGE', t: 'text' },
      { k: 'anNuchal', l: 'NUCHAL TRANSLUCENCY SCAN', t: 'select', opts: [] },
      { k: 'anHarmful', l: 'POTENTIALLY HARMFUL MEDICATION', t: 'radio', opts: YN },
      { k: 'anUltrasound', l: 'ULTRASOUND SCAN', t: 'radio', opts: YN },
      { k: 'anMedication', l: 'IF YES SPECIFY THE MEDICATION', t: 'text' },
      { k: 'anAnomaly', l: 'ANOMALY SCAN', t: 'select', opts: [] },
      // PENDING: more options may follow "Exposure to radiation" (screenshot gap).
      { k: 'anPrenatal', l: 'PRENATAL', t: 'checks', opts: ['No issues', 'Bleeding during late pregnancy', 'Exposure to radiation'] },
      { k: 'anThyroid', l: 'THYROID', t: 'text' },
      { k: 'anOtherPrenatal', l: 'OTHER PRENATAL', t: 'text' },
      { k: 'anFetal', l: 'FETAL MOVEMENT', t: 'select', opts: [] },
    ],
  },
  {
    id: 'neonatal',
    title: 'Neo-Natal - Birth History',
    fields: [
      // PENDING: more options may follow "Infections" (Postnatal) and "Birth asphyxia" (Perinatal).
      { k: 'nnPostnatal', l: 'POSTNATAL', t: 'checks', opts: ['No issues', 'Meningitis', 'Convulsions', 'Jaundice', 'Trauma / Accident', 'General Development Delay', 'Low Birth Weight', 'High Birth Weight', 'Infections'] },
      { k: 'nnPerinatal', l: 'PERINATAL', t: 'checks', opts: ['Normal delivery', 'Home Delivery', 'Prolonged labor', 'Breech presentation', 'Caesarean delivery', 'Cord around the neck', 'Delayed Birth cry or no birth cry', 'Abnormal color', 'Birth asphyxia'] },
      // PENDING: labels of these two text fields are cut off in the screenshots.
      { k: 'nnPending1', l: '(LABEL PENDING)', t: 'text' },
      { k: 'nnPending2', l: '(LABEL PENDING)', t: 'text' },
      { k: 'nnTerm', l: 'TERM', t: 'select', opts: [] },
      { k: 'nnCongenital', l: 'CONGENITAL ABNORMALITIES', t: 'text' },
      { k: 'nnProlapse', l: 'PROLAPSE CORD', t: 'text' },
      { k: 'nnBirthWeight', l: 'BIRTH WEIGHT', t: 'select', opts: [] },
      { k: 'nnColor', l: 'COLOR OF THE BABY', t: 'select', opts: [] },
      { k: 'nnIncubated', l: 'DAYS OF INCUBATED PERIOD', t: 'text' },
      { k: 'nnFeeding', l: 'FEEDING PROBLEM', t: 'select', opts: [] },
      { k: 'nnVaccinations', l: 'VACCINATIONS', t: 'select', opts: [] },
      { k: 'nnActivity', l: 'ACTIVITY OF THE BABY', t: 'select', opts: [] },
    ],
  },
  {
    id: 'disability',
    title: 'Disability',
    fields: [
      // PENDING: options between "ADHD" and "Delayed Developmental Milestones" (screenshot gap).
      { k: 'disability', l: 'DISABILITY', t: 'checks', req: true, opts: ['Autism', 'ADHD', 'Delayed Developmental Milestones', 'Deaf Blindness', 'Down Syndrome', 'Dwarfism', 'Hearing Impairment', 'Global Developmental Delay', 'Intellectual Disability', 'Low Vision', 'Mental Illness', 'Multiple Disability', 'Muscular Dystrophy', 'Other Orthopedic Disability', 'Polio', 'Specific Learning Disability', 'Speech and Language disorder', 'Spina Bifida', 'Spinal Cord Injury', 'Other', 'NA'] },
      { k: 'otherDisability', l: 'OTHER DISABILITY', t: 'text' },
      { k: 'subDisability', l: 'SUB DISABILITY', t: 'select', req: true, opts: [] },
    ],
  },
  {
    id: 'primaryImpairment',
    title: 'Primary Impairment Identified',
    fields: [
      { k: 'primaryImpairment', l: 'PRIMARY IMPAIRMENT IDENTIFIED', t: 'select', req: true, opts: [] },
    ],
  },
  {
    id: 'problems',
    title: 'Problem Identified',
    fields: [
      { k: 'problems', l: 'PROBLEMS IDENTIFIED', t: 'checks', req: true, opts: ['Physical Problem', 'Cognition Problem', 'Speech Problem', 'Hearing Problem', 'Vision Problem', 'Behavioural Problem', 'Occupational Problem', 'Sensory Problem', 'Over Weight Problem', 'Vocational Problem'] },
    ],
  },
]
