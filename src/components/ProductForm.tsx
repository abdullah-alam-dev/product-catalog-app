"use client";

import { Formik, Field, Form, ErrorMessage, FormikHelpers } from "formik";
import type { Product } from "@/types/product";
import { productSchema } from "@/validation/productSchema";

interface ProductFormValues {
  title: string;
  price: string;
  description: string;
  image: string;
}

interface ProductFormProps {
  onSubmit: (product: Omit<Product, "id">) => void;
  onCancel: () => void;
}

const initialValues: ProductFormValues = {
  title: "",
  price: "",
  description: "",
  image: "",
};

export default function ProductForm({ onSubmit, onCancel }: ProductFormProps) {
  const handleSubmit = (
    values: ProductFormValues,
    actions: FormikHelpers<ProductFormValues>,
  ) => {
    onSubmit({
      title: values.title.trim(),
      price: Number(values.price),
      description: values.description.trim(),
      image: values.image.trim(),
    });
    actions.resetForm();
    actions.setSubmitting(false);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={productSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="product-form">
          <label htmlFor="title">Title</label>
          <Field id="title" name="title" type="text" placeholder="Product name" />
          <ErrorMessage component="p" className="field-error" name="title" />

          <label htmlFor="price">Price</label>
          <Field id="price" name="price" type="text" placeholder="29.99" />
          <ErrorMessage component="p" className="field-error" name="price" />

          <label htmlFor="description">Description</label>
          <Field
            as="textarea"
            id="description"
            name="description"
            rows={5}
            placeholder="Short product description"
          />
          <ErrorMessage component="p" className="field-error" name="description" />

          <label htmlFor="image">Image URL</label>
          <Field id="image" name="image" type="text" placeholder="https://example.com/image.jpg" />
          <ErrorMessage component="p" className="field-error" name="image" />

          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={onCancel}>
              Cancel
            </button>
            <button className="primary-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Add Product"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
