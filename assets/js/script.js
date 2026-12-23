const courseUnits = [
    {
        number: "01",
        title: "British National Curriculum (BNC)",
        description: "Understanding the structure, principles and classroom application of the British National Curriculum.",

        topics: [
            "Curriculum structure and organisation",
            "Curriculum planning and learning objectives",
            "Assessment approaches",
            "Teaching and learning strategies",
            "21st-century skills",
            "Differentiation and curriculum adaptation"
        ],

        outcomes: [
            "Understand curriculum expectations",
            "Connect learning objectives with classroom planning",
            "Consider assessment and learner needs"
        ],

        application: "Use curriculum objectives to guide lesson planning, classroom activities and checks for understanding."
    },

    {
        number: "02",
        title: "ICT Applications in Education",
        description: "Exploring how digital tools and resources can support teaching, learning and learner engagement.",

        topics: [
            "ICT integration in teaching and learning",
            "Digital learning resources",
            "Educational technology tools",
            "Interactive learning experiences",
            "Digital literacy",
            "Responsible use of technology"
        ],

        outcomes: [
            "Identify appropriate educational technologies",
            "Connect digital tools to learning purposes",
            "Consider accessibility and responsible use"
        ],

        application: "Select a digital resource that supports a clear learning objective and offers meaningful learner participation."
    },

    {
        number: "03",
        title: "International Baccalaureate (IB)",
        description: "Exploring the IB educational philosophy and its emphasis on inquiry and international-mindedness.",

        topics: [
            "IB educational philosophy and frameworks",
            "Inquiry-based learning",
            "International-mindedness",
            "Learner agency",
            "Approaches to Teaching and Learning",
            "Global perspectives"
        ],

        outcomes: [
            "Understand key elements of IB education",
            "Recognise the role of inquiry and learner agency",
            "Connect learning with international-mindedness"
        ],

        application: "Use open-ended questions and opportunities for learners to explore ideas, make connections and consider different perspectives."
    },

    {
        number: "04",
        title: "International General Certificate of Secondary Education (IGCSE)",
        description: "Understanding the Cambridge international secondary curriculum and its implications for teaching and assessment.",

        topics: [
            "Cambridge international education framework",
            "Curriculum structure and subject outcomes",
            "Assessment and examinations",
            "Teaching methodologies",
            "Independent learning",
            "Subject-focused planning"
        ],

        outcomes: [
            "Relate subject outcomes to lesson planning",
            "Understand the role of assessment",
            "Support independent learning"
        ],

        application: "Align lesson activities with subject learning objectives and use assessment to check learners' understanding."
    },

    {
        number: "05",
        title: "Internationalism and International Education",
        description: "Considering global citizenship, cultural diversity and learning in an interconnected world.",

        topics: [
            "International education perspectives",
            "Global citizenship",
            "Cultural diversity and inclusion",
            "Intercultural understanding",
            "Global competencies",
            "International-mindedness"
        ],

        outcomes: [
            "Recognise the value of multiple perspectives",
            "Promote respectful intercultural understanding",
            "Connect local and global contexts"
        ],

        application: "Include varied cultural perspectives in classroom examples and encourage respectful discussion."
    },

    {
        number: "06",
        title: "Learner-Centred Pedagogy and Practicum",
        description: "Exploring learning theories, inclusive teaching, assessment and reflective classroom practice.",

        topics: [
            "Behaviourism, Cognitivism and Constructivism",
            "Social, Experiential, Humanistic and Connectivist learning",
            "Multiple Intelligences",
            "Inclusive Education and Special Educational Needs",
            "Learner-centred teaching strategies",
            "Technology-enhanced learning",
            "Formative and summative assessment",
            "Self-assessment and peer assessment",
            "Project-based assessment",
            "Portfolio and performance-based assessment",
            "Teaching practice and reflection"
        ],

        outcomes: [
            "Relate learning theories to teaching practice",
            "Plan inclusive learning experiences",
            "Consider assessment approaches that support learning",
            "Reflect on teaching and learner progress"
        ],

        application: "Plan learning that encourages active participation, provides appropriate support and uses assessment evidence to guide next steps."
    }
];
const theory=['The programme of study sets out what is taught at each key stage (Department for Education, 2014).', 'Digital tools can widen access to learning (CAST, 2024), and connectivism views learning as building networks of knowledge (Siemens, 2005).', 'IB education places international-mindedness and inquiry at its centre (International Baccalaureate Organization, 2019).', 'Assessment evidence can be used during learning to adjust teaching (Black & Wiliam, 1998).', 'Global citizenship education spans cognitive, social-emotional and behavioural learning (UNESCO, 2015).', 'Learning is supported through social interaction (Vygotsky, 1978) and experience (Kolb, 1984). Teachers can respond to varied abilities (Gardner, 1983) through differentiation (Tomlinson, 2014) and formative assessment (Black & Wiliam, 1998).'];
const $=s=>document.querySelector(s), seen=new Set();
const list=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
courseUnits.forEach((u,i)=>{const b=document.createElement('button');b.textContent=u.title;b.onclick=()=>show(i);$('#tabs').append(b);});
function show(i,count=true){const u=courseUnits[i];
 $('#panel').innerHTML=`<h2>${u.title}</h2><p>${u.description}</p><p>${theory[i]}</p><h3>Key areas</h3>${list(u.topics)}<h3>Learning outcomes</h3>${list(u.outcomes)}<h3>Classroom application</h3><p>${u.application}</p><p><a href="#evidence">View related evidence</a></p>`;
 [...$('#tabs').children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 if(count)seen.add(i);$('#bar').value=seen.size;$('#count').textContent=seen.size+' of 6';}
show(0,false);
function route(){const id=location.hash.slice(1), v=document.getElementById(id)?.tagName==='SECTION'?id:'profile';
 document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==v);
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+v));
 $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false);scrollTo(0,0);}
addEventListener('hashchange',route);route();
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
