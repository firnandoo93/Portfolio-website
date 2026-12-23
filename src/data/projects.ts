import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "house-price-valuation-model",
    title: "House Price Valuation Model",
    description:
      "End-to-end RandomForest regression pipeline built on Kaggle House Prices with quality gate validation, standalone joblib serving, and live FastAPI inference.",
    category: "Machine Learning",
    status: "Completed",
    technologies: ["Python", "Scikit-learn", "FastAPI", "Pandas"],
    image: "/images/projects/house-price.svg",
    imageAlt: "Regression scatter plot with confidence band comparing predicted and actual house prices",
    metric: "R² 0.77 · MAE $20.8k",
    stats: [
      { label: "R² Score", value: "0.77" },
      { label: "MAE", value: "$20.8k" },
      { label: "Model", value: "RandomForest" },
    ],
    demoUrl: "#demos",
    repoUrl:
      "https://github.com/firnandoo93/Portfolio-website/tree/main/ml-api",
  },
  {
    id: "rice-leaf-disease-classifier",
    title: "Rice Disease Classification",
    description:
      "Undergraduate Computer Vision thesis classifying rice diseases from leaf images using a pre-trained InceptionV3 architecture (TensorFlow/Keras).",
    category: "Deep Learning",
    status: "Completed",
    technologies: ["Python", "TensorFlow", "Keras", "Google Colab"],
    image: "/images/projects/rice-disease.svg",
    imageAlt: "Rice leaf input sample alongside Grad-CAM style attention visualization",
    metric: "99.53% Accuracy",
    stats: [
      { label: "Accuracy", value: "99.53%" },
      { label: "Arch", value: "InceptionV3" },
      { label: "Type", value: "Thesis" },
    ],
    repoUrl: "https://github.com/firnandoo93/PaddyClassification",
  },
];
