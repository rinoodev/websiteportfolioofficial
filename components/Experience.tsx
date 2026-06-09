import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Users } from 'lucide-react';

interface Role {
  id: number;
  role: string;
  type: string;
  location: string;
  period: string;
  duration: string;
  description: string[];
  skills: string[];
}

interface CompanyExperience {
  company: string;
  companyLogo: string;
  logoInitials: string;
  logoBg: string;
  logoColor: string;
  roles: Role[];
}

const experiences: CompanyExperience[] = [
  {
    company: 'PT Intitrans Makmur Kencana',
    companyLogo: 'img/cmlogo.png',
    logoInitials: 'IMK',
    logoBg: 'bg-blue-50 dark:bg-blue-900/30',
    logoColor: 'text-blue-600 dark:text-blue-400',
    roles: [
      {
        id: 1,
        role: 'Stock Opname',
        type: 'Full-time',
        location: 'On-site · Citeureup, Bogor, Jawa Barat',
        period: 'May 2026 - May 2026',
        duration: '1 month',
        description: [
          'Conducted physical inventory counting and stock checking to ensure accuracy and consistency with company inventory records.',
          'Verified inventory data, recorded stock opname results, and identified discrepancies between physical stock and system records.',
          'Assisted in preparing inventory reports and collaborated with warehouse teams to maintain inventory accuracy and stock control.',
        ],
        skills: ['Ketelitian Tingkat Tinggi', 'Penglolaan Data', 'Entri Data'],
      },
    ],
  },
  {
    company: 'ROHIS SMKN 1 Gunungputri',
    companyLogo: 'img/cmlogo2.png',
    logoInitials: 'RS1G',
    logoBg: 'bg-emerald-50 dark:bg-emerald-900/30',
    logoColor: 'text-emerald-700 dark:text-emerald-400',
    roles: [
      {
        id: 2,
        role: 'Vice General Secretary',
        type: 'Part-time',
        location: 'On-site · Gunungputri, Bogor, Jawa Barat',
        period: 'Dec 2024 – Feb 2026',
        duration: '1 Years 3 Month',
        description: [
          'Served as Vice General Secretary for the period 1446 - 1447H / 2025 - 2026.',

          'Assisted the General Secretary in managing organizational administration, including correspondence, documentation, and record keeping.',

          'Prepared meeting minutes, maintained member records, and ensured the completeness of organizational documents.',

          'Supported the planning and execution of ROHIS programs by coordinating with board members and organization members.',

          'Assisted in preparing activity reports and organizational accountability documents in a timely and organized manner.',

          'Maintained internal communication and coordination to ensure the smooth implementation of religious and social activities.',

          'Managed and maintained Accountability Reports (LPJ) and other organizational documents, ensuring accuracy, completeness, and proper documentation.',
        ],
        skills: ['Microsoft Word', 'Microsoft Excel', 'Microsoft Power Point', 'Problem Solving', 'Manajemen Waktu', 'Public Speaking'],
      },
    ],
  },
  {
    company: 'Moonstar',
    companyLogo: 'img/cmlogo3.jpeg',
    logoInitials: 'MP',
    logoBg: 'bg-amber-50 dark:bg-amber-900/30',
    logoColor: 'text-amber-700 dark:text-amber-400',
    roles: [
      {
        id: 3,
        role: 'Quality Control',
        type: 'Freelance',
        location: 'Hybrid · Tlajung Udik, Bogor, Jawa Barat',
        period: 'Nov 2025 – Jan 2026',
        duration: '3 Month',
        description: [
          'Generated and managed QR Barcodes for player identification cards to support digital data verification processes.',

        'Conducted data validation and verification to ensure player information linked to QR Barcodes was accurate and up to date.',

        'Ensured the accuracy of player identities by preventing data duplication and information mismatches within the system.',

        'Tested QR Barcodes to ensure they could be scanned properly and directed users to the correct player information.',

        'Collaborated with relevant teams to update and correct player data whenever discrepancies were identified.',

        'Prepared verification reports and maintained the accuracy and quality of the player database.',
        ],
        skills: ['Ketelitian Tingkat Tinggi', 'Pengelolaan Data', 'Quality Control', 'Microsoft Excel', 'Google Sheets'],
      },
      {
        id: 4,
        role: 'Quality Control',
        type: 'Freelance',
        location: 'Hybrid · Tlajung Udik, Bogor, Jawa Barat',
        period: 'Dec 2024 – May 2025',
        duration: '6 Month',
        description: [
          'Conducted functional testing to ensure website features operated according to defined requirements and specifications.',

          'Identified, documented, and reported bugs and system issues to the development team for resolution.',

          'Performed UI/UX testing to ensure the website was user-friendly, responsive, and accessible across multiple devices.',

          'Verified bug fixes and conducted retesting to ensure reported issues were successfully resolved.',

          'Prepared testing reports and provided recommendations for improving website quality and performance.',

          'Collaborated with developers, designers, and stakeholders to ensure the website met quality standards and project requirements.',
        ],
        skills: ['Ketelitian Tingkat Tinggi', 'Pengelolaan Data', 'Quality Control', 'Microsoft Excel', 'Google Sheets', 'Problem Solving', 'Prompt With A.I'],
      },
    ],
  },
  {
    company: 'Foodwaste Project Startup',
    companyLogo: '#',
    logoInitials: 'FPS',
    logoBg: 'bg-emerald-50 dark:bg-emerald-900/30',
    logoColor: 'text-emerald-700 dark:text-emerald-400',
    roles: [
      {
        id: 5,
        role: 'Frontend Developer',
        type: 'Freelance',
        location: 'Remote · Gunungputri, Bogor, Jawa Barat',
        period: 'Sep 2025 – Oct 2025',
        duration: '2 Month',
        description: [
          'Developed and implemented website user interfaces based on project requirements and design specifications.',

          'Built responsive and cross-browser compatible web pages to enhance user experience across multiple devices.',

          'Integrated APIs and backend services into the frontend to display and manage dynamic data efficiently.',

          'Maintained, debugged, and optimized website performance to ensure smooth functionality and reliability.',

          'Collaborated with UI/UX designers, backend developers, and stakeholders to deliver user-centered solutions.',

          'Conducted testing and evaluation of website interfaces to ensure quality, consistency, and usability.',
        ],
        skills: ['API Layanan Web', 'Tailwind CSS', 'React.js', 'Laravel', 'Prompt With A.I'],
      },
    ],
  },
  {
    company: 'PT Bizpro Indotama',
    companyLogo: 'img/cmlogo4.jpeg',
    logoInitials: 'BI',
    logoBg: 'bg-emerald-50 dark:bg-emerald-900/30',
    logoColor: 'text-emerald-700 dark:text-emerald-400',
    roles: [
      {
        id: 6,
        role: 'Fullstack Developer',
        type: 'Internship',
        location: 'Hybrid · Bekasi, Jawa Barat',
        period: 'Jun 2025 – Sep 2025',
        duration: '4 Month',
        description: [
          'Full-stack Developer :',
            'Developed and maintained both frontend and backend components of web applications.',

            'Designed and integrated RESTful APIs to support application functionality and data exchange.',

            'Managed databases, implemented business logic, and optimized application performance.',

            'Collaborated with cross-functional teams to deliver scalable and user-friendly solutions.',

            'Conducted testing, debugging, and deployment of web applications.',

            'Data Analyst :',
            'Collected, cleaned, and analyzed data to identify trends and support business decisions.',

            'Created reports, dashboards, and visualizations to communicate insights effectively.',

            'Performed data validation to ensure accuracy and consistency.',

            'Identified key performance indicators (KPIs) and monitored business performance.',

            'Provided recommendations based on data-driven analysis.',

            'Frontend Developer :',
            'Developed responsive and interactive user interfaces using modern web technologies.',

            'Translated UI/UX designs into functional web pages.',

            'Integrated APIs and backend services into frontend applications.',

            'Optimized website performance and cross-browser compatibility.',

            'Conducted testing and debugging to ensure a seamless user experience.',

            'Backend Developer :',
            'Developed and maintained server-side applications and APIs.',

            'Designed and managed databases to support application requirements.',

            'Implemented authentication, authorization, and security measures.',

            'Optimized backend performance and system reliability.',

            'Collaborated with frontend developers to ensure smooth system integration.',

            'UI/UX Designer :',
            'Designed user interfaces, wireframes, and prototypes based on project requirements and user needs.',

            'Conducted user research and usability testing to improve functionality, accessibility, and overall user experience.',

            'Collaborated with developers and stakeholders to ensure effective design implementation and maintain visual consistency across products.',
        ],
        skills: ['API', 'Tailwind CSS', 'React.js', 'Problem Solving', 'Prompt With A.I', 'PHP', 'SQL', 'PostgreSQL', 'Python', 'Javascript', 'MariaDB', 'Data Engineering', 'Data Analysis'],
      },
    ],
  },
  {
    company: 'PT Clevio',
    companyLogo: 'img/cmlogo5 (3).jpeg',
    logoInitials: 'CL',
    logoBg: 'bg-emerald-50 dark:bg-emerald-900/30',
    logoColor: 'text-emerald-700 dark:text-emerald-400',
    roles: [
      {
        id: 7,
        role: 'Participant — Lomba Cipta Game Nasional 2025 (Powered by A.I)',
        type: 'Internship',
        location: 'On-site · Cibubur, Jawa Barat, Indonesia',
        period: 'Jan 2025 – Feb 2025',
        duration: '2 Month',
        description: [
          'Participated in the Lomba Cipta Game Nasional 2025 Powered by Al organized by Clevio Innovator Camp with the theme "Sustainability."',

          'Designed and developed a creative game concept integrating artificial intelligence elements.',

          'Improved skills in game design, programming, and teamwork.',
        ],
        skills: ['HTML', 'CSS', 'Javascript'],
      },
    ],
  },
  {
    company: 'IT Club SMKN 1 Gunungputri',
    companyLogo: 'img/cmlogo5 (2).jpeg',
    logoInitials: 'ICS1G',
    logoBg: 'bg-emerald-50 dark:bg-emerald-900/30',
    logoColor: 'text-emerald-700 dark:text-emerald-400',
    roles: [
      {
        id: 8,
        role: 'President',
        type: 'Part-time',
        location: 'On-site · Gunungputri, Jawa Barat, Indonesia',
        period: 'Jun 2024 – Dec 2024',
        duration: '7 Month',
        description: [
          'Served as President IT Club for the period 2024–2025.',

          'Led and coordinated all IT Club activities to ensure organizational objectives and programs were achieved effectively.',

          'Planned, organized, and supervised programs related to information technology, programming, and member skill development.',

          'Managed and guided members in projects, training sessions, seminars, and technology-related competitions.',

          'Maintained communication and coordination with advisors, committee members, and external stakeholders to support organizational growth.',

          'Made strategic decisions regarding club activities and development initiatives to enhance member performance and achievements.',

          'Fostered a culture of collaboration, innovation, and continuous learning within the organization.',
        ],
        skills: ['Kepemimpinan', 'Manajemen Waktu', 'Public Speaking'],
      },
    ],
  },
  {
    company: 'PT Clevio',
    companyLogo: 'img/cmlogo5 (3).jpeg',
    logoInitials: 'CL',
    logoBg: 'bg-emerald-50 dark:bg-emerald-900/30',
    logoColor: 'text-emerald-700 dark:text-emerald-400',
    roles: [
      {
        id: 9,
        role: 'Participant — Lomba Cipta Game Nasional 2023 (Powered by A.I)',
        type: 'Internship',
        location: 'On-site · Cibubur, Jawa Barat, Indonesia',
        period: 'Nov 2023 – Dec 2023',
        duration: '2 Month',
        description: [
          'Joined the Lomba Cipta Game Nasional',

          '2023 Powered by Al organized by Clevio Innovator Camp under the theme "Digital Heroes."',

          'Created a game prototype promoting digital creativity and innovation.',

          'Gained experience in coding, collaboration, and presentation.',
        ],
        skills: ['HTML', 'CSS', 'Javascript'],
      },
    ],
  },
  {
    company: 'atamerica',
    companyLogo: 'img/cmlogo5 (1).jpeg',
    logoInitials: 'AM',
    logoBg: 'bg-emerald-50 dark:bg-emerald-900/30',
    logoColor: 'text-emerald-700 dark:text-emerald-400',
    roles: [
      {
        id: 10,
        role: 'Participant — Attending the @america Event about problem solving solutions using A.i',
        type: 'Internship',
        location: 'On-site · Kebayoran Baru, Jakarta Raya, Indonesia',
        period: 'Aug 2023 – Sep 2023',
        duration: '2 Month',
        description: [
          'I attended an event at @america Jakarta that discussed problem solving and how AI is starting to replace certain human jobs. The session also explored solutions on how we can adapt — such as improving our creativity, critical thinking, and working alongside technology. From this event, I learned that AI is not just a threat, but an opportunity for us to grow and stay relevant.',
        ],
        skills: ['Problem Solving', 'Prompt With A.I'],
      },
    ],
  },
];

