import { useEffect, useState } from "react";
import { categoryService } from "../services/categoryService";
import type { Category } from "../types/category";

interface CategoryDropdownProps {
  value: number | "";
  onChange: (value: number) => void;
  error?: string;
}

export default function CategoryDropdown({
  value,
  onChange,
  error,
}: CategoryDropdownProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await categoryService.getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  return (
    <div className="form-group">
      <label>Category *</label>

      <select
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        disabled={loading}
      >
        <option value="">
          {loading ? "Loading categories..." : "Select Category"}
        </option>

        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      {error && <small className="field-error">{error}</small>}
    </div>
  );
}