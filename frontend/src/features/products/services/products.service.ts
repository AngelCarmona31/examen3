import { api } from '../../../conf/Api';
import type { ProductsResponse } from '../types';

export const getProducts = async (page: number, limit: number): Promise<ProductsResponse | null> => {
  try{
  const data  = await api.get<ProductsResponse>('/products', {params: { page, limit }});
   if (data.status === 200) {
      return data.data;
    }
    return null;
  } catch (error) {
    console.log('internal server error' + error);
    return null;
  }
};

