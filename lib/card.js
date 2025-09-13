import { lineIDFindScheduleList } from './database.js'
import * as courseList from '../card/courseList.js' ;

export async function lineIDFindScheduleCard(line_id){
    let result = await lineIDFindScheduleList(line_id)
    if(result == null) return null
    let newCourseList = JSON.parse(JSON.stringify(courseList.list))
    result.forEach(element => {
        let week_day = element.week_day -1
        let start_time = element.start_time -1
        let end_time = element.end_time -1
        let course_name = element.course_name
        let course_id = element.course_id
        let course_classroom = element.classroom
        for(let time = start_time; time <= end_time ; time++){
            newCourseList.contents[week_day].body.contents[2].contents[time].contents[1].text = course_name
            newCourseList.contents[week_day].body.contents[2].contents[time].contents[2].text = course_classroom
            newCourseList.contents[week_day].body.contents[2].contents[time].contents[1].action = 
                {   type: "message",text: `查詢課程ID-${course_id}`}
        }
    });
    return JSON.stringify(newCourseList)
}


