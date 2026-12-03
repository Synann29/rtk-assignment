"use client";

import { DataTable } from "@/components/products/data-table";
import { columns } from "@/components/products/columns";
import { useGetProductsQuery } from "@/lib/redux/services/productApi";
import { Button } from "@/components/ui/button";

export default function ProductsPage() {
  const {
    data: products,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetProductsQuery();

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading products...</p>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-red-500">
          Failed to load products.
        </p>

        <pre className="max-w-xl overflow-auto text-xs">
          {JSON.stringify(error, null, 2)}
        </pre>

        <Button onClick={() => refetch()}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <main className="container mx-auto space-y-6 py-10">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Product Management
          </h1>

          <p className="text-muted-foreground">
            Manage and view all products.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "Refreshing..." : "Refresh"}
        </Button>
      </div>

      {/* Products Data Table */}
      <DataTable
        columns={columns}
        data={products ?? []}
      />
    </main>
  );
}