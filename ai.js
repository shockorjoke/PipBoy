

// AI providers in case reach limited
const providers = [
  { name: "Google Gemini", url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", 
    key: process.env.GEMINI_KEY, model: "gemini-3.5-flash-lite" },

  { name: "Groq", url: "https://api.groq.com/openai/v1/chat/completions",
    key: process.env.GROQ_KEY, model: "openai/gpt-oss-120b" },

  { name: "OpenRouter", url: "https://openrouter.ai/api/v1/chat/completions", 
    key: process.env.OPENROUTER_KEY, model: "google/gemma-4-31b-it:free" },
  // Add more providers here anytime
  ];

//add cooldown for ai out of limit
const cooldown = {}

// create channel memories map user:promt
const channelHistory = new Map()


// ask Ai function, also take turn if run out of limit for free tier
async function askAI(userPrompt, channelId) {
  //open channel folder or create new if new
  const history = channelHistory.get(channelId) || [];

  // Add new user and his promt in list
  history.push({role :"user", content: userPrompt});

  // send history into 

  //check if provider is online
  for (const provider of providers) {
    //skip provider which wstill on colldown
    if(cooldown[provider.name] && Date.now() < cooldown[provider.name]){
      continue;
    }

    try {
      // try to fetch data, send prompt to current AI provider
      const response = await fetch(provider.url, {

        //send data POST to process with headers (like outside of envelope)
        method: "POST",

        // Tell the server we're sending JSON and prove who we are with our API key
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${provider.key}`
        },
    
        // Convert our prompt and settings into a JSON string for the API
        body: JSON.stringify({
          model: provider.model, 
          messages: [
            {role: "system", content: "u are Pip-Boy, a helpful Fallout assistant. \
              Keep casual chat replies very short (1–3 sentences). \
              Only give longer, detailed answers when solving complex problems like math or explaining a game quest.\
               Never exceed 1500 characters."}, ...history
          ] //add the history so AI remember
        })
      });

      // manually throw if HTTP status is 429, 401, 500, etc
      if(!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log(`Answer by : ${provider.name}`);
      reply = data.choices[0].message.content;

      //save the answer of AI in history 
      history.push({role: "assistant", content: reply});
      channelHistory.set(channelId, history.splice(-12)); //the last 4 question, answer paar is save in history

      return reply
    } 
    catch (error) {
      console.warn(`${provider.name} failed on (${error.message}), putting on 60 sec cooldown`);
      cooldown[provider.name] = Date.now() + 60_000;
    }
  }

  //if all providers fail
  return "Pip-Boy error: All Vault-Tec servers are currently overloaded"
}


module.exports = {askAI};