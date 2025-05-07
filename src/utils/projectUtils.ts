import { ITeam, IUser } from "../types/models";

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
