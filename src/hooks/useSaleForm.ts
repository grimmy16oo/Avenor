import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

export const saleSchema = z.object({
  customer: z.string().min(2, 'Enter a customer name'),
  amount: z.string().min(1, 'Enter an amount').refine((value) => Number(value) > 0, 'Amount must be greater than zero'),
});

export type SaleFormValues = z.infer<typeof saleSchema>;

export function useSaleForm() {
  return useForm<SaleFormValues>({ resolver: zodResolver(saleSchema), defaultValues: { customer: '', amount: '' } });
}
