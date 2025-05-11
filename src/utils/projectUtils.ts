import { ITeam, IUser } from "../types/models";
import { participationResponse } from "../types/responses";

const endpointURL = process.env.LEARNIFIER;
const username = process.env.LEARNIFIER_PUBLIC_KEY
const password = process.env.LEARNIFIER_SECRET_KEY
let auth = btoa(`${username}:${password}`);

interface props {
    user: {
        email: string;
    }
    team: {
        courses:{learnifierId: string}[]
    }
}

export const addUserToProject = async ({user, team}: props) => {
    console.log(user, team)

    if(user && team) {
        team.courses.map(async course => {

            await (await fetch(`${endpointURL}/orgunits/7757/projects/${course.learnifierId}/createParticipant`,{
                method: 'POST',
                headers: {
                    "Content-type" : "application/json",
                    'Authorization' : `Basic ${auth}`,
                },
                body: JSON.stringify({
                        email: `${user.email}`,
                        activate: true
                })
            })).json()
        })
    }

}

export const removeUserFromProject = async (participantId: number, projectId: number) => {
    if (participantId) {
        await fetch(`${endpointURL}/orgunits/7757/projects/${projectId}/participants/${participantId}`, {
            method: 'DELETE',
            headers : {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            }
        })
    }
    return 
}

export const participationList = async (userid: string | undefined | null): Promise<participationResponse[] | undefined> => {

        if (!userid) return undefined
        const request = await fetch(`${endpointURL}/users/${userid}/projectParticipations`, {
            method: 'GET',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            }
        })
        const response = await request.json();
        return response.length > 0 ? response.map((v: participationResponse) => {return {projectName: v.projectName, accessLink: v.accessLink, id: v.id, projectId: v.projectId}}) : undefined;
}