import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product, ProductResponse } from "@/types/product";

export const productApi = createApi({
  reducerPath: "productApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://ishop.cheat.casa/api/v1/",
  }),

  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      async queryFn(_arg, _api, _extraOptions, baseQuery) {
        const firstResult = await baseQuery({
          url: "products",
          params: { page: 0, size: 12 },
        });

        if (firstResult.error) {
          return { error: firstResult.error };
        }

        const firstPage = firstResult.data as ProductResponse;
        const allProducts = [...firstPage.content];

        for (let page = 1; page < firstPage.totalPages; page += 1) {
          const result = await baseQuery({
            url: "products",
            params: { page, size: firstPage.size },
          });

          if (result.error) {
            return { error: result.error };
          }

          const pageData = result.data as ProductResponse;
          allProducts.push(...pageData.content);
        }

        return { data: allProducts };
      },
    }),
  }),
});

// Export the automatically generated hook
export const { useGetProductsQuery } = productApi;