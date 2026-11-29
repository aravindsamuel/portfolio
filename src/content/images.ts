import type { StaticImageData } from "next/image";
import type { ImageKey } from "./projects";

import portrait from "@/assets/portrait.jpg";
import adminDashboard from "@/assets/projects/admin-dashboard.png";
import ecommerce from "@/assets/projects/ecommerce.png";
import incomeExpenseTracker from "@/assets/projects/income-expense-tracker.png";
import indoItalianRestaurant from "@/assets/projects/indo-italian-restaurant.png";
import investmentCalculator from "@/assets/projects/investment-calculator.png";
import projectManager from "@/assets/projects/project-manager.png";
import speechRecognition from "@/assets/projects/speech-recognition.png";
import ticTacToe from "@/assets/projects/tic-tac-toe.png";

/** Kept separate from content modules so plain Node scripts can read the content. */
export const portraitImage = portrait;

export const projectImages: Record<ImageKey, StaticImageData> = {
  "admin-dashboard": adminDashboard,
  ecommerce,
  "income-expense-tracker": incomeExpenseTracker,
  "indo-italian-restaurant": indoItalianRestaurant,
  "investment-calculator": investmentCalculator,
  "project-manager": projectManager,
  "speech-recognition": speechRecognition,
  "tic-tac-toe": ticTacToe,
};
