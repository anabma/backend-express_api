import { Request, Response } from "express";
import path from "node:path"
import { readFile, writeFile } from "node:fs";


//Read One (get the whole price file as an object, probably not getting used at all)
export const getPricesFile = async (req: Request, res: Response) => {
    const filePath = path.join(__dirname, "../config/prices.json");

    readFile(filePath, "utf-8", (readError, file) => {
        if (readError) {
            console.error(readError);
            res.status(500).json({ data: 'Error reading prices file' });
            return;
        }
        try {
            const data = JSON.parse(file);
            res.status(200).json({ data: data })
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in prices file" })
        }
    })
}
//Read Many (get all current price plans as an array)
export const getPlans = async (req: Request, res: Response) => {
    const filePath = path.join(__dirname, "../config/prices.json");

    readFile(filePath, "utf-8", (readError, file) => {
        if (readError) {
            console.error(readError);
            res.status(500).json({ data: 'Error reading prices file' });
            return;
        }
        try {
            const data = JSON.parse(file);
            const currentPrices = Object.keys(data);
            res.status(200).json({ data: currentPrices })
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in prices file" })
        }
    })
}
//Read One (get monthly price for a specific plan)
export const getPlanPrice = async (req: Request, res: Response) => {
    //slots är optional, utan slots visas priset för 1 slot som default
    const { plan, slots } = req.params;
    const filePath = path.join(__dirname, "../config/prices.json");

    readFile(filePath, "utf-8", (readError, file) => {
        if (readError) {
            console.error(readError);
            res.status(500).json({ data: 'Error reading prices file' });
            return;
        }
        try {
            const data = JSON.parse(file);
            if (!(plan in data)) {
                res.status(404).json({ data: `Plan ${plan} not found` });
                return;
            }
            res.status(200).json({ data: (slots ? (data[plan] * Number(slots)).toString() : data[plan]).toString() })
        } catch (parseError) {
            console.error(parseError);
            res.status(500).json({ data: "Invalid JSON format in prices file" })
        }
    })
}
//Update One (update price for specific plan)
export const updatePlanPrice = async (req: Request, res: Response) => {
    const { plan } = req.params;
    const { newPrice } = req.body;
    const filePath = path.join(__dirname, "../config/prices.json");

    readFile(filePath, "utf-8", (readError, file) => {
        if (readError) {
            console.error(readError);
            res.status(500).json({ data: 'Error reading prices file' });
            return;
        }
        try {
            const data = JSON.parse(file);
            if (!(plan in data)) {
                res.status(404).json({ data: `Plan ${plan} not found` });
                return;
            }
            const updatedData = { ...data, [plan]: newPrice };
            writeFile(filePath, JSON.stringify(updatedData), (error) => {
                if (error) {
                    console.error(error);
                    res.status(500).json({ data: 'Error writing prices file' });
                    return;
                }
                res.status(200).json({ data: updatedData })
            });
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in prices file" })
        }
    })
}
//Create one (create a new plan in prices file)
export const addPlan = async (req: Request, res: Response) => {
    const { plan, price } = req.body;
    const filePath = path.join(__dirname, "../config/prices.json");

    readFile(filePath, "utf-8", (readError, file) => {
        if (readError) {
            console.error(readError);
            res.status(500).json({ data: 'Error reading prices file' });
            return;
        }
        try {
            const data = JSON.parse(file);
            if (plan in data) {
                res.status(409).json({ data: `Plan ${plan} already exists!` });
                return;
            }
            const updatedData = { ...data, [plan]: price };
            writeFile(filePath, JSON.stringify(updatedData), (error) => {
                if (error) {
                    console.error(error);
                    res.status(500).json({ data: 'Error writing prices file' });
                    return;
                }
                res.status(200).json({ data: updatedData })
            });
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in prices file" })
        }
    })
}
//Delete one (remove a plan from prices file)
export const removePlan = async (req: Request, res: Response) => {
    const { plan } = req.params;
    const filePath = path.join(__dirname, "../config/prices.json");

    readFile(filePath, "utf-8", (readError, file) => {
        if (readError) {
            console.error(readError);
            res.status(500).json({ data: 'Error reading prices file' });
            return;
        }
        try {
            const data = JSON.parse(file);
            if (!(plan in data)) {
                res.status(404).json({ data: `Plan ${plan} not found` });
                return;
            }
            delete data[plan];
            writeFile(filePath, JSON.stringify(data), (error) => {
                if (error) {
                    console.error(error);
                    res.status(500).json({ data: 'Error writing prices file' });
                    return;
                }
                res.status(200).json({ data: "Plan removed successfully" })
            });
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in prices file" })
        }
    })
}