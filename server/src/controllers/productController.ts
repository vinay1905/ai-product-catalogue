import type { Request, Response, NextFunction } from 'express';
import { ProductService } from '../services/productService.js';
export class ProductController {
  constructor(private service: ProductService) {}
  featured = async (_req: Request,res: Response,next: NextFunction) => { try { res.json(await this.service.featured()); } catch(e){next(e);} };
  list = async (req: Request,res: Response,next: NextFunction) => { try {
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    res.json(await this.service.all({search,category}));
  } catch(e){next(e);} };
  categories = async (_req: Request,res: Response,next: NextFunction) => { try {res.json(await this.service.categories());}catch(e){next(e);} };
  byCategory = async (req: Request,res: Response,next: NextFunction) => { try {res.json(await this.service.all({category:req.params.category}));}catch(e){next(e);} };
  byId = async (req: Request,res: Response,next: NextFunction) => { try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) return res.status(400).json({error:'Invalid product ID'});
    const product = await this.service.byId(id);
    if (!product || !product.id) return res.status(404).json({error:'Product not found'});
    res.json(product);
  } catch(e){next(e);} };
}
