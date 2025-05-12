import { Request, Response } from "express";
import path from "node:path"
import { readFile, writeFile } from "node:fs";

interface Section {
    id: string,
    title: string,
    text: string
}

//Read One (get the whole content file as an object)
export const getConfig = async (req: Request, res: Response) => {
    const filePath = path.join(__dirname, "../config/pageContent.json")

    readFile(filePath, "utf-8", (error, file) => {
        if (error) {
            console.error(error);
            return res.status(500).json({ data: 'Error reading content file' });
        }
        try {
            const data = JSON.parse(file);
            res.status(200).json({ data: data })
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in content file" })
        }
    })
}
//Read Many Pages (get all current pages which exists in pageContent.json returned as an array)
export const getPages = async (req: Request, res: Response) => {
    const filePath = path.join(__dirname, "../config/pageContent.json")

    readFile(filePath, "utf-8", (error, file) => {
        if (error) {
            console.error(error);
            return res.status(500).json({ data: 'Error reading content file' });
        }
        try {
            const data = JSON.parse(file);
            const currentPages = Object.keys(data);
            res.status(200).json({ data: currentPages })
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in content file" })
        }
    })
}
//Read One (get the content that is currently in a specific section of a page)
export const getPageContent = async (req: Request, res: Response) => {
    //titleOrContent kommer skicka med antingen title eller content för att välja om man vill få titeln eller "main" content.
    //id är vilken ID av sectionen på sidan
    const { titleOrText, id } = req.body;
    const { page } = req.params;
    const filePath = path.join(__dirname, "../config/pageContent.json")

    readFile(filePath, "utf-8", (error, file) => {
        if (error) {
            console.error(error);
            return res.status(500).json({ data: 'Error reading content file' });
        }
        try {
            const data = JSON.parse(file);
            const pageData = data[page.toLowerCase()].sections.filter((section: Section) => section.id.toLowerCase() === id.toLowerCase());
            res.status(200).json({ data: pageData[0][titleOrText] })
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in content file" })
        }
    })
}
//Update page section
export const updatePageSection = async (req: Request, res: Response) => {
    const { titleOrText, updatedData } = req.body;
    const { page, sectionId } = req.params;
    const filePath = path.join(__dirname, "../config/pageContent.json")

    readFile(filePath, "utf-8", (error, file) => {
        if (error) {
            console.error(error);
            return res.status(500).json({ data: 'Error reading content file' });
        }
        try {
            const data = JSON.parse(file);
            const currentSections = data[page.toLowerCase()].sections;
            const updatedSections = [...currentSections].map((section: Section) => {
                if (section.id === sectionId) {
                    return {...section, [titleOrText]: updatedData}
                }
                return section;
            });
            data[page.toLowerCase()].sections = updatedSections;
            writeFile(filePath, JSON.stringify(data), (error) => {
                if (error) {
                    console.error(error);
                    return res.status(500).json({ data: 'Error writing content file' });
                }
            })
            res.status(200).json({ data: data })
        } catch (parseError) {
            console.error(parseError)
            res.status(500).json({ data: "Invalid JSON format in content file" })
        }
    })
}