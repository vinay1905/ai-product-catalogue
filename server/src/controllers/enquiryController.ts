import type { Request,Response,NextFunction } from 'express';
import { z } from 'zod';
import type { EnquiryService } from '../services/enquiryService.js';
const schema=z.object({productId:z.number().int().positive(),name:z.string().trim().min(2).max(80),email:z.string().trim().email().max(254),message:z.string().trim().min(10).max(1000)});
export class EnquiryController {
 constructor(private readonly service:EnquiryService){}
 submit=async(req:Request,res:Response,next:NextFunction)=>{
  try { const parsed=schema.safeParse(req.body); if(!parsed.success)return res.status(400).json({error:'Invalid enquiry details',details:parsed.error.flatten().fieldErrors});
   const saved=await this.service.submit(parsed.data); if(!saved)return res.status(404).json({error:'Product not found'});
   return res.status(202).json({message:'Thank you. Your enquiry has been received.',enquiryId:saved.id,createdAt:saved.createdAt});
  } catch(error){next(error);}
 };
}
