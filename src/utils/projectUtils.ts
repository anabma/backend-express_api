import { ITeam, IUser } from "../types/models";
import { participationResponse } from "../types/responses";

const endpointURL = process.env.LEARNIFIER;
const username = process.env.LEARNIFIER_PUBLIC_KEY
const password = process.env.LEARNIFIER_SECRET_KEY
let auth = btoa(`${username}:${password}`);

export const addUserToProject = async (user: IUser, team: ITeam) => {
    console.log(user, team)

    if(user && team) {
        team.courses.map(async course => {

            const request = await (await fetch(`${endpointURL}/orgunits/7757/projects/${course.learnifierId}/createParticipant`,{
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

            console.log(request)
        })
    }

}

export const removeUserFromProject = async (participantId: number, projectId: number ) => {
    console.log(participantId, projectId)
    if (participantId) {
        const request = await fetch(`${endpointURL}/orgunits/7757/${projectId}/participants/${participantId}`, {
            method: 'DELETE',
            headers : {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            }
        })
        const response = await request.json();
        console.log(response)
    }
}

export const participationList = async (userid: string | undefined): Promise<participationResponse[] | undefined> => {

        if (!userid) return
        const request = await fetch(`${endpointURL}/users/${userid}/projectParticipations`, {
            method: 'GET',
            headers: {
                "Content-type" : "application/json",
                'Authorization' : `Basic ${auth}`,
            }
        })
        const response = await request.json();
        return response.map((v: participationResponse) => {return {projectName: v.projectName, accessLink: v.accessLink, participantId: v.id, projectId: v.projectId}})
}