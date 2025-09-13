import postgres from "postgres"
import config from "../config.js"
import { SuggestCourseView } from "../view/suggestCourse.js";
import { notifyScore } from "./notify.js"


const sql = postgres(config);


//確認學生是否存在
export async function checkStudentExist(studentLineID){
  try {
    const result = await sql`SELECT 1 FROM student WHERE line_id = ${studentLineID} LIMIT 1;`
    return result.length  
  }catch (e) {
    console.log("Error"+e);
    return 0
  }
}

async function lineIDFindStudentID(studentLineID){
  try {
    const studentID = await sql`SELECT * FROM student WHERE line_id = ${studentLineID};`
    return (studentID[0].student_id)
  } catch (e) {
    return null
  }
}

export async function register(studentID, studentName, classID, studentLineID){
  try {
    if((await sql`select 1 from student where student_id=${studentID} AND class_id=${classID} AND studnet_name=${studentName};`).length == 0){
      return 0
    }      
    await sql`update student set line_id=${studentLineID} where student_id=${studentID} AND class_id=${classID} AND studnet_name=${studentName};`
    return 1
  }catch (e) {
    console.log("ERROR\n"+e)
    return 0
  }
}

export async function lineIDFindScheduleList(line_id){
  try {
    let studentID = await lineIDFindStudentID(line_id)
    let result = await sql`
      select 
        course.course_id, 
        course.week_day, 
        course.start_time, 
        course.end_time,  
        course.course_name,
        course.classroom
      from course
      inner join student_course_score
      on course.course_id = (select student_course_score.course_id where student_id=${studentID});`
    //console.log(result)
    return result
  } catch (e) {
    console.log(e)
    return null
  }
}

export async function courseScore(line_id, course_id){
  try {
    let studentID = await lineIDFindStudentID(line_id)
    const result = await sql`
      select 
        student_course_score.*,
        course.course_name,
        course.general_percentage,
        course.midterm_percentage,
        course.final_percentage
      from student_course_score 
      inner join course
      on course.course_id = (select student_course_score.course_id where student_id=${studentID} AND student_course_score.course_id=${course_id} limit 1);`
    return result
  } catch (e) {
    console.log(e);
  }
}

export async function courseData(course_id) {
  try {
    const courseData = await sql`select * from course where course_id=${course_id};`
    if(courseData.length==0){
      throw {
        status: "isNotFound"
      }
    }
    return courseData
  } catch (e) {
    throw e
  }
}

export async function addCourse(line_id, course_id){
  try {
    const studentID = await lineIDFindStudentID(line_id)
    if(studentID==null)throw{
      status: "IDisNotFound",
      contents:null
    }
    const list = await lineIDFindScheduleList(line_id)
    const course = await courseData(course_id)
    const people = parseInt((await sql`select count(*) from student_course_score where course_id = ${course_id};`)[0].count)
    //確認與現有課程有衝突？
    list.forEach(el => {
      if(isConflict(course[0], el)==true){
        throw{
          status: "isConflict",
          contents:{
            conflictCourse: el.course_id
          }
          
        } 
      }
    });
    //人數是否足夠
    if(people +1 > course[0].limit_people){
      throw {
        status: "isOverLimit",
        contents:{
          people: people +1,
          limit_people: course[0].limit_people
        }
      } 
    }
    
    await sql`
      insert 
      into student_course_score(student_id, course_id) 
      values(${studentID}, ${course_id});`
    return 1
  } catch (e) {
    if(e.status == undefined){
      const error = {
        status: "otherError",
        contents:{
          detail: e
        }
      }
      e = error
      console.log("ERROR:"+e.status);
    }else{
      console.log("ERROR:"+e.status);
    }
    
    return e
  }

  
}

export async function suggestCourse(line_id) {
  try {
    const result = await sql`select * from course;`
    const nowList = await lineIDFindScheduleList(line_id)
    
    let newList = []
    
    for(let i=0; i<result.length;i++){
      let s = false
      nowList.forEach(el => {
        if (isConflict(result[i], el)) {
          s = true
        }
      });
      if(s)continue
      newList.push(result[i])
      //console.log(result[i].course_id);
    }
    return newList
  } catch (e) {
    console.log(e);
    throw e
  }
}

export async function suggestCourseView(line_id) {
  let data = await suggestCourse(line_id)
  let obj = new SuggestCourseView(data).returnView()
  return obj
}

export async function deleteCourse(course_id, line_id){
  try {
    const studentID = await lineIDFindStudentID(line_id)
    let result = await sql`delete from student_course_score where student_id=${studentID} AND course_id =${course_id}`
  } catch (e) {
    throw e
  }
}


export async function updateScore(course_id, line_id, midterm_exam_score=null , final_exam_score=null, general_score=null) {
  try {
    let studentID = await lineIDFindStudentID(line_id)
    const result = await sql`
      update student_course_score 
      set 
        midterm_exam_score=${midterm_exam_score} , 
        final_exam_score=${final_exam_score} ,
        general_score=${general_score}
      where student_id=${studentID} AND course_id=${course_id};
    `
    console.log(result);
    notifyScore(line_id, course_id)
  } catch (e) {
    console.log("Error:"+e);
    throw e
  }
}

const isConflict = (course, otherCourse)=>{
  if (course.week_day != otherCourse.week_day) {
    return false
  } else {
    if (course.start_time > otherCourse.end_time | course.end_time < otherCourse.start_time) {
      return false
    } else {
      return true
    }
  }
}
//suggestCourse('U48415f4d8fc766ce552b63ebc313baba')