const typeIcon: Record<string, React.ReactNode> = {
  'Full-time': <Briefcase size={11} className="inline -mt-0.5" />,
  Internship: <Briefcase size={11} className="inline -mt-0.5" />,
  'Part-time': <Briefcase size={11} className="inline -mt-0.5" />,
  Freelance: <Users size={11} className="inline -mt-0.5" />,
};

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-28 bg-slate-50 dark:bg-dark transition-colors">
      <div className="container mx-auto px-4 lg:px-24">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-primary mb-3">
            Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            My Experience
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary"></div>
        </div>

        {/* Company Groups */}
        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, groupIndex) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.15 }}
              className="flex gap-5"
            >
              {/* Company Logo */}
              <div className="flex flex-col items-center">
                <div
                  className={`relative z-10 w-[52px] h-[52px] min-w-[52px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 ${exp.logoBg} flex items-center justify-center`}
                >
                  <img
                    src={exp.companyLogo}
                    alt={exp.company}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <span
                    className={`hidden w-full h-full items-center justify-center font-bold text-base ${exp.logoColor}`}
                    style={{ display: 'none' }}
                  >
                    {exp.logoInitials}
                  </span>
                </div>
              </div>

              {/* Card */}
              <div className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                {/* Company Header */}
                <div className="px-5 pt-5 pb-3 border-b border-slate-100 dark:border-slate-700">
                  <p className="font-bold text-slate-900 dark:text-white text-[15px]">
                    {exp.company}
                  </p>
                  {exp.roles.length > 1 && (
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                      {exp.roles.length} positions
                    </p>
                  )}
                </div>

                {/* Roles */}
                <div className="px-5 py-2">
                  {exp.roles.map((role, roleIndex) => (
                    <div key={role.id} className="relative">
                      {/* Connector line between roles */}
                      {exp.roles.length > 1 && roleIndex < exp.roles.length - 1 && (
                        <div className="absolute left-[7px] top-[28px] -bottom-6 w-0.5 bg-slate-200 dark:bg-slate-600" />
                      )}

                      <div className="flex gap-4 py-4">
                        {/* Dot */}
                        {exp.roles.length > 1 && (
                          <div className="flex flex-col items-center pt-1">
                            <div className="w-[14px] h-[14px] min-w-[14px] rounded-full border-2 border-primary bg-white dark:bg-slate-800 z-10" />
                          </div>
                        )}

                        {/* Role Content */}
                        <div className="flex-1">
                          {/* Role top row */}
                          <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                            <p className="font-semibold text-slate-900 dark:text-white text-[14px]">
                              {role.role}
                            </p>
                            <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap">
                              {role.period} · {role.duration}
                            </span>
                          </div>

                          {/* Badges */}
                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2.5 py-0.5 rounded-full">
                              {typeIcon[role.type]}
                              <span className="ml-0.5">{role.type}</span>
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-2.5 py-0.5 rounded-full">
                              <MapPin size={11} className="-mt-0.5" />
                              {role.location}
                            </span>
                          </div>

                          {/* Description */}
                          <ul className="mb-3 space-y-1">
                            {role.description.map((line, i) => (
                              <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                <span className="text-slate-400 dark:text-slate-500 shrink-0 mt-0.5">•</span>
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Skills */}
                          <div className="flex flex-wrap gap-2">
                            {role.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-[11px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded-md px-2.5 py-1"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Divider between roles */}
                      {roleIndex < exp.roles.length - 1 && (
                        <div className="ml-[30px] border-t border-slate-100 dark:border-slate-700" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;