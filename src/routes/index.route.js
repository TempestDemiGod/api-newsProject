import { Router } from 'express'
import { readdirSync } from 'fs'

const router = Router()
const PATH = `${process.cwd()}/src/routes`

function clearName(filename){
    return filename.split('.').shift()
}

readdirSync(PATH).forEach((filename)=>{
    const clearFileName = clearName(filename) 
    if(clearFileName !=='index'){
        import(`./${filename}`).then((moduleRoute)=>{
            router.use(`/${clearFileName}`, moduleRoute.default)
        })
    }
})

export default router