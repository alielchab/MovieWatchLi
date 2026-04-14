import db from '$lib/db.js'

export const actions = {
    create: async ( {request} ) => {
        console.log("create")
        const data = await request.formData()


        let movie =  {
        title: data.get("title"),
        year: data.get("year"),
        length: data.get("length")
        }

        await db.createMovie(movie)
        console.log(movie)
        
    }
}