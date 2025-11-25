import * as fs from 'fs';
import * as path from 'path';

export class JsonDB {
  private fullPath: string;

  constructor(private relativePath: string) {
    
    this.fullPath = path.join(process.cwd(), relativePath);
    this.ensureFile();
  }

  private ensureFile() {
    const dir = path.dirname(this.fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.fullPath)) {
      fs.writeFileSync(this.fullPath, JSON.stringify([]));
    }
  }

  private readFile(): any[] {
    const raw = fs.readFileSync(this.fullPath, 'utf-8');
    try {
      return JSON.parse(raw);
    } catch (e) {
      
      fs.writeFileSync(this.fullPath, JSON.stringify([]));
      return [];
    }
  }

  private writeFile(data: any[]) {
    fs.writeFileSync(this.fullPath, JSON.stringify(data, null, 2), 'utf-8');
  }

  findAll() {
    return this.readFile();
  }

  findOne(id: number) {
    return this.readFile().find(item => item.id === id) || null;
  }

  create(obj: any) {
    const data = this.readFile();
    const last = data.length ? data[data.length - 1].id : 0;
    obj.id = last + 1;
    data.push(obj);
    this.writeFile(data);
    return obj;
  }

  update(id: number, partial: any) {
    const data = this.readFile();
    const idx = data.findIndex(i => i.id === id);
    if (idx === -1) return null;
    data[idx] = { ...data[idx], ...partial, id };
    this.writeFile(data);
    return data[idx];
  }

  remove(id: number) {
    const data = this.readFile();
    const filtered = data.filter(i => i.id !== id);
    this.writeFile(filtered);
    return { deleted: data.length !== filtered.length };
  }
}
