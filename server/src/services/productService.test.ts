import { describe,it,expect,vi } from 'vitest';
import { ProductService } from './productService.js';
import type { ProductProvider, Product } from '../types/product.js';
const fixture: Product[] = [
 {id:1,title:'Blue Shirt',price:20,description:'Cotton clothing',category:'clothing',image:'x'},
 {id:2,title:'Gold Ring',price:50,description:'Jewellery item',category:'jewelery',image:'y'},
 {id:3,title:'Red Shirt',price:25,description:'Linen wear',category:'clothing',image:'z'}
];
function provider(): ProductProvider { return {
 getAll:vi.fn().mockResolvedValue(fixture),
 getById:vi.fn(async(id:number)=>fixture.find(p=>p.id===id)||null),
 getCategories:vi.fn().mockResolvedValue(['clothing','jewelery'])
};}
describe('ProductService',()=>{
 it('filters search text across title, description and category',async()=>{const s=new ProductService(provider());expect((await s.all({search:'shirt'})).map(p=>p.id)).toEqual([1,3]);});
 it('filters category without matching case',async()=>{const s=new ProductService(provider());expect((await s.all({category:'CLOTHING'})).length).toBe(2);});
 it('returns no more than five featured products',async()=>{const s=new ProductService(provider());expect((await s.featured()).length).toBeLessThanOrEqual(5);});
 it('returns null for unknown product',async()=>{const s=new ProductService(provider());expect(await s.byId(999)).toBeNull();});
});
