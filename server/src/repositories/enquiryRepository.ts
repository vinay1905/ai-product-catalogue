import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
export interface EnquiryRecord { id:string; productId:number; productTitle:string; name:string; email:string; message:string; createdAt:string; status:'NEW' }
export interface EnquiryRepository {
 create(input:Omit<EnquiryRecord,'id'|'createdAt'|'status'>):Promise<EnquiryRecord>;
 list():Promise<EnquiryRecord[]>;
}
/** Local PoC persistence. Replace with a database repository for production workloads. */
export class JsonEnquiryRepository implements EnquiryRepository {
 constructor(private readonly filePath=path.resolve(process.cwd(),'data/enquiries.json')) {}
 private async readAll():Promise<EnquiryRecord[]> {
  try { const data:unknown=JSON.parse(await readFile(this.filePath,'utf8')); return Array.isArray(data)?data as EnquiryRecord[]:[]; }
  catch(error) { if((error as NodeJS.ErrnoException).code==='ENOENT') return []; throw error; }
 }
 async create(input:Omit<EnquiryRecord,'id'|'createdAt'|'status'>):Promise<EnquiryRecord> {
  const records=await this.readAll();
  const record:EnquiryRecord={...input,id:`ENQ-${randomUUID()}`,createdAt:new Date().toISOString(),status:'NEW'};
  records.push(record); await mkdir(path.dirname(this.filePath),{recursive:true});
  const temp=`${this.filePath}.tmp`; await writeFile(temp,`${JSON.stringify(records,null,2)}\n`,'utf8'); await rename(temp,this.filePath); return record;
 }
 list(){return this.readAll();}
}
