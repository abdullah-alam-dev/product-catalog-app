import * as Yup from "yup";

export const productSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(60, "Title cannot exceed 60 characters"),
  price: Yup.number()
    .typeError("Price must be a number")
    .moreThan(0, "Price must be greater than zero")
    .required("Price is required"),
  description: Yup.string()
    .trim()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description cannot exceed 500 characters"),
  image: Yup.string()
    .trim()
    .required("Image URL is required")
    .url("Enter a valid image URL"),
});
