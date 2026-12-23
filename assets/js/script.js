/* Louisa Maria | CTIC portfolio interactions */

const courseUnits = [
  {
    number: '01',
    title: 'British National Curriculum (BNC)',
    description: 'Understanding the structure, principles and classroom application of the British National Curriculum.',
    topics: [
      'Curriculum structure and organisation',
      'Curriculum planning and learning objectives',
      'Assessment approaches',
      'Teaching and learning strategies',
      '21st-century skills',
      'Differentiation and curriculum adaptation'
    ],
    outcomes: [
      'Understand curriculum expectations',
      'Connect learning objectives with classroom planning',
      'Consider assessment and learner needs'
    ],
    application: 'Use curriculum objectives to guide lesson planning, classroom activities and checks for understanding.'
  },

  {
    number: '02',
    title: 'ICT Applications in Education',
    description: 'Exploring how digital tools and resources can support teaching, learning and learner engagement.',
    topics: [
      'ICT integration in teaching and learning',
      'Digital learning resources',
      'Educational technology tools',
      'Interactive learning experiences',
      'Digital literacy',
      'Responsible use of technology'
    ],
    outcomes: [
      'Identify appropriate educational technologies',
      'Connect digital tools to learning purposes',
      'Consider accessibility and responsible use'
    ],
    application: 'Select a digital resource that supports a clear learning objective and offers meaningful learner participation.'
  },

  {
    number: '03',
    title: 'International Baccalaureate (IB)',
    description: 'Exploring the IB educational philosophy and its emphasis on inquiry and international-mindedness.',
    topics: [
      'IB educational philosophy and frameworks',
      'Inquiry-based learning',
      'International-mindedness',
      'Learner agency',
      'Approaches to Teaching and Learning',
      'Global perspectives'
    ],
    outcomes: [
      'Understand key elements of IB education',
      'Recognise the role of inquiry and learner agency',
      'Connect learning with international-mindedness'
    ],
    application: 'Use open-ended questions and opportunities for learners to explore ideas, make connections and consider different perspectives.'
  },

  {
    number: '04',
    title: 'International General Certificate of Secondary Education (IGCSE)',
    description: 'Understanding the Cambridge international secondary curriculum and its implications for teaching and assessment.',
    topics: [
      'Cambridge international education framework',
      'Curriculum structure and subject outcomes',
      'Assessment and examinations',
      'Teaching methodologies',
      'Independent learning',
      'Subject-focused planning'
    ],
    outcomes: [
      'Relate subject outcomes to lesson planning',
      'Understand the role of assessment',
      'Support independent learning'
    ],
    application: 'Align lesson activities with subject learning objectives and use assessment to check learners’ understanding.'
  },

  {
    number: '05',
    title: 'Internationalism and International Education',
    description: 'Considering global citizenship, cultural diversity and learning in an interconnected world.',
    topics: [
      'International education perspectives',
      'Global citizenship',
      'Cultural diversity and inclusion',
      'Intercultural understanding',
      'Global competencies',
      'International-mindedness'
    ],
    outcomes: [
      'Recognise the value of multiple perspectives',
      'Promote respectful intercultural understanding',
      'Connect local and global contexts'
    ],
    application: 'Include varied cultural perspectives in classroom examples and encourage respectful discussion.'
  },

  {
    number: '06',
    title: 'Learner-Centred Pedagogy and Practicum',
    description: 'Exploring learning theories, inclusive teaching, assessment and reflective classroom practice.',
    topics: [
      'Behaviourism, Cognitivism and Constructivism',
      'Social, Experiential, Humanistic and Connectivist learning',
      'Multiple Intelligences',
      'Inclusive Education and Special Educational Needs',
      'Learner-centred teaching strategies',
      'Technology-enhanced learning',
      'Formative and summative assessment',
      'Self-assessment and peer assessment',
      'Project-based assessment',
      'Portfolio and performance-based assessment',
      'Teaching practice and reflection'
    ],
    outcomes: [
      'Relate learning theories to teaching practice',
      'Plan inclusive learning experiences',
      'Consider assessment approaches that support learning',
      'Reflect on teaching and learner progress'
    ],
    application: 'Plan learning that encourages active participation, provides appropriate support and uses assessment evidence to guide next steps.'
  }
];


const theory = [

  'The programme of study sets out what is taught at each key stage (Department for Education, 2014).',

  'Digital tools can widen access to learning (CAST, 2024), and connectivism views learning as building networks of knowledge (Siemens, 2005).',

  'IB education places international-mindedness and inquiry at its centre (International Baccalaureate Organization, 2019).',

  'Assessment evidence can be used during learning to adjust teaching (Black & Wiliam, 1998).',

  'Global citizenship education spans cognitive, social-emotional and behavioural learning (UNESCO, 2015).',

  'Learning is supported through social interaction (Vygotsky, 1978) and experience (Kolb, 1984). Teachers can respond to varied abilities (Gardner, 1983) through differentiation (Tomlinson, 2014) and formative assessment (Black & Wiliam, 1998).'

];


const $ = (selector) => document.querySelector(selector);

const seenUnits = new Set();

const tabs = $('#tabs');

