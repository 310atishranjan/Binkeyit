"use client";
import CategoryPage from "../../../src/pages/CategoryPage";
import AdminPermision from "../../../src/layouts/AdminPermision";

export default function Page() {
  return (
    <AdminPermision>
      <CategoryPage />
    </AdminPermision>
  );
}

