// Committee data, in brochure order. Edit the strings "Name, Affiliation" (split at the first comma),
// or replace any entry with an object: { name, affiliation, designation, photo }.
// layout: "cards" = profile cards (prominent leadership), "list" = structured multi-column listing.

const person = (entry) => {
  if (typeof entry !== "string") return { photo: null, designation: null, ...entry };
  const i = entry.indexOf(",");
  return {
    name: entry.slice(0, i).trim(),
    affiliation: entry.slice(i + 1).trim(),
    designation: null,
    photo: null, // TODO: add a photograph path/import per person
  };
};

const make = (id, title, group, layout, members) => ({
  id,
  title,
  group,
  layout,
  members: members.map(person),
});

export const committeeGroups = [
  { id: "leadership", title: "Conference Leadership" },
  { id: "committees", title: "Organizing & Technical Committees" },
];

export const committees = [
  make("patron", "Patron", "leadership", "cards", [
    "Prof. Arvind Choubey, NIT Durgapur",
  ]),
  make("honorary-chairs", "Honorary Chairs", "leadership", "cards", [
    "Prof. Suman Chakraborty, IIT Kharagpur",
    "Prof. Sukumar Mishra, IIT (ISM) Dhanbad",
    "Prof. Rajiv Prakash, IIT Bhilai",
    "Prof. Laxmidhar Behra, IIT Mandi",
    "Prof. Pinakeswar Mahanta, NIT Meghalaya",
    "Prof. Sarat Kumar Patra, NIT Agartala",
    "Prof. K. K. Shukla, NIT Bhopal",
    "Prof. Anupam Shukla, NIT Surat",
  ]),
  make("general-chairs", "General Chairs", "leadership", "cards", [
    "Dr. Sujit Kumar Mandal, NIT Durgapur",
  ]),
  make("organizing-chair", "Organizing Chair", "leadership", "cards", [
    "Prof. Aniruddha Mondal, NIT Durgapur",
    "Prof. Rabindra Nath Barman, NIT Durgapur",
  ]),
  make("tpc-chair", "TPC Chair", "leadership", "cards", [
    "Prof. Rajat Mahapatra, NIT Durgapur",
    "Dr. Minal Kanti Mandal, NIT Durgapur",
    "Dr. Aniruddha Bhattarchayya, NIT Durgapur",
  ]),
  make("conveners", "Conveners", "leadership", "cards", [
    "Dr. Asmita Bose, NIT Durgapur",
    "Dr. Gaurav Kumar, NIT Durgapur",
    "Dr. Sandeep Raj, NIT Durgapur",
  ]),

  make("advisory", "Advisory Committee", "committees", "list", [
    "Prof. K. C. Chang, National Cheng Kung University, Taiwan (NCKU)",
    "Prof. Aleksei Tameev, High School of Economics, Moscow, Russia",
    "Prof. J. P. Singh, IIT Delhi",
    "Prof. Vasudevan Iyer, IIT Kanpur",
    "Prof. Achintya Dhar, IIT Kharagpur",
    "Prof. S. Jit, IIT BHU",
    "Prof. S. K. Dwivedi, IIT Guwahati",
    "Dr. Abhishek Adhikari, IIT Bhilai",
    "Prof. Kari Tammi, Aalto University",
    "Prof. Naveen Kumar Nischal, IIT Patna",
    "Prof. A. K. Thakur, IIT Patna",
    "Dr. Arindam Biswas, Kazi Nazrul University Asansol",
    "Dr. Ranjan Kumar Behera, IIT Patna",
    "Dr. Sudhir Kumar, IIT Patna",
    "Dr. Udit Satija, IIT Patna",
    "Prof. J.N Roy, Kazi Nazrul University Asansol",
  ]),
  make("publication", "Publication Committee", "committees", "list", [
    "Prof. Amit K Chakraborty, NIT Durgapur",
    "Dr. Sandeep Raj, NIT Durgapur",
    "Dr. Asmita Bose, NIT Durgapur",
    "Dr. Richa Sharma, NIT Durgapur",
    "Dr. Ravita Saraswat, NIT Durgapur",
  ]),
  make("finance", "Finance Committee", "committees", "list", [
    "Dr. Supriyo Bera, NIT Durgapur",
    "Dr. Gaurav Kumar, NIT Durgapur",
  ]),
  make("publicity", "Publicity & Promotion Committee", "committees", "list", [
    "Prof. Animesh Dutta, NIT Durgapur",
    "Dr. Sarfaraz Alam, NIT Durgapur",
    "Prof. Sri Krishna Rai, NIT Durgapur",
  ]),
  make("sponsorship", "Sponsorship Committee", "committees", "list", [
    "Dr. Gaurav Kumar, NIT Durgapur",
    "Dr. Sandeep Raj, NIT Durgapur",
    "Dr. Umamaheswararao Jada, NIT Durgapur",
    "Dr. Somnath Karmakar, NIT Durgapur",
  ]),
  make("hospitality", "Hospitality Committee", "committees", "list", [
    "Dr. Ashish Kumar Bohre, NIT Durgapur",
    "Dr. Ranjeet Kumar, NIT Durgapur",
    "Dr. Ajit Kumar, NIT Durgapur",
    "Dr. Abhinav Singh Parihar, NIT Durgapur",
    "Dr. Sandeep Kumar, NIT Durgapur",
    "Dr. Abhijit Ghosh, NIT Durgapur",
    "Dr. Soumen Basu, NIT Durgapur",
    "Dr. Kartekayan Jayakumar, NIT Durgapur",
  ]),
  make("registration", "Registration Committee", "committees", "list", [
    "Dr. B. Kiran Babu, NIT Durgapur",
    "Dr. Arghya Chatterjee, NIT Durgapur",
    "Dr. Sabyasachi Biswas, NIT Durgapur",
  ]),
  make("industry-forum", "Industry Forum & Panel Sessions Committee", "committees", "list", [
    "Mr Uday Khandelwal, Motwane Security Systems",
    "Prof. Hirok Choudhuri, NIT Durgapur",
    "Prof. Anniruddha Mondal, NIT Durgapur",
    "Dr. Sanku Konai, NIT Durgapur",
  ]),
  make("wie", "Women in Engineering Committee", "committees", "list", [
    "Dr. Asmita Bose, NIT Durgapur",
    "Dr. Richa Sharma, NIT Durgapur",
    "Dr. Ravita Saraswat, NIT Durgapur",
    "Dr. Amita Barik, NIT Durgapur",
  ]),
  make("tpc", "Technical Program Committee", "committees", "list", [
    "Dr. Babul Prasad Tewari, NIT Durgapur",
    "Dr Jaishree Mayank, IIT Dhanbad",
    "Dr. Pranay Saha, IIT Dhanbad",
    "Dr. Niraj Kumar, IIT Goa",
    "Dr. Chanchal Suman, NIT Warangal",
    "Dr. Rimjhim Kumari, NIT Warangal",
    "Dr. Koushlendra Kumar Singh, NIT Jamshedpur",
    "Dr. Manpuran Mahto, NIT Patna",
    "Dr. Anupam Kumar, NIT Patna",
    "Dr. Ekta Goel, NIT Warangal",
    "Dr. Prashant Kumar, NIT Jamshedpur",
    "Dr. Kunal Singh, NIT Jamshedpur",
    "Dr. Jay Chandra Dhar, NIT Nagaland",
    "Dr. P. Chinnamuthu, NIT Nagaland",
    "Dr. Bijit Choudhuri, NIT Silchar",
    "Dr. Dhrubajyoti Bhattacharya, IIEST Shibpur",
    "Dr. Mitra Barun Sarkar, NIT Agartala",
    "Dr. Llyods Raja, NIT Patna",
    "Dr. Tameshwar Nath, IIIT Bhagalpur",
    "Prof. Nilanjan Halder, Manipal University Jaipur",
    "Dr. Rajeev Kumar Gupta, Gandhinagar, Gujrat",
    "Dr. Jyotindra Narayan, IIT Patna",
    "Dr. Sanat Kumar Das, Sikkim Manipal Institute of Technology (SMIT)",
    "Dr. Deb Ranjan Banerjee, NIT Durgapur",
    "Dr. Tushar Kanti Bera, NIT Durgapur",
    "Dr. Supriyo Bera, NIT Durgapur",
    "Dr. Madan Mohan Mandal, NIT Durgapur",
  ]),
];

// Committee ids shown in the homepage "Conference Leadership" section.
export const homeLeadershipIds = ["patron", "general-chairs", "organizing-chair", "tpc-chair"];
