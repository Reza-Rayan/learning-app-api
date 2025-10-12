import {Request, Response, NextFunction} from "express";

export const responseTransformer = (req: Request, res: Response, next: NextFunction) => {
    const originalJson = res.json.bind(res);

    res.json = (data: any) => {
        if (data && data.data) {
            return originalJson(data);
        }

        return originalJson({data});
    };

    next();
};
