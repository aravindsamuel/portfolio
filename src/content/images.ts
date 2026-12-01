import type { StaticImageData } from "next/image";
import type { CompanyLogo } from "./experience";
import type { ImageKey } from "./projects";

import portrait from "@/assets/portrait.jpg";
import accounting from "@/assets/projects/accounting.jpg";
import qrCertificates from "@/assets/projects/qr-certificates.jpg";
import weddingRsvp from "@/assets/projects/wedding-rsvp.jpg";
import adminDashboard from "@/assets/projects/admin-dashboard.png";
import coffeeMachine from "@/assets/projects/coffee-machine-figma-editor.png";
import ecommerce from "@/assets/projects/ecommerce.png";
import incomeExpenseTracker from "@/assets/projects/income-expense-tracker.png";
import indoItalianRestaurant from "@/assets/projects/indo-italian-restaurant.png";
import investmentCalculator from "@/assets/projects/investment-calculator.png";
import projectManager from "@/assets/projects/project-manager.png";
import speechRecognition from "@/assets/projects/speech-recognition.png";
import ticTacToe from "@/assets/projects/tic-tac-toe.png";
import knothost from "@/assets/companies/knothost.png";
import tekplay from "@/assets/companies/tekplay.png";
import valleypoint from "@/assets/companies/valleypoint.png";

/** Kept separate from content modules so plain Node scripts can read the content. */
export const portraitImage = portrait;

export const projectImages: Record<ImageKey, StaticImageData> = {
  accounting,
  "qr-certificates": qrCertificates,
  "wedding-rsvp": weddingRsvp,
  "admin-dashboard": adminDashboard,
  "coffee-machine": coffeeMachine,
  ecommerce,
  "income-expense-tracker": incomeExpenseTracker,
  "indo-italian-restaurant": indoItalianRestaurant,
  "investment-calculator": investmentCalculator,
  "project-manager": projectManager,
  "speech-recognition": speechRecognition,
  "tic-tac-toe": ticTacToe,
};

export const companyLogos: Record<CompanyLogo, StaticImageData> = {
  knothost,
  valleypoint,
  tekplay,
};
