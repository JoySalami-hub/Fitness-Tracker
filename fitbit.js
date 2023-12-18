console.log("test");
const access_token = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyM1JKUzkiLCJzdWIiOiI4WU42QkgiLCJpc3MiOiJGaXRiaXQiLCJ0eXAiOiJhY2Nlc3NfdG9rZW4iLCJzY29wZXMiOiJ3aHIgd251dCB3cHJvIHdzbGUgd2VjZyB3c29jIHdhY3Qgd294eSB3dGVtIHd3ZWkgd2NmIHdzZXQgd2xvYyB3cmVzIiwiZXhwIjoxNzAyODgyNDY5LCJpYXQiOjE3MDI4NTM2Njl9.0Fc-V4-lauJDsXuK1sHBZizLzzRI-Y8dOa8Sc3cKJAk";

const { exec } = require('node:child_process');

var date = "2023-12-16";



// GET profile data
const curlCommand = 'curl -i -H "Authorization: Bearer '+access_token+'"  \
https://api.fitbit.com/1/user/-/profile.json';

exec(curlCommand, (error, stdout, stderr) => {
    console.log("\nGET user profile data\n");
  if (error) {
    console.error(`Error: ${error}`);
    return;
  }
  console.log(stdout);
  console.log("\n\n\n");
});

// GET steps, floors, distance travelled data, calories burnt


const curlCommand2 = 'curl -i -H "Authorization: Bearer '+access_token+'"  \
https://api.fitbit.com/1/user/-/activities/date/' + date +'.json';

exec(curlCommand2, (error, stdout, stderr) => {
    console.log("\nGET steps, floors, distance travelled data, calories burnt\n");
  if (error) {
    console.error(`Error: ${error}`);
    return;
  }
  console.log(stdout);
  console.log("\n\n\n");
});

// Get Heart rate data



const curlCommand3 = 'curl -i -H "Authorization: Bearer '+access_token+'"  \
https://api.fitbit.com/1/user/-/activities/heart/date/'+date+'/1d/5min.json';

exec(curlCommand3, (error, stdout, stderr) => {
    console.log("\nGET Heart rate\n");
  if (error) {
    console.error(`Error: ${error}`);
    return;
  }
  console.log(stdout);
  console.log("\n\n\n");
});
