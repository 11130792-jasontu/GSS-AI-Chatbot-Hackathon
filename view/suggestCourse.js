export class SuggestCourseView{
    mainView = 
      {
            "type": "carousel",
            "contents": []
      } 
    subView = (d)=>{
      let week = {
        1: "星期一",
        2: "星期二",
        3: "星期三",
        4: "星期四",
        5: "星期五",
        6: "星期六",
        7: "星期日"
      }
      let v = 
      {
        "type": "bubble",
        "body": {
          "type": "box",
          "layout": "vertical",
          "contents": [
            {
              "type": "text",
              "text": d.course_name,
              "weight": "bold",
              "size": "xxl"
            },
            {
              "type": "box",
              "layout": "baseline",
              "margin": "md",
              "contents": [
                {
                  "type": "text",
                  "text": week[d.week_day]
                },
                {
                  "type": "text",
                  "text": d.start_time.toString(),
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
                  "text": d.end_time.toString(),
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
                      "text": d.course_id.toString(),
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
                      "text": d.credit.toString(),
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
                      "text": d.limit_people.toString(),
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
                      "text": d.classroom,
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
                      "text": d.department,
                      "wrap": true,
                      "color": "#666666",
                      "size": "sm",
                      "flex": 1
                    }
                  ]
                }
              ]
            },
            {
              "type": "box",
              "layout": "horizontal",
              "contents": [
                {
                  "type": "button",
                  "action": {
                    "type": "message",
                    "label": "選課",
                    "text": `選課確認-${d.course_id}`
                  },
                  "style": "primary",
                  "color": "#FFC278"
                }
              ],
              "margin": "lg"
            }
          ]
        }
      }
      return v
    }
    constructor(suggestCourseData){
      let data = null
      try {
        data = suggestCourseData
        data.forEach(el => {
          this.mainView.contents.push(this.subView(el))
        });
      } catch (e) {
        throw e
      }
    }
    returnView = ()=>{
      this.mainView.contents = this.randomArray(this.mainView.contents)
      console.log(this.mainView.contents.length);
      return this.mainView
    }
    randomArray(arr) {
      let len = 0
      if(arr.length > 20){
        len = 10
      }else{
        len = arr.length
      }
      let newArray = [];
      let tempArray = arr.slice();
      for (let i = 0; i < len; i++) {
        let index = Math.floor(Math.random() * tempArray.length);
        newArray.push(tempArray[index]);
        tempArray.splice(index, 1);
      }
      return newArray;
    }
    
    
}
