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
    imageAlt: "Regression scatter plot and residual band preview for house prices",
    metric: "R² 0.77 · MAE $20.8k",
    demoUrl: "#demos",
    repoUrl: "https://github.com/firnandoo93/Portfolio-website",
  },
  {
    id: "rice-leaf-disease-classifier",
    title: "Rice Disease Classification (InceptionV3)",
    description:
      "Undergraduate thesis developing a Computer Vision model to classify rice diseases from leaf images using a pre-trained InceptionV3 architecture (TensorFlow/Keras).",
    category: "Deep Learning",
    status: "Completed",
    technologies: ["Python", "TensorFlow", "Keras", "Google Colab"],
    image: "/images/projects/rice-disease.svg",
    imageAlt: "Leaf classification sample and Grad-CAM style attention preview",
    metric: "99.53% Accuracy",
    repoUrl: "https://github.com/firnandoo93/PaddyClassification",
  },
];
