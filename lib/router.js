import { Router } from "express"
import { 
        checkStudentExist, 
        register , 
        courseScore , 
        addCourse , 
        courseData, 
        suggestCourseView,
        deleteCourse
    } from "./database.js"
import { lineIDFindScheduleCard } from "./card.js"
import { log } from './log.js'
import { doneAddCourseView } from "../view/doneAddCourseView.js"
const router = Router()

router.get("/", async (req, res)=>{
    
})

router.get("/checkStudentExist/:studentLineID", async(req, res)=>{
    log("checkStudentExist")
    const result = await checkStudentExist(req.params.studentLineID)
    res.send(Boolean(result))
})

router.get('/doneAddCourseView/:course_id', async(req, res)=>{
    try {
        const view = await doneAddCourseView(req, res)
        res.send(view)
    } catch (e) {
        console.log(e);
        res.sendStatus(404)
    }
})

router.post("/register", async(req, res)=>{
    log("register")
    const result = await register(req.body.student_id, req.body.studnet_name, req.body.class_id, req.body.studentLineID)
    res.send(result.toString())
})

router.get('/scheduleList/:line_id', async(req, res)=>{
    log("scheduleList")
    res.send(await lineIDFindScheduleCard(req.params.line_id))
})

router.get('/course/:course_id/:line_id', async(req, res)=>{
    log("course")
    const result = await courseScore(req.params.line_id, req.params.course_id)
    if(result.length == 0){
        res.sendStatus(404)
    }else{
        res.send(result)
    }

    
})

router.get('/courseData/:course_id', async(req, res)=>{
    log("courseData:"+req.params.course_id)
    try {
        const data = await courseData(req.params.course_id)
        res.send(data)
    } catch (e) {
        res.sendStatus(404)
    }

})


router.post('/addCourse', async(req, res)=>{
    log("addCourse:"+req.body.course_id)
    const result = await addCourse(req.body.line_id, req.body.course_id)
    if(result != 1){
        res.send(result)
    }else{
        res.send(true)
    }
    
})

router.get('/suggestCourse/:line_id', async(req, res)=>{
    log("suggestCourse:"+req.params.line_id)
    try {
        const result = await suggestCourseView(req.params.line_id)
        res.send(result)
    } catch (e) {
        console.log("ERROR:"+e);
    }

})

router.delete('/course/:course_id/:line_id', async(req, res)=>{
    log("delete:"+req.params.course_id)
    try {
        await deleteCourse(req.params.course_id, req.params.line_id)
        res.sendStatus(200)
    } catch (e) {
        console.log("ERROR:"+e);
        res.sendStatus(404)
    }
})

router.get('/test', async(req, res)=>{
    log("test")
    res.send("test")
})
export default router