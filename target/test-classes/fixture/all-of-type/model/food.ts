import { Color } from './color';
import { Nutrient } from './nutrient';
import { DogFood } from './dogFood';
import { CatFood } from './catFood';

export type Food = Nutrient & Color;
