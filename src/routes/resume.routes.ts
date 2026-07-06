import { Router, Request, Response } from 'express';
import multer from 'multer';
import { AnalysisService } from '../services/analysis.service';

const router = Router();
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 } // 20 MB limit
});

const analysisService = new AnalysisService();

router.post('/analyze', upload.single('resume'), async (req: Request, res: Response): Promise<void> => {
  try {
    const resumeFile = req.file;
    const jobDescription = req.body.job_description;

    if (!resumeFile) {
      res.status(400).json({ error: 'Resume file is required.' });
      return;
    }

    if (!jobDescription) {
      res.status(400).json({ error: 'Job description text is required.' });
      return;
    }

    const result = await analysisService.analyze(resumeFile, jobDescription);
    res.json(result);
  } catch (error: any) {
    console.error('Error during analysis:', error);
    res.status(500).json({ error: error.message || 'Internal server error during analysis.' });
  }
});

export default router;
