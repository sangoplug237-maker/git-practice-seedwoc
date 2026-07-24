// app.get("/users/:userId", (req, res) => {
//   app.get("/search", (req, res) => {
//     const data = req.query;
//     console.log(`search results:`, data);
//   });
//   // https://www.google.com/search?q=japan

//   const id = req.params.userId;
//   const convertedId = parseInt(id);

//   const isUser = data.map((item) => item.id === convertedId);
//   const getActualUser = data.map((item, i) => {
//     if (item.id === convertedId) {
//       return item;
//     }
//   });
//   // if (isUser){
//   //     console.log("seen user");
// });
// app.listen(PORT, () => {
//   console.log(`server running on port: ${PORT}`);
// });
import express from "express"

const app = express();
app.get ("/", (req, res) => {
res.send ("Hello World!");
})
app.listen (3000, () => {
console.log ("Server is running on port 3000");
})

export default app;