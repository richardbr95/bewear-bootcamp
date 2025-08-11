import { useQuery } from "@tanstack/react-query";

import { getShippingAddresses } from "@/actions/get-shipping-addresses";
import { shippingAddressTable } from "@/db/schema";

export const GET_SHIPPING_ADDRESSES_QUERY_KEY = ["shipping-addresses"] as const;

export const getShippingAddressesQueryKey = () =>
  GET_SHIPPING_ADDRESSES_QUERY_KEY;

export const useShippingAddresses = (params?: {
  initialData?: (typeof shippingAddressTable.$inferSelect)[];
}) => {
  return useQuery({
    queryKey: getShippingAddressesQueryKey(),
    queryFn: () => getShippingAddresses(),
    initialData: params?.initialData,
  });
};
