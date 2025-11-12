import { Category } from './category';
import { Food } from './food';
import { Tag } from './tag';

export interface Pet {
  id?: number;
  category?: Category;
  name: string;
  photoUrls: string[];
  food?: Food[];
  tags?: Tag[];
  status?: Pet.StatusEnum;
}

export namespace Pet {
  export type StatusEnum = 'available' | 'pending' | 'sold';
  export const StatusEnum = {
    Available: 'available' as StatusEnum,
    Pending: 'pending' as StatusEnum,
    Sold: 'sold' as StatusEnum
  };
}

