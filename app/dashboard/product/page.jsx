"use client";
import ProductAdmin from "../../../src/pages/ProductAdmin";
import AdminPermision from "../../../src/layouts/AdminPermision";

export default function Page() {
  return (
    <AdminPermision>
      <ProductAdmin />
    </AdminPermision>
  );
}

