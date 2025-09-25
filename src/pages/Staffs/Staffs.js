import React from "react";
import Navbar from "../../components/Navbar";
import StaffCard from "../../components/Staffs/StaffCard";
import useAuth from "../../hooks/useAuth";
const Staffs = () => {
  const { staffs } = useAuth();
  // const staffs = [
  //   // Guitar Technicians
  //   {
  //     _id: "6588e001a4b79934fe3d1a11",
  //     name: "Imran Chowdhury",
  //     bio: "Guitar Technician with 5+ years of experience",
  //     location: "Uttara, Dhaka, Bangladesh - 1230",
  //     rate: "6000",
  //     details:
  //       "Imran is a guitar enthusiast turned full-time repair technician with over 6 years of experience working with professional bands and studios. He is known for his deep understanding of tone shaping, fretboard setup, and electronic repairs in both acoustic and electric guitars.",
  //     services: [
  //       "Acoustic Guitar Repair and Intonation",
  //       "Electric Guitar Repair and Intonation",
  //       "Guitar Amplifier Repair",
  //     ],
  //     image:
  //       "https://i.ibb.co/CNzDHrh/Chat-GPT-Image-Aug-1-2025-10-17-47-PM.png",
  //   },
  //   {
  //     _id: "6588e001a4b79934fe3d1a12",
  //     name: "Rafi Mahmud",
  //     bio: "Guitar Technician with 5+ years of experience",
  //     location: "Dhanmondi, Dhaka, Bangladesh - 1209",
  //     rate: "6500",
  //     details:
  //       "Rafi is a versatile guitar technician and instructor who specializes in high-end acoustic guitar setups and modifications. He has worked with local luthiers and offers both repair and customization solutions.",
  //     services: [
  //       "Acoustic Guitar Repair and Intonation",
  //       "Electric Guitar Repair and Intonation",
  //       "Guitar Amplifier Repair", // Added
  //     ],
  //     image:
  //       "https://i.ibb.co/CNzDHrh/Chat-GPT-Image-Aug-1-2025-10-17-47-PM.png",
  //   },

  //   // Violin Technicians
  //   {
  //     _id: "6588e002a4b79934fe3d1a21",
  //     name: "Tahmeed Ahmed",
  //     bio: "Music technician for Music&Co. for 10+ years",
  //     location: "Shantinagar, Dhaka, Bangladesh - 1217",
  //     rate: "7000",
  //     details:
  //       "Tahmeed has been repairing violins and bows for over 10 years. He trained under European luthiers and now runs a workshop where she restores classical string instruments for musicians and collectors.",
  //     services: [
  //       "Violin String Replacement",
  //       "Bridge and Soundpost Adjustment",
  //       "Bow Maintenance and Rehairing",
  //       "Body Restoration with Full Setup", // Added
  //     ],
  //     image: "https://i.ibb.co/XxZXM6Vt/pexels-jan-tafel-1231384-2341350.jpg",
  //   },
  //   {
  //     _id: "6588e002a4b79934fe3d1a22",
  //     name: "Farhan Kabir",
  //     bio: "Worked for ",
  //     location: "Mohakhali, Dhaka, Bangladesh - 1212",
  //     rate: "6800",
  //     details:
  //       "Farhan is a violin repair specialist with a background in classical performance. He combines artistry and precision in restoring violin bodies and adjusting soundposts to perfection.",
  //     services: [
  //       "Bridge and Soundpost Adjustment",
  //       "Body Restoration with Full Setup",
  //       "Violin String Replacement", // Added
  //       "Bow Maintenance and Rehairing", // Added
  //     ],
  //     image: "https://i.ibb.co/XxZXM6Vt/pexels-jan-tafel-1231384-2341350.jpg",
  //   },

  //   // Piano Technicians
  //   {
  //     _id: "6588e003a4b79934fe3d1a31",
  //     name: "Rudro Rahman",
  //     bio: "Google → Rudro Rahman",
  //     location: "Banani, Dhaka, Bangladesh - 1213",
  //     rate: "7500",
  //     details:
  //       "Rudro is a Yamaha-certified piano tuner and technician who works primarily with institutions and concert venues. He’s recognized for his mastery in restoring pedal mechanisms and fine-tuning upright pianos.",
  //     services: [
  //       "Piano Intonation",
  //       "Piano Body and Pedal Repair",
  //       "Key Repair and Replacement", // Added
  //     ],
  //     image: "https://i.ibb.co/XxZXM6Vt/pexels-jan-tafel-1231384-2341350.jpg",
  //   },
  //   {
  //     _id: "6588e003a4b79934fe3d1a32",
  //     name: "Asif Hossain",
  //     bio: "Google → Asif Hossain",
  //     location: "Bashundhara, Dhaka, Bangladesh - 1229",
  //     rate: "7200",
  //     details:
  //       "Asif is a piano technician and composer who provides home service for digital and acoustic pianos. He specializes in key repairs and pitch calibration for studio setups.",
  //     services: [
  //       "Key Repair and Replacement",
  //       "Piano Intonation",
  //       "Piano Body and Pedal Repair", // Added
  //     ],
  //     image: "https://i.ibb.co/XxZXM6Vt/pexels-jan-tafel-1231384-2341350.jpg",
  //   },

  //   // Drums Technicians
  //   {
  //     _id: "6588e004a4b79934fe3d1a41",
  //     name: "Rafiul Alam",
  //     bio: "Drum Technician with 5+ years of experience",
  //     location: "Khilgaon, Dhaka, Bangladesh - 1219",
  //     rate: "5000",
  //     details:
  //       "Rafiul is a drum technician and percussionist with years of touring experience. He offers drum tuning, part replacement, and setup optimization tailored for live performances and studio recording.",
  //     services: [
  //       "Drum Set Tuning",
  //       "Hardware and Mechanical Repair",
  //       "Cleaning and Setup", // Added
  //     ],
  //     image: "https://i.ibb.co/XxZXM6Vt/pexels-jan-tafel-1231384-2341350.jpg",
  //   },
  //   {
  //     _id: "6588e004a4b79934fe3d1a42",
  //     name: "Amina Ferdous",
  //     bio: "Drum Technician with 5+ years of experience",
  //     location: "Kalabagan, Dhaka, Bangladesh - 1205",
  //     rate: "5200",
  //     details:
  //       "Amina is a drum care specialist who provides full cleaning, tuning, and ergonomic setup services for beginner and intermediate drummers. Her passion is helping students keep their kits in top condition.",
  //     services: [
  //       "Drum Set Tuning",
  //       "Cleaning and Setup",
  //       "Hardware and Mechanical Repair", // Added
  //     ],
  //     image: "https://i.ibb.co/XxZXM6Vt/pexels-jan-tafel-1231384-2341350.jpg",
  //   },
  // ];

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {staffs.map((staff) => (
            <StaffCard key={staff._id} staff={staff} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Staffs;
