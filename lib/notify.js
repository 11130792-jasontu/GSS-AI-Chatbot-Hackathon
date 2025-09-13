import axios from "axios";
export async function notifyScore(line_id, course_id){
    let data = JSON.stringify({
    "TriggerId": "opa_bot",
    "Conversations": [
        {
        "Id": "",
        "RecipientId": line_id,
        "IsGroup": false
        }
    ],
    "Event": {
        "Name": "notification_score",
        "Value": {
        "course_id": course_id
        }
    },
    "Message": null
    });

    let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: 'https://cai-hackathon.gss.com.tw/eta/api/subscription/opa_bot/event/multicast',
    headers: { 
        'x-gss-event-subscription-key': 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJJZCI6Im9wYV9ib3QiLCJCb3RJZCI6Im9wYV9ib3QifQ.sj6d0l3gGwCdlYIWJBBydVnnru2VbITRDOdw8UmYXB4', 
        'content-type': 'application/json'
    },
    data : data
    };

    axios.request(config)
    .then((response) => {
    console.log(JSON.stringify(response.data));
    })
    .catch((error) => {
    console.log(error);
    });

}

