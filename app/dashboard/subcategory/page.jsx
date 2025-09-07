"use client";
import SubCategoryPage from "../../../src/pages/SubCategoryPage";
import AdminPermision from "../../../src/layouts/AdminPermision";

export default function Page() {
  return (
    <AdminPermision>
      <SubCategoryPage />
    </AdminPermision>
  );
}