const panel = $('#panel');


function makeList(items) {

  return `
    <ul>
      ${items.map((item) => `<li>${item}</li>`).join('')}
    </ul>
  `;

}


// BUILD THE SIX COURSE UNIT BUTTONS

courseUnits.forEach((unit, index) => {

  const button = document.createElement('button');

  button.type = 'button';

  button.textContent = `${unit.number}  ${unit.title}`;

  button.setAttribute('aria-pressed', 'false');

  button.addEventListener('click', () => showUnit(index));

  tabs.appendChild(button);

});


// DISPLAY THE SELECTED COURSE UNIT

function showUnit(index, countAsOpened = true) {

  const unit = courseUnits[index];

  if (!unit || !panel) return;

  panel.innerHTML = `

    <p class="eyebrow">
      UNIT ${unit.number} · COURSE OVERVIEW
    </p>

    <h2>${unit.title}</h2>

    <p>${unit.description}</p>

    <p>${theory[index]}</p>

    <h3>Key Areas</h3>

    ${makeList(unit.topics)}

    <h3>Learning Outcomes</h3>

    ${makeList(unit.outcomes)}

    <h3>Classroom Application</h3>

    <p>${unit.application}</p>

    <p>
      <a href="#evidence">
        Explore the learning evidence →
      </a>
    </p>

  `;


  [...tabs.children].forEach((button, buttonIndex) => {

    button.setAttribute(
      'aria-pressed',
      String(buttonIndex === index)
    );

  });


  if (countAsOpened) {

    seenUnits.add(index);

  }

  $('#bar').value = seenUnits.size;

  $('#count').textContent = `${seenUnits.size} of 6`;

}


// DISPLAY THE FIRST UNIT BY DEFAULT

showUnit(0, false);


// WEBSITE SECTION NAVIGATION

function route() {

  const requested = window.location.hash.slice(1);

  const requestedElement = document.getElementById(requested);

  const current =
    requestedElement?.tagName === 'SECTION'
      ? requested
      : 'profile';


  document.querySelectorAll('main section').forEach((section) => {

    section.hidden = section.id !== current;

  });


  document.querySelectorAll('header nav a').forEach((link) => {

    if (link.hash === `#${current}`) {

      link.setAttribute('aria-current', 'page');

    } else {

      link.removeAttribute('aria-current');

    }

  });


  $('#nav').classList.remove('open');

  $('#menu').setAttribute('aria-expanded', 'false');

  $('#menu').setAttribute('aria-label', 'Open navigation');

  window.scrollTo(0, 0);

}


window.addEventListener('hashchange', route);

route();


// MOBILE NAVIGATION

$('#menu').addEventListener('click', () => {

  const isOpen = $('#nav').classList.toggle('open');

  $('#menu').setAttribute(
    'aria-expanded',
    String(isOpen)
  );

  $('#menu').setAttribute(
    'aria-label',
    isOpen ? 'Close navigation' : 'Open navigation'
  );

});


// CLOSE MOBILE NAVIGATION AFTER SELECTING A PAGE

document.querySelectorAll('#nav a').forEach((link) => {

  link.addEventListener('click', () => {

    $('#nav').classList.remove('open');

    $('#menu').setAttribute('aria-expanded', 'false');

    $('#menu').setAttribute('aria-label', 'Open navigation');

  });

});


// PDF PREVIEW DIALOG

const pdfDialog = $('#pdf-dialog');

const pdfFrame = $('#pdf-frame');

const pdfOpen = $('#pdf-open');

const pdfDownload = $('#pdf-download');


function closePdfDialog() {

  if (!pdfDialog || !pdfDialog.open) return;

  pdfDialog.close();

  pdfFrame.src = 'about:blank';

  document.body.classList.remove('no-scroll');

}


// OPEN PDF PREVIEW

document.querySelectorAll('.pdf-preview-link').forEach((link) => {

  link.addEventListener('click', (event) => {

    if (
      !pdfDialog ||
      typeof pdfDialog.showModal !== 'function'
    ) {
      return;
    }

    event.preventDefault();

    const url = link.getAttribute('href');

    const title =
      link.closest('.card')?.querySelector('h3')?.textContent
      || 'Evidence document';


    $('#pdf-dialog-title').textContent = title;

    pdfFrame.src = `${url}#view=FitH`;

    pdfOpen.href = url;

    pdfDownload.href = url;

    pdfDialog.showModal();

    document.body.classList.add('no-scroll');

  });

});


// CLOSE PDF USING THE CLOSE BUTTON

$('#pdf-close').addEventListener('click', closePdfDialog);


// CLOSE PDF WHEN CLICKING OUTSIDE THE PREVIEW

pdfDialog.addEventListener('click', (event) => {

  if (event.target === pdfDialog) {

    closePdfDialog();

  }

});


// CLEAN UP WHEN THE DIALOG CLOSES

pdfDialog.addEventListener('close', () => {

  document.body.classList.remove('no-scroll');

});


// ESCAPE KEY CLOSES THE PDF PREVIEW

document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {

    closePdfDialog();

  }

});


// AUTOMATIC COPYRIGHT YEAR

$('#year').textContent = new Date().getFullYear();