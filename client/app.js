console.log("Script is working!")

document.querySelector("#search-btn").addEventListener("click",(e) => search(e));

async function search(e) {
   e.preventDefault()
   console.log("Searching...")
   const searchTerm = document.querySelector("#search-term").value
   const checkbox = document.querySelector("#checkbox").checked
   console.log("search term -", searchTerm)
   console.log("checkbox -", checkbox)

   const response = await fetch("/api/test",
      {
         method: "POST",
         headers: {
            "Content-Type": "application/json"
         },
         body: JSON.stringify({
            "searchTerm": searchTerm,
            "checked": checkbox
         })
      }
   )
   console.log("Status - ", response.status)

   const result = await response.json()
   console.log("Result - ", result)
}