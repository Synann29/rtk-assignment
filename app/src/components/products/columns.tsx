"use client";

import { ColumnDef } from "@tanstack/react-table";
import type { Product } from "@/types/product";

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: "Product Name",
  },
  {
    accessorKey: "priceOut",
    header: "Price",
    cell: ({ row }) => {
      const price = Number(row.getValue("priceOut"));

      return `$${price.toFixed(2)}`;
    },
  },
  {
    accessorKey: "stockQuantity",
    header: "Stock",
  },
  {
    accessorFn: (row) => row.category?.name ?? "N/A",
    id: "category",
    header: "Category",
  },
  {
    accessorFn: (row) => row.brand?.name ?? "N/A",
    id: "brand",
    header: "Brand",
  },
  {
    accessorKey: "discount",
    header: "Discount",
    cell: ({ row }) => `${row.original.discount}%`,
  },
  {
    accessorKey: "availability",
    header: "Status",
    cell: ({ row }) => {
      const available = row.original.availability;

      return (
        <span
          className={
            available
              ? "text-green-600 font-medium"
              : "text-red-600 font-medium"
          }
        >
          {available ? "Available" : "Unavailable"}
        </span>
      );
    },
  },
];