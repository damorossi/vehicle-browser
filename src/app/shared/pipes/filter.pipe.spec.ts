import { FilterPipe } from './filter.pipe';
import { Brand } from '../../core/models/brand.model';

const mockBrands: Brand[] = [
  { Make_ID: 1, Make_Name: 'Toyota' },
  { Make_ID: 2, Make_Name: 'Ford' },
  { Make_ID: 3, Make_Name: 'Honda' },
];

describe('FilterPipe', () => {
  let pipe: FilterPipe;

  beforeEach(() => {
    pipe = new FilterPipe();
  });

  it('should return all items when searchTerm is empty', () => {
    expect(pipe.transform(mockBrands, '', 'Make_Name')).toEqual(mockBrands);
  });

  it('should return all items when items is falsy', () => {
    expect(pipe.transform(null as any, 'ford', 'Make_Name')).toBeFalsy();
  });

  it('should filter items that match the searchTerm', () => {
    const result = pipe.transform(mockBrands, 'ford', 'Make_Name');
    expect(result.length).toBe(1);
    expect(result[0].Make_Name).toBe('Ford');
  });

  it('should be case-insensitive', () => {
    const result = pipe.transform(mockBrands, 'TOYOTA', 'Make_Name');
    expect(result.length).toBe(1);
    expect(result[0].Make_Name).toBe('Toyota');
  });

  it('should return multiple matches', () => {
    const result = pipe.transform(mockBrands, 'o', 'Make_Name');
    // Toyota, Ford y Honda contienen 'o'
    expect(result.length).toBe(3);
  });

  it('should return empty array when no items match', () => {
    const result = pipe.transform(mockBrands, 'BMW', 'Make_Name');
    expect(result.length).toBe(0);
  });
});
