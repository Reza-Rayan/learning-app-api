import {Request, Response, NextFunction} from 'express';

export class Controller {
    protected handleError(res: Response, error: unknown, message?: string) {
        console.error('❌ Controller error:', error);
        res.status(500).json({
            message: message || 'Internal server error',
        });
    }

    protected sendResponse(res: Response, data: any, status: number = 200) {
        res.status(status).json(data);
    }
}
