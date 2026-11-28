import * as Yup from "yup";
import { CATEGORIES, type Category } from "@/types/product";

export const LIMITS = {
  titleMin: 3,
  titleMax: 60,
  descriptionMin: 10,
  descriptionMax: 500,
  priceMax: 100_000,
} as const;

/** Shape of the form state. Inputs hold strings; they are converted on submit. */
export interface ProductFormValues {
  title: string;
  price: string;
  category: Category | "";
  description: string;
  image: string;
}

const hasAtMostTwoDecimals = (value: number | undefined) =>
  value === undefined || Math.abs(value * 100 - Math.round(value * 100)) < 1e-6;

export const productSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Title is required")
    .min(LIMITS.titleMin, `Title must be at least ${LIMITS.titleMin} characters`)
    .max(LIMITS.titleMax, `Title cannot exceed ${LIMITS.titleMax} characters`),
  price: Yup.number()
    // Treat an empty input as "missing" rather than "not a number".
    .transform((value, originalValue) => (String(originalValue).trim() === "" ? undefined : value))
    .typeError("Price must be a number")
    .required("Price is required")
    .moreThan(0, "Price must be greater than zero")
    .max(LIMITS.priceMax, "Price cannot exceed $100,000")
    .test("two-decimals", "Use at most two decimal places", hasAtMostTwoDecimals),
  category: Yup.mixed<Category>()
    .oneOf([...CATEGORIES], "Choose a category")
    .required("Choose a category"),
  description: Yup.string()
    .trim()
    .required("Description is required")
    .min(LIMITS.descriptionMin, `Description must be at least ${LIMITS.descriptionMin} characters`)
    .max(LIMITS.descriptionMax, `Description cannot exceed ${LIMITS.descriptionMax} characters`),
  image: Yup.string()
    .trim()
    .required("Image URL is required")
    .url("Enter a valid URL")
    .matches(/^https?:\/\//i, "Image URL must start with http:// or https://"),
});

/** Synchronous check used by the live preview to decide whether to load the image. */
export const isLikelyImageUrl = (value: string) => {
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};
