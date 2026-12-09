import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config.js';
import { FakeStoreProvider } from './providers/fakeStoreProvider.js';
import { ProductService } from './services/productService.js';
import { ConfigurableEmailService } from './services/emailService.js';
import { EnquiryService } from './services/enquiryService.js';
import { JsonEnquiryRepository } from './repositories/enquiryRepository.js';
import { ProductController } from './controllers/productController.js';
import { EnquiryController } from './controllers/enquiryController.js';
import { productRoutes } from './routes/productRoutes.js';
import { enquiryRoutes } from './routes/enquiryRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
export function createApp(){
 const app=express(); app.use(helmet()); app.use(cors({origin:config.clientOrigin})); app.use(express.json({limit:'20kb'}));
 app.get('/',(_req,res)=>res.json({message:'AI Product Catalogue API',status:'Running',health:'/api/health'}));
 app.get('/api/health',(_req,res)=>res.json({status:'ok'}));
 const products=new ProductService(new FakeStoreProvider()); const email=new ConfigurableEmailService();
 const enquiryRepository=new JsonEnquiryRepository(); const enquiryService=new EnquiryService(products,enquiryRepository,email);
 app.use('/api/products',productRoutes(new ProductController(products)));
 app.use('/api/enquiries',rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:true,legacyHeaders:false}),enquiryRoutes(new EnquiryController(enquiryService)));
 // Local assessment inspection endpoint; add admin authentication before public deployment.
 app.get('/api/enquiries',async(_req,res,next)=>{try{res.json(await enquiryRepository.list());}catch(error){next(error);}});
 app.use(errorHandler); return app;
}
