import { courseData } from "../lib/database.js";
import { log } from '../lib/log.js'

export async function doneAddCourseView(req, res){
    log("doneAddCourseView:"+req.params.course_id)
    try {
        const data = await courseData(req.params.course_id)
        return view(data)
    } catch (e) {
        console.log(e);
        throw '404'
    }
}


const view = (data)=> {
    const d = data[0]
    const week = {
    1: "星期一",
    2: "星期二",
    3: "星期三",
    4: "星期四",
    5: "星期五",
    6: "星期六",
    7: "星期日"
}
    let json = `{
  "type": "bubble",
  "body": {
    "type": "box",
    "layout": "vertical",
    "contents": [
      {
        "type": "text",
        "text": "✅ 選課完成",
        "weight": "bold",
        "size": "xxl",
        "align": "center"
      },
      {
        "type": "separator",
        "margin": "md"
      },
      {
        "type": "text",
        "text": "${d.course_name}",
        "weight": "bold",
        "size": "xl",
        "margin": "md"
      },
      {
        "type": "box",
        "layout": "baseline",
        "margin": "md",
        "contents": [
          {
            "type": "text",
            "text": "${week[d.week_day]}"
          },
          {
            "type": "text",
            "text": "${d.start_time}",
            "size": "sm",
            "color": "#999999",
            "margin": "md",
            "flex": 0
          },
          {
            "type": "text",
            "text": "-",
            "size": "sm",
            "color": "#999999",
            "margin": "md",
            "flex": 0
          },
          {
            "type": "text",
            "text": "${d.end_time}",
            "size": "sm",
            "color": "#999999",
            "margin": "md",
            "flex": 0
          }
        ]
      },
      {
        "type": "separator",
        "margin": "lg"
      },
      {
        "type": "box",
        "layout": "vertical",
        "margin": "lg",
        "spacing": "sm",
        "contents": [
          {
            "type": "box",
            "layout": "baseline",
            "spacing": "sm",
            "contents": [
              {
                "type": "text",
                "text": "課程代碼",
                "color": "#aaaaaa",
                "size": "sm",
                "flex": 1
              },
              {
                "type": "text",
                "text": "${d.course_id}",
                "wrap": true,
                "color": "#666666",
                "size": "sm",
                "flex": 1
              }
            ]
          },
          {
            "type": "box",
            "layout": "baseline",
            "spacing": "sm",
            "contents": [
              {
                "type": "text",
                "text": "學分數",
                "color": "#aaaaaa",
                "size": "sm",
                "flex": 1
              },
              {
                "type": "text",
                "text": "${d.credit}",
                "wrap": true,
                "color": "#666666",
                "size": "sm",
                "flex": 1
              }
            ]
          },
          {
            "type": "box",
            "layout": "baseline",
            "spacing": "sm",
            "contents": [
              {
                "type": "text",
                "text": "人數",
                "color": "#aaaaaa",
                "size": "sm",
                "flex": 1
              },
              {
                "type": "text",
                "text": "${d.limit_people}",
                "wrap": true,
                "color": "#666666",
                "size": "sm",
                "flex": 1
              }
            ]
          },
          {
            "type": "box",
            "layout": "baseline",
            "spacing": "sm",
            "contents": [
              {
                "type": "text",
                "text": "教室",
                "color": "#aaaaaa",
                "size": "sm",
                "flex": 1
              },
              {
                "type": "text",
                "text": "${d.classroom}",
                "wrap": true,
                "color": "#666666",
                "size": "sm",
                "flex": 1
              }
            ]
          },
          {
            "type": "box",
            "layout": "baseline",
            "spacing": "sm",
            "contents": [
              {
                "type": "text",
                "text": "所屬科系",
                "color": "#aaaaaa",
                "size": "sm",
                "flex": 1
              },
              {
                "type": "text",
                "text": "${d.department}",
                "wrap": true,
                "color": "#666666",
                "size": "sm",
                "flex": 1
              }
            ]
          },
          {
            "type": "button",
            "action": {
              "type": "message",
              "label": "退選",
              "text": "退選-${d.course_id}"
            },
            "style": "primary",
            "margin": "xl",
            "flex": 8,
            "height": "sm",
            "color": "#C21D08"
          }
        ]
      }
    ]
  }
}`;
    
    
    return json; // 回傳執行結果
}
