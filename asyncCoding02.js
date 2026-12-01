// async coding , fetch is asynchronous by nature
async function tp() {
    var blob = await fetch(`https://randomuser.me/api/`); // ye ek url hai jispe janepe data milta hia , hamne hamamre laptop kjo kaha jao data lekar aao // ab vo kab tak ayega vo hame nahi opata aur data ayega bhi ya nahi vo bhi nahi pata error bhi aa sakta hai if server is down
    var ans = await blob.json();
    console.log(ans.results);
}
tp();