import type { ProductService } from './productService.js';
import type { EmailService } from './emailService.js';
import type { EnquiryRepository } from '../repositories/enquiryRepository.js';
export interface SubmitEnquiryInput { productId:number; name:string; email:string; message:string }
export class EnquiryService {
 constructor(private readonly products:ProductService,private readonly repository:EnquiryRepository,private readonly email:EmailService){}
 async submit(input:SubmitEnquiryInput){
  const product=await this.products.byId(input.productId); if(!product||!product.id)return null;
  const saved=await this.repository.create({...input,productTitle:product.title});
  try { await this.email.sendEnquiry({...input,productTitle:product.title}); }
  catch(error) { console.error(`Enquiry ${saved.id} saved, but email delivery failed:`,error); }
  return saved;
 }
}
