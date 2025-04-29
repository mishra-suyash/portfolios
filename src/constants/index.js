const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 1, suffix: "+", label: "Years of Experience" },
  { value: 5, suffix: "+", label: "Certificates" },
  { value: 5, suffix: "+", label: "Completed Projects" },
  { value: 8, suffix: "+", label: "CGPA" },
];

const logoIconsList = [
  
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];
const expCards = [
	{
		review: 'Manas played a key role in enhancing our eCommerce and blogging platforms with intuitive UI and practical features like virtual try-on, showcasing both creativity and user empathy.',
		imgPath: '/images/project1.png',
		logoPath: '/images/logo1.png',
		title: 'Engify.in & EngineerSoch.com',
		date: 'Nov 2022 – Present',
		responsibilities: [
			'Developed an eCommerce platform with a virtual try-on feature using JavaScript, HTML, and CSS.',
			'Built a blogging website aimed at mentoring future engineers through guidance and career insights.',
			'Led full-stack development, ensuring responsive design and seamless user experiences.',
		],
	},
	{
		review: "Manas' work on MultiLex demonstrated solid backend and frontend integration, delivering a practical and efficient word replacement tool.",
		imgPath: '/images/project2.png',
		logoPath: '/images/logo2.png',
		title: 'MultiLex – Word Alternative Finder',
		date: '2023',
		responsibilities: [
			'Created a PHP-based web app for finding word alternatives with a clean, intuitive frontend.',
			'Integrated SQL for efficient search and retrieval performance.',
			'Enhanced platform usability for a better linguistic search experience.',
		],
	},
	{
		review: 'Manas built a sleek Spotify-inspired music streaming web app that delivers a smooth and responsive user experience across devices.',
		imgPath: '/images/project3.png', // Replace with your actual image for the Spotify clone
		logoPath: '/images/logo3.png', // Replace with a music-related or Spotify-themed logo
		title: 'Spotify Clone | Personal Project',
		date: '2024',
		responsibilities: [
			'Developed a full-featured music streaming interface using React and TailwindCSS.',
			'Implemented audio playback controls, dynamic playlists, and responsive design.',
			'Integrated dummy music data and optimized the user experience to mirror Spotify’s core features.',
		],
	},
	{
		review: 'During his internship at CDAC, Manas showed strong analytical skills in identifying and mitigating cybersecurity risks.',
		imgPath: '/images/project4.png',
		logoPath: '/images/logo4.png',
		title: 'Cyber Security Internship | CDAC Noida',
		date: '2023',
		responsibilities: [
			'Performed threat analysis and risk assessments to improve network security.',
			'Assisted in creating secure communication protocols.',
			'Contributed to strengthening data protection measures.',
		],
	},
];


const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];
const testimonials = [
  {
    name: "Ravi Verma",
    mentions: "@raviverma",
    review:
      "Manas is an enthusiastic developer who quickly grasps new concepts. He contributed meaningfully to our frontend work and showed a strong willingness to learn.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Sneha Sharma",
    mentions: "@snehasharma",
    review:
      "It was great working with Manas. He brought fresh ideas and was always open to feedback. He’s definitely someone to watch as he grows in this field.",
    imgPath: "/images/client2.png",
  }];

const socialImgs = [
	{
		name: 'insta',
		imgPath: '/images/insta.png',
		link: 'https://www.instagram.com/',
	},
	{
		name: 'fb',
		imgPath: '/images/fb.png',
		link: '',
	},
	{
		name: 'x',
		imgPath: '/images/x.png',
		link: '',
	},
	{
		name: 'linkedin',
		imgPath: '/images/linkedin.png',
		link: '',
	},
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
