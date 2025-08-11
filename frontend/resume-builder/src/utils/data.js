import TEMPLATE_ONE_IMG from '../assets/templateoneimg.png';
import TEMPLATE_TWO_IMG from '../assets/Templatetwoimg.png';
import TEMPLATE_THREE_IMG from '../assets/templatethreeimg.png';

export const resumeTemplates=[
    {
        id:'01',
        thumbnailImg:TEMPLATE_ONE_IMG,
        colorPaletteCode:'themeOne'

    },
    {
        id:'02',
        thumbnailImg:TEMPLATE_TWO_IMG,
        colorPaletteCode:'themeTwo',

    },
    {
        id:'03',
        thumbnailImg:TEMPLATE_THREE_IMG,
        colorPaletteCode:'themeThree',
    },
]

export const themeColorPalette={
    themeOne:[
        ["#EBFDFF","#A1F4FD","#CEFAFE","#00B8DB","#4A5565"],
        ["#E9FBF8","#B4EFE7","#93E2DA","#2AC9A0","#3D4C5A"],
        ["#F5F4FF","#E0DBFF","#C9C2F8","#8579D1","#4B4B5C"],
        ["#F0FAFF","#D6F0FF","#AFDEFF","#3399FF","#445361"],
        ["#FFF5F7","#FFE0EC","#FAC6D4","#F6729C","#2D3748"],
        ["#F9FAFB","#E4E7EB","#CBD5E0","#7F9CF5","#2D3748"],
        ["#F4FFFD","#D3FDF2","#B0E9D4","#34C79D","#384C48"],
        ["#FFF7F0","#FFE6D9","#FFD2BA","#FF9561","#4C4743"],
        ["#F9FCFF","#E3F0F9","#C0DDEE","#6CA6CF","#46545E"],
        ["#FFFDF6","#FFF4D7","#FFE7A0","#FFD000","#57534E"],
        ["#EFFCFF","#C8F0FF","#99E0FF","#007BA7","#2B3A42"],
        ["#F7F7F7","#E4E4E4","#CFCFCF","#4A4A4A","#222222"],
        ["#E3F2FD","#90CAF9","#a8d2f4","#1E88E5","#0D47A1"],
    ],
};

export const DUMMY_RESUME_DATA={
    profileInfo:{
        profileImg:null,
        previewUrl:"",
        fullName:"Akash Chopra",
        designation:"Senior Software Engineer",
        summary:
        "Senior Software Engineer with 6+ years of experience in designing, developing, and deploying scalable software solutions. Proven expertise in full-stack development, cloud infrastructure, and agile methodologies. Skilled in leading cross-functional teams, mentoring junior developers, and delivering high-quality code in fast-paced environments. Strong background in technologies such as JavaScript, Python, Java, and modern frameworks like React, Node.js, and AWS."
    },
    contactInfo:{
        email:"aksh23@gmail.com",
        phone:"+914567567789",
        location:"#5th Avenue, Vasant Vihar,New Delhi",
        linkedin:"https://linkedin.com/akash",
        github:"https://github.com/akash",
        website:"https://timetoprogram.com",
    },
    workExperience:[
        {
            company:"Tech Solutions",
            role:"Senior Frontend Engineer",
            startDate:"2022-03",
            endDate:"2025-04",
            description:
            "Leading the frontend team to build scalable enterprise applications using Reacr,JavaScript and Node.js."
        },
        {
            company:"Coding Dev",
            role:"Full Stack Developer",
            startDate:"2020-01",
            endDate:"2022-02",
            description:
            "Worked on cross-functional teams developing full-stack solutions with React,MongoDB,express.js and Node.js"
        },
       {
        company:"Startup Company",
            role:"Junior Web Developer",
            startDate:"2018-08",
            endDate:"2019-12",
            description:
            "Built responsive websites for startups and small businesses. Maintained legacy of the company by providing time for the progress of the company"
       },
    ],
    education:[
        {
            degree:"M.Sc. Software Engineering",
            institution:"Tech University",
            startDate:"2021-08",
            endDate:"2023-06"
        },
        {
            degree:"B.Sc in Computer Science",
            institution:"State University",
            startDate:"2017-08",
            endDate:"2021-05"
        },
        {
            degree:"High School Diploma",
            institution:"Central High School",
            startDate:"2015-06",
            endDate:"2017-05"
        },
    ],
    skills:[
        {name:"JavaScript",progress:95},
        {name:"React",progress:90},
        {name:"Node.js",progress:80},
        {name:"TypeScript",progress:75},
    ],

    projects:[
        {
            title:"Project Manager App",
            description:
            "Project Manager App is a productivity tool designed to help teams plan, track, and manage projects efficiently. It offers features like task assignment, progress tracking, team collaboration, deadline reminders, and real-time updates—all in one centralized platform. Ideal for improving workflow transparency and boosting team productivity.",
            github:"https://github.com/project-manager-app",
        },
        {
            title:"E-Commerce Platform",
            description:
            "E-Commerce Platform is a digital solution that enables businesses to sell products or services online. It includes features like product listings, shopping cart, secure payment processing, order management, and customer support. Designed for a seamless user experience, it helps businesses reach a wider audience and streamline online sales.",
            github:"https://ecommerce-demo.akash.com",
        },
        {
             title:"Blog CMS",
            description:
            "Blog CMS (Content Management System) is a platform that allows users to create, manage, and publish blog content with ease. It includes features like rich text editing, media uploads, tagging, SEO tools, and user management—ideal for individuals or teams looking to maintain a professional and organized blog.",
            github:"https://blogcms.timetoprogram.dev",
        },

    ],
    certifications:[
        {
            title:"Full Stack Web Developer",
            issuer:"Udemy",
            year:"2023",
        },
        {
            title:"React Advanced Certification",
            issuer:"Coursera",
            year:"2022",
        },
    ],
    languages:[
       {name:"English",progress:100},
       {name:"Hindi",progress:100},
       {name:"Marathi",progress:95},
    ],
    interests:["Reading","Traveling","Cooking","Open Source Contribution"],
};