"use client";
import UploadProduct from "../../../src/pages/UploadProduct";
import AdminPermision from "../../../src/layouts/AdminPermision";

export default function Page() {
  return (
    <AdminPermision>
      <UploadProduct />
    </AdminPermision>
  );
}

