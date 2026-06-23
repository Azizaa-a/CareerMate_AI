async function sendMessage(){

    const message =
        document.getElementById("message").value;

    const answerBox =
        document.getElementById("answer-box");

    if(!message){
        alert("Please type a question first 💖");
        return;
    }

    answerBox.innerHTML =
        "✨ CareerMate AI is thinking...";

    try{

        const response =
            await fetch("/chat",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    message
                })
            });

        const data =
            await response.json();

        answerBox.innerHTML =
            data.reply;

    }
    catch(error){

        answerBox.innerHTML =
            "❌ Failed to get response.";
    }
}

function clearAll(){

    document.getElementById("message").value = "";

    document.getElementById("answer-box").innerHTML =
        '<p class="placeholder">Your answer will appear here ✨</p>';
}