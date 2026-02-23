
export const mockReportData = {
  summary: "The blood test results indicate overall good health, but there are slightly elevated cholesterol levels. Vitamin D is lower than optimal.",
  overall_note: "Please consult with your general practitioner about the cholesterol levels and consider a Vitamin D supplement.",
  tests: [
    {
      name: "Hemoglobin",
      value: "14.2 g/dL",
      range: "13.5 - 17.5 g/dL",
      meaning: "The protein in your red blood cells that carries oxygen.",
      status: "normal",
      severity: "low" 
    },
    {
      name: "Total Cholesterol",
      value: "210 mg/dL",
      range: "< 200 mg/dL",
      meaning: "A measure of the total amount of cholesterol in your blood.",
      status: "abnormal",
      severity: "medium"
    },
    {
      name: "Vitamin D",
      value: "18 ng/mL",
      range: "20 - 50 ng/mL",
      meaning: "Crucial for bone health and immune function.",
      status: "abnormal",
      severity: "medium"
    },
    {
      name: "Glucose (Fasting)",
      value: "85 mg/dL",
      range: "70 - 99 mg/dL",
      meaning: "Blood sugar level after not eating for at least 8 hours.",
      status: "normal",
      severity: "low"
    },
    {
      name: "White Blood Cell Count",
      value: "12.5 K/uL",
      range: "4.5 - 11.0 K/uL",
      meaning: "Cells that help fight infection.",
      status: "abnormal",
      severity: "high"
    }
  ]
};

export const medicalTerms = {
  "Hemoglobin": "A protein in red blood cells that carries oxygen throughout the body.",
  "Cholesterol": "A waxy substance found in your blood. High levels can increase heart disease risk.",
  "Glucose": "The main type of sugar in the blood and the major source of energy for the body's cells.",
  "Vitamin D": "A nutrient that helps your body absorb calcium and supports the immune system.",
  "White Blood Cell": "Part of the immune system that helps fight off infections."
};
