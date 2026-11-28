"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Form, Formik, useField, useFormikContext, type FormikHelpers } from "formik";
import { useEffect, useRef, type ReactNode } from "react";
import SafeImage from "@/components/ui/SafeImage";
import { ImageIcon, SparklesIcon } from "@/components/ui/Icons";
import { SAMPLE_IMAGE_URLS } from "@/data/sampleProducts";
import { formatPrice } from "@/lib/format";
import { CATEGORIES, type Product, type ProductInput } from "@/types/product";
import {
  isLikelyImageUrl,
  LIMITS,
  productSchema,
  type ProductFormValues,
} from "@/validation/productSchema";

interface ProductFormProps {
  /** When provided the form edits this product, otherwise it creates a new one. */
  product?: Product | null;
  onSubmit: (input: ProductInput) => void;
  onCancel: () => void;
}

const FIELD_ORDER: (keyof ProductFormValues)[] = ["title", "price", "category", "image", "description"];

const toFormValues = (product?: Product | null): ProductFormValues => ({
  title: product?.title ?? "",
  price: product ? String(product.price) : "",
  category: product?.category ?? "",
  description: product?.description ?? "",
  image: product?.image ?? "",
});

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const isEditing = Boolean(product);

  const handleSubmit = (values: ProductFormValues, helpers: FormikHelpers<ProductFormValues>) => {
    onSubmit({
      title: values.title.trim(),
      price: Math.round(Number(values.price) * 100) / 100,
      category: values.category as ProductInput["category"],
      description: values.description.trim(),
      image: values.image.trim(),
    });
    helpers.setSubmitting(false);
  };

  return (
    <Formik<ProductFormValues>
      initialValues={toFormValues(product)}
      validationSchema={productSchema}
      onSubmit={handleSubmit}
    >
      {({ values, dirty, isSubmitting, setFieldValue, setFieldTouched }) => (
        <Form className="product-form" noValidate>
          <FocusFirstError />
          <div className="form-layout">
            <div className="form-fields">
              <FormField
                name="title"
                label="Title"
                placeholder="e.g. Aurora Wireless Headphones"
                maxCount={LIMITS.titleMax}
                autoComplete="off"
                data-autofocus
              />

              <div className="form-row">
                <FormField
                  name="price"
                  label="Price"
                  placeholder="29.99"
                  inputMode="decimal"
                  prefix="$"
                  autoComplete="off"
                />
                <FormField name="category" label="Category" as="select">
                  <option value="" disabled>
                    Select a category
                  </option>
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </FormField>
              </div>

              <FormField
                name="image"
                label="Image URL"
                placeholder="https://images.unsplash.com/..."
                inputMode="url"
                autoComplete="off"
                hint="Paste a direct link to a JPG, PNG or WebP image."
                labelAction={
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => {
                      const index = SAMPLE_IMAGE_URLS.indexOf(values.image);
                      const next = SAMPLE_IMAGE_URLS[(index + 1) % SAMPLE_IMAGE_URLS.length];
                      void setFieldValue("image", next);
                      void setFieldTouched("image", true, false);
                    }}
                  >
                    <SparklesIcon size={14} />
                    Use a sample image
                  </button>
                }
              />

              <FormField
                name="description"
                label="Description"
                as="textarea"
                rows={4}
                placeholder="What makes this product special?"
                maxCount={LIMITS.descriptionMax}
              />
            </div>

            <ProductPreview values={values} />
          </div>

          <div className="form-actions">
            <button className="button button--ghost" type="button" onClick={onCancel}>
              Cancel
            </button>
            <button
              className="button button--primary"
              type="submit"
              disabled={isSubmitting || (isEditing && !dirty)}
            >
              {isEditing ? "Save changes" : "Add product"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}

type FieldProps = {
  name: keyof ProductFormValues;
  label: string;
  hint?: string;
  prefix?: string;
  maxCount?: number;
  labelAction?: ReactNode;
  as?: "input" | "textarea" | "select";
  children?: ReactNode;
  placeholder?: string;
  inputMode?: "text" | "decimal" | "url";
  autoComplete?: string;
  rows?: number;
  "data-autofocus"?: boolean;
};

function FormField({
  name,
  label,
  hint,
  prefix,
  maxCount,
  labelAction,
  as = "input",
  children,
  ...inputProps
}: FieldProps) {
  const [field, meta] = useField<string>(name);
  const error = meta.touched && meta.error ? meta.error : undefined;
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ");
  const length = String(field.value ?? "").length;

  const controlProps = {
    id: name,
    ...field,
    ...inputProps,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    className: "input",
  };

  return (
    <div className={`form-field${error ? " form-field--error" : ""}`}>
      <div className="form-label-row">
        <label htmlFor={name}>{label}</label>
        {labelAction}
        {maxCount ? (
          <span className={`char-count${length > maxCount ? " char-count--over" : ""}`} aria-hidden="true">
            {length}/{maxCount}
          </span>
        ) : null}
      </div>

      <div className={`input-shell${prefix ? " input-shell--prefixed" : ""}`}>
        {prefix ? (
          <span className="input-prefix" aria-hidden="true">
            {prefix}
          </span>
        ) : null}
        {as === "textarea" ? (
          <textarea {...controlProps} />
        ) : as === "select" ? (
          <select {...controlProps}>{children}</select>
        ) : (
          <input type="text" {...controlProps} />
        )}
      </div>

      {hint ? (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      ) : null}

      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="error"
            id={errorId}
            className="field-error"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ProductPreview({ values }: { values: ProductFormValues }) {
  const hasImage = isLikelyImageUrl(values.image);
  const price = Number(values.price);

  return (
    <aside className="form-preview" aria-label="Live preview">
      <p className="form-preview-label">Live preview</p>
      <div className="preview-card">
        <div className="preview-media">
          {hasImage ? (
            <SafeImage
              key={values.image}
              src={values.image.trim()}
              alt="Preview of the product image"
              fill
              sizes="320px"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div className="preview-empty">
              <ImageIcon size={28} />
              <span>Image preview appears here</span>
            </div>
          )}
          {values.category ? <span className="chip chip--floating">{values.category}</span> : null}
        </div>
        <div className="preview-body">
          <p className="preview-title">{values.title.trim() || "Product title"}</p>
          <p className="preview-price">
            {Number.isFinite(price) && price > 0 ? formatPrice(price) : "$0.00"}
          </p>
          <p className="preview-description">
            {values.description.trim() || "Your description will show up here."}
          </p>
        </div>
      </div>
    </aside>
  );
}

/** After a failed submit, move focus to the first invalid field. */
function FocusFirstError() {
  const { errors, isSubmitting, submitCount } = useFormikContext<ProductFormValues>();
  const handledSubmit = useRef(0);

  useEffect(() => {
    if (isSubmitting || submitCount === handledSubmit.current) return;
    handledSubmit.current = submitCount;
    const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
    if (firstInvalid) document.getElementById(firstInvalid)?.focus();
  }, [errors, isSubmitting, submitCount]);

  return null;
}
