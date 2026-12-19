import type { Project } from "@/types/portfolio";

// Replace these dummy entries with your real project links and screenshots when ready.
export const projects: Project[] = [
  {
    id: "customer-churn-prediction",
    title: "Customer Churn Prediction",
    description:
      "An end-to-end classification pipeline predicting telecom customer churn using behavioral metrics, automated preprocessing, and ensemble models evaluated by ROC-AUC.",
    category: "Machine Learning",
    status: "Completed",
    technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    image: "/images/projects/churn-prediction.svg",
    imageAlt: "ROC curve and feature importance chart for Customer Churn Prediction",
    metric: "ROC-AUC 0.91",
    demoUrl: "https://github.com/firnandoo93",
    repoUrl: "https://github.com/firnandoo93",
  },
  {
    id: "ecommerce-sales-insights",
    title: "E-Commerce Sales Insights",
    description:
      "Exploratory data analysis across multi-channel transaction records uncovering seasonal revenue trends, cohort retention patterns, and key conversion drivers.",
    category: "Data Analysis",
    status: "Case Study",
    technologies: ["Python", "SQL", "Pandas", "Looker Studio"],
    image: "/images/projects/ecommerce-insights.svg",
    imageAlt: "Revenue trend and cohort retention dashboard preview",
    metric: "48k+ Orders",
    demoUrl: "https://github.com/firnandoo93",
    repoUrl: "https://github.com/firnandoo93",
  },
  {
    id: "rice-leaf-disease-classifier",
    title: "Rice Leaf Disease Classifier",
    description:
      "Convolutional neural network built with transfer learning (InceptionV3) to classify rice leaf diseases from field imagery with visual interpretability.",
    category: "Deep Learning",
    status: "Completed",
    technologies: ["Python", "TensorFlow", "Keras", "Google Colab"],
    image: "/images/projects/rice-disease.svg",
    imageAlt: "Leaf classification bounding box and heatmap preview",
    metric: "94.2% Val Acc",
    demoUrl: "https://github.com/firnandoo93",
    repoUrl: "https://github.com/firnandoo93",
  },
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
    repoUrl: "https://github.com/firnandoo93",
  },
  {
    id: "climate-emission-analytics",
    title: "Global Climate & Emission Analytics",
    description:
      "Interactive visual analysis exploring historical carbon emission trajectories, renewable transition rates, and socioeconomic correlation factors.",
    category: "Data Analysis",
    status: "Case Study",
    technologies: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    image: "/images/projects/climate-analytics.svg",
    imageAlt: "Time-series emission trajectory visualization",
    metric: "1990–2024",
    demoUrl: "https://github.com/firnandoo93",
    repoUrl: "https://github.com/firnandoo93",
  },
  {
    id: "product-review-sentiment",
    title: "Product Review Sentiment Analysis",
    description:
      "NLP pipeline classifying thousands of customer product reviews into positive, neutral, and negative sentiments using word embeddings and neural networks.",
    category: "Deep Learning",
    status: "Completed",
    technologies: ["Python", "TensorFlow", "Scikit-learn", "Pandas"],
    image: "/images/projects/sentiment-analysis.svg",
    imageAlt: "Sentiment distribution bar chart and confusion matrix preview",
    metric: "F1 0.89",
    repoUrl: "https://github.com/firnandoo93",
  },
];
