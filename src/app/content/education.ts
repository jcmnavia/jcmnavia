export type Education = {
  title: string;
  school: string;
  place: string;
  dates: string;
  detail?: string;
};

const education: Education[] = [
  {
    title: "Bachelor's in Computer Engineering",
    school: 'EAFIT University',
    place: 'Medellín, Colombia',
    dates: '2017 to 2022',
    detail: 'GPA 4.1 / 5.0',
  },
  {
    title: 'Exchange program in Computer Science',
    school: 'La Salle Ramon Llull University',
    place: 'Barcelona, Spain',
    dates: '2019 to 2020',
    detail: 'Data mining, web projects, computer architecture',
  },
  {
    title: 'Black Belt certification',
    school: 'DEV.F',
    place: 'Medellín, Colombia',
    dates: '2019',
  },
  {
    title: 'Java tutor',
    school: 'EAFIT University',
    place: 'Medellín, Colombia',
    dates: '2019',
  },
];

export default education;
