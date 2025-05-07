import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { SerializeUser } from "../types/models";
const prisma = new PrismaClient();
const username = process.env.LEARNIFIER_PUBLIC_KEY
const password = process.env.LEARNIFIER_SECRET_KEY
let auth = btoa(`${username}:${password}`);
const endpointURL = process.env.LEARNIFIER;

interface projectResponse {
    name: string;
    uuid: string;
    userDescription: string;
}

interface participationResponse {
    projectName: string;
    id: string;
    accessLink: string;
}

// GET /learnifier/project
export const projectList = async (req: Request, res: Response) => {

    try {
        const request = await fetch(`${endpointURL}/orgunits/7757/projects/`, {
            method: 'GET',
            headers: {
            "Content-type" : "application/json",
            'Authorization' : `Basic ${auth}`,
        },
    })
        
        const response = await request.json();
        if(!response) res.status(500)
        console.log(response)
        res.status(200).json({data: response.map((project:projectResponse) => {return {description: project.userDescription, name:project.name, id: project.uuid}})})

    } catch (error) {
        console.error('Error:', error)
    }
}

// POST /learnifier/user

export const createUser = async (req: Request, res: Response) => {
    // const user: SerializeUser = req.user ? req.user : {}; 
    const user: SerializeUser = req.body; 
    try {
        const request = await fetch(`${endpointURL}/users`, {
            method: 'POST',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            },
            body: JSON.stringify({
                externalId: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                primaryEmail: user.email
            })
        })
        const response = await request.json();
        if(!response) res.status(500)
        res.status(201).json({data: response})
    } catch (error) {
        console.error('Error:', error)
    }
}

// POST /learnifier/user/participation

export const getUserParticipations = async (req: Request, res: Response) => {
    const user: SerializeUser = req.user ? req.user : {};
    const userid = req.body.id;
    try {
        const request = await fetch(`${endpointURL}/users/${userid}/projectParticipations`, {
            method: 'GET',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            }
        })
        const response = await request.json();
        if(!response) res.status(500)
        res.status(200).json({data: response.map((v: participationResponse) => {return {projectName: v.projectName, accessLink: v.accessLink, id: v.id}})})
        // res.status(200).json({data: response})
    } catch (error) {
        console.error('Error:', error )
    }
}

// GET /learnifier/user?extid=externalId

export const getUser = async (req: Request, res: Response) => {
    const user: SerializeUser = req.user ? req.user : {}; 
    try {
        const request = await fetch(`${endpointURL}/extuser?extid=${user.id}`, {
            method: 'GET',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            },
        })
        const response = await request.json();
        console.log(response);
    } catch (error) {
        console.error('Error:', error)
    }
}

// PATCH /learnifier/user

export const updateUser = async (req: Request, res: Response) => {
    const user: SerializeUser = req.user ? req.user : {};
    
    try {
        const request = await fetch(`${endpointURL}/`, {
            method: 'PATCH',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            },
            body : JSON.stringify({
                ...req.body
            })
        })
    } catch (error) {
        console.error('Errro:', error)
    }
}

// GET /learnifier/participation

export const getParticipaiton = async (req: Request, res: Response) => {
    const user: SerializeUser = req.user ? req.user : {};
    try {
        const request = await fetch(`${endpointURL}/orgunits/7757/projects/44431/participants`,{
            method: 'GET',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            },
        })
        const response = await request.json();
        if(!response) res.status(500)
        res.status(200).json({data: response})
    } catch (error) {
        console.error('Errro:', error)
    }
}
// POST /learnifier/participation

export const createParticipaiton = async (req: Request, res: Response) => {
    const user: SerializeUser = req.user ? req.user : {};
    try {
        const request = await fetch(`${endpointURL}/orgunits/7757/projects/44431/createParticipant`,{
            method: 'POST',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            },
            body: JSON.stringify({
                    extid: "1234",
                    email: "money@bigmoney.com",
                    activate: true
            })
        })
        const response = await request.json();
        if(!response) res.status(500)
        res.status(200).json({data: response})
    } catch (error) {
        console.error('Errro:', error)
    }
}
// GET /learnifier/user/awards

export const getAwards = async (req: Request, res: Response) => {
    const user: SerializeUser = req.user ? req.user : {};
    try {
        const request = await fetch(`${endpointURL}/extuseraward/${user.id}`,{
            method: 'GET',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            },
        })
        const response = await request.json();
        if(!response) res.status(500)
        res.status(200).json({data: response})
    } catch (error) {
        console.error('Errro:', error)
    }
}

