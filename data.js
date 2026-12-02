// data.js
// Shared sample data for the LGU Computing Society Activity Planner.
// This file must load BEFORE the Home page summary script and BEFORE planner.js,
// because both of them read the societyActivities array.
//
// Each record has: a unique id, name, category, unit price (PKR per seat),
// available capacity (seats left), date, time slot and a short description.
// One array of objects is used instead of a separate variable for each record.

const societyActivities = [
  {
    id: "W101",
    name: "Web Basics with HTML and CSS",
    category: "Workshop",
    price: 600,
    capacity: 30,
    date: "2026-12-14",
    slot: "Morning",
    description: "Build and style a one-page website in the Computer Science lab."
  },
  {
    id: "W102",
    name: "Python for Beginners",
    category: "Workshop",
    price: 750,
    capacity: 25,
    date: "2026-12-15",
    slot: "Morning",
    description: "Variables, loops and functions through short guided lab exercises."
  },
  {
    id: "W103",
    name: "Git and GitHub Essentials",
    category: "Workshop",
    price: 500,
    capacity: 0,
    date: "2026-12-15",
    slot: "Afternoon",
    description: "Commit, branch and publish a small project to GitHub Pages."
  },
  {
    id: "W104",
    name: "JavaScript and the DOM",
    category: "Workshop",
    price: 900,
    capacity: 5,
    date: "2026-12-16",
    slot: "Afternoon",
    description: "Make web pages respond to clicks, typing and form input."
  },
  {
    id: "C201",
    name: "Speed Programming Contest",
    category: "Competition",
    price: 1200,
    capacity: 40,
    date: "2026-12-18",
    slot: "Morning",
    description: "Two-hour individual contest with five problems of rising difficulty."
  },
  {
    id: "C202",
    name: "UI Design Challenge",
    category: "Competition",
    price: 800,
    capacity: 15,
    date: "2026-12-18",
    slot: "Afternoon",
    description: "Design a mobile screen for a campus app and present it to the judges."
  },
  {
    id: "C203",
    name: "Society Mini Hackathon",
    category: "Competition",
    price: 2500,
    capacity: 6,
    date: "2026-12-19",
    slot: "Morning",
    description: "Eight-hour team build with mentors, lunch and participation certificates."
  },
  {
    id: "S301",
    name: "Careers in Cloud Computing",
    category: "Seminar",
    price: 300,
    capacity: 60,
    date: "2026-12-14",
    slot: "Morning",
    description: "A cloud engineer explains job roles, skills and useful certifications."
  },
  {
    id: "S302",
    name: "Cybersecurity Awareness Talk",
    category: "Seminar",
    price: 400,
    capacity: 3,
    date: "2026-12-17",
    slot: "Morning",
    description: "Practical advice on passwords, phishing messages and safe browsing."
  },
  {
    id: "S303",
    name: "AI Tools for Software Teams",
    category: "Seminar",
    price: 350,
    capacity: 45,
    date: "2026-12-17",
    slot: "Afternoon",
    description: "How developers use AI assistants responsibly in day-to-day work."
  }
];
