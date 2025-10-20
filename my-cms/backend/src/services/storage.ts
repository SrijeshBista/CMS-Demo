import fs from 'fs';
import path from 'path';

class StorageService {
    private storagePath: string;

    constructor(storagePath: string) {
        this.storagePath = storagePath;
        this.initializeStorage();
    }

    private initializeStorage() {
        if (!fs.existsSync(this.storagePath)) {
            fs.mkdirSync(this.storagePath, { recursive: true });
        }
    }

    public uploadFile(file: Express.Multer.File): string {
        const filePath = path.join(this.storagePath, file.originalname);
        fs.writeFileSync(filePath, file.buffer);
        return filePath;
    }

    public deleteFile(fileName: string): boolean {
        const filePath = path.join(this.storagePath, fileName);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            return true;
        }
        return false;
    }

    public listFiles(): string[] {
        return fs.readdirSync(this.storagePath);
    }
}

export default StorageService;