import bedImg from "./assets/precautions/bed.svg";
import newsImg from "./assets/precautions/news.svg";
import foodImg from "./assets/precautions/food.svg";
import sunImg from "./assets/precautions/sun.svg";
import bodyCheckImg from "./assets/precautions/body_check.svg";
import medicalImg from "./assets/precautions/medical.svg";

// moreInfos holds descriptions for each predicted class.  To generalize
// beyond any specific cancer type you should replace these entries with descriptions
// relevant to your target cancer types or imaging modality.
export const moreInfos = {
  "Class A": "Description of class A (replace with relevant cancer type).",
  "Class B": "Description of class B (replace with relevant cancer type).",
  "Class C": "Description of class C (replace with relevant cancer type).",
  // extend as needed based on your machine learning model output
};

export const precautions = [
  {
    heading: "Regular Check-ups",
    moreInfo:
      "Schedule routine medical exams and report any new symptoms to your healthcare provider.",
    img: bodyCheckImg,
  },
  {
    heading: "Healthy Lifestyle",
    moreInfo:
      "Maintain a balanced diet, exercise regularly, and avoid tobacco and excessive alcohol",
    img: foodImg,
  },
  {
    heading: "Follow Medical Advice",
    moreInfo:
      "Adhere to the treatment plan and attend all appointments recommended by your doctor.",
    img: medicalImg,
  },
  {
    heading: "Stay Educated",
    moreInfo:
      "Keep informed about research and screening guidelines relevant to your situation.",
    img: newsImg,
  },
];
