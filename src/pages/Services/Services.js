import React from "react";
import Navbar from "../../components/Navbar";
// import acousticGuitarImg from "../../images/acousticguitarrepair.jpg";
// import electricGuitarImg from "../../images/electricguitar.jpg";
// import guitarAmpImg from "../../images/guitaramp.jpg";
// import violinStringImg from "../../images/violinstring.jpg";
// import violinBridgeImg from "../../images/violinbridge.jpg";
// import violinBodyImg from "../../images/violinbody.jpg";
// import violinBowImg from "../../images/violinbow.jpg";
// import pianoIntonationImg from "../../images/pianointonation.jpg";
// import pianoKeyImg from "../../images/pianokey.jpg";
// import pianoBodyImg from "../../images/pianobody.jpg";
// import drumSetImg from "../../images/drumset.jpg";
// import drumHardwareImg from "../../images/drumhardware.jpg";
// import drumCleanImg from "../../images/drumclean.jpg";
import ServiceCard from "../../components/Services/ServiceCard";
import useAuth from "../../hooks/useAuth";

const Service = () => {
  const { categories, services } = useAuth();
  // const services = [
  //   {
  //     _id: "1",
  //     name: "Acoustic Guitar Repair and Intonation",
  //     category: "Guitar",
  //     details:
  //       "Comprehensive acoustic guitar service including neck adjustment, bridge repair, and precision intonation setup for optimal sound and playability.",
  //     image: acousticGuitarImg,
  //   },
  //   {
  //     _id: "2",
  //     name: "Electric Guitar Repair and Intonation",
  //     category: "Guitar",
  //     details:
  //       "Electric guitar servicing including pickup check, wiring fixes, intonation and truss rod adjustments to ensure smooth tone and play.",
  //     image: electricGuitarImg,
  //   },
  //   {
  //     _id: "3",
  //     name: "Guitar Amplifier Repair",
  //     category: "Guitar",
  //     details:
  //       "From tube replacement to speaker diagnostics, we fix common amp issues and get your gear back to full power.",
  //     image: guitarAmpImg,
  //   },
  //   {
  //     _id: "4",
  //     name: "Violin String Replacement",
  //     category: "Violin",
  //     details:
  //       "Professional string replacement with correct winding, tuning, and stretching to preserve tone and prevent damage.",
  //     image: violinStringImg,
  //   },
  //   {
  //     _id: "5",
  //     name: "Bridge and Soundpost Adjustment",
  //     category: "Violin",
  //     details:
  //       "Precise repositioning of bridge and soundpost to improve tonal balance and resonance of your violin.",
  //     image: violinBridgeImg,
  //   },
  //   {
  //     _id: "6",
  //     name: "Body Restoration with Full Setup",
  //     category: "Violin",
  //     details:
  //       "Restore your violins body finish, fix cracks, and get a full setup for enhanced aesthetics and performance.",
  //     image: violinBodyImg,
  //   },
  //   {
  //     _id: "7",
  //     name: "Bow Maintenance and Rehairing",
  //     category: "Violin",
  //     details:
  //       "Keep your bow responsive and balanced with professional rehairing and maintenance tailored to playing needs.",
  //     image: violinBowImg,
  //   },
  //   {
  //     _id: "8",
  //     name: "Piano Intonation",
  //     category: "Piano",
  //     details:
  //       "Fine-tune your pianos pitch and tonal consistency through expert voicing and string adjustment.",
  //     image: pianoIntonationImg,
  //   },
  //   {
  //     _id: "9",
  //     name: "Key Repair and Replacement",
  //     category: "Piano",
  //     details:
  //       "Repair sticky, broken, or worn-out keys and replace damaged ones to restore smooth playability.",
  //     image: pianoKeyImg,
  //   },
  //   {
  //     _id: "10",
  //     name: "Piano Body and Pedal Repair",
  //     category: "Piano",
  //     details:
  //       "Fix cosmetic and structural issues in the piano casing, and restore pedal functionality and alignment.",
  //     image: pianoBodyImg,
  //   },
  //   {
  //     _id: "11",
  //     name: "Drum Set Tuning",
  //     category: "Drums",
  //     details:
  //       "Optimize drumhead tension for a balanced tone and resonance tailored to your preferred sound.",
  //     image: drumSetImg,
  //   },
  //   {
  //     _id: "12",
  //     name: "Hardware and Mechanical Repair",
  //     category: "Drums",
  //     details:
  //       "Fix stands, pedals, clamps, and other drum hardware components to ensure full stability and responsiveness.",
  //     image: drumHardwareImg,
  //   },
  //   {
  //     _id: "13",
  //     name: "Cleaning and Setup",
  //     category: "Drums",
  //     details:
  //       "Full drum set cleaning, component check, and ergonomic setup for best performance and comfort.",
  //     image: drumCleanImg,
  //   },
  // ];

  // const categories = [
  //   { _id: "1", name: "Guitar" },
  //   { _id: "2", name: "Violin" },
  //   { _id: "3", name: "Piano" },
  //   { _id: "4", name: "Drums" },
  // ];

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4">
        {/* categories and services displayed using grid layout in basic css, filtering gets the id of the elements */}
        <h1 className="text-3xl font-bold mt-6">All Services</h1>

        {categories.map((category) => (
          <div key={category._id} className="my-12">
            <h2 className="text-2xl font-semibold mb-6">{category.name}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {services
                .filter((service) => service.category === category.name)
                .map((service) => (
                  <ServiceCard key={service._id} service={service} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
